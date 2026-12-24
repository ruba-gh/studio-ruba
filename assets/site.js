(() => {
'use strict';
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>[...el.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
const year=$('#year');if(year)year.textContent=new Date().getFullYear();
const nav=$('#navlinks'),menu=$('.menu-btn');
function closeNav(){nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='Menu ☰'}
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close ×':'Menu ☰'});$$('a',nav||document).forEach(a=>a.addEventListener('click',closeNav));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){closeNav();menu.focus()}});
if(!reduced&&'IntersectionObserver' in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.06});$$('.reveal').forEach(e=>io.observe(e))}else $$('.reveal').forEach(e=>e.classList.add('visible'));
const curtain=$('.page-curtain');
let leaving=false;
if(curtain&&!reduced){try{if(sessionStorage.getItem('ruba-transition')==='1'){sessionStorage.removeItem('ruba-transition');curtain.classList.add('enter');setTimeout(()=>curtain.classList.remove('enter'),560)}}catch{}
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||a.target||a.hasAttribute('download'))return;
const url=new URL(a.href,location.href);if(url.origin!==location.origin||!url.pathname.endsWith('.html')||url.pathname===location.pathname&&url.search===location.search)return;
if(leaving){e.preventDefault();return}e.preventDefault();leaving=true;curtain.classList.add('leave');try{sessionStorage.setItem('ruba-transition','1')}catch{}setTimeout(()=>location.assign(url.href),380)});
addEventListener('pageshow',e=>{if(e.persisted){leaving=false;curtain.classList.remove('leave','enter');try{sessionStorage.removeItem('ruba-transition')}catch{}}})}
const visual=$('.hero-visual');if(visual&&!reduced){visual.addEventListener('pointermove',e=>{const r=visual.getBoundingClientRect();visual.style.setProperty('--mx',((e.clientX-r.left-r.width/2)*.065)+'px');visual.style.setProperty('--my',((e.clientY-r.top-r.height/2)*.065)+'px')});visual.addEventListener('pointerleave',()=>{visual.style.setProperty('--mx','0px');visual.style.setProperty('--my','0px')})}

