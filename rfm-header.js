(function(){
 const get=()=>window.rfmGetLanguage?window.rfmGetLanguage():(localStorage.getItem('rfm_lang')||'es');
 const sectionFor=()=>{const f=(location.pathname.split('/').pop()||'index.html').toLowerCase();return f==='index.html'||f===''?'home':f==='on-air.html'?'onair':f==='rfm-tv.html'?'tv':f==='contacto.html'||f==='gracias.html'?'contact':f==='about.html'?'about':['programacion.html','estilos.html'].includes(f)?'onair':['terms.html','privacy.html','cookies.html','copyright.html'].includes(f)?'about':null;};
 function updateHeader(lang){
  const labels={es:{home:'Inicio',onair:'On-Air',contact:'Contáctanos',about:'Sobre RFM'},en:{home:'Home',onair:'On-Air',contact:'Contact us',about:'About RFM'},pt:{home:'Início',onair:'On-Air',contact:'Fale conosco',about:'Sobre a RFM'}}[lang]||null;
  if(labels)document.querySelectorAll('.rfm-main-nav [data-rfm-i18n]').forEach(el=>{const k=el.dataset.rfmI18n;if(labels[k])el.textContent=labels[k];});
  document.querySelectorAll('.rfm-lang-current').forEach(el=>el.textContent=lang==='es'?'ES':lang==='en'?'EN':'PT');
  document.querySelectorAll('.rfm-main-nav>a').forEach(a=>a.classList.toggle('active',a.dataset.section===sectionFor()));
 }
 function init(){
  const wrap=document.querySelector('.rfm-lang');if(!wrap||wrap.dataset.rfmDropdownReady==='1')return;
  wrap.dataset.rfmDropdownReady='1';const btn=wrap.querySelector('.rfm-lang-btn');
  updateHeader(get());
  btn?.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const open=wrap.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));});
  document.addEventListener('click',e=>{if(!wrap.contains(e.target)){wrap.classList.remove('open');btn?.setAttribute('aria-expanded','false');}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){wrap.classList.remove('open');btn?.setAttribute('aria-expanded','false');btn?.focus();}});
  wrap.querySelectorAll('[data-rfm-lang]').forEach(b=>b.addEventListener('click',()=>{
   const lang=b.dataset.rfmLang;localStorage.setItem('rfm_lang',lang);updateHeader(lang);
   if(window.rfmApplyPageLanguage)window.rfmApplyPageLanguage(lang);
   window.dispatchEvent(new CustomEvent('rfm:languagechange',{detail:{lang}}));
   wrap.classList.remove('open');btn?.setAttribute('aria-expanded','false');
  }));
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();