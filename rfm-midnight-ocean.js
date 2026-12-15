/* RhythmFM — Luxury Radio shared footer, navigation state and language layer */
(function(){
 const LINKS = {
  home:'https://www.mygochez.com/',
  live:'https://mygochez.com/live',
  onair:'https://radio.mygochez.com/',
  about:'https://about.mygochez.com/',
  contact:'https://contacto.mygochez.com/'
 };
 const SOCIALS=[
  ['instagram','Instagram','https://www.instagram.com/rfmlatino/'],
  ['facebook','Facebook','https://www.facebook.com/rfmlatino/'],
  ['youtube','YouTube','https://www.youtube.com/@rhythmfmlatino'],
  ['tiktok','TikTok','https://www.Tiktok.com/rfmlatino'],
  ['email','Correo','mailto:Helpdesk@mygochez.com']
 ];
 const LEGAL=[
  ['terms','Términos de uso','https://terms.mygochez.com/'],
  ['privacy','Privacidad','https://privacy.mygochez.com/'],
  ['cookies','Cookies','https://cookies.mygochez.com/'],
  ['copyright','Derechos de autor','https://copyright.mygochez.com/']
 ];
 const I18N={
  es:{explore:'Explora',connect:'Conecta',information:'Información',language:'Idioma',home:'Inicio',live:'Live',onair:'On-Air',about:'Sobre RFM',contact:'Contacto',terms:'Términos de uso',privacy:'Privacidad',cookies:'Cookies',copyright:'Derechos de autor',email:'Correo',footerCopy:'Una radio de myGochez Network International™.',footerTagline:'Hecho para escuchar, descubrir y conectar.'},
  en:{explore:'Explore',connect:'Connect',information:'Information',language:'Language',home:'Home',live:'Live',onair:'On-Air',about:'About RFM',contact:'Contact',terms:'Terms of use',privacy:'Privacy',cookies:'Cookies',copyright:'Copyright',email:'Email',footerCopy:'A radio station by myGochez Network International™.',footerTagline:'Made to listen, discover, and connect.'},
  pt:{explore:'Explore',connect:'Conecte-se',information:'Informações',language:'Idioma',home:'Início',live:'Live',onair:'On-Air',about:'Sobre a RFM',contact:'Contato',terms:'Termos de uso',privacy:'Privacidade',cookies:'Cookies',copyright:'Direitos autorais',email:'E-mail',footerCopy:'Uma rádio da myGochez Network International™.',footerTagline:'Feita para ouvir, descobrir e conectar.'}
 };
 function currentLanguage(){
  return window.rfmGetLanguage?window.rfmGetLanguage():(localStorage.getItem('rfm_lang')||'es');
 }
 function currentSection(){
  const host=location.hostname.toLowerCase(),p=location.pathname.toLowerCase();
  if(host==='radio.mygochez.com')return 'onair';
  if(host==='contacto.mygochez.com')return 'contact';
  if(host==='about.mygochez.com')return 'about';
  if(p==='/live'||p.startsWith('/live/'))return 'live';
  if(p.includes('/tv')||p.includes('live'))return 'live';
  if(p.includes('contact')||p.includes('gracias'))return 'contact';
  if(p.includes('about')||p.includes('terms')||p.includes('privacy')||p.includes('cookies')||p.includes('copyright'))return 'about';
  return 'home';
 }
 function translateFooter(lang){
  const old=document.querySelector('footer');
  if(!old)return;
  const d=I18N[lang]||I18N.es;
  old.querySelectorAll('[data-rfm-footer-key]').forEach(el=>{
   const key=el.dataset.rfmFooterKey;
   if(d[key]!=null)el.textContent=d[key];
  });
  const year=new Date().getFullYear();
  const copy=old.querySelector('[data-rfm-footer-copy]');
  const tagline=old.querySelector('[data-rfm-footer-tagline]');
  if(copy)copy.textContent='© '+year+' RhythmFM Latino™ · '+d.footerCopy;
  if(tagline)tagline.textContent=d.footerTagline;
  old.querySelectorAll('[data-rfm-footer-lang]').forEach(btn=>{
   btn.setAttribute('aria-pressed',String(btn.dataset.rfmFooterLang===lang));
  });
 }
 function addFooter(){
  const old=document.querySelector('footer');
  if(!old)return;
  old.classList.add('rfm-footer');
  old.replaceChildren();
  const inner=document.createElement('div');
  inner.className='rfm-footer-inner';
  old.append(inner);

  const identity=document.createElement('div');
  identity.className='rfm-footer-identity';
  identity.innerHTML='<div class="rfm-footer-emblem-ring"><img class="rfm-footer-watermark" src="assets/rfm-logo.png" alt="Rhythm FM Latino" loading="lazy"></div>';
  inner.append(identity);

  function col(titleKey,items){
   const el=document.createElement('div');el.className='rfm-footer-col';
   const h=document.createElement('h3');h.dataset.rfmFooterKey=titleKey;el.append(h);
   items.forEach(([key,label,url])=>{
    const a=document.createElement('a');a.dataset.rfmFooterKey=key;a.textContent=label;a.href=url;
    if(key==='instagram'||key==='facebook'||key==='youtube'||key==='tiktok'){a.target='_blank';a.rel='noopener noreferrer';}
    el.append(a);
   });
   inner.append(el);return el;
  }
  col('explore',[
   ['home','Inicio',LINKS.home],['live','Live',LINKS.live],['onair','On-Air',LINKS.onair],['about','Sobre RFM',LINKS.about],['contact','Contacto',LINKS.contact]
  ]);
  col('connect',[
   ['instagram','Instagram',SOCIALS[0][2]],['facebook','Facebook',SOCIALS[1][2]],['youtube','YouTube',SOCIALS[2][2]],['tiktok','TikTok',SOCIALS[3][2]],['email','Correo',SOCIALS[4][2]]
  ]);
  col('information',LEGAL);

  const langCol=document.createElement('div');langCol.className='rfm-footer-col';
  const h=document.createElement('h3');h.dataset.rfmFooterKey='language';h.textContent='Idioma';langCol.append(h);
  const controls=document.createElement('div');controls.className='rfm-footer-lang';
  [['es','ES'],['en','EN'],['pt','PT']].forEach(([code,label])=>{
   const b=document.createElement('button');b.type='button';b.textContent=label;
   b.dataset.rfmFooterLang=code;b.setAttribute('aria-pressed',String(currentLanguage()===code));
   b.addEventListener('click',()=>{
    if(window.rfmSaveLanguage)window.rfmSaveLanguage(code);else localStorage.setItem('rfm_lang',code);
    if(window.rfmApplyPageLanguage)window.rfmApplyPageLanguage(code);
    window.dispatchEvent(new CustomEvent('rfm:languagechange',{detail:{lang:code}}));
   });
   controls.append(b);
  });
  langCol.append(controls);
  const meta=document.createElement('div');meta.className='rfm-footer-meta';
  meta.innerHTML='<span data-rfm-footer-copy></span><span data-rfm-footer-tagline></span>';
  langCol.append(meta);inner.append(langCol);

  const emblem=identity.querySelector('.rfm-footer-emblem-ring');
  let lastFooterScroll=window.scrollY,scrollTick=false,ignoreScrollUntil=0;
  window.addEventListener('rfm:languagechange',()=>{
   ignoreScrollUntil=Date.now()+350;
   requestAnimationFrame(()=>{lastFooterScroll=window.scrollY;});
  });
  window.addEventListener('scroll',()=>{
   if(scrollTick)return;
   scrollTick=true;
   requestAnimationFrame(()=>{
    const y=window.scrollY,delta=y-lastFooterScroll,rect=identity.getBoundingClientRect();
    if(Date.now()<ignoreScrollUntil){lastFooterScroll=y;scrollTick=false;return;}
    if(delta < -1)identity.classList.remove('is-visible');
    else if(delta > 1&&rect.top<window.innerHeight*.88&&rect.bottom>window.innerHeight*.12)identity.classList.add('is-visible');
    lastFooterScroll=y;scrollTick=false;
   });
  },{passive:true});

  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   let ticking=false;
   const move=()=>{
    const r=old.getBoundingClientRect();
    const progress=Math.max(-1,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)));
    if(emblem)emblem.style.setProperty('--rfm-parallax',(progress*12).toFixed(1)+'px');
    ticking=false;
   };
   addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(move);ticking=true;}},{passive:true});
   move();
  }
  translateFooter(currentLanguage());
 }
 function applyLang(lang){
  const valid=I18N[lang]?lang:'es';
  document.documentElement.lang=valid;
  if(window.rfmApplyPageLanguage)window.rfmApplyPageLanguage(valid);
  translateFooter(valid);
  document.querySelectorAll('.rfm-main-nav>a').forEach(a=>a.classList.toggle('active',a.dataset.section===currentSection()));
 }
 window.addEventListener('rfm:languagechange',e=>applyLang(e.detail?.lang||currentLanguage()));
 function init(){
  addFooter();
  applyLang(currentLanguage());
  if(document.querySelector('.contact-card'))document.querySelector('.contact-card').remove();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();