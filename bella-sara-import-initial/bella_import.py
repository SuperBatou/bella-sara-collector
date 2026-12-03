#!/usr/bin/env python3
"""Bella Sara Collector ETL v0.2 — conservative, provenance-first importer.

Python >= 3.10. SQLite/CSV/JSON standard library; BeautifulSoup required for HTML.
This importer never downloads or republishes card images, does not scrape
third-party commercial sites, and never guesses missing language/edition/foil.
"""
from __future__ import annotations

import argparse
import csv
from datetime import datetime, timezone
from decimal import Decimal, InvalidOperation, ROUND_HALF_UP
import hashlib
import io
import json
from pathlib import Path
import re
import sqlite3
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
import urllib.robotparser
import uuid

HERE = Path(__file__).resolve().parent
DEFAULT_DB = HERE / 'output' / 'bella_sara_staging.sqlite3'
NOW = lambda: datetime.now(timezone.utc).replace(microsecond=0).isoformat()
VALID_FINISHES = {'standard','flat_foil','star_foil','patterned_foil','lenticular','other','unknown'}
VALID_TYPES = {'horse','energy','story','checklist','rules','promo','other','unknown'}
VALID_PRICE_TYPES = {'asking_price','verified_sale','expert_opinion'}

DDL = '''
PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS sources (
  source_id TEXT PRIMARY KEY, display_name TEXT NOT NULL, homepage TEXT,
  permission_status TEXT NOT NULL DEFAULT 'unknown', license TEXT,
  note TEXT, first_seen_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS source_versions (
  id TEXT PRIMARY KEY, source_id TEXT NOT NULL REFERENCES sources(source_id),
  kind TEXT NOT NULL, external_key TEXT NOT NULL, sha256 TEXT NOT NULL,
  raw_json TEXT NOT NULL, source_url TEXT, imported_at TEXT NOT NULL,
  UNIQUE(source_id,kind,external_key,sha256)
);
CREATE TABLE IF NOT EXISTS sets (
  id TEXT PRIMARY KEY, slug TEXT NOT NULL UNIQUE, name TEXT NOT NULL,
  set_type TEXT NOT NULL DEFAULT 'unknown', release_year INTEGER,
  release_date_text TEXT, release_status TEXT NOT NULL DEFAULT 'needs_review',
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS printings (
  id TEXT PRIMARY KEY, set_id TEXT NOT NULL REFERENCES sets(id),
  display_name TEXT NOT NULL, name_normalized TEXT NOT NULL,
  number_raw TEXT, language_code TEXT, market_code TEXT,
  finish_code TEXT NOT NULL DEFAULT 'unknown', card_type_code TEXT NOT NULL DEFAULT 'unknown',
  edition_label TEXT, publisher TEXT, variant_signature TEXT,
  identity_key TEXT, verification_status TEXT NOT NULL DEFAULT 'proposed',
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS source_links (
  source_id TEXT NOT NULL REFERENCES sources(source_id),
  external_key TEXT NOT NULL, printing_id TEXT NOT NULL REFERENCES printings(id),
  current_sha256 TEXT NOT NULL, source_url TEXT, created_at TEXT NOT NULL,
  PRIMARY KEY(source_id,external_key)
);
CREATE TABLE IF NOT EXISTS reviews (
  id TEXT PRIMARY KEY, kind TEXT NOT NULL, source_id TEXT NOT NULL,
  external_key TEXT NOT NULL, related_printing_id TEXT,
  details_json TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL, unique_signature TEXT NOT NULL UNIQUE
);
CREATE TABLE IF NOT EXISTS prices (
  id TEXT PRIMARY KEY, source_id TEXT NOT NULL REFERENCES sources(source_id),
  external_key TEXT NOT NULL, printing_id TEXT NOT NULL REFERENCES printings(id),
  observation_type TEXT NOT NULL CHECK(observation_type IN ('asking_price','verified_sale','expert_opinion')),
  amount_minor INTEGER NOT NULL CHECK(amount_minor>=0), currency TEXT NOT NULL,
  observed_at TEXT NOT NULL, condition_code TEXT, proof_url TEXT,
  verification_status TEXT NOT NULL DEFAULT 'unverified',
  created_at TEXT NOT NULL, UNIQUE(source_id,external_key)
);
CREATE INDEX IF NOT EXISTS ix_printings_identity ON printings(identity_key);
CREATE INDEX IF NOT EXISTS ix_printings_set_number ON printings(set_id,number_raw);
CREATE INDEX IF NOT EXISTS ix_links_printing ON source_links(printing_id);
CREATE INDEX IF NOT EXISTS ix_reviews_status ON reviews(status);
'''


def connect(db_path: Path) -> sqlite3.Connection:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    db = sqlite3.connect(db_path)
    db.row_factory = sqlite3.Row
    db.executescript(DDL)
    db.execute('PRAGMA journal_mode=WAL')
    return db


