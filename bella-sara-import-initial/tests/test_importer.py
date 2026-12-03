"""Tests sans réseau et sans cartes fictives injectées dans la base de production."""
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
import bella_import as bi


def db_new(tmp_path):
    return bi.connect(tmp_path/'test.sqlite3')


def test_seed_real_sets_and_idempotency(tmp_path):
    db=db_new(tmp_path)
    sets=bi.read_rows(bi.HERE/'data'/'seed_sets.csv')
    cards=bi.read_rows(bi.HERE/'data'/'seed_cards_wiki_excerpt.csv')
    assert len(sets)==29
    bi.ingest_sets(db,'wiki-seed',sets)
    assert db.execute('SELECT COUNT(*) FROM sets').fetchone()[0]==29
    bi.ingest_cards(db,'wiki-seed',cards)
    assert db.execute('SELECT COUNT(*) FROM printings').fetchone()[0]==5
    second=bi.ingest_cards(db,'wiki-seed',cards)
    assert second['unchanged']==5 and second['created']==0
    assert db.execute('SELECT COUNT(*) FROM printings').fetchone()[0]==5
    assert db.execute('SELECT COUNT(*) FROM source_versions').fetchone()[0]==34
    db.close()


def test_unknowns_do_not_merge_and_lang_variants_split(tmp_path):
    db=db_new(tmp_path)
    rows=bi.read_rows(bi.HERE/'examples'/'cards_sample.csv')
    a=bi.ingest_cards(db,'test-a',rows)
    assert a['created']==3
    rows_same=[dict(rows[0]),dict(rows[1])]
    rows_same[0]['source_record_key']='OTHER1'
    rows_same[1]['source_record_key']='OTHER2'
    b=bi.ingest_cards(db,'test-b',rows_same)
    assert b['linked']==2
    assert db.execute('SELECT COUNT(*) FROM printings').fetchone()[0]==3
    loose=dict(rows[2],source_record_key='LOOSE_B')
    b=bi.ingest_cards(db,'test-b',[loose])
    assert b['created']==1 and b['linked']==0
    assert db.execute('SELECT COUNT(*) FROM printings').fetchone()[0]==4
    db.close()


def test_source_revision_queued_without_overwrite(tmp_path):
    db=db_new(tmp_path)
    original={'source_record_key':'X1','name':'Bella','set':'Mythology',
              'number':'1/20','language':'en','market':'US',
              'finish':'standard','edition':'US print'}
    bi.ingest_cards(db,'private-export',[original])
    changed=dict(original,name='Different')
    result=bi.ingest_cards(db,'private-export',[changed])
    assert result['pending_change']==1
    assert db.execute('SELECT display_name FROM printings').fetchone()[0]=='Bella'
    assert db.execute('SELECT COUNT(*) FROM source_versions').fetchone()[0]==2
    assert db.execute("SELECT COUNT(*) FROM reviews WHERE kind='source_card_changed'").fetchone()[0]==1
    db.close()


def test_html_parse_conservative():
    html=(bi.HERE/'examples'/'series_extract_sample.html').read_text()
    rows=bi.parse_html_cards(html,'Second Series','https://example.invalid/wiki')
    assert len(rows)==3
    assert rows[0]['number']=='1/97'
    assert all(not r['market'] and not r['edition'] for r in rows)
    assert bi.parse_html_cards('<table><tr><td>Bella</td><td>3/97</td></tr></table>',
                        'Second Series','https://example.invalid')==[]


def test_import_prices_not_sales_from_ask(tmp_path):
    db=db_new(tmp_path)
    cards=[{'source_record_key':'card-1','name':'Bella','set':'First Series','number':'1/97'}]
    bi.ingest_cards(db,'collector',[cards[0]])
    prices=[{'source_record_key':'p1','printing_source':'collector',
             'printing_source_record_key':'card-1', 'observation_type':'asking_price',
             'amount':'6,50','currency':'EUR','observed_at':'2026-11-22'},
            {'source_record_key':'p2','printing_source':'collector',
             'printing_source_record_key':'card-1', 'observation_type':'verified_sale',
             'amount':'9.00','currency':'EUR','observed_at':'2026-11-22'}]
    r=bi.ingest_prices(db,'collector-prices',prices)
    assert r['created']==1 and r['errors']==1
    saved=db.execute('SELECT observation_type,amount_minor,verification_status FROM prices').fetchone()
    assert tuple(saved)==('asking_price',650,'unverified')
    db.close()


def test_csv_semicolon_and_json(tmp_path):
    csv_file=tmp_path/'cards.csv'
    csv_file.write_text('name;set;number\nBella;First Series;1/97\n',encoding='utf-8')
    assert bi.read_rows(csv_file)[0]['name']=='Bella'
    json_file=tmp_path/'cards.json'
    json_file.write_text('{"cards":[{"name":"Sara","set":"First Series"}]}')
    assert bi.read_rows(json_file)[0]['name']=='Sara'