if(!reduced&&matchMedia('(pointer:fine)').matches){
 for(const card of $$('.reel-card,.project')){
  const art=$('.project-art',card),bubble=$('.view-bubble',card);
  if(!art||!bubble)continue;
  art.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();card.style.setProperty('--view-x',Math.max(36,Math.min(r.width-36,e.clientX-r.left))+'px');card.style.setProperty('--view-y',Math.max(36,Math.min(art.offsetHeight-36,e.clientY-r.top))+'px');card.classList.add('art-hover')});
  art.addEventListener('pointerleave',()=>card.classList.remove('art-hover'));
 }
}
$$('.filter').forEach(b=>b.addEventListener('click',()=>{$$('.filter').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$$('.project').forEach(p=>{p.hidden=b.dataset.filter!=='all'&&p.dataset.type!==b.dataset.filter;if(!p.hidden)p.classList.add('visible')});schedule()}));
$$('.service').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('.service').forEach(x=>{if(x!==d)x.open=false});schedule()}));
$$('.faq-list details').forEach(d=>d.addEventListener('toggle',schedule));
const feature=$('.featured'),stage=$('#feature-stage'),slides=$$('.feature-slide'),dots=$$('.feature-dot');
let active=0, touchStart=null, dragClick=false;
function show(n){if(!slides.length)return;n=(n+slides.length)%slides.length;active=n;slides.forEach((s,i)=>{s.hidden=i!==n;s.classList.toggle('active',i===n)});dots.forEach((d,i)=>d.setAttribute('aria-current',String(i===n)));$('#feature-count').textContent=String(n+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0')+' PROJECTS';$('#feature-progress').style.width=((n+1)/slides.length*100)+'%'}
function go(n){show(n)}
if(stage&&slides.length){show(0);$('#feature-prev')?.addEventListener('click',()=>go(active-1));$('#feature-next')?.addEventListener('click',()=>go(active+1));dots.forEach(d=>d.addEventListener('click',()=>go(Number(d.dataset.go))));stage.addEventListener('pointerdown',e=>{touchStart={x:e.clientX,y:e.clientY};dragClick=false});stage.addEventListener('pointerup',e=>{if(!touchStart)return;const dx=e.clientX-touchStart.x,dy=e.clientY-touchStart.y;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)){dragClick=true;go(active+(dx<0?1:-1))}touchStart=null});stage.addEventListener('pointercancel',()=>touchStart=null);stage.addEventListener('click',e=>{if(dragClick){e.preventDefault();e.stopPropagation();dragClick=false}},true);stage.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(active+(e.key==='ArrowRight'?1:-1))}});stage.tabIndex=0}
const progress=$('.progress'),float=$('.floating-contact'),reel=$('.showreel'),banner=$('.archive-banner');let ticking=false;
function schedule(){if(!ticking){ticking=true;requestAnimationFrame(update)}}
function update(){ticking=false;const h=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.transform='scaleX('+(h>0?Math.min(1,Math.max(0,scrollY/h)):0)+')';if(float){const footer=$('.footer');const contact=$('#contact');const nearFooter=footer&&footer.getBoundingClientRect().top<innerHeight+50;const nearContact=contact&&contact.getBoundingClientRect().top<innerHeight&&contact.getBoundingClientRect().bottom>0;const visible=scrollY>350&&!location.pathname.endsWith('contact.html')&&!nearFooter&&!nearContact;float.classList.toggle('show',visible);float.classList.toggle('footer-near',!!nearFooter);float.tabIndex=visible?0:-1;float.setAttribute('aria-hidden',String(!visible))}if(!reduced){
if(reel&&innerWidth>800){const r=reel.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){const phase=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight+r.height)));reel.style.setProperty('--reel-x',(phase*44)+'px');reel.style.setProperty('--reel-y',((1-phase)*54)+'px')}}
if(feature&&innerWidth>800){const r=feature.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){const phase=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight+r.height)));feature.style.setProperty('--feature-scale',String(1.012+phase*.027))}}
if(banner){const r=banner.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)banner.style.setProperty('--ring',((r.top-innerHeight/2)*.12)+'px')}

}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);schedule();
const reviews=(Array.isArray(window.STUDIO_REVIEWS)?window.STUDIO_REVIEWS:[]).filter(r=>typeof r.quote==='string'&&r.quote.trim()&&typeof r.name==='string'&&r.name.trim());
const rp=$('#review-panel'),rn=$('#review-navigation');let reviewIndex=0,reviewTouch=null;
function renderReview(n){if(!rp||!reviews.length)return;reviewIndex=(n+reviews.length)%reviews.length;const item=reviews[reviewIndex],quote=document.createElement('blockquote'),who=document.createElement('div'),meta=document.createElement('span'),mark=document.createElement('div'),top=document.createElement('div');mark.className='review-mark';mark.setAttribute('aria-hidden','true');mark.textContent='“';quote.textContent=item.quote;top.append(mark,quote);who.className='review-person';who.textContent=item.name;meta.textContent=item.project||'Studio Ruba client';who.append(meta);rp.replaceChildren(top,who);rp.classList.remove('change');void rp.offsetWidth;rp.classList.add('change');$('#review-count').textContent=String(reviewIndex+1).padStart(2,'0')+' / '+String(reviews.length).padStart(2,'0');rn.hidden=reviews.length<2}
if(rp&&reviews.length){renderReview(0);$('#review-prev')?.addEventListener('click',()=>renderReview(reviewIndex-1));$('#review-next')?.addEventListener('click',()=>renderReview(reviewIndex+1));rp.addEventListener('pointerdown',e=>reviewTouch=e.clientX);rp.addEventListener('pointerup',e=>{if(reviewTouch!==null&&Math.abs(e.clientX-reviewTouch)>50)renderReview(reviewIndex+(e.clientX<reviewTouch?1:-1));reviewTouch=null})}
const qinputs=$$('[data-quantity]'),estimateTotal=$('#estimate-total'),estimateContact=$('#estimate-contact');
const clampQty=v=>Math.min(999,Math.max(0,Math.floor(Number(v)||0)));
const money=n=>n.toLocaleString('en-SA')+' SAR';
let quantities=[];
function estimateSelection(){return qinputs.map((x,i)=>({name:x.dataset.name,price:Number(x.dataset.price),quantity:clampQty(x.value),index:i})).filter(x=>x.quantity>0)}
function calculate(normalize=false){
 if(!qinputs.length)return;
 quantities=qinputs.map(x=>clampQty(x.value));
 qinputs.forEach((x,i)=>{if(normalize)x.value=quantities[i];const row=x.closest('.estimate-row');$('.row-total',row).textContent=money(quantities[i]*Number(x.dataset.price));const minus=$('[data-step="-1"]',row),plus=$('[data-step="1"]',row);if(minus)minus.disabled=quantities[i]===0;if(plus)plus.disabled=quantities[i]>=999});
 const selected=estimateSelection(),total=selected.reduce((n,x)=>n+x.quantity*x.price,0);
 if(estimateTotal)estimateTotal.textContent=money(total);
 try{sessionStorage.setItem('ruba-estimate-v4',JSON.stringify(quantities))}catch{}
 if(estimateContact){const q=new URLSearchParams({service:'Other'});if(selected.length){q.set('estimate',selected.map(x=>x.quantity+' × '+x.name+' — '+money(x.quantity*x.price)).join('\n')+'\nEstimated subtotal: '+money(total)+' (subject to final quote)');q.set('qty',quantities.join(','))}estimateContact.href='contact.html?'+q}
}
if(qinputs.length){
 try{const fromUrl=new URLSearchParams(location.search).get('qty');const stored=fromUrl?fromUrl.split(','):JSON.parse(sessionStorage.getItem('ruba-estimate-v4')||'[]');if(Array.isArray(stored))qinputs.forEach((x,i)=>x.value=clampQty(stored[i]))}catch{}
 qinputs.forEach(x=>{x.addEventListener('input',()=>calculate());x.addEventListener('change',()=>calculate(true))});
 $$('[data-step]').forEach(b=>b.addEventListener('click',()=>{const x=$('[data-quantity]',b.closest('.estimate-row'));x.value=clampQty(Number(x.value)+Number(b.dataset.step));calculate(true)}));
 const packages=[[0,1,2],[4],[6]];
 $$('.package-choice').forEach(b=>b.addEventListener('click',()=>{const indices=packages[Number(b.dataset.package)]||[];indices.forEach(i=>{qinputs[i].value=Math.max(1,clampQty(qinputs[i].value))});calculate(true);$('#estimate-status').textContent='Package items added. Existing quantities were kept.';$('#estimate').scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'})}));
 $('#reset-estimate')?.addEventListener('click',()=>{qinputs.forEach(x=>x.value=0);calculate(true);$('#estimate-status').textContent='Estimate cleared.'});
 calculate(true);
}
const dialog=$('#copy-dialog'),out=$('#copy-output'),copyStatus=$('#copy-status');let opener=null;
function present(title,description,value,trigger){opener=trigger;$('#copy-title').textContent=title;$('#copy-description').textContent=description;out.value=value;copyStatus.textContent='';dialog.showModal();document.body.style.overflow='hidden'}
$('.close',dialog)?.addEventListener('click',()=>dialog.close());dialog?.addEventListener('close',()=>{document.body.style.overflow='';opener?.focus()});dialog?.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
$('#copy-text')?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(out.value);copyStatus.textContent='Copied to clipboard.'}catch{out.focus();out.select();copyStatus.textContent='Text selected. Use your device’s Copy command.'}});
function validate(form){
 let first=null;
 for(const field of form.querySelectorAll('input[required],select[required],textarea[required]')){
  const isEmpty=!String(field.value).trim(),invalid=isEmpty||!field.validity.valid;
  field.setAttribute('aria-invalid',String(invalid));
  const id=field.getAttribute('aria-describedby'),error=id?document.getElementById(id):null;
  if(error)error.textContent=invalid?(isEmpty?'This field is required.':'Please check the value you entered.'):'';
  if(invalid&&!first)first=field;
 }
 if(first){first.focus();return false}return true;
}
function activateForm(form){
 if(!form)return;form.noValidate=true;
 form.querySelectorAll('button[type="submit"]').forEach(b=>b.disabled=false);
 for(const f of form.querySelectorAll('input[required],select[required],textarea[required]'))f.addEventListener('input',()=>{if(f.getAttribute('aria-invalid')==='true'){let valid=String(f.value).trim()&&f.validity.valid;if(valid){f.setAttribute('aria-invalid','false');const e=document.getElementById(f.getAttribute('aria-describedby'));if(e)e.textContent=''}}});
}
const brief=$('#brief');if(brief){
 activateForm(brief);const params=new URLSearchParams(location.search),service=params.get('service'),idea=params.get('idea'),estimate=params.get('estimate'),qty=params.get('qty');let imported=estimate||'';
 if(service&&Array.from(brief.elements.service.options).some(o=>o.value===service))brief.elements.service.value=service;
 if(idea)brief.elements.idea.value=idea;
 if(imported){const box=$('#estimate-import');box.hidden=false;$('#estimate-import-text').textContent=imported;const edit=$('a',box);if(qty)edit.href='pricing.html?qty='+encodeURIComponent(qty)+'#estimate'}
 brief.addEventListener('submit',e=>{e.preventDefault();if(!validate(brief))return;const d=new FormData(brief);
 present('Review your project brief','Nothing has been sent. Review the details below, then copy the brief and share it directly with Ruba. You can close this window to edit your answers.','Hello Ruba,\n\nMy name is '+d.get('name').trim()+'. I am interested in '+d.get('service')+'.\n\nProject idea:\n'+d.get('idea').trim()+(imported?'\n\nSelected estimate:\n'+imported:'')+'\n\nI would love to discuss the next steps.',e.submitter)})
}
const feedback=$('#feedback-form');if(feedback){activateForm(feedback);feedback.addEventListener('submit',e=>{e.preventDefault();if(!validate(feedback))return;const d=new FormData(feedback);present('Review your feedback','No feedback has been sent. Copy the text and share it with Ruba directly.','Studio Ruba — Client feedback\n\nName: '+d.get('name').trim()+'\nProject: '+d.get('project').trim()+'\n\n'+d.get('feedback').trim()+'\n\nPermission to publish with my name and project: '+(d.has('consent')?'Yes':'No'),e.submitter)})}
})();