def slugify(value: object) -> str:
    s = unicodedata.normalize('NFKD', str(value or ''))
    s = ''.join(c for c in s if not unicodedata.combining(c)).lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')


def clean(value: object) -> str | None:
    if value is None:
        return None
    s = str(value).strip()
    return s or None


def pick(row: dict, *keys: str) -> str | None:
    lookup = {str(k).strip().lower().replace(' ', '_'): v for k,v in row.items()}
    for key in keys:
        v = clean(lookup.get(key))
        if v:
            return v
    return None


def language(value: str | None) -> str | None:
    if not value or value.lower() in {'unknown','inconnu','?','n/a'}:
        return None
    aliases = {'francais':'fr','french':'fr','fr':'fr', 'english':'en', 'anglais':'en','en':'en',
               'deutsch':'de','german':'de','allemand':'de','de':'de',
               'dansk':'da','danish':'da','danois':'da','da':'da',
               'nederlands':'nl','dutch':'nl','neerlandais':'nl','nl':'nl',
               'espanol':'es','spanish':'es','espagnol':'es','es':'es',
               'italiano':'it','italian':'it','italien':'it','it':'it',
               'russian':'ru','russe':'ru','ru':'ru','polish':'pl','pl':'pl',
               'czech':'cs','cs':'cs','sv':'sv','swedish':'sv'}
    key = slugify(value).replace('-', '')
    if key in aliases: return aliases[key]
    if re.fullmatch(r'[a-z]{2,3}(?:-[a-z0-9]{2,8})*', value.lower()): return value.lower()
    return None


def market(value: str | None) -> str | None:
    if not value or value.lower() in {'unknown','inconnu','?'}: return None
    aliases = {'FRANCE':'FR','FRENCH':'FR','ETATS-UNIS':'US','USA':'US','UNITED STATES':'US',
               'EUROPE':'EU','EUROPEAN':'EU','UK':'GB','UNITED KINGDOM':'GB',
               'DANMARK':'DK','DENMARK':'DK','DANEMARK':'DK','GERMANY':'DE',
               'DEUTSCHLAND':'DE','ALLEMAGNE':'DE','NETHERLANDS':'NL','PAYS BAS':'NL',
               'ITALY':'IT','ITALIE':'IT','CANADA':'CA'}
    value = value.strip().upper()
    return aliases.get(value, value if re.fullmatch(r'[A-Z]{2}',value) else None)


def finish(value: str | None) -> str:
    if not value: return 'unknown'
    key = slugify(value).replace('-', '_')
    aliases = {'normal':'standard','regular':'standard','non_foil':'standard',
               'foil':'other','holographic':'other','shiny':'other','brillante':'other',
               'holo':'other','foil_star':'star_foil','foil_flat':'flat_foil',
               'non_brillante':'standard','nonbrillante':'standard'}
    code = aliases.get(key,key)
    return code if code in VALID_FINISHES else 'other'


def card_type(value: str | None) -> str:
    key = slugify(value or 'unknown').replace('-','_')
    aliases = {'cheval':'horse','chevaux':'horse','energie':'energy','histoire':'story',
               'liste':'checklist','promotionnelle':'promo','certificate':'other'}
    code = aliases.get(key,key)
    return code if code in VALID_TYPES else 'other'


def digest(value: object) -> str:
    return hashlib.sha256(json.dumps(value, ensure_ascii=False,sort_keys=True,
                                     separators=(',',':')).encode('utf-8')).hexdigest()


def register_source(db, source_id, *, permission=None):
    registry = json.loads((HERE/'sources.json').read_text(encoding='utf-8'))
    r = registry.get(source_id, {})
    db.execute('''INSERT OR IGNORE INTO sources
      (source_id,display_name,homepage,permission_status,license,note,first_seen_at)
      VALUES (?,?,?,?,?,?,?)''',
      (source_id,r.get('name',source_id),r.get('homepage'),
       permission or r.get('permission_status','unknown'),r.get('metadata_license'),
       r.get('notes'),NOW()))


def record_version(db, source_id, kind, external_key, row, source_url=None):
    checksum = digest(row)
    db.execute('''INSERT OR IGNORE INTO source_versions
      (id,source_id,kind,external_key,sha256,raw_json,source_url,imported_at)
      VALUES(?,?,?,?,?,?,?,?)''',
      (str(uuid.uuid4()),source_id,kind,external_key,checksum,
       json.dumps(row,ensure_ascii=False,sort_keys=True),source_url,NOW()))
    return checksum


def review(db, kind, source_id, external_key, details, related=None):
    signature = digest([kind,source_id,external_key,related,details])
    db.execute('''INSERT OR IGNORE INTO reviews
      (id,kind,source_id,external_key,related_printing_id,details_json,created_at,unique_signature)
      VALUES (?,?,?,?,?,?,?,?)''',
      (str(uuid.uuid4()),kind,source_id,external_key,related,
       json.dumps(details,ensure_ascii=False,sort_keys=True),NOW(),signature))


