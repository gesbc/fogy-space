(function(){
var g=document.getElementById('gsrc'),f=document.getElementById('fsb'),c=document.getElementById('crt');
if(!g||!f||!c)return;
g.textContent=g.textContent
.replace('var wz=window._wz,bk=30-wz*17,up=9-wz*5;CF=ship.f;','var wz=window._wz,bk=30-wz*17,up=9-wz*5;if(window._cv){bk=-3;up=1}CF=ship.f;')
.replace('drawDart(sc,rl);ctx.globalAlpha=1;','window._cv||drawDart(sc,rl);ctx.globalAlpha=1;')
.replace('(gLand?[]:[[-3,2.2]','(gLand||window._cv?[]:[[-3,2.2]');
function seat(x,y,w,h){
var r=w*.24;
return '<ellipse cx="'+(x+w/2)+'" cy="'+(y+h+2)+'" rx="'+(w*.58)+'" ry="'+(h*.06)+'" fill="#8d96a6" opacity=".35"/>'
+'<rect x="'+x+'" y="'+(y+h*.25)+'" width="'+w+'" height="'+(h*.75)+'" rx="'+r+'" fill="url(#cs)" stroke="#c4c9d3" stroke-width="1.2"/>'
+'<rect x="'+(x+w*.16)+'" y="'+y+'" width="'+(w*.68)+'" height="'+(h*.34)+'" rx="'+(r*.8)+'" fill="url(#cs)" stroke="#c4c9d3" stroke-width="1.2"/>'
+'<rect x="'+(x+w*.1)+'" y="'+(y+h*.72)+'" width="'+(w*.8)+'" height="2" fill="#5ec8ff" opacity=".6"/>';
}
var S='<svg viewBox="0 0 448 512" width="100%" height="100%" preserveAspectRatio="none" style="display:block">'
+'<defs>'
+'<radialGradient id="cw" cx=".5" cy=".45" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cdd3dc"/></radialGradient>'
+'<linearGradient id="cf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset="1" stop-color="#d3d8e0"/></linearGradient>'
+'<linearGradient id="cs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e0e4ea"/></linearGradient>'
+'<linearGradient id="cp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e3e7ed"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#e3e7ed"/></linearGradient>'
+'</defs>'
// white marble room with a big round window opening in the middle
+'<path fill-rule="evenodd" d="M0 0H448V512H0Z M89 225a135 110 0 1 0 270 0a135 110 0 1 0 -270 0Z" fill="url(#cw)"/>'
// marble veins
+'<g fill="none" stroke="#8f98a8" stroke-linecap="round" opacity=".35">'
+'<path d="M4 120Q22 170 14 230T30 330" stroke-width=".9"/>'
+'<path d="M444 110Q426 170 436 230T418 330" stroke-width=".9"/>'
+'<path d="M70 6Q130 40 200 20T330 36" stroke-width=".7"/>'
+'<path d="M380 10Q340 40 300 30" stroke-width=".6"/>'
+'<path d="M90 345Q120 360 160 352" stroke-width=".6"/>'
+'<path d="M300 352Q340 362 370 346" stroke-width=".6"/>'
+'</g>'
// floor
+'<path d="M0 512V405Q224 345 448 405V512Z" fill="url(#cf)"/>'
+'<g fill="none" stroke="#8f98a8" stroke-linecap="round" opacity=".38">'
+'<path d="M60 420Q120 440 170 480T230 512" stroke-width=".9"/>'
+'<path d="M390 420Q330 440 280 480T230 512" stroke-width=".9"/>'
+'<path d="M110 395Q150 405 190 400" stroke-width=".6"/>'
+'<path d="M260 400Q300 405 340 395" stroke-width=".6"/>'
+'</g>'
+'<path d="M196 372L120 512M252 372L328 512" stroke="#5ec8ff" stroke-width="1.5" opacity=".6"/>'
// curved ceiling light band
+'<path d="M0 84Q224 -22 448 84" fill="none" stroke="#aeb6c3" stroke-width="3"/>'
+'<path d="M0 94Q224 -10 448 94" fill="none" stroke="#ffffff" stroke-width="15"/>'
+'<path d="M0 106Q224 2 448 106" fill="none" stroke="#5ec8ff" stroke-width="2" opacity=".75"/>'
// angled support struts
+'<path d="M0 108L52 92L84 244L36 336H0Z" fill="url(#cp)" stroke="#b4bbc7" stroke-width="1.5"/>'
+'<path d="M448 108L396 92L364 244L412 336H448Z" fill="url(#cp)" stroke="#b4bbc7" stroke-width="1.5"/>'
+'<path d="M52 92L84 244M396 92L364 244" stroke="#5ec8ff" stroke-width="2" opacity=".6"/>'
// window rim
+'<ellipse cx="224" cy="225" rx="135" ry="110" fill="none" stroke="#e8ecf1" stroke-width="8"/>'
+'<ellipse cx="224" cy="225" rx="135" ry="110" fill="none" stroke="#b4bbc7" stroke-width="1.2"/>'
+'<ellipse cx="224" cy="225" rx="129" ry="104" fill="none" stroke="#5ec8ff" stroke-width="1.5" opacity=".6"/>'
// side consoles with screens
+'<path d="M0 336L84 350L128 388L0 408Z" fill="#f2f4f7" stroke="#b4bbc7" stroke-width="1.2"/>'
+'<path d="M448 336L364 350L320 388L448 408Z" fill="#f2f4f7" stroke="#b4bbc7" stroke-width="1.2"/>'
+'<path d="M12 356L72 366L100 382L12 394Z" fill="#9fdcff" opacity=".55" stroke="#5ec8ff"/>'
+'<path d="M436 356L376 366L348 382L436 394Z" fill="#9fdcff" opacity=".55" stroke="#5ec8ff"/>'
// center console in front of the window
+'<path d="M150 362Q224 342 298 362L322 398H126Z" fill="#f6f7f9" stroke="#b4bbc7" stroke-width="1.2"/>'
+'<rect x="164" y="366" width="48" height="17" rx="2" fill="#9fdcff" opacity=".6" stroke="#5ec8ff"/>'
+'<rect x="236" y="366" width="48" height="17" rx="2" fill="#9fdcff" opacity=".6" stroke="#5ec8ff"/>'
+'<rect x="150" y="388" width="148" height="3" fill="#5ec8ff" opacity=".6"/>'
// white pilot chair seen from behind, then foreground seats
+seat(192,394,64,84)
+seat(10,430,96,82)+seat(342,430,96,82)
+'</svg>';
var b=document.createElement('span');
b.textContent='COCKPIT VIEW';
b.style.cssText=f.style.cssText;
f.after(b);
b.onclick=function(){window._cv=!window._cv;c.innerHTML=window._cv?S:''};
})();
