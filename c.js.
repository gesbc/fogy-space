(function(){
var g=document.getElementById('gsrc'),f=document.getElementById('fsb'),c=document.getElementById('crt');
if(!g||!f||!c)return;
g.textContent=g.textContent
.replace('var wz=window._wz,bk=30-wz*17,up=9-wz*5;CF=ship.f;','var wz=window._wz,bk=30-wz*17,up=9-wz*5;if(window._cv){bk=-3;up=1}CF=ship.f;')
.replace('drawDart(sc,rl);ctx.globalAlpha=1;','window._cv||drawDart(sc,rl);ctx.globalAlpha=1;')
.replace('(gLand?[]:[[-3,2.2]','(gLand||window._cv?[]:[[-3,2.2]');
var S='<svg viewBox="0 0 448 512" width="100%" height="100%" preserveAspectRatio="none" style="display:block">'
+'<path d="M0 0H448V12L400 22Q224 6 48 22L0 12Z" fill="#0b0d11"/>'
+'<path d="M0 40L30 78L58 438L0 478Z" fill="#12151b"/>'
+'<path d="M448 40L418 78L390 438L448 478Z" fill="#12151b"/>'
+'<path d="M30 78L58 438" stroke="#ff5a1f" stroke-width="2" opacity=".7"/>'
+'<path d="M418 78L390 438" stroke="#ff5a1f" stroke-width="2" opacity=".7"/>'
+'<path d="M48 22L30 78M400 22L418 78" stroke="#1d222b" stroke-width="6"/>'
+'<path d="M0 462L58 438H390L448 462V480H0Z" fill="#0b0d10"/>'
+'<path d="M58 438H390" stroke="#ff5a1f" stroke-width="2"/>'
+'<circle cx="130" cy="458" r="15" fill="#1a0d0a" stroke="#ff5a1f" stroke-width="2"/>'
+'<circle cx="224" cy="460" r="17" fill="#1a0d0a" stroke="#5ec8ff" stroke-width="2"/>'
+'<circle cx="318" cy="458" r="15" fill="#1a0d0a" stroke="#ff5a1f" stroke-width="2"/>'
+'<path d="M130 458L138 449M224 460L224 445M318 458L310 449" stroke="#ff4d4d" stroke-width="2"/>'
+'<rect x="80" y="452" width="22" height="4" fill="#ff5a1f"/><rect x="80" y="460" width="14" height="4" fill="#ff4d4d"/>'
+'<rect x="346" y="452" width="22" height="4" fill="#5ec8ff"/><rect x="354" y="460" width="14" height="4" fill="#ff5a1f"/>'
+'</svg>';
var b=document.createElement('span');
b.textContent='COCKPIT VIEW';
b.style.cssText=f.style.cssText;
f.after(b);
b.onclick=function(){window._cv=!window._cv;c.innerHTML=window._cv?S:''};
})();
