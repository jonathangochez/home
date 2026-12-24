(() => {
  if (window.__rfmSnowfallLoaded) return;
  window.__rfmSnowfallLoaded = true;
  const style = document.createElement("style");
  style.textContent = "#rfm-snowfall-canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:900;opacity:.78}@media(max-width:600px){#rfm-snowfall-canvas{opacity:.62}}@media(prefers-reduced-motion:reduce){#rfm-snowfall-canvas{opacity:.35}}";
  document.head.appendChild(style);
  const canvas = document.createElement("canvas");
  canvas.id = "rfm-snowfall-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const flakes = [];
  let width = 0, height = 0, raf = 0;
  function makeFlake(initial = false) {
    return {x:Math.random()*width,y:initial?Math.random()*height:-10,size:1+Math.random()*3.1,speed:.45+Math.random()*1.25,drift:(Math.random()-.5)*.55,phase:Math.random()*Math.PI*2,opacity:.28+Math.random()*.58};
  }
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = Math.round(width*dpr); canvas.height = Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const count = Math.max(24,Math.min(90,Math.round(width/17)));
    flakes.length = 0;
    for(let i=0;i<count;i++) flakes.push(makeFlake(true));
  }
  function draw() {
    ctx.clearRect(0,0,width,height);
    for(const f of flakes) {
      ctx.beginPath(); ctx.fillStyle = `rgba(255,255,255,${f.opacity})`;
      ctx.shadowColor = "rgba(220,240,255,.45)"; ctx.shadowBlur = f.size*2;
      ctx.arc(f.x,f.y,f.size,0,Math.PI*2); ctx.fill(); ctx.shadowBlur = 0;
      if(!reducedMotion) {
        f.y += f.speed; f.x += f.drift + Math.sin(f.phase += .012)*.22;
        if(f.y > height+8) Object.assign(f,makeFlake());
        if(f.x < -8) f.x = width+8; if(f.x > width+8) f.x = -8;
      }
    }
    if(!reducedMotion) raf = requestAnimationFrame(draw);
  }
  resize(); draw();
  window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",()=>{if(document.hidden) cancelAnimationFrame(raf); else if(!reducedMotion) draw();});
})();