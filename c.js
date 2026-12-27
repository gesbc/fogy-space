(function(){
var g=document.getElementById('gsrc'),f=document.getElementById('fsb'),c=document.getElementById('crt');
if(!g||!f||!c)return;
g.textContent=g.textContent
.replace('var wz=window._wz,bk=30-wz*17,up=9-wz*5;CF=ship.f;','var wz=window._wz,bk=30-wz*17,up=9-wz*5;if(window._cv){bk=-3;up=1}try{window._gs=typeof gSp==\'number\'?gSp:0;window._sh=[ship.bank,ship.f[0],ship.f[1],ship.f[2],ship.u[0],ship.u[1],ship.u[2]]}catch(e){}CF=ship.f;')
.replace('drawDart(sc,rl);ctx.globalAlpha=1;','window._cv||drawDart(sc,rl);ctx.globalAlpha=1;')
.replace('(gLand?[]:[[-3,2.2]','(gLand||window._cv?[]:[[-3,2.2]');
function pts(a){return a.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1)}).join('L')}
function poly(a,fill,x){return '<path d="M'+pts(a)+'Z" fill="'+fill+'" '+(x||'')+'/>'}
function ln(a,b,st,w,op){return '<path d="M'+pts([a,b])+'" stroke="'+st+'" stroke-width="'+w+'" opacity="'+(op||1)+'" fill="none" stroke-linecap="round"/>'}
function pl(a,st,w,op){return '<path d="M'+pts(a)+'" stroke="'+st+'" stroke-width="'+w+'" opacity="'+(op||1)+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'}
function rr(x,y,w,h,r){return 'M'+(x+r)+' '+y+'H'+(x+w-r)+'Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+r)+'V'+(y+h-r)+'Q'+(x+w)+' '+(y+h)+' '+(x+w-r)+' '+(y+h)+'H'+(x+r)+'Q'+x+' '+(y+h)+' '+x+' '+(y+h-r)+'V'+(y+r)+'Q'+x+' '+y+' '+(x+r)+' '+y+'Z'}
function lerp(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
function rc(x,y,w,h,r,fill,st,sw){return '<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="'+r.toFixed(1)+'" fill="'+fill+'"'+(st?' stroke="'+st+'" stroke-width="'+(sw||1)+'"':'')+'/>'}
function mir(a){return a.map(function(p){return[448-p[0],p[1]]}).reverse()}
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
var sn=0;
// white leather seat: quilted diamonds, buttons, fine grain, soft sheen
function seat(x,yb,w,h){
var id='kq'+(sn++),o='',L=x-w/2,R=x+w/2,bt=yb-.88*h,bh=.58*h;
o+='<ellipse cx="'+x+'" cy="'+(yb+h*.01)+'" rx="'+(w*.75)+'" ry="'+(h*.06)+'" fill="#59627a" opacity=".38"/>';
o+='<ellipse cx="'+x+'" cy="'+(yb-h*.01)+'" rx="'+(w*.5)+'" ry="'+(h*.03)+'" fill="#2b3346" opacity=".35"/>';
o+='<ellipse cx="'+x+'" cy="'+(yb-h*.035)+'" rx="'+(w*.36)+'" ry="'+(h*.04)+'" fill="url(#kch)" stroke="#9aa2af" stroke-width="1"/>';
o+=rc(x-w*.07,yb-h*.3,w*.14,h*.27,w*.03,'url(#kch)','#9aa2af',1);
o+='<ellipse cx="'+x+'" cy="'+(yb-h*.045)+'" rx="'+(w*.3)+'" ry="'+(h*.022)+'" fill="#ffffff" opacity=".7"/>';
o+=rc(L-w*.1,yb-h*.5,w*.13,h*.2,w*.04,'url(#kch)','#9aa2af',1);
o+=rc(R-w*.03,yb-h*.5,w*.13,h*.2,w*.04,'url(#kch)','#9aa2af',1);
o+=rc(L-w*.17,yb-h*.62,w*.24,h*.13,w*.06,'url(#kb)','#b7bec9',1.1);
o+=rc(R-w*.07,yb-h*.62,w*.24,h*.13,w*.06,'url(#kb)','#b7bec9',1.1);
o+=rc(L-w*.04,yb-h*.4,w*1.08,h*.12,w*.1,'url(#kb)','#b7bec9',1.2);
o+=rc(L+w*.06,bt+h*.02,w,bh,w*.24,'#7a839a','',0).replace('fill="#7a839a"','fill="#7a839a" opacity=".3"');
o+=rc(L,bt,w,bh,w*.24,'url(#kb)','#aab1bd',1.4);
o+=rc(L+w*.06,bt+h*.04,w*.88,h*.5,w*.19,'url(#kv2)','',0);
o+='<clipPath id="'+id+'"><rect x="'+L+'" y="'+bt+'" width="'+w+'" height="'+bh+'" rx="'+(w*.24)+'"/><rect x="'+(L-w*.04)+'" y="'+(yb-h*.4)+'" width="'+(w*1.08)+'" height="'+(h*.12)+'" rx="'+(w*.1)+'"/><rect x="'+(x-w*.31)+'" y="'+(yb-h)+'" width="'+(w*.62)+'" height="'+(h*.14)+'" rx="'+(w*.12)+'"/></clipPath>';
o+='<g clip-path="url(#'+id+')">';
o+='<rect x="'+(L-6)+'" y="'+(yb-h*1.02)+'" width="'+(w+12)+'" height="'+(h*.7)+'" filter="url(#kgr)" opacity=".55"/>';
var d=w*.2,k,qx,qy;
for(k=-8;k<=8;k++){
o+='<path d="M'+(x+k*d-h)+' '+(bt+bh+4)+'L'+(x+k*d+h*.4)+' '+(bt-h*.22)+'" stroke="#b6bdca" stroke-width=".8" stroke-dasharray="2 1.6" fill="none"/>';
o+='<path d="M'+(x+k*d+h)+' '+(bt+bh+4)+'L'+(x+k*d-h*.4)+' '+(bt-h*.22)+'" stroke="#b6bdca" stroke-width=".8" stroke-dasharray="2 1.6" fill="none"/>';
}
for(k=-4;k<=4;k++){var rw;for(rw=0;rw<5;rw++){qx=x+k*d+((rw%2)?d/2:0);qy=bt+h*.07+rw*d*.62;if(qx>L+w*.08&&qx<R-w*.08&&qy<bt+bh-h*.04){
o+='<circle cx="'+qx.toFixed(1)+'" cy="'+qy.toFixed(1)+'" r="'+(w*.028)+'" fill="#aab1bd" opacity=".55"/>';
o+='<circle cx="'+(qx-.4).toFixed(1)+'" cy="'+(qy-.4).toFixed(1)+'" r="'+(w*.017)+'" fill="#ffffff"/>';}}}
o+='<path d="M'+(L+w*.16)+' '+(bt+h*.06)+'Q'+(L+w*.08)+' '+(bt+bh*.5)+' '+(L+w*.17)+' '+(bt+bh*.95)+'" stroke="#ffffff" stroke-width="'+(w*.09)+'" fill="none" opacity=".9" stroke-linecap="round" filter="url(#kbl)"/>';
o+='<path d="M'+(R-w*.1)+' '+(bt+h*.1)+'Q'+(R-w*.04)+' '+(bt+bh*.5)+' '+(R-w*.11)+' '+(bt+bh*.95)+'" stroke="#7f889a" stroke-width="'+(w*.08)+'" fill="none" opacity=".3" stroke-linecap="round" filter="url(#kbl)"/>';
o+='<path d="M'+(L+w*.2)+' '+(yb-h*.85)+'H'+(R-w*.2)+'" stroke="#ffffff" stroke-width="2.2" opacity=".85" stroke-linecap="round" filter="url(#kbl)"/>';
o+='</g>';
o+=rc(L+w*.06,bt+h*.04,w*.88,h*.5,w*.19,'none','#ffffff',1.3);
o+='<rect x="'+(L+w*.2)+'" y="'+(yb-h*.36)+'" width="'+(w*.6)+'" height="2" rx="1" fill="#5ec8ff" opacity=".85"/>';
o+=rc(x-w*.1,yb-h*.93,w*.2,h*.07,w*.03,'url(#kch)','#9aa2af',1);
o+=rc(x-w*.31,yb-h*1.0,w*.62,h*.14,w*.12,'url(#kb)','#aab1bd',1.3);
return o;
}
// the room: a bridge with side walls, angled corner walls, a back wall, a ceiling and a floor
var CE=[[0,0],[448,0],[372,80],[252,190],[196,190],[76,80]];
var FL=[[0,512],[448,512],[372,418],[252,300],[196,300],[76,418]];
var LW=[[0,0],[76,80],[76,418],[0,512]],RW=mir(LW);
var LA=[[76,80],[196,190],[196,300],[76,418]],RA=mir(LA);
var BK=[[196,190],[252,190],[252,300],[196,300]];
var LAH=[[94,108],[186,194],[186,296],[94,392]],RAH=mir(LAH);
var BKH=rr(204,200,40,90,12);
function pn(outer,holes,fill){return '<path fill-rule="evenodd" d="M'+pts(outer)+'Z'+holes.map(function(h){return typeof h==='string'?h:'M'+pts(h)+'Z'}).join('')+'" fill="'+fill+'" stroke="#a3abb8" stroke-width="1.4" stroke-linejoin="round"/>'}
var clipD='M'+[CE,FL,LW,RW,LA,RA,BK].map(function(a){return pts(a)}).join('ZM')+'Z'+[LAH,RAH].map(function(h){return 'M'+pts(h)+'Z'}).join('')+BKH;
var o=[];
o.push('<svg viewBox="0 0 448 512" width="100%" height="100%" preserveAspectRatio="none" style="display:block"><defs>'
+'<filter id="km" x="0" y="0" width="448" height="512" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feTurbulence type="turbulence" baseFrequency=".006 .012" numOctaves="5" seed="11"/><feColorMatrix type="matrix" values="0 0 0 0 .42  0 0 0 0 .47  0 0 0 0 .56  1.7 0 0 0 -.12"/><feComponentTransfer><feFuncA type="table" tableValues="0 0 .12 .8 .12 0 0"/></feComponentTransfer></filter>'
+'<filter id="km2" x="0" y="0" width="448" height="512" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feTurbulence type="turbulence" baseFrequency=".02 .03" numOctaves="3" seed="4"/><feColorMatrix type="matrix" values="0 0 0 0 .55  0 0 0 0 .6  0 0 0 0 .68  1.7 0 0 0 -.1"/><feComponentTransfer><feFuncA type="table" tableValues="0 0 .1 .5 .1 0 0"/></feComponentTransfer></filter>'
+'<filter id="kgr" x="0" y="0" width="448" height="512" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="3"/><feColorMatrix type="matrix" values="0 0 0 0 .5  0 0 0 0 .54  0 0 0 0 .62  0 0 0 1.5 -.55"/></filter>'
+'<filter id="kbl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>'
+'<clipPath id="kcl"><path clip-rule="evenodd" d="'+clipD+'"/></clipPath>'
+'<clipPath id="kfc"><path d="M'+pts(FL)+'Z"/></clipPath>'
+'<clipPath id="kcc"><path d="M'+pts(CE)+'Z"/></clipPath>'
+'<linearGradient id="kl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d3d8e0"/><stop offset=".7" stop-color="#eef0f5"/><stop offset="1" stop-color="#fafbfd"/></linearGradient>'
+'<linearGradient id="kr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#d3d8e0"/><stop offset=".7" stop-color="#eef0f5"/><stop offset="1" stop-color="#fafbfd"/></linearGradient>'
+'<linearGradient id="ka" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f5"/><stop offset="1" stop-color="#cfd5de"/></linearGradient>'
+'<linearGradient id="kra" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#eef0f5"/><stop offset="1" stop-color="#cfd5de"/></linearGradient>'
+'<radialGradient id="kw" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e2e6ec"/></radialGradient>'
+'<linearGradient id="kc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe3ea"/><stop offset="1" stop-color="#fbfcfe"/></linearGradient>'
+'<linearGradient id="kf" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#eef0f5"/><stop offset="1" stop-color="#d5dae2"/></linearGradient>'
+'<linearGradient id="kst" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#aab1bd"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#aab1bd"/></linearGradient>'
+'<linearGradient id="kb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cdd3dd"/><stop offset=".25" stop-color="#f1f3f7"/><stop offset=".5" stop-color="#ffffff"/><stop offset=".75" stop-color="#e5e8ee"/><stop offset="1" stop-color="#b3bac6"/></linearGradient>'
+'<linearGradient id="kv2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".5"/><stop offset=".6" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#8d96a8" stop-opacity=".22"/></linearGradient>'
+'<linearGradient id="kch" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d96a6"/><stop offset=".3" stop-color="#f4f6f9"/><stop offset=".55" stop-color="#c3c9d4"/><stop offset="1" stop-color="#7f889a"/></linearGradient>'
+'<linearGradient id="kt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e3e7ed"/></linearGradient>'
+'<linearGradient id="kfr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d5dae2"/><stop offset="1" stop-color="#b3bac6"/></linearGradient>'
+'<linearGradient id="ksc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4f1ff"/><stop offset="1" stop-color="#5ec8ff"/></linearGradient>'
+'<radialGradient id="kg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>'
+'<linearGradient id="kgl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".75"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>'
+'</defs>');
o.push(pn(CE,[],'url(#kc)'));
o.push(pn(FL,[],'url(#kf)'));
o.push(pn(LW,[],'url(#kl)'));
o.push(pn(RW,[],'url(#kr)'));
o.push(pn(LA,[LAH],'url(#ka)'));
o.push(pn(RA,[RAH],'url(#kra)'));
o.push(pn(BK,[BKH],'url(#kw)'));
o.push('<rect x="0" y="0" width="448" height="512" filter="url(#km)" clip-path="url(#kcl)" opacity=".55"/>');
o.push('<rect x="0" y="0" width="448" height="512" filter="url(#km2)" clip-path="url(#kcl)" opacity=".4"/>');
o.push('<path d="M'+pts(FL)+'Z" fill="url(#kgl)" opacity=".6"/>');
var fg='<g clip-path="url(#kfc)">';
[.4,.46,.52,.58,.64,.7,.8,.9].forEach(function(k){var y=235+277*k;fg+=ln([0,y],[448,y],'#aeb5c1',1,.55)});
[-112,-37,37,112,187,261,336,411,560].forEach(function(x){fg+=ln([x,512],[224+(x-224)*.15,235+277*.15],'#aeb5c1',1,.5)});
fg+='</g>';o.push(fg);
var cg='<g clip-path="url(#kcc)">';
[.3,.4,.5,.6,.7,.8].forEach(function(k){var y=235-235*k;cg+=ln([0,y],[448,y],'#bfc5cf',1,.6)});
cg+='</g>';o.push(cg);
[.9,.8,.72].forEach(function(k){
var xl=224-224*k,xr=224+224*k,yt=235-235*k,yb=235+277*k;
o.push(ln([xl,yt],[xl,yb],'#aeb5c1',1.2,.5));
o.push(ln([xr,yt],[xr,yb],'#aeb5c1',1.2,.5));
});
o.push(pl([[76,80],[196,190],[252,190],[372,80]],'#ffffff',9,.95));
o.push(pl([[76,86],[196,196],[252,196],[372,86]],'#5ec8ff',2,.8));
o.push('<path d="M0 46Q224 -34 448 46" fill="none" stroke="#ffffff" stroke-width="13" opacity=".95"/>');
o.push('<path d="M0 55Q224 -25 448 55" fill="none" stroke="#5ec8ff" stroke-width="2" opacity=".8"/>');
[[76,80,418,10],[196,190,300,5]].forEach(function(s){
var xl=s[0],yt=s[1],yb=s[2],w=s[3];
o.push(poly([[xl-w/2,yt-6],[xl+w/2,yt-3],[xl+w/2,yb+3],[xl-w/2,yb+6]],'url(#kst)','stroke="#9aa2af" stroke-width="1"'));
o.push(ln([xl,yt],[xl,yb],'#5ec8ff',1.5,.75));
var xr=448-xl;
o.push(poly([[xr-w/2,yt-3],[xr+w/2,yt-6],[xr+w/2,yb+6],[xr-w/2,yb+3]],'url(#kst)','stroke="#9aa2af" stroke-width="1"'));
o.push(ln([xr,yt],[xr,yb],'#5ec8ff',1.5,.75));
});
o.push('<path d="'+BKH+'" fill="none" stroke="#ffffff" stroke-width="3"/><path d="'+BKH+'" fill="none" stroke="#5ec8ff" stroke-width="1.4" opacity=".7"/>');
[LAH,RAH].forEach(function(h){o.push('<path d="M'+pts(h)+'Z" fill="none" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"/><path d="M'+pts(h)+'Z" fill="none" stroke="#8f98a8" stroke-width=".8" stroke-linejoin="round" transform="translate(1.2 1.2)"/>')});
o.push(pl([[0,512],[76,418],[196,300],[252,300],[372,418],[448,512]],'#5ec8ff',2.5,.9));
o.push(pl([[0,490],[76,404]],'#5ec8ff',1.5,.6));o.push(pl([[448,490],[372,404]],'#5ec8ff',1.5,.6));
o.push('<ellipse cx="224" cy="326" rx="110" ry="22" fill="url(#kg)"/>');
o.push(poly([[184,306],[264,306],[272,312],[176,312]],'url(#kt)','stroke="#c9ced8"'));
o.push(poly([[176,312],[272,312],[272,330],[176,330]],'url(#kfr)','stroke="#aeb5c1"'));
o.push(poly([[188,307],[218,307],[220,311],[185,311]],'url(#ksc)','stroke="#5ec8ff" stroke-width=".6"'));
o.push(poly([[230,307],[260,307],[263,311],[228,311]],'url(#ksc)','stroke="#5ec8ff" stroke-width=".6"'));
o.push(ln([180,325],[268,325],'#5ec8ff',1.5,.85));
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
var b2=document.createElement('span');
b2.textContent='SWIVEL';
b2.style.cssText=f.style.cssText;
b.after(b2);
var sw=0,ang=0,vx=0,vy=0,tl=0,pf=null,t0=Date.now();
function cl(v,m){return v>m?m:v<-m?-m:v}
b.onclick=function(){window._cv=!window._cv;c.innerHTML=window._cv?S:'';if(!window._cv){c.style.transform='';c.style.transformOrigin='';pf=null}else c.style.transformOrigin='50% 55%'};
b2.onclick=function(){sw=!sw};
// the cockpit moves with the ship: sway, tilt, a slight shake, a kick when firing, a swivel look around
function loop(){
if(window._cv){
var s=window._sh,t=(Date.now()-t0)/1000,sx=0,sy=0;
if(s){
var f1=[s[1],s[2],s[3]],u=[s[4],s[5],s[6]],r=[u[1]*f1[2]-u[2]*f1[1],u[2]*f1[0]-u[0]*f1[2],u[0]*f1[1]-u[1]*f1[0]];
if(pf){var d=[f1[0]-pf[0],f1[1]-pf[1],f1[2]-pf[2]],yw=d[0]*r[0]+d[1]*r[1]+d[2]*r[2],pt=d[0]*u[0]+d[1]*u[1]+d[2]*u[2];
vx+=(cl(-yw*500,9)-vx)*.15;vy+=(cl(pt*500,7)-vy)*.15}
pf=f1;
tl+=(cl((s[0]||0)*18,7)-tl)*.12;
var gs=window._gs||0,amp=Math.min(1.6,Math.log(1+Math.abs(gs))/Math.LN10*.22),ag=Date.now()-(window.__bm||0);
if(ag<140)amp+=1.2*(1-ag/140);
sx=(Math.random()-.5)*2*amp;sy=(Math.random()-.5)*2*amp;
}
ang+=((sw?26*Math.sin(t*.55):0)-ang)*.08;
c.style.transform='perspective(720px) translate('+(vx+sx).toFixed(2)+'px,'+(vy+sy).toFixed(2)+'px) rotateY('+ang.toFixed(2)+'deg) rotateZ('+tl.toFixed(2)+'deg) scale(1.12)';
}
requestAnimationFrame(loop)}
requestAnimationFrame(loop);
})();
