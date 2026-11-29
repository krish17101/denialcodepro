"""Static HTML audit. Does not claim browser/mobile or live HTTP validation."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import json
import argparse
import re
import hashlib
import os
import sys

parser=argparse.ArgumentParser()
parser.add_argument('--indexing', choices=['preview','production','netlify'], default='preview')
args=parser.parse_args()
if not __debug__:
    sys.exit("Page audits must run with Python assertions enabled.")
if args.indexing == 'netlify':
    # Expected output is independent of the application predicate under test.
    # A production build approved for indexing must not silently pass as a preview.
    e = os.environ
    approved = e.get('DENIALCODEPRO_INDEXING_APPROVED') == 'true'
    production = e.get('CONTEXT') == 'production'
    args.indexing = 'production' if approved and production else 'preview'
    print(json.dumps({'stage':'before Netlify packaging', 'expected':args.indexing,
                      'production_context':production, 'approval_true':approved,
                      'netlify_true':e.get('NETLIFY') == 'true',
                      'preview_server_defined':'NETLIFY_PREVIEW_SERVER' in e,
                      'vercel_env_defined':'VERCEL_ENV' in e,
                      'vercel_target_defined':'VERCEL_TARGET_ENV' in e}), flush=True)

root=Path(__file__).resolve().parents[1]
base=root/'.next/server/app'
class Page(HTMLParser):
    def __init__(self):
        super().__init__();self.ids=[];self.links=[];self.h1=0;self.main=0;self.canonical=None;self.robots=[];self.title=False;self.in_title=False;self.title_text="";self.description=None
    def handle_starttag(self,tag,attrs):
        d=dict(attrs)
        if d.get('id'):self.ids.append(d['id'])
        if tag=='a' and d.get('href'):self.links.append(d['href'])
        if tag=='h1':self.h1+=1
        if tag=='main':self.main+=1
        if tag=='title':self.title=True;self.in_title=True
        if tag=='meta' and d.get('name')=='description':self.description=d.get('content','')
        if tag=='link' and d.get('rel')=='canonical':self.canonical=d.get('href')
        if tag=='meta' and d.get('name') in ('robots','googlebot'):self.robots.append(d.get('content',''))
    def handle_data(self,data):
        if self.in_title:self.title_text+=data
    def handle_endtag(self,tag):
        if tag=='title':self.in_title=False
pages={('/' if p.relative_to(base).as_posix()=='index.html' else '/'+p.relative_to(base).as_posix()[:-5]):p for p in base.rglob('*.html')}
if '/' not in pages or '/_not-found' not in pages:
    sys.exit('Missing generated homepage or not-found control; cannot audit build.')
# Print all route observations before a failing assertion can end the audit.
for route, file in sorted(pages.items()):
    raw=file.read_bytes()
    page=Page();page.feed(raw.decode('utf-8'))
    print(json.dumps({'route':route,'robots':page.robots,
                      'html_sha256':hashlib.sha256(raw).hexdigest()}),flush=True)
notice=root/'public/third-party-notices.txt'
assert notice.is_file() and notice.stat().st_size > 0, 'missing third-party notice asset'
known=set(pages)|{'/search','/third-party-notices.txt'}
documents = {}
for route, file in pages.items():
    page=Page(); page.feed(file.read_text()); documents[route]=page
checks=0
titles=set()
descriptions=set()
for route,file in sorted(pages.items()):
    p=documents[route]
    assert p.h1==1,(route,'h1',p.h1);assert p.main==1,(route,'main',p.main)
    assert 'main-content' in p.ids,(route,'skip target')
    assert len(p.ids)==len(set(p.ids)),(route,'duplicate IDs')
    tokens={t.strip().lower() for rule in p.robots for t in rule.split(',')}
    assert p.title and p.robots,(route,'missing title/robots')
    if args.indexing=='preview' or route=='/_not-found':
        assert 'noindex' in tokens or 'none' in tokens,(route,'required noindex missing')
    else:
        assert 'index' in tokens and not tokens.intersection({'noindex','none'}),(route,'production indexing blocked')
    if route!='/_not-found':assert p.canonical=='https://denialcodepro.com'+('' if route=='/' else route) or (route=='/' and p.canonical=='https://denialcodepro.com/'),(route,p.canonical)
    if route!='/_not-found':
        assert p.title_text not in titles,(route,'duplicate title');titles.add(p.title_text)
        assert p.title_text.count('DenialCodePro')==1,(route,'site name repeated or absent',p.title_text)
        assert p.description and p.description not in descriptions,(route,'missing or duplicate description');descriptions.add(p.description)
    for href in p.links:
        u=urlsplit(href)
        if u.scheme or u.netloc:continue
        if u.path:assert unquote(u.path) in known,(route,'broken internal target',href)
        if not u.fragment:continue
        if u.path == '/tools/evidence-checklist' and u.fragment.startswith('from='):
            context = re.fullmatch(r'from=([a-z0-9-]+)&finding=([1-9][0-9]?)', u.fragment)
            assert context and route == '/guides/'+context[1],(route,'invalid finding context',href)
            assert 'finding-'+context[2] in p.ids,(route,'unknown finding',href)
        else:
            target = documents[u.path or route]
            assert unquote(u.fragment) in target.ids,(route,'missing anchor',href)
    checks+=1;print('PASS',route,'headings, landmarks, IDs, internal links and metadata')
print(json.dumps({'pages_passed':checks,'failed':0,'scope':'All generated HTML pages. Dynamic search separately covered by server-rendered tests; no live HTTP or browser claims.'}))

robots=(base/'robots.txt.body').read_text()
assert 'Disallow: /search' not in robots,'Search noindex must remain crawlable'
from xml.etree import ElementTree as ET
sitemap=ET.fromstring((base/'sitemap.xml.body').read_text())
urls=[n.text for n in sitemap.findall('{*}url/{*}loc')]
expected={'https://denialcodepro.com'+('' if r=='/' else r) for r in pages if r!='/_not-found'}
assert {u.rstrip('/') for u in urls}==expected,'Sitemap differs from generated public pages'
assert len(urls)==len(set(urls)),'Duplicate sitemap URLs'
print('PASS robots/noindex compatibility and exact sitemap route coverage')
