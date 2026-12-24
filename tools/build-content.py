#!/usr/bin/env python3
"""Regenerate static project and FAQ markup from the shared sources. No runtime fetch or framework required."""
from pathlib import Path
import json, re, html
ROOT=Path(__file__).resolve().parents[1]
projects=json.loads((ROOT/'data/projects.json').read_text())
faq=json.loads((ROOT/'data/faqs.json').read_text())
esc=lambda x:html.escape(str(x),quote=True)
def link(url,text,cls='link'):
 return f'<a href="{esc(url)}" class="{cls}">{esc(text)} <span class="arrow" aria-hidden="true">↗</span></a>'
def art(p,bubble=False):
 a=p['art']
 if bubble:
  i=a.rfind('</div>');a=a[:i]+'<span class="view-bubble" aria-hidden="true">View ↗</span>'+a[i:]
 return a
def card(p):
 return f'<a class="project" data-type="{esc(p["type"])}" href="project-{esc(p["id"])}.html" aria-label="View {esc(p["title"])}">{art(p,True)}<div class="project-meta"><div><h3>{esc(p["title"])}</h3><p>{esc(p["category"])}</p><p class="project-description">{esc(p["summary"])}</p></div><span class="arrow" aria-hidden="true">↗</span></div></a>'
def grid():return '<div class="projects">'+''.join(card(p) for p in projects)+'</div>'
def reel():
 def item(p):
  return f'<a class="reel-card" href="project-{esc(p["id"])}.html" aria-label="View {esc(p["title"])}">{art(p)}<span class="view-bubble" aria-hidden="true">View ↗</span><div class="reel-caption"><strong>{esc(p["title"])}</strong><span>{esc(p["category"])}</span></div></a>'
 # One horizontally scrollable strip, all projects accessible by touch, scrollbar and keyboard.
 return '<div class="reel-window" tabindex="0" aria-label="Scroll to explore all projects"><div class="reel-row">'+''.join(item(p) for p in projects[::2])+'</div><div class="reel-row second">'+''.join(item(p) for p in reversed(projects[1::2]))+'</div></div>' 
def featured():
 ps=[p for p in projects if p['featured']];n=len(ps)
 slides=''.join(f'<article class="feature-slide {"active" if i==0 else ""}" data-slide="{i}"><a class="feature-art-link" href="project-{esc(p["id"])}.html" aria-label="View {esc(p["title"])}">{art(p)}</a><div class="feature-copy"><p class="eyebrow">{i+1:02d} / {n:02d} — {esc(p["category"])}</p><h3>{esc(p["title"])}</h3><p>{esc(p["summary"])}</p>{link("project-"+p["id"]+".html","Explore project")}</div></article>' for i,p in enumerate(ps))
 dots=''.join(f'<button class="feature-dot" aria-label="Show {esc(p["title"])}" data-go="{i}" aria-current="{str(i==0).lower()}">{i+1:02d}</button>' for i,p in enumerate(ps))
 return f'<div class="feature-pin"><div class="section-head"><div><p class="eyebrow muted">Selected explorations</p><h2>Ideas in <em>motion.</em></h2></div>{link("work.html","View all projects")}</div><div class="feature-stage" id="feature-stage" aria-roledescription="carousel" aria-label="Selected projects">{slides}</div><div class="feature-progress"><span id="feature-progress"></span></div><div class="feature-controls"><span class="feature-count" id="feature-count" aria-live="polite">01 / {n:02d} PROJECTS</span><div class="feature-dots">{dots}</div><div class="feature-buttons"><button class="round-btn" id="feature-prev" aria-label="Previous project">←</button><button class="round-btn" id="feature-next" aria-label="Next project">→</button></div></div></div>'