def ensure_set(db, name, *, set_type='unknown', year=None, date=None, status='needs_review',
               source_id=None, external_key=None):
    slug = slugify(name)
    if not slug: raise ValueError('Série vide')
    existing = db.execute('SELECT * FROM sets WHERE slug=?',(slug,)).fetchone()
    if existing:
        if source_id and ((year and existing['release_year'] and year!=existing['release_year']) or
                (set_type not in {'unknown',existing['set_type']} and existing['set_type']!='unknown')):
            review(db,'set_metadata_disagreement',source_id,external_key or slug,
                   {'existing_year':existing['release_year'],'new_year':year,
                    'existing_type':existing['set_type'],'new_type':set_type})
        # Promote an unknown placeholder when a richer seed is imported.
        if existing['set_type']=='unknown' and set_type!='unknown':
            db.execute('''UPDATE sets SET set_type=?, release_year=COALESCE(release_year,?),
              release_date_text=COALESCE(release_date_text,?),release_status=? WHERE id=?''',
                       (set_type,year,date,status,existing['id']))
        return existing['id']
    sid=str(uuid.uuid4())
    db.execute('''INSERT INTO sets
       (id,slug,name,set_type,release_year,release_date_text,release_status,created_at)
       VALUES (?,?,?,?,?,?,?,?)''', (sid,slug,name,set_type,year,date,status,NOW()))
    return sid


def read_rows(path: Path) -> list[dict]:
    if not path.exists(): raise FileNotFoundError(path)
    if path.suffix.lower()=='.json':
        data=json.loads(path.read_text(encoding='utf-8-sig'))
        if isinstance(data,dict): data=data.get('cards',data.get('sets',data.get('prices',data.get('records'))))
        if not isinstance(data,list) or not all(isinstance(x,dict) for x in data):
            raise ValueError('JSON attendu : liste de dictionnaires, ou objet {cards:[...]}')
        return data
    if path.suffix.lower() not in {'.csv','.tsv'}:
        raise ValueError('Fichier .csv, .tsv ou .json attendu (Excel : exporter en CSV UTF-8)')
    content=path.read_text(encoding='utf-8-sig')
    sample=content[:4096]
    try: dialect=csv.Sniffer().sniff(sample,delimiters=';,\t')
    except csv.Error: dialect=csv.excel_tab if path.suffix.lower()=='.tsv' else csv.excel
    return list(csv.DictReader(io.StringIO(content),dialect=dialect))


def ext_key(row, index, kind):
    explicit=pick(row,'source_record_key','external_key','external_id','id')
    if explicit: return explicit
    return f'auto-{kind}-{digest(row)[:24]}'  # independent of CSV row ordering


def ingest_sets(db, source, rows):
    register_source(db,source)
    counts={'imported':0,'skipped':0,'errors':0}
    for n,row in enumerate(rows,1):
        try:
            name=pick(row,'name','set','series','serie','nom')
            if not name: raise ValueError('nom de série absent')
            key=ext_key(row,n,'set')
            record_version(db,source,'set',key,row,pick(row,'source_url'))
            typ=pick(row,'set_type','type') or 'unknown'
            year_s=pick(row,'release_year','year','annee')
            year=int(year_s) if year_s else None
            if year and not (2000<=year<=2100): raise ValueError('année non plausible')
            ensure_set(db,name,set_type=typ,year=year,
              date=pick(row,'release_date_text','release_date'),
              status=pick(row,'release_status') or 'needs_review',
              source_id=source,external_key=key)
            counts['imported']+=1
        except (ValueError,TypeError) as exc:
            review(db,'invalid_set',source,f'row-{n}',{'error':str(exc),'row':row})
            counts['errors']+=1
    db.commit()
    return counts


def normalized_card(row):
    name=pick(row,'name','card_name','nom','horse','cheval')
    family=pick(row,'set','series','serie','collection','set_name')
    if not name or not family: raise ValueError('name et set requis')
    number=pick(row,'number','card_number','numero','number_raw')
    lang=language(pick(row,'language','langue','language_code','lang'))
    mkt=market(pick(row,'market','country','pays','region','market_code'))
    fini=finish(pick(row,'finish','finiton','finition','foil','finish_code'))
    typ=card_type(pick(row,'card_type','type','card_type_code'))
    edition=pick(row,'edition','edition_label','print_run','printing','tirage')
    publisher=pick(row,'publisher','editeur')
    variant=pick(row,'variant','signature','variant_signature')
    return dict(name=name,name_norm=slugify(name),set_name=family,number=number,
                language=lang,market=mkt,finish=fini,card_type=typ,
                edition=edition,publisher=publisher,variant=variant,
                source_url=pick(row,'source_url','url'))


