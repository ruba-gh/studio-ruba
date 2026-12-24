#!/usr/bin/env python3
from pathlib import Path
from urllib.parse import urlsplit
import collections,json
from lxml import html
ROOT=Path(__file__).resolve().parents[1]
pages={p.name:html.parse(str(p)) for p in ROOT.glob('*.html')}
errors=[]
def check(ok,where,message):
 if not ok:errors.append(f'{where}: {message}')
for name,doc in pages.items():
 ids=doc.xpath('//*[@id]/@id')
 check(len(ids)==len(set(ids)),name,'Duplicate IDs')
 check(len(doc.xpath('//h1'))==1,name,'Exactly one H1 required')
 for url in doc.xpath('//a/@href|//img/@src|//script/@src|//link/@href'):
  q=urlsplit(url)
  if q.scheme:continue
  if q.path:
   target=ROOT/q.path;check(target.exists(),name,'Missing asset or route: '+url)
   if q.fragment and q.path in pages:check(q.fragment in pages[q.path].xpath('//*[@id]/@id'),name,'Missing anchor: '+url)
  elif q.fragment:check(q.fragment in ids,name,'Missing anchor: '+url)
 for f in doc.xpath('//input[not(@type="hidden")]|//select|//textarea'):
  check(bool(f.get('aria-label') or f.get('aria-labelledby') or f.xpath('ancestor::label') or doc.xpath('//label[@for=$id]',id=f.get('id',''))),name,'Missing field label')
 for img in doc.xpath('//img'):check(img.get('alt') is not None,name,'Missing image alt attribute')
projects=json.loads((ROOT/'data/projects.json').read_text())
faq=json.loads((ROOT/'data/faqs.json').read_text())
rates=json.loads((ROOT/'data/pricing.json').read_text())
work=pages['work.html'];home=pages['index.html'];pricing=pages['pricing.html'];faqpage=pages['faq.html']
check(len(work.xpath('//div[@class="projects"]/a'))==len(projects),'work','Project mismatch')
check(len(home.xpath('//a[@class="reel-card"]'))==len(projects),'home','Showreel mismatch')
check(len(home.xpath('//article[@data-slide]'))==sum(p['featured'] for p in projects),'home','Featured mismatch')
check(len(faqpage.xpath('//div[contains(@class,"faq-list")]//details'))==len(faq),'FAQ','Question count mismatch')
check([int(x.get('data-price')) for x in pricing.xpath('//input[@data-quantity]')]==[r['price'] for r in rates],'pricing','Rate mismatch')
check([r['price'] for r in rates]==[60,60,60,300,600,40,300,800,30,10],'pricing','Existing rates changed')
for p in projects:check('project-'+p['id']+'.html' in pages,'work','Missing project case page')
print(f'{len(pages)} pages; {len(projects)} projects; {len(faq)} FAQs; {len(rates)} rates; {len(errors)} validation errors')
for error in errors:print(error)
if errors:raise SystemExit(1)
