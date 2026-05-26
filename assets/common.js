// MOBA 数值方法论 · 通用脚本
// 1. 阅读进度条
// 2. 回到顶部按钮（>800px 出现）

(function(){
  // 进度条
  const bar = document.createElement('div');
  bar.style.cssText='position:fixed;top:0;left:0;height:2px;background:#ffb648;width:0;z-index:100;transition:width .1s';
  document.body.appendChild(bar);
  window.addEventListener('scroll', ()=>{
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    bar.style.width = pct + '%';
  });

  // 回到顶部
  const btn = document.createElement('button');
  btn.textContent = '↑';
  btn.style.cssText='position:fixed;right:24px;bottom:24px;width:42px;height:42px;border-radius:50%;'+
    'background:#ffb648;color:#1a1a1a;border:none;font-size:18px;font-weight:700;cursor:pointer;'+
    'box-shadow:0 6px 20px rgba(0,0,0,.4);opacity:0;transition:.2s;pointer-events:none;z-index:100';
  btn.onclick = ()=>window.scrollTo({top:0,behavior:'smooth'});
  document.body.appendChild(btn);
  window.addEventListener('scroll', ()=>{
    if (window.scrollY > 600){ btn.style.opacity='1'; btn.style.pointerEvents='auto'; }
    else { btn.style.opacity='0'; btn.style.pointerEvents='none'; }
  });
})();