def faq_markup(all=False):
 items=faq if all else faq[:6]
 def detail(q):return f'<details><summary>{esc(q["question"])}<span class="plus" aria-hidden="true">+</span></summary><div class="faq-answer">{q["answer"]}</div></details>'
 if not all:return '<div class="faq-list">'+''.join(detail(q) for q in items)+'</div>'
 cats=list(dict.fromkeys(q['category'] for q in items));return '<div class="faq-list faq-grouped">'+''.join(f'<section class="faq-group"><h3>{esc(cat)}</h3>'+''.join(detail(q) for q in items if q['category']==cat)+'</section>' for cat in cats)+'</div>'
def case(p,i):
 n=projects[(i+1)%len(projects)];prev=projects[(i-1)%len(projects)]
 related=[x for x in projects if x['id']!=p['id'] and x['type']==p['type']]
 if len(related)<2:related += [x for x in projects if x['id']!=p['id'] and x not in related]
 related=related[:2]
 # Planned process, no fabricated research or outcome.
 return f'''<main class="route-main" id="main-content">
 <div class="wrap route-intro case-intro"><a class="mini-link" href="work.html">← All projects</a><p class="eyebrow muted">{esc(p['category'])}</p><h1>{esc(p['title'])}</h1><p>{esc(p['summary'])}</p><div class="case-facts"><div><small>Project role</small><strong>{esc(p['role'])}</strong></div><div><small>Project type</small><strong>{esc(p['category'])}</strong></div><div><small>Status</small><strong>Concept / Demo</strong></div></div></div>
 <div class="wrap case-visual" id="final-design-preview">{art(p)}</div>
 <section class="wrap case-content"><article><h2>Project overview</h2><p>{esc(p['summary'])}</p></article><article><h2>Target audience</h2><p>{esc(p['audience'])}</p></article><article><h2>Design challenge</h2><p>{esc(p['challenge'])}</p></article><article><h2>Design decisions</h2><p>{esc(p['direction'])}</p></article></section>
 <section class="section wrap case-process"><div class="section-head"><div><h2>Design process</h2><p class="side-copy">Illustrative process structure, ready for verified project documentation.</p></div></div><div class="process-grid"><article class="process-card"><h3>Discover</h3><p>Define the problem and gather relevant user and business context.</p></article><article class="process-card"><h3>Define</h3><p>Establish the scope and structure of the experience.</p></article><article class="process-card"><h3>Design</h3><p>Explore interface and visual design directions.</p></article><article class="process-card"><h3>Validate</h3><p>Research findings and validation can be added when available.</p></article></div></section>
 <section class="section wrap final-designs"><div class="section-head"><div><h2>Final designs</h2><p class="side-copy">Current illustrative mockup. Additional verified designs can be added here.</p></div></div><a class="link" href="#final-design-preview">View the current mockup <span class="arrow" aria-hidden="true">↑</span></a></section><section class="wrap case-content case-reflection"><article><h2>Outcome &amp; reflection</h2><p>{esc(p['status'])} Future findings and reflections can be documented here.</p></article></section>
 <section class="section wrap"><div class="section-head"><h2>Related projects</h2>{link('work.html','All projects')}</div><div class="projects related-projects">{''.join(card(x) for x in related)}</div></section>
 <div class="wrap case-next">{link('project-'+prev['id']+'.html','Previous: '+prev['title'])}{link('project-'+n['id']+'.html','Next: '+n['title'])}</div></main>'''
def render(s,k,v):
 pattern=r'(<!--START '+re.escape(k)+r'-->)[\s\S]*?(<!--END '+re.escape(k)+r'-->)'
 return re.sub(pattern,lambda m:m[1]+v+m[2],s)
for path in ROOT.glob('*.html'):
 txt=path.read_text()
 for k,v in [('PROJECT_GRID',grid()),('PROJECT_REEL',reel()),('PROJECT_FEATURED',featured()),('FAQ_ALL',faq_markup(True)),('FAQ_SHORT',faq_markup())]:
  txt=render(txt,k,v)
 if path.stem.startswith('project-'):
  p=next(x for x in projects if x['id']==path.stem.removeprefix('project-'));txt=render(txt,'CASE_'+p['id'],case(p,projects.index(p)))
 path.write_text(txt)
