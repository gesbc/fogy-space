(function(){
var g=document.getElementById('gsrc'),f=document.getElementById('fsb'),c=document.getElementById('crt');
if(!g||!f||!c)return;
g.textContent=g.textContent
.replace('var wz=window._wz,bk=30-wz*17,up=9-wz*5;CF=ship.f;','var wz=window._wz,bk=30-wz*17,up=9-wz*5;if(window._cv){bk=-3;up=1}CF=ship.f;')
.replace('drawDart(sc,rl);ctx.globalAlpha=1;','window._cv||drawDart(sc,rl);ctx.globalAlpha=1;')
.replace('(gLand?[]:[[-3,2.2]','(gLand||window._cv?[]:[[-3,2.2]');
var K=.62;
function B(x,y){return[224+(x-224)*K,235+(y-235)*K]}
function pts(a){return a.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1)}).join('L')}
function poly(a,fill,x){return '<path d="M'+pts(a)+'Z" fill="'+fill+'" '+(x||'')+'/>'}
function ln(a,b,st,w,op){return '<path d="M'+pts([a,b])+'" stroke="'+st+'" stroke-width="'+w+'" opacity="'+(op||1)+'" fill="none" stroke-linecap="round"/>'}
function rr(x,y,w,h,r){return 'M'+(x+r)+' '+y+'H'+(x+w-r)+'Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+r)+'V'+(y+h-r)+'Q'+(x+w)+' '+(y+h)+' '+(x+w-r)+' '+(y+h)+'H'+(x+r)+'Q'+x+' '+(y+h)+' '+x+' '+(y+h-r)+'V'+(y+r)+'Q'+x+' '+y+' '+(x+r)+' '+y+'Z'}
function lerp(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
function wallBox(side,s1,s2,hh,d){
var sg=side<0?1:-1;
function wx(s){return side<0?224-224*s:224+224*s}
function fl(s){return 235+277*s}
var a=[wx(s1),fl(s1)],b=[wx(s2),fl(s2)];
var at=[a[0],a[1]-hh*s1],bt=[b[0],b[1]-hh*s2];
var ai=[a[0]+sg*d*s1,a[1]],bi=[b[0]+sg*d*s2,b[1]],ait=[ai[0],ai[1]-hh*s1],bit=[bi[0],bi[1]-hh*s2];
var o='';
o+=poly([at,bt,bit,ait],'url(#kt)','stroke="#c9ced8" stroke-width="1"');
o+=poly([ai,bi,bit,ait],'url(#kfr)','stroke="#aeb5c1" stroke-width="1"');
o+=poly([a,ai,ait,at],'#aab1bd','stroke="#9aa2af" stroke-width="1"');
var q1=lerp(ai,ait,.42),q2=lerp(bi,bit,.42),q3=lerp(bi,bit,.8),q4=lerp(ai,ait,.8);
o+=poly([q1,q2,q3,q4],'url(#ksc)','stroke="#5ec8ff" stroke-width="1"');
o+=ln(lerp(ai,ait,.22),lerp(bi,bit,.22),'#5ec8ff',2,.85);
var t1=lerp(at,ait,.3),t2=lerp(bt,bit,.3),t3=lerp(bt,bit,.7),t4=lerp(at,ait,.7);
o+=poly([t1,t2,t3,t4],'url(#ksc)','opacity=".75"');
return o;
}
function seat(x,yb,w,h){
var o='';
o+='<ellipse cx="'+x+'" cy="'+yb+'" rx="'+(w*.62)+'" ry="'+(h*.06)+'" fill="#6f7888" opacity=".35"/>';
o+='<rect x="'+(x-w*.12)+'" y="'+(yb-h*.2)+'" width="'+(w*.24)+'" height="'+(h*.2)+'" rx="2" fill="url(#kp)"/>';
o+='<ellipse cx="'+x+'" cy="'+(yb-h*.2)+'" rx="'+(w*.3)+'" ry="'+(h*.035)+'" fill="#aeb5c1"/>';
o+='<rect x="'+(x-w*.6)+'" y="'+(yb-h*.55)+'" width="'+(w*.14)+'" height="'+(h*.34)+'" rx="'+(w*.05)+'" fill="url(#kss)" stroke="#b4bbc7" stroke-width="1"/>';
o+='<rect x="'+(x+w*.46)+'" y="'+(yb-h*.55)+'" width="'+(w*.14)+'" height="'+(h*.34)+'" rx="'+(w*.05)+'" fill="url(#kss)" stroke="#b4bbc7" stroke-width="1"/>';
o+='<rect x="'+(x-w*.5+w*.07)+'" y="'+(yb-h*.93)+'" width="'+w+'" height="'+(h*.74)+'" rx="'+(w*.2)+'" fill="url(#kss)"/>';
o+='<rect x="'+(x-w*.5)+'" y="'+(yb-h*.9)+'" width="'+w+'" height="'+(h*.72)+'" rx="'+(w*.2)+'" fill="url(#ks)" stroke="#c4c9d3" stroke-width="1.2"/>';
o+='<rect x="'+(x-w*.3)+'" y="'+(yb-h)+'" width="'+(w*.6)+'" height="'+(h*.2)+'" rx="'+(w*.1)+'" fill="url(#ks)" stroke="#c4c9d3" stroke-width="1.2"/>';
o+='<path d="M'+(x-w*.36)+' '+(yb-h*.8)+'Q'+(x-w*.4)+' '+(yb-h*.5)+' '+(x-w*.34)+' '+(yb-h*.3)+'" stroke="#fff" stroke-width="'+(w*.05)+'" fill="none" opacity=".9" stroke-linecap="round"/>';
o+='<rect x="'+(x-1)+'" y="'+(yb-h*.78)+'" width="2" height="'+(h*.45)+'" fill="#5ec8ff" opacity=".7"/>';
return o;
}
var o=[];
o.push('<svg viewBox="0 0 448 512" width="100%" height="100%" preserveAspectRatio="none" style="display:block"><defs>'
+'<radialGradient id="kw" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cdd3dc"/></radialGradient>'
+'<linearGradient id="kl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9bfca"/><stop offset=".6" stop-color="#e6e9ef"/><stop offset="1" stop-color="#f6f8fb"/></linearGradient>'
+'<linearGradient id="kr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#b9bfca"/><stop offset=".6" stop-color="#e6e9ef"/><stop offset="1" stop-color="#f6f8fb"/></linearGradient>'
+'<linearGradient id="kc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd4dc"/><stop offset="1" stop-color="#f7f8fb"/></linearGradient>'
+'<linearGradient id="kf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f8fa"/><stop offset=".55" stop-color="#dfe3e9"/><stop offset="1" stop-color="#b9bfca"/></linearGradient>'
+'<linearGradient id="kv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9aa2af"/><stop offset=".5" stop-color="#f4f6f9"/><stop offset="1" stop-color="#aeb5c1"/></linearGradient>'
+'<linearGradient id="ks" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9dde4"/></linearGradient>'
+'<linearGradient id="kss" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e6e9ee"/><stop offset="1" stop-color="#b3bac6"/></linearGradient>'
+'<linearGradient id="kp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9ced8"/><stop offset=".5" stop-color="#f4f6f9"/><stop offset="1" stop-color="#b3bac6"/></linearGradient>'
+'<linearGradient id="kt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e3e7ed"/></linearGradient>'
+'<linearGradient id="kfr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d5dae2"/><stop offset="1" stop-color="#b3bac6"/></linearGradient>'
+'<linearGradient id="ksc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4f1ff"/><stop offset="1" stop-color="#5ec8ff"/></linearGradient>'
+'<radialGradient id="kg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffffff" stop-opacity=".85"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>'
+'</defs>');
o.push(poly([[0,0],[448,0],B(448,0),B(0,0)],'url(#kc)'));
o.push(poly([[0,0],B(0,0),B(0,512),[0,512]],'url(#kl)'));
o.push(poly([[448,0],B(448,0),B(448,512),[448,512]],'url(#kr)'));
o.push(poly([[0,512],[448,512],B(448,512),B(0,512)],'url(#kf)'));
var b0=B(0,0),b1=B(448,512);
o.push('<path fill-rule="evenodd" d="M'+b0[0]+' '+b0[1]+'H'+b1[0]+'V'+b1[1]+'H'+b0[0]+'Z'+rr(100,104,248,246,22)+'" fill="url(#kw)"/>');
o.push('<g fill="none" stroke="#8f98a8" stroke-linecap="round" opacity=".32">'
+'<path d="M6 120Q26 170 18 230T40 330" stroke-width="1"/>'
+'<path d="M442 110Q422 170 432 230T408 330" stroke-width="1"/>'
+'<path d="M70 12Q140 44 210 24T340 40" stroke-width=".8"/>'
+'<path d="M96 380Q130 392 170 384" stroke-width=".7"/>'
+'<path d="M290 384Q330 392 362 378" stroke-width=".7"/>'
+'<path d="M50 440Q120 460 180 500" stroke-width=".9"/>'
+'<path d="M400 440Q330 460 270 500" stroke-width=".9"/>'
+'</g>');
[.95,.88,.8,.72,.66].forEach(function(s){
var y=512-277*(1-s)/1,fy=235+277*s,xl=224-224*s,xr=224+224*s;
o.push(ln([xl,fy],[xr,fy],'#aeb5c1',1,.55));
var cy=235-235*s;
o.push(ln([xl,cy],[xr,cy],'#bfc5cf',1,.7));
});
[75,150,224,298,373].forEach(function(x){o.push(ln([x,512],B(x,512),'#aeb5c1',1,.5))});
o.push(poly([[160,0],[288,0],B(288,0),B(160,0)],'#ffffff','stroke="#5ec8ff" stroke-width="2"'));
o.push(poly([[190,6],[258,6],B(258,6),B(190,6)],'#f2fbff'));
[.9,.8,.72,.66].forEach(function(s){
var xl=224-224*s,xr=224+224*s,yt=235-235*s,yb=235+277*s;
o.push(ln([xl,yt],[xl,yb],'#aeb5c1',1.2,.6));
o.push(ln([xr,yt],[xr,yb],'#aeb5c1',1.2,.6));
});
o.push(ln([0,300],B(0,300),'#5ec8ff',3.5,.9));
o.push(ln([448,300],B(448,300),'#5ec8ff',3.5,.9));
o.push(ln([0,505],B(0,505),'#5ec8ff',3,.8));
o.push(ln([448,505],B(448,505),'#5ec8ff',3,.8));
o.push('<path fill-rule="evenodd" d="'+rr(100,104,248,246,22)+rr(108.7,113.2,230.6,228.8,20)+'" fill="url(#kv)"/>');
o.push('<path d="'+rr(100,104,248,246,22)+'" fill="none" stroke="#ffffff" stroke-width="3"/>');
o.push('<path d="'+rr(100,104,248,246,22)+'" fill="none" stroke="#8f98a8" stroke-width=".8" transform="translate(1.5 1.5)"/>');
o.push('<path d="'+rr(108.7,113.2,230.6,228.8,20)+'" fill="none" stroke="#5ec8ff" stroke-width="1.5" opacity=".7"/>');
o.push(poly([[150,112],[196,112],[150,340],[118,340]],'#ffffff','opacity=".07"'));
o.push('<ellipse cx="224" cy="392" rx="170" ry="34" fill="url(#kg)"/>');
o.push(poly([[150,372],[298,372],[312,382],[136,382]],'url(#kt)','stroke="#c9ced8"'));
o.push(poly([[136,382],[312,382],[312,414],[136,414]],'url(#kfr)','stroke="#aeb5c1"'));
o.push(poly([[160,374],[214,374],[217,380],[156,380]],'url(#ksc)','stroke="#5ec8ff" stroke-width=".8"'));
o.push(poly([[234,374],[288,374],[292,380],[231,380]],'url(#ksc)','stroke="#5ec8ff" stroke-width=".8"'));
o.push(ln([142,404],[306,404],'#5ec8ff',2,.85));
o.push(wallBox(-1,.92,.74,64,78));
o.push(wallBox(1,.92,.74,64,78));
o.push(seat(224,452,76,104));
o.push(seat(78,512,118,168));
o.push(seat(370,512,118,168));
o.push('</svg>');
var S=o.join('');
var b=document.createElement('span');
b.textContent='COCKPIT VIEW';
b.style.cssText=f.style.cssText;
f.after(b);
b.onclick=function(){window._cv=!window._cv;c.innerHTML=window._cv?S:''};
})();