def physical_key(c, set_slug):
    # No fuzzy wildcard merges. Edition/region/language/number/finish must be KNOWN.
    if not all([c['edition'],c['market'],c['language'],c['number']]): return None
    if c['finish']=='unknown' or c['card_type']=='unknown': return None
    # Generic 'foil/other' is not a sufficiently distinctive physical finish.
    if c['finish']=='other' and not c['variant']: return None
    return digest([set_slug,slugify(c['edition']),c['market'],c['language'],
                   c['number'].upper().replace(' ',''),c['finish'],c['card_type'],
                   slugify(c['publisher']) if c['publisher'] else None,
                   slugify(c['variant']) if c['variant'] else None])


def potential_match(db, set_id, c, own_id, source_id, external_key):
    if not c['number']: return
    others=db.execute('''SELECT id,display_name,language_code,market_code,finish_code,edition_label
       FROM printings WHERE set_id=? AND number_raw=? AND name_normalized=? AND id<>? LIMIT 15''',
       (set_id,c['number'],c['name_norm'],own_id)).fetchall()
    for other in others:
        # Different explicitly identified physical variants are expected, not conflicts.
        if any(a and b and a!=b for a,b in [
            (c['language'],other['language_code']),(c['market'],other['market_code']),
            (c['edition'],other['edition_label'])]): continue
        if c['finish']!='unknown' and other['finish_code']!='unknown' and c['finish']!=other['finish_code']:
            continue
        review(db,'possible_same_printing',source_id,external_key,
               {'reason':'Même série + nom + numéro, mais identification physique incomplète',
                'other_printing':other['id']},other['id'])


def ingest_cards(db, source, rows):
    register_source(db,source)
    counts={'created':0,'linked':0,'unchanged':0,'pending_change':0,'errors':0}
    for n,row in enumerate(rows,1):
        key=ext_key(row,n,'card')
        try:
            c=normalized_card(row)
            sha=record_version(db,source,'card',key,row,c['source_url'])
            link=db.execute('''SELECT * FROM source_links
              WHERE source_id=? AND external_key=?''',(source,key)).fetchone()
            if link:
                if link['current_sha256']==sha:
                    counts['unchanged']+=1
                else:
                    review(db,'source_card_changed',source,key,
                           {'original_sha256':link['current_sha256'],'new_sha256':sha,
                            'note':'Raw version saved; previous expert/canonical data not overwritten'},
                           link['printing_id'])
                    counts['pending_change']+=1
                continue
            set_id=ensure_set(db,c['set_name'])
            ident=physical_key(c,slugify(c['set_name']))
            matched=None
            if ident:
                matches=db.execute('SELECT id,name_normalized FROM printings WHERE identity_key=?',(ident,)).fetchall()
                for m in matches:
                    if m['name_normalized']==c['name_norm']:
                        matched=m['id'];break
                if matches and not matched:
                    review(db,'physical_key_name_conflict',source,key,
                           {'name':c['name'],'candidate_ids':[m['id'] for m in matches]})
            if matched:
                pid=matched
                counts['linked']+=1
            else:
                pid=str(uuid.uuid4())
                db.execute('''INSERT INTO printings
                  (id,set_id,display_name,name_normalized,number_raw,language_code,
                   market_code,finish_code,card_type_code,edition_label,publisher,
                   variant_signature,identity_key,verification_status,created_at)
                  VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)''',
                   (pid,set_id,c['name'],c['name_norm'],c['number'],c['language'],c['market'],
                    c['finish'],c['card_type'],c['edition'],c['publisher'],c['variant'],
                    ident,'proposed',NOW()))
                counts['created']+=1
                if not ident:
                    review(db,'missing_variant_identifiers',source,key,
                           {'missing':[k for k in ('edition','market','language','number') if not c[k]]+
                            (['finish'] if c['finish']=='unknown' else []),
                            'name':c['name'],'set':c['set_name']},pid)
                potential_match(db,set_id,c,pid,source,key)
            db.execute('''INSERT INTO source_links(source_id,external_key,printing_id,
              current_sha256,source_url,created_at) VALUES(?,?,?,?,?,?)''',
              (source,key,pid,sha,c['source_url'],NOW()))
        except (ValueError,TypeError) as exc:
            review(db,'invalid_card',source,key,{'row':row,'error':str(exc)})
            counts['errors']+=1
    db.commit()
    return counts


def to_minor(amount, currency):
    try:
        n=Decimal(str(amount).replace(' ','').replace(',','.'))
    except InvalidOperation as exc: raise ValueError('Montant invalide') from exc
    if not n.is_finite() or n<0: raise ValueError('Montant invalide')
    scale=0 if currency in {'JPY','KRW'} else 2
    if n.as_tuple().exponent < -scale:
        # Explicit rounding, never use floating point for prices.
        n=n.quantize(Decimal(1).scaleb(-scale),rounding=ROUND_HALF_UP)
    return int(n*(10**scale))


