(function(){
  const COOKIE = 'rfm_lang';
  function cookieLanguage(){
    const match = document.cookie.match(/(?:^|;\s*)rfm_lang=(es|en|pt)(?:;|$)/);
    return match ? match[1] : null;
  }
  const get = () => cookieLanguage() || localStorage.getItem(COOKIE) || 'es';
  function save(lang){
    if(!['es','en','pt'].includes(lang)) return;
    try { localStorage.setItem(COOKIE, lang); } catch(e) {}
    try { document.cookie = COOKIE + '=' + lang + '; Path=/; Domain=.mygochez.com; Max-Age=31536000; SameSite=Lax; Secure'; } catch(e) {}
  }
  window.rfmSaveLanguage = save;
  const sectionFor = () => {
    const host = location.hostname.toLowerCase();
    const path = location.pathname.toLowerCase();
    if(host === 'radio.mygochez.com') return 'onair';
    if(host === 'contacto.mygochez.com') return 'contact';
    if(host === 'about.mygochez.com') return 'about';
    if(path === '/live' || path.startsWith('/live/')) return 'live';
    if(path.includes('/tv') || path.includes('live')) return 'live';
    if(path.includes('contact') || path.includes('gracias')) return 'contact';
    if(path.includes('about') || path.includes('terms') || path.includes('privacy') || path.includes('cookies') || path.includes('copyright')) return 'about';
    return 'home';
  };
  const NAV = {
    es:{home:'Inicio',live:'Live',onair:'On-Air',contact:'Contacto'},
    en:{home:'Home',live:'Live',onair:'On-Air',contact:'Contact'},
    pt:{home:'Início',live:'Live',onair:'On-Air',contact:'Contato'}
  };
  const NAV_URLS = {
    home:'https://www.mygochez.com/',
    live:'https://mygochez.com/live',
    onair:'https://radio.mygochez.com/',
    contact:'https://contacto.mygochez.com/'
  };
  function updateHeader(lang){
    const labels = NAV[lang] || NAV.es;
    document.querySelectorAll('.rfm-main-nav [data-rfm-nav]').forEach(el => {
      const key = el.dataset.rfmNav;
      if(labels[key]) { const label = el.querySelector('span'); if(label) label.textContent = labels[key]; else el.textContent = labels[key]; }
      if(NAV_URLS[key]) el.setAttribute('href', NAV_URLS[key]);
    });
    document.querySelectorAll('.rfm-lang-current').forEach(el => el.textContent = lang==='es'?'ES':lang==='en'?'EN':'PT');
    document.querySelectorAll('.rfm-main-nav>a').forEach(a => a.classList.toggle('active', a.dataset.section === sectionFor()));
  }
  function init(){
    const wrap = document.querySelector('.rfm-lang');
    if(!wrap || wrap.dataset.rfmDropdownReady === '1') return;
    wrap.dataset.rfmDropdownReady = '1';
    const btn = wrap.querySelector('.rfm-lang-btn');
    updateHeader(get());
    btn?.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      const open = wrap.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', e => {
      if(!wrap.contains(e.target)){
        wrap.classList.remove('open');
        btn?.setAttribute('aria-expanded','false');
      }
    });
    document.addEventListener('keydown', e => {
      if(e.key === 'Escape'){
        wrap.classList.remove('open');
        btn?.setAttribute('aria-expanded','false');
        btn?.focus();
      }
    });
    wrap.querySelectorAll('[data-rfm-lang]').forEach(b => b.addEventListener('click', () => {
      const lang = b.dataset.rfmLang;
      save(lang);
      updateHeader(lang);
      if(window.rfmApplyPageLanguage) window.rfmApplyPageLanguage(lang);
      window.dispatchEvent(new CustomEvent('rfm:languagechange',{detail:{lang}}));
      wrap.classList.remove('open');
      btn?.setAttribute('aria-expanded','false');
    }));
  }
  window.addEventListener('rfm:languagechange', e => updateHeader(e.detail?.lang || get()));
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();