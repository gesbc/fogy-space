(function(){
var g=document.getElementById('gsrc'),f=document.getElementById('fsb'),c=document.getElementById('crt');
if(!g||!f||!c)return;
g.textContent=g.textContent
.replace('var wz=window._wz,bk=30-wz*17,up=9-wz*5;CF=ship.f;','var wz=window._wz,bk=30-wz*17,up=9-wz*5;if(window._cv){bk=-3;up=1}CF=ship.f;')
.replace('drawDart(sc,rl);ctx.globalAlpha=1;','window._cv||drawDart(sc,rl);ctx.globalAlpha=1;')
.replace('(gLand?[]:[[-3,2.2]','(gLand||window._cv?[]:[[-3,2.2]');
function seat(x,y,w,h){
var r=w*.22;
return '<ellipse cx="'+(x+w/2)+'" cy="'+(y+h+2)+'" rx="'+(w*.55)+'" ry="'+(h*.07)+'" fill="#8d96a6" opacity=".35"/>'
+'<rect x="'+x+'" y="'+(y+h*.22)+'" width="'+w+'" height="'+(h*.78)+'" rx="'+r+'" fill="url(#cs)" stroke="#cfd4dc" stroke-width="1"/>'
+'<rect x="'+(x+w*.2)+'" y="'+y+'" width="'+(w*.6)+'" height="'+(h*.3)+'" rx="'+(r*.8)+'" fill="url(#cs)" stroke="#cfd4dc" stroke-width="1"/>'
+'<path d="M'+(x+w*.5)+' '+(y+h*.34)+'V'+(y+h*.92)+'" stroke="#dfe3e9" stroke-width="1"/>'
+'<rect x="'+(x+w*.1)+'" y="'+(y+h*.7)+'" width="'+(w*.8)+'" height="2" fill="#5ec8ff" opacity=".5"/>';
}
var S='<svg viewBox="0 0 448 512" width="100%" height="100%" preserveAspectRatio="none" style="display:block">'
+'<defs>'
+'<linearGradient id="cl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfd4dc"/><stop offset="1" stop-color="#f4f6f9"/></linearGradient>'
+'<linearGradient id="cr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#cfd4dc"/><stop offset="1" stop-color="#f4f6f9"/></linearGradient>'
+'<linearGradient id="cc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dde1e8"/><stop offset="1" stop-color="#f8f9fb"/></linearGradient>'
+'<linearGradient id="cf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fafbfc"/><stop offset="1" stop-color="#d9dde4"/></linearGradient>'
+'<linearGradient id="cs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e2e6ec"/></linearGradient>'
+'</defs>'
// ceiling, walls, floor
+'<path d="M0 0H448L396 70H52Z" fill="url(#cc)"/>'
+'<path d="M0 0L52 70V350L0 512Z" fill="url(#cl)"/>'
+'<path d="M448 0L396 70V350L448 512Z" fill="url(#cr)"/>'
+'<path d="M0 512L52 350H396L448 512Z" fill="url(#cf)"/>'
// marble veins
+'<g fill="none" stroke="#8f98a8" stroke-linecap="round" opacity=".38">'
+'<path d="M2 110Q18 150 12 210T28 330" stroke-width=".9"/>'
+'<path d="M0 300Q22 340 14 400T24 480" stroke-width=".7"/>'
+'<path d="M446 90Q430 140 438 200T420 320" stroke-width=".9"/>'
+'<path d="M448 330Q428 380 436 430T426 500" stroke-width=".7"/>'
+'<path d="M90 8Q130 30 190 22T330 40" stroke-width=".7"/>'
+'<path d="M60 380Q130 400 180 450T230 510" stroke-width=".8"/>'
+'<path d="M390 372Q320 400 280 440T230 500" stroke-width=".8"/>'
+'<path d="M120 360Q150 372 170 366" stroke-width=".6"/>'
+'<path d="M300 362Q330 372 350 366" stroke-width=".6"/>'
+'</g>'
// ceiling light panel
+'<path d="M130 14H318L292 52H156Z" fill="#fff" stroke="#5ec8ff" stroke-width="1.5" opacity=".95"/>'
+'<path d="M64 6L104 44M384 6L344 44" stroke="#5ec8ff" stroke-width="1" opacity=".5"/>'
// accent lines where walls meet floor
+'<path d="M0 512L52 350M448 512L396 350" stroke="#5ec8ff" stroke-width="2" opacity=".7"/>'
// aisle light strips
+'<path d="M200 352L150 512M248 352L298 512" stroke="#5ec8ff" stroke-width="1.5" opacity=".55"/>'
// far seats first, near seats last
+seat(150,360,40,52)+seat(258,360,40,52)
+seat(92,382,58,76)+seat(298,382,58,76)
+seat(14,420,92,92)+seat(342,420,92,92)
// window frame and sill
+'<rect x="52" y="70" width="344" height="280" fill="none" stroke="#c4c9d3" stroke-width="5"/>'
+'<rect x="52" y="70" width="344" height="280" fill="none" stroke="#ffffff" stroke-width="1.5"/>'
+'<path d="M52 350H396V358H52Z" fill="#f6f7f9"/>'
+'<path d="M80 100L150 100L100 320L80 320Z" fill="#fff" opacity=".05"/>'
+'</svg>';
var b=document.createElement('span');
b.textContent='COCKPIT VIEW';
b.style.cssText=f.style.cssText;
f.after(b);
b.onclick=function(){window._cv=!window._cv;c.innerHTML=window._cv?S:''};
})();