def ingest_prices(db,source,rows):
    register_source(db,source)
    counts={'created':0,'unchanged':0,'unmatched':0,'errors':0}
    for n,row in enumerate(rows,1):
        key=ext_key(row,n,'price')
        try:
            record_version(db,source,'price',key,row,pick(row,'source_url','proof_url'))
            link_source=pick(row,'printing_source') or source
            link_key=pick(row,'printing_source_record_key','card_source_record_key')
            if not link_key: raise ValueError('printing_source_record_key requis (aucun match par nom seul)')
            target=db.execute('''SELECT printing_id FROM source_links
              WHERE source_id=? AND external_key=?''',(link_source,link_key)).fetchone()
            if not target:
                review(db,'unmatched_price',source,key,
                       {'printing_source':link_source,'printing_source_record_key':link_key})
                counts['unmatched']+=1;continue
            kind=pick(row,'observation_type','price_type')
            if kind not in VALID_PRICE_TYPES: raise ValueError('observation_type invalide')
            proof=pick(row,'proof_url','proof_reference')
            if kind=='verified_sale' and not proof:
                raise ValueError('Une vente confirmée doit fournir une référence/preuve')
            currency=(pick(row,'currency','devise') or '').upper()
            if not re.fullmatch(r'[A-Z]{3}',currency): raise ValueError('Devise ISO à 3 lettres requise')
            amount=pick(row,'amount','price','prix')
            if amount is None: raise ValueError('amount manquant')
            observed=pick(row,'observed_at','date')
            if not observed: raise ValueError('observed_at requis')
            existing=db.execute('''SELECT * FROM prices WHERE source_id=? AND external_key=?''',
                                (source,key)).fetchone()
            if existing:
                expected=(kind,to_minor(amount,currency),currency,observed,proof)
                current=(existing['observation_type'],existing['amount_minor'],
                         existing['currency'],existing['observed_at'],existing['proof_url'])
                if expected!=current:
                    review(db,'source_price_changed',source,key,
                           {'old':current,'new':expected,'action':'review before updating'})
                    counts['errors']+=1
                else:
                    counts['unchanged']+=1
                continue
            # An asserted verified_sale remains pending independent verification.
            db.execute('''INSERT OR IGNORE INTO prices
              (id,source_id,external_key,printing_id,observation_type,amount_minor,
              currency,observed_at,condition_code,proof_url,verification_status,created_at)
              VALUES(?,?,?,?,?,?,?,?,?,?,?,?)''',
              (str(uuid.uuid4()),source,key,target['printing_id'],kind,
               to_minor(amount,currency),currency,observed,
               pick(row,'condition','condition_code'),proof,
               'pending_verification' if kind=='verified_sale' else 'unverified',NOW()))
            if db.execute('SELECT changes()').fetchone()[0]: counts['created']+=1
            else: counts['unchanged']+=1
        except (ValueError,TypeError) as exc:
            review(db,'invalid_price',source,key,{'error':str(exc),'row':row})
            counts['errors']+=1
    db.commit()
    return counts


def parse_html_cards(html: str, series: str, source_url: str) -> list[dict]:
    """Conservative parser of numbered checklist tables; no edition guessed.
    A table must show >=3 named cards with explicit n/total numbers.
    """
    try:
        from bs4 import BeautifulSoup
    except ImportError as exc:
        raise RuntimeError('Installer BeautifulSoup : py -m pip install -r requirements.txt') from exc
    soup=BeautifulSoup(html,'html.parser')
    number_pattern=re.compile(r'\b(\d{1,4}\s*/\s*\d{1,4})\b')
    pair_pattern=re.compile(r"^([\wÀ-ÿ][\wÀ-ÿ\s.’'\-]{1,65}?)\s+(\d{1,4}\s*/\s*\d{1,4})$",re.UNICODE)
    output=[]
    seen=set()
    for table in soup.find_all('table'):
        candidates=[]
        for tr in table.find_all('tr'):
            cells=tr.find_all(['td','th'],recursive=False)
            texts=[c.get_text(' ',strip=True).replace('\xa0',' ') for c in cells]
            if not texts: continue
            for txt in texts:
                m=pair_pattern.fullmatch(txt)
                if m:
                    candidates.append((m.group(1).strip(' :–-'),re.sub(r'\s+','',m.group(2))))
            # Common format: card name cell followed by number cell.
            for a,b in zip(texts,texts[1:]):
                if number_pattern.fullmatch(b.strip()) and re.fullmatch(r"[\wÀ-ÿ][\wÀ-ÿ\s.’'\-]{1,65}",a):
                    candidates.append((a.strip(),re.sub(r'\s+','',b)))
        if len(set(candidates))<3: continue
        for name,num in candidates:
            k=(slugify(name),num)
            if k in seen: continue
            seen.add(k)
            output.append({'source_record_key':f'{slugify(series)}:{num}:{slugify(name)}',
                 'name':name,'set':series,'number':num,'language':'','market':'',
                 'finish':'','edition':'','card_type':'', 'source_url':source_url,
                 'source_note':'Extracted from table; printing variant not established'})
    return output


