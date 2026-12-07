/* Rhythm FM — shared navigation and footer enhancement */
(function(){
 const links=[
  ['home','Inicio','Inicio','Início','https://www.mygochez.com/'],
  ['live','Live','Live','Live','https://tv.mygochez.com/'],
  ['onair','On-Air','On-Air','On-Air','https://radio.mygochez.com/'],
  ['contact','Contacto','Contact','Contato','https://contacto.mygochez.com/']
 ];
 const socials=[
  ['Instagram','https://www.instagram.com/rfmlatino/'],
  ['Facebook','https://www.facebook.com/rfmlatino/'],
  ['YouTube','https://www.youtube.com/@rhythmfmlatino'],
  ['TikTok','https://www.Tiktok.com/rfmlatino'],
  ['Correo','mailto:Helpdesk@mygochez.com']
 ];
 function currentSection(){
  const p=location.pathname.toLowerCase();
  if(p.includes('on-air')||p.includes('programacion')||p.includes('estilos'))return 'onair';
  if(p.includes('contact')||p.includes('gracias'))return 'contact';
  if(p.includes('/tv')||p.includes('live'))return 'live';
  if(p.includes('about')||p.includes('terms')||p.includes('privacy')||p.includes('cookies')||p.includes('copyright'))return 'about';
  return 'home';
 }
 function addFooter(){
  const old=document.querySelector('footer'); if(!old)return;
  old.classList.add('rfm-footer');
  old.replaceChildren();
  let inner=old.querySelector('.rfm-footer-inner');
  if(!inner){inner=document.createElement('div');inner.className='rfm-footer-inner';old.prepend(inner);}
  const existingLang=document.querySelector('.rfm-lang');
  if(existingLang)existingLang.remove();
  const section=currentSection();
  const legal=[['Términos de uso','https://terms.mygochez.com/'],['Privacidad','https://privacy.mygochez.com/'],['Cookies','https://cookies.mygochez.com/'],['Derechos de autor','https://copyright.mygochez.com/']];
  inner.innerHTML='';
  const identity=document.createElement('div');identity.className='rfm-footer-identity';
  identity.innerHTML='<div class="rfm-footer-emblem-ring"><img class="rfm-footer-watermark" src="assets/rfm-logo.png" alt="Rhythm FM Latino" loading="lazy"></div>';
  inner.append(identity);
  if('IntersectionObserver' in window){let lastFooterScroll=window.scrollY;let footerScrollTick=false;const footerObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting&&window.scrollY>=lastFooterScroll)identity.classList.add('is-visible');else if(!entry.isIntersecting)identity.classList.remove('is-visible');});},{threshold:.08,rootMargin:'-12% 0px -18% 0px'});footerObserver.observe(identity);window.addEventListener('scroll',()=>{if(footerScrollTick)return;footerScrollTick=true;requestAnimationFrame(()=>{const y=window.scrollY;const rect=identity.getBoundingClientRect();if(y<lastFooterScroll)identity.classList.remove('is-visible');else if(rect.top<window.innerHeight*.88&&rect.bottom>window.innerHeight*.12)identity.classList.add('is-visible');lastFooterScroll=y;footerScrollTick=false;});},{passive:true});}else{identity.classList.add('is-visible');}
  function col(title,items){const el=document.createElement('div');el.className='rfm-footer-col';const h=document.createElement('h3');h.textContent=title;el.append(h);items.forEach(([label,url])=>{const a=document.createElement('a');a.textContent=label;a.href=url;el.append(a)});inner.append(el);return el;}
  col('Explora',[['Inicio',links[0][4]],['Live',links[1][4]],['On-Air',links[2][4]],['Contacto',links[3][4]],['Sobre nosotros','https://about.mygochez.com/']]);
  col('Conecta',socials);
  const legalCol=col('Información',[...legal]);
  const langCol=document.createElement('div');langCol.className='rfm-footer-col';const h=document.createElement('h3');h.textContent='Idioma / Language / Idioma';langCol.append(h);
  const controls=document.createElement('div');controls.className='rfm-footer-lang';
  const current=(window.rfmGetLanguage?window.rfmGetLanguage():(localStorage.getItem('rfm_lang')||'es'));
  [['es','ES'],['en','EN'],['pt','PT']].forEach(([code,label])=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.setAttribute('aria-pressed',String(current===code));b.addEventListener('click',()=>{localStorage.setItem('rfm_lang',code);if(window.rfmApplyPageLanguage)window.rfmApplyPageLanguage(code);window.dispatchEvent(new CustomEvent('rfm:languagechange',{detail:{lang:code}}));controls.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const labelEl=document.querySelector('.rfm-lang-current');if(labelEl)labelEl.textContent=code==='es'?'Español':code==='en'?'English':'Português';});controls.append(b)});
  langCol.append(controls);const footerMeta=document.createElement('div');footerMeta.className='rfm-footer-meta';footerMeta.innerHTML='<span data-rfm-footer-copy>© '+new Date().getFullYear()+' RhythmFM Latino™ · Una radio de myGochez Network International™.</span><span data-rfm-footer-tagline>Hecho para escuchar, descubrir y conectar.</span>';langCol.append(footerMeta);inner.append(langCol);
  
  const emblem=identity.querySelector('.rfm-emblem');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   let ticking=false;
   const move=()=>{const r=old.getBoundingClientRect();const progress=Math.max(-1,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)));emblem.style.setProperty('--rfm-parallax',(progress*12).toFixed(1)+'px');ticking=false};
   addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(move);ticking=true}},{passive:true});move();
  }
 }
 function applyLang(lang){
  const labels={es:['Inicio','Live','On-Air','Contacto'],en:['Home','Live','On-Air','Contact'],pt:['Início','Live','On-Air','Contato']}[lang]||['Inicio','Live','On-Air','Contacto'];
  const nav=document.querySelector('.rfm-main-nav');
  if(nav)Array.from(nav.querySelectorAll('a')).forEach((a,i)=>{const span=a.querySelector('span:last-child');if(span&&labels[i])span.textContent=labels[i]});
  const footerCopy=document.querySelector('[data-rfm-footer-copy]');
  const footerTagline=document.querySelector('[data-rfm-footer-tagline]');
  const year=new Date().getFullYear();
  const footerText={
   es:['© '+year+' RhythmFM Latino™ · Una radio de myGochez Network International™.','Hecho para escuchar, descubrir y conectar.'],
   en:['© '+year+' RhythmFM Latino™ · A radio station by myGochez Network International™.','Made to listen, discover, and connect.'],
   pt:['© '+year+' RhythmFM Latino™ · Uma rádio da myGochez Network International™.','Feita para ouvir, descobrir e conectar.']
  }[lang]||null;
  if(footerText&&footerCopy&&footerTagline){footerCopy.textContent=footerText[0];footerTagline.textContent=footerText[1];}
 }
 addEventListener('rfm:languagechange',e=>applyLang(e.detail?.lang||'es'));
 function init(){
  const nav=document.querySelector('.rfm-main-nav');
  if(nav){
   nav.innerHTML='';
   links.forEach(([key,es,en,pt,url])=>{const a=document.createElement('a');a.href=url;a.dataset.section=key;a.innerHTML='<span class="rfm-dot" aria-hidden="true"></span><span>'+es+'</span>';if(key===currentSection())a.classList.add('active');nav.append(a)});
  }
  applyLang(window.rfmGetLanguage?window.rfmGetLanguage():(localStorage.getItem('rfm_lang')||'es'));
  if(document.querySelector('.contact-card'))document.querySelector('.contact-card').remove();
  addFooter();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();