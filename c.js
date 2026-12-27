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
function rc(x,y,w,h,r,fill,st,sw){return '<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="'+r.toFixed(1)+'" fill="'+fill+'"'+(st?' stroke="'+st+'" stroke-width="'+(sw||1)+'"':'')+'/>'}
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
var o='',L=x-w/2,R=x+w/2;
// floor shadow and soft reflection on the polished floor
o+='<ellipse cx="'+x+'" cy="'+(yb+h*.01)+'" rx="'+(w*.75)+'" ry="'+(h*.06)+'" fill="#59627a" opacity=".38"/>';
o+='<ellipse cx="'+x+'" cy="'+(yb-h*.01)+'" rx="'+(w*.5)+'" ry="'+(h*.03)+'" fill="#2b3346" opacity=".35"/>';
// chrome pedestal and round base
o+='<ellipse cx="'+x+'" cy="'+(yb-h*.035)+'" rx="'+(w*.36)+'" ry="'+(h*.04)+'" fill="url(#kch)" stroke="#9aa2af" stroke-width="1"/>';
o+=rc(x-w*.07,yb-h*.3,w*.14,h*.27,w*.03,'url(#kch)','#9aa2af',1);
o+='<ellipse cx="'+x+'" cy="'+(yb-h*.045)+'" rx="'+(w*.3)+'" ry="'+(h*.022)+'" fill="#ffffff" opacity=".7"/>';
// armrests: post, padded top
o+=rc(L-w*.1,yb-h*.5,w*.13,h*.2,w*.04,'url(#kch)','#9aa2af',1);
o+=rc(R-w*.03,yb-h*.5,w*.13,h*.2,w*.04,'url(#kch)','#9aa2af',1);
o+=rc(L-w*.17,yb-h*.62,w*.24,h*.13,w*.06,'url(#kb)','#b7bec9',1.1);
o+=rc(R-w*.07,yb-h*.62,w*.24,h*.13,w*.06,'url(#kb)','#b7bec9',1.1);
o+=rc(L-w*.13,yb-h*.615,w*.16,h*.03,w*.02,'#ffffff','',0).replace('fill="#ffffff"','fill="#ffffff" opacity=".85"');
o+=rc(R-w*.03,yb-h*.615,w*.16,h*.03,w*.02,'#ffffff','',0).replace('fill="#ffffff"','fill="#ffffff" opacity=".85"');
// seat cushion edge showing below the backrest
o+=rc(L-w*.04,yb-h*.4,w*1.08,h*.12,w*.1,'url(#kb)','#b7bec9',1.2);
o+=rc(L-w*.0,yb-h*.4,w*1.0,h*.03,w*.05,'#ffffff','',0).replace('fill="#ffffff"','fill="#ffffff" opacity=".8"');
// backrest: soft shadow, back shell, padded face with rim
o+=rc(L+w*.06,yb-h*.86,w,h*.56,w*.24,'#7a839a','',0).replace('fill="#7a839a"','fill="#7a839a" opacity=".3"');
o+=rc(L,yb-h*.88,w,h*.58,w*.24,'url(#kb)','#aab1bd',1.4);
o+=rc(L+w*.06,yb-h*.84,w*.88,h*.5,w*.19,'none','#ffffff',1.4);
o+=rc(L+w*.06,yb-h*.84,w*.88,h*.5,w*.19,'url(#kv2)','',0);
// seams and stitching, like real padded leather
o+='<path d="M'+(x)+' '+(yb-h*.83)+'V'+(yb-h*.34)+'" stroke="#c0c7d3" stroke-width="1" stroke-dasharray="2.5 2" fill="none"/>';
[.7,.56,.43].forEach(function(t){o+='<path d="M'+(L+w*.1)+' '+(yb-h*t)+'Q'+x+' '+(yb-h*t+h*.03)+' '+(R-w*.1)+' '+(yb-h*t)+'" stroke="#c0c7d3" stroke-width="1" stroke-dasharray="2.5 2" fill="none"/>'});
// highlights: left sheen and top edge light
o+='<path d="M'+(L+w*.14)+' '+(yb-h*.76)+'Q'+(L+w*.09)+' '+(yb-h*.58)+' '+(L+w*.15)+' '+(yb-h*.4)+'" stroke="#ffffff" stroke-width="'+(w*.06)+'" fill="none" opacity=".85" stroke-linecap="round"/>';
o+='<path d="M'+(L+w*.2)+' '+(yb-h*.875)+'H'+(R-w*.2)+'" stroke="#ffffff" stroke-width="2" opacity=".9" stroke-linecap="round"/>';
// right side shade
o+='<path d="M'+(R-w*.08)+' '+(yb-h*.78)+'Q'+(R-w*.04)+' '+(yb-h*.58)+' '+(R-w*.09)+' '+(yb-h*.38)+'" stroke="#8d96a8" stroke-width="'+(w*.05)+'" fill="none" opacity=".3" stroke-linecap="round"/>';
// blue light strip on the shell
o+='<rect x="'+(L+w*.2)+'" y="'+(yb-h*.36)+'" width="'+(w*.6)+'" height="2" rx="1" fill="#5ec8ff" opacity=".85"/>';
// neck and headrest
o+=rc(x-w*.1,yb-h*.93,w*.2,h*.07,w*.03,'url(#kch)','#9aa2af',1);
o+=rc(x-w*.31,yb-h*1.0,w*.62,h*.14,w*.12,'url(#kb)','#aab1bd',1.3);
o+=rc(x-w*.24,yb-h*.99,w*.48,h*.03,w*.02,'#ffffff','',0).replace('fill="#ffffff"','fill="#ffffff" opacity=".9"');
return o;
}
var o=[];
var roomPath=[
[[0,0],[448,0],B(448,0),B(0,0)],
[[0,0],B(0,0),B(0,512),[0,512]],
[[448,0],B(448,0),B(448,512),[448,512]],
[[0,512],[448,512],B(448,512),B(0,512)]
].map(function(a){return 'M'+pts(a)+'Z'}).join('');
var b0=B(0,0),b1=B(448,512);
var backPath='M'+b0[0]+' '+b0[1]+'H'+b1[0]+'V'+b1[1]+'H'+b0[0]+'Z'+rr(100,104,248,246,22);
o.push('<svg viewBox="0 0 448 512" width="100%" height="100%" preserveAspectRatio="none" style="display:block"><defs>'
+'<filter id="km" x="0" y="0" width="448" height="512" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feTurbulence type="turbulence" baseFrequency=".006 .012" numOctaves="5" seed="11"/><feColorMatrix type="matrix" values="0 0 0 0 .42  0 0 0 0 .47  0 0 0 0 .56  1.7 0 0 0 -.12"/><feComponentTransfer><feFuncA type="table" tableValues="0 0 .12 .8 .12 0 0"/></feComponentTransfer></filter>'
+'<filter id="km2" x="0" y="0" width="448" height="512" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feTurbulence type="turbulence" baseFrequency=".02 .03" numOctaves="3" seed="4"/><feColorMatrix type="matrix" values="0 0 0 0 .55  0 0 0 0 .6  0 0 0 0 .68  1.7 0 0 0 -.1"/><feComponentTransfer><feFuncA type="table" tableValues="0 0 .1 .5 .1 0 0"/></feComponentTransfer></filter>'
+'<clipPath id="kcl"><path clip-rule="evenodd" d="'+roomPath+backPath+'"/></clipPath>'
+'<radialGradient id="kw" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6e9ef"/></radialGradient>'
+'<linearGradient id="kl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d6dbe3"/><stop offset=".6" stop-color="#f1f3f7"/><stop offset="1" stop-color="#fcfdfe"/></linearGradient>'
+'<linearGradient id="kr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#d6dbe3"/><stop offset=".6" stop-color="#f1f3f7"/><stop offset="1" stop-color="#fcfdfe"/></linearGradient>'
+'<linearGradient id="kc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0e4eb"/><stop offset="1" stop-color="#fbfcfe"/></linearGradient>'
+'<linearGradient id="kf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#f1f3f7"/><stop offset="1" stop-color="#d5dae2"/></linearGradient>'
+'<linearGradient id="kv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9aa2af"/><stop offset=".5" stop-color="#f4f6f9"/><stop offset="1" stop-color="#aeb5c1"/></linearGradient>'
+'<linearGradient id="kb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cdd3dd"/><stop offset=".25" stop-color="#f1f3f7"/><stop offset=".5" stop-color="#ffffff"/><stop offset=".75" stop-color="#e5e8ee"/><stop offset="1" stop-color="#b3bac6"/></linearGradient>'
+'<linearGradient id="kv2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".5"/><stop offset=".6" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#8d96a8" stop-opacity=".22"/></linearGradient>'
+'<linearGradient id="kch" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d96a6"/><stop offset=".3" stop-color="#f4f6f9"/><stop offset=".55" stop-color="#c3c9d4"/><stop offset="1" stop-color="#7f889a"/></linearGradient>'
+'<linearGradient id="kt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e3e7ed"/></linearGradient>'
+'<linearGradient id="kfr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d5dae2"/><stop offset="1" stop-color="#b3bac6"/></linearGradient>'
+'<linearGradient id="ksc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4f1ff"/><stop offset="1" stop-color="#5ec8ff"/></linearGradient>'
+'<radialGradient id="kg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>'
+'<linearGradient id="kgl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".7"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>'
+'</defs>');
o.push(poly([[0,0],[448,0],B(448,0),B(0,0)],'url(#kc)'));
o.push(poly([[0,0],B(0,0),B(0,512),[0,512]],'url(#kl)'));
o.push(poly([[448,0],B(448,0),B(448,512),[448,512]],'url(#kr)'));
o.push(poly([[0,512],[448,512],B(448,512),B(0,512)],'url(#kf)'));
o.push('<path fill-rule="evenodd" d="'+backPath+'" fill="url(#kw)"/>');
// real white marble: grey veins over every wall, the ceiling and the floor
o.push('<rect x="0" y="0" width="448" height="512" filter="url(#km)" clip-path="url(#kcl)" opacity=".55"/>');
o.push('<rect x="0" y="0" width="448" height="512" filter="url(#km2)" clip-path="url(#kcl)" opacity=".4"/>');
o.push('<g fill="none" stroke="#8f98a8" stroke-linecap="round" opacity=".3">'
+'<path d="M6 120Q26 170 18 230T40 330" stroke-width="1"/>'
+'<path d="M442 110Q422 170 432 230T408 330" stroke-width="1"/>'
+'<path d="M70 12Q140 44 210 24T340 40" stroke-width=".8"/>'
+'<path d="M50 440Q120 460 180 500" stroke-width=".9"/>'
+'<path d="M400 440Q330 460 270 500" stroke-width=".9"/>'
+'</g>');
// polished floor shine
o.push('<path d="M'+pts([[0,512],[448,512],B(448,512),B(0,512)])+'Z" fill="url(#kgl)" opacity=".55"/>');
[.95,.88,.8,.72,.66].forEach(function(s){
var fy=235+277*s,xl=224-224*s,xr=224+224*s;
o.push(ln([xl,fy],[xr,fy],'#aeb5c1',1,.5));
var cy=235-235*s;
o.push(ln([xl,cy],[xr,cy],'#bfc5cf',1,.6));
});
[75,150,224,298,373].forEach(function(x){o.push(ln([x,512],B(x,512),'#aeb5c1',1,.45))});
o.push(poly([[160,0],[288,0],B(288,0),B(160,0)],'#ffffff','stroke="#5ec8ff" stroke-width="2"'));
o.push(poly([[190,6],[258,6],B(258,6),B(190,6)],'#f2fbff'));
[.9,.8,.72,.66].forEach(function(s){
var xl=224-224*s,xr=224+224*s,yt=235-235*s,yb=235+277*s;
o.push(ln([xl,yt],[xl,yb],'#aeb5c1',1.2,.5));
o.push(ln([xr,yt],[xr,yb],'#aeb5c1',1.2,.5));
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
o.push(seat(80,512,122,178));
o.push(seat(368,512,122,178));
o.push('</svg>');
var S=o.join('');
var b=document.createElement('span');
b.textContent='COCKPIT VIEW';
b.style.cssText=f.style.cssText;
f.after(b);
b.onclick=function(){window._cv=!window._cv;c.innerHTML=window._cv?S:''};
})();