def parse_html_sets(html: str, source_url: str) -> list[dict]:
    """Parse the Card Series listing, including promo/unreleased categories."""
    from bs4 import BeautifulSoup
    soup=BeautifulSoup(html,'html.parser')
    rows=[]
    for table in soup.find_all('table'):
        heads=[th.get_text(' ',strip=True).lower() for th in table.find_all('th')[:10]]
        if not any('release' in h for h in heads) or not any('name' in h for h in heads):
            continue
        prev=table.find_previous(['h2','h3','h4'])
        heading=prev.get_text(' ',strip=True).lower() if prev else ''
        typ=('promo' if 'promo' in heading else 'certificate' if 'certificate' in heading
             else 'unconfirmed' if 'unconfirmed' in heading else 'main')
        for tr in table.find_all('tr')[1:]:
            cells=tr.find_all(['td','th'],recursive=False)
            if len(cells)<3: continue
            # Wiki series table: Set № | Logo | Name | Icon | Release Date
            name=(cells[2].get_text(' ',strip=True) if len(cells)>=5 else None)
            date=(cells[4].get_text(' ',strip=True) if len(cells)>=5 else None)
            if not name or name.lower() in {'none','name'}: continue
            match=re.search(r'\b(20\d{2})\b',date or '')
            rows.append({'name':name.strip('"“”'),'set_type':typ,
                         'release_year':match.group(1) if match else '',
                         'release_date_text':date or '',
                         'release_status':('unconfirmed' if typ=='unconfirmed' else
                            'unreleased' if 'unreleased' in (date or '').lower() else 'released'),
                         'source_url':source_url})
    return rows


def robots_check(url: str, user_agent: str, timeout: float) -> None:
    p=urllib.parse.urlparse(url)
    robots=f'{p.scheme}://{p.netloc}/robots.txt'
    try:
        req=urllib.request.Request(robots,headers={'User-Agent':user_agent})
        with urllib.request.urlopen(req,timeout=timeout) as r:
            final=urllib.parse.urlparse(r.geturl())
            if final.hostname!=p.hostname: raise RuntimeError('Redirection robots non autorisée')
            body=r.read(500000).decode('utf-8',errors='replace')
    except Exception as exc:
        raise RuntimeError(f'robots.txt inaccessible : arrêt par prudence ({exc})') from exc
    rp=urllib.robotparser.RobotFileParser()
    rp.parse(body.splitlines())
    if not rp.can_fetch(user_agent,url):
        raise RuntimeError('robots.txt interdit cet accès : import réseau annulé')


def wiki_get_page(page, *, agent, timeout, cache_dir):
    api='https://bellasara.wiki.gg/api.php'
    query=urllib.parse.urlencode({'action':'parse','page':page,'prop':'text',
                                  'format':'json','formatversion':'2'})
    url=f'{api}?{query}'
    path=cache_dir / (hashlib.sha256(url.encode()).hexdigest()[:20]+'.html')
    if path.exists(): return path.read_text(encoding='utf-8')
    robots_check(url,agent,timeout)
    req=urllib.request.Request(url,headers={'User-Agent':agent,
                                            'Accept':'application/json'})
    try:
        with urllib.request.urlopen(req,timeout=timeout) as r:
            if urllib.parse.urlparse(r.geturl()).hostname!='bellasara.wiki.gg':
                raise RuntimeError('Redirection hors domaine non autorisée')
            obj=json.load(r)
    except urllib.error.HTTPError as exc:
        raise RuntimeError(f'Wiki HTTP {exc.code}. Ne pas contourner la restriction ; utiliser un export autorisé.') from exc
    if 'error' in obj: raise RuntimeError('Wiki API : '+str(obj['error']))
    html=obj.get('parse',{}).get('text')
    if isinstance(html,dict):html=html.get('*')
    if not isinstance(html,str): raise RuntimeError('API sans HTML exploitable')
    cache_dir.mkdir(parents=True,exist_ok=True)
    path.write_text(html,encoding='utf-8')
    return html


def run_wiki(db,args):
    if not args.agree_terms:
        raise ValueError('Pour l’accès réseau, fournir --agree-terms après vérification de la licence et des conditions')
    if not args.contact or '@' not in args.contact and not args.contact.startswith('https://'):
        raise ValueError('Fournir --contact mail@exemple.fr ou URL HTTPS pour identifier le robot')
    agent=f'BellaSaraCollectorETL/0.2 (research importer; contact: {args.contact})'
    register_source(db,'wiki-api')
    pages=args.pages or [r['name'] for r in db.execute('''SELECT name FROM sets
        WHERE set_type='main' AND release_status='released' ORDER BY release_year,name''')]
    if not pages: raise ValueError('D’abord exécuter init puis seed, ou fournir --pages')
    pages=pages[:args.max_pages]
    total={'pages':0,'cards':0,'sets':0,'errors':0}
    for n,page in enumerate(pages,1):
        try:
            html=wiki_get_page(page,agent=agent,timeout=args.timeout,
                              cache_dir=Path(args.cache_dir))
            url='https://bellasara.wiki.gg/wiki/'+urllib.parse.quote(page.replace(' ','_'))
            if page.lower().replace('_',' ')=='card series':
                rows=parse_html_sets(html,url)
                c=ingest_sets(db,'wiki-api',rows)
                total['sets']+=c['imported']
                print(f'[{n}/{len(pages)}] {page}: {len(rows)} séries')
            else:
                rows=parse_html_cards(html,page,url)
                c=ingest_cards(db,'wiki-api',rows)
                total['cards']+=c['created']+c['linked']
                print(f'[{n}/{len(pages)}] {page}: {len(rows)} lignes, {c}')
                if not rows:
                    review(db,'wiki_no_checklist_parsed','wiki-api',page,
                           {'source_url':url,'action':'Inspecter HTML ou demander dump/export'},None)
                    db.commit()
            total['pages']+=1
        except Exception as exc:
            total['errors']+=1
            print(f'[{n}/{len(pages)}] {page}: ERREUR {exc}',file=sys.stderr)
            # If blocked/robots cannot be checked, stop (do not attempt other endpoints).
            if any(v in str(exc).lower() for v in ('robots','http 403','http 429','http 401')):
                print('Arrêt du réseau : utiliser un export ou des fichiers HTML autorisés.',file=sys.stderr)
                break
        if n<len(pages): time.sleep(max(2.0,args.delay))
    print(json.dumps(total,ensure_ascii=False,indent=2))


def export_csv(db,query,path):
    cur=db.execute(query)
    with path.open('w',encoding='utf-8-sig',newline='') as f:
        out=csv.writer(f)
        out.writerow([c[0] for c in cur.description])
        out.writerows(cur.fetchall())


def do_export(db,path):
    path.mkdir(parents=True,exist_ok=True)
    export_csv(db,'''SELECT s.slug AS set_slug,s.name AS set_name,s.set_type,s.release_year,
       s.release_date_text,s.release_status FROM sets s ORDER BY s.release_year,s.slug''',path/'sets.csv')
    export_csv(db,'''SELECT p.id AS printing_id,s.name AS series,p.display_name AS card_name,
        p.number_raw,p.language_code,p.market_code,p.finish_code,p.card_type_code,
        p.edition_label,p.publisher,p.variant_signature,p.verification_status,
        GROUP_CONCAT(DISTINCT l.source_id) AS sources
        FROM printings p JOIN sets s ON s.id=p.set_id
        LEFT JOIN source_links l ON l.printing_id=p.id
        GROUP BY p.id ORDER BY s.name,p.number_raw,p.display_name''',path/'printings.csv')
    export_csv(db,'''SELECT r.kind,r.source_id,r.external_key,r.related_printing_id,
        r.details_json,r.status,r.created_at FROM reviews r
        ORDER BY CASE WHEN r.kind='missing_variant_identifiers' THEN 2 ELSE 1 END,r.created_at''',path/'review_queue.csv')
    from collections import Counter
    grouped=Counter()
    for item in db.execute("SELECT kind,source_id,details_json FROM reviews WHERE status='open'"):
        details=json.loads(item['details_json'])
        missing=','.join(sorted(details.get('missing',[])))
        grouped[(item['kind'],item['source_id'],details.get('set',''),missing)]+=1
    with (path/'review_summary.csv').open('w',encoding='utf-8-sig',newline='') as f:
        out=csv.writer(f)
        out.writerow(['kind','source_id','series','missing_fields','cases'])
        out.writerows([*k,count] for k,count in sorted(grouped.items(),
                               key=lambda item:(-item[1],item[0])))
    export_csv(db,'''SELECT p.printing_id,p.observation_type,p.amount_minor,p.currency,
        p.observed_at,p.condition_code,p.proof_url,p.verification_status,p.source_id
        FROM prices p ORDER BY p.observed_at DESC''',path/'prices.csv')
    print('Exports CSV :',path)


def do_report(db):
    entities={'sources':'sources','sets':'sets','printings':'printings',
              'source_links':'source_links','raw_versions':'source_versions',
              'reviews_open':"reviews WHERE status='open'",'price_observations':'prices'}
    result={k:db.execute(f'SELECT COUNT(*) FROM {t}').fetchone()[0] for k,t in entities.items()}
    result['by_source']=[dict(r) for r in db.execute('''SELECT source_id,
                      COUNT(*) AS source_cards FROM source_links GROUP BY source_id''')]
    result['incomplete_printings']=db.execute('''SELECT COUNT(*) FROM printings
             WHERE language_code IS NULL OR market_code IS NULL OR edition_label IS NULL
             OR number_raw IS NULL OR finish_code='unknown' ''').fetchone()[0]
    result['cross_source_confirmations']=db.execute('''SELECT COUNT(*) FROM (
           SELECT printing_id FROM source_links GROUP BY printing_id
           HAVING COUNT(DISTINCT source_id)>1)''').fetchone()[0]
    print(json.dumps(result,ensure_ascii=False,indent=2))


def main(argv=None):
    ap=argparse.ArgumentParser(description='Bella Sara Collector : import initial V0.2')
    ap.add_argument('--db',type=Path,default=DEFAULT_DB,help='Base SQLite locale (staging)')
    sub=ap.add_subparsers(dest='cmd',required=True)
    sub.add_parser('init',help='Créer la base SQLite vide')
    seed=sub.add_parser('seed',help='Importer 29 séries et 5 entrées documentaires du wiki (pas des variantes vérifiées)')
    seed.add_argument('--dry-run',action='store_true')
    inp=sub.add_parser('import-file',help='Importer export autorisé CSV/TSV/JSON')
    inp.add_argument('file',type=Path)
    inp.add_argument('--source',required=True,help='Identifiant stable de la source, ex. ccgtrader-export')
    inp.add_argument('--kind',required=True,choices=['cards','sets','prices'])
    inp.add_argument('--dry-run',action='store_true')
    html=sub.add_parser('import-html',help='Analyser une page HTML sauvegardée légalement, sans connexion')
    html.add_argument('file',type=Path)
    html.add_argument('--source',required=True)
    html.add_argument('--kind',choices=['cards','sets'],default='cards')
    html.add_argument('--set',dest='series',help='Nom exact de la série pour les cartes')
    html.add_argument('--url',default='',help='URL de provenance')
    html.add_argument('--dry-run',action='store_true')
    wiki=sub.add_parser('wiki',help='Tenter MediaWiki API après accord et vérification de robots.txt')
    wiki.add_argument('--agree-terms',action='store_true')
    wiki.add_argument('--contact',required=True)
    wiki.add_argument('--pages',nargs='*',help='Pages ciblées, ex: "Card Series" "Second Series"')
    wiki.add_argument('--max-pages',type=int,default=5)
    wiki.add_argument('--delay',type=float,default=3.0)
    wiki.add_argument('--timeout',type=float,default=15.0)
    wiki.add_argument('--cache-dir',default=str(HERE/'output'/'cache'))
    wiki.add_argument('--dry-run',action='store_true')
    exp=sub.add_parser('export',help='Exporter sets/cards/reviews/prices en CSV')
    exp.add_argument('--out',type=Path,default=HERE/'output'/'export')
    sub.add_parser('report',help='Afficher la couverture et les cas à vérifier')
    backup=sub.add_parser('backup',help='Sauvegarder la base SQLite de façon cohérente')
    backup.add_argument('--out',type=Path,required=True)
    args=ap.parse_args(argv)
    if getattr(args,'dry_run',False):
        db=sqlite3.connect(':memory:')
        db.row_factory=sqlite3.Row
        if args.db.exists():
            original=sqlite3.connect(args.db)
            original.backup(db)
            original.close()
        db.executescript(DDL)
        print('[SIMULATION] Base copiée en mémoire : aucune modification permanente.')
    else:
        db=connect(args.db)
    try:
        if args.cmd=='init':print('Base créée :',args.db)
        elif args.cmd=='seed':
            print('Séries :',ingest_sets(db,'wiki-seed',read_rows(HERE/'data'/'seed_sets.csv')))
            print('Cartes de référence :',ingest_cards(db,'wiki-seed',read_rows(HERE/'data'/'seed_cards_wiki_excerpt.csv')))
            print('ATTENTION : 5 références documentaires seulement ; variantes physiques inconnues.')
        elif args.cmd=='import-file':
            fn={'cards':ingest_cards,'sets':ingest_sets,'prices':ingest_prices}[args.kind]
            print(json.dumps(fn(db,args.source,read_rows(args.file)),ensure_ascii=False,indent=2))
        elif args.cmd=='import-html':
            if args.kind=='cards' and not args.series:
                ap.error('import-html --kind cards exige --set "Nom série"')
            contents=args.file.read_text(encoding='utf-8-sig')
            rows=(parse_html_cards(contents,args.series,args.url) if args.kind=='cards'
                  else parse_html_sets(contents,args.url))
            fn=ingest_cards if args.kind=='cards' else ingest_sets
            print(f'{len(rows)} lignes extraites;',fn(db,args.source,rows))
        elif args.cmd=='wiki':run_wiki(db,args)
        elif args.cmd=='export':do_export(db,args.out)
        elif args.cmd=='report':do_report(db)
        elif args.cmd=='backup':
            args.out.parent.mkdir(parents=True,exist_ok=True)
            target=sqlite3.connect(args.out)
            db.backup(target)
            target.close()
            print('Sauvegarde créée :',args.out)
    except (OSError,RuntimeError,ValueError,sqlite3.Error) as exc:
        print('Erreur :',exc,file=sys.stderr)
        return 1
    finally:db.close()
    return 0


if __name__=='__main__':
    sys.exit(main())
