(function(){
var g=document.getElementById('gsrc'),f=document.getElementById('fsb'),c=document.getElementById('crt');
if(!g||!f||!c)return;
g.textContent=g.textContent
.replace('var wz=window._wz,bk=30-wz*17,up=9-wz*5;CF=ship.f;','var wz=window._wz,bk=30-wz*17,up=9-wz*5;if(window._cv){bk=-3;up=1}try{window._gs=typeof gSp==\'number\'?gSp:0;window._sh=[ship.bank,ship.f[0],ship.f[1],ship.f[2],ship.u[0],ship.u[1],ship.u[2]]}catch(e){}CF=ship.f;')
.replace('drawDart(sc,rl);ctx.globalAlpha=1;','window._cv||drawDart(sc,rl);ctx.globalAlpha=1;')
.replace('(gLand?[]:[[-3,2.2]','(gLand||window._cv?[]:[[-3,2.2]');
var SE=[],GT,T,rn,sc,cam,cv,built=0,loading=0,run=0,sw=0,ang=0,vx=0,vy=0,tl=0,pf=null,t0=Date.now(),lw=0,lh=0,q=[],seed=7;
function R(){seed=seed*16807%2147483647;return(seed-1)/2147483646}
function mk(w,h){var k=document.createElement('canvas');k.width=w;k.height=h;return k}
function cl(v,m){return v>m?m:v<-m?-m:v}
function tex(k,enc){var t=new T.CanvasTexture(k);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(enc)t.encoding=T.sRGBEncoding;return t}
function suv(gm,sx,sy){var u=gm.attributes.uv,i;for(i=0;i<u.count;i++)u.setXY(i,u.getX(i)*sx,u.getY(i)*sy);u.needsUpdate=true}
// real white marble: soft clouds and branching grey veins
function marble(sz,grid){
var k=mk(sz,sz),x=k.getContext('2d'),i,gr;
x.fillStyle='#f4f5f8';x.fillRect(0,0,sz,sz);
for(i=0;i<46;i++){var px=R()*sz,py=R()*sz,pr=sz*(.1+R()*.3),v=200+R()*44|0;gr=x.createRadialGradient(px,py,0,px,py,pr);gr.addColorStop(0,'rgba('+v+','+(v+4)+','+(v+12)+',.4)');gr.addColorStop(1,'rgba(240,242,246,0)');x.fillStyle=gr;x.fillRect(0,0,sz,sz)}
x.lineCap='round';x.lineJoin='round';x.filter='blur(.7px)';
function vein(x0,y0,a0,len,w,al,dep){
var px=x0,py=y0,a=a0,n=len/6|0,j,br=[];
x.beginPath();x.moveTo(px,py);
for(j=0;j<n;j++){a+=(R()-.5)*.55;px+=Math.cos(a)*6;py+=Math.sin(a)*6;x.lineTo(px,py);if(dep<2&&R()<.045)br.push([px,py,a])}
x.strokeStyle='rgba(92,102,124,'+al+')';x.lineWidth=w;x.stroke();
br.forEach(function(b){vein(b[0],b[1],b[2]+(R()<.5?-1:1)*(.5+R()),len*.35,w*.55,al*.8,dep+1)});
}
for(i=0;i<16;i++)vein(sz*(.08+R()*.84),sz*(.08+R()*.84),R()*6.28,sz*(.5+R()*.7),1.2+R()*3,.3+R()*.4,0);
x.filter='none';
if(grid){x.strokeStyle='rgba(140,150,168,.7)';x.lineWidth=3;x.beginPath();x.moveTo(0,0);x.lineTo(sz,0);x.moveTo(0,0);x.lineTo(0,sz);x.moveTo(sz/2,0);x.lineTo(sz/2,sz);x.moveTo(0,sz/2);x.lineTo(sz,sz/2);x.stroke()}
return tex(k,1);
}
// quilted white leather: colour map and bump map
function quilt(){
var s=256,d=128,k=mk(s,s),x=k.getContext('2d'),b=mk(s,s),y=b.getContext('2d'),n,m,i,gr;
x.fillStyle='#f6f6f4';x.fillRect(0,0,s,s);y.fillStyle='#6c6c6c';y.fillRect(0,0,s,s);
for(n=-6;n<=8;n++)for(m=-6;m<=8;m++){var cx=(n+m+1)*d/2,cy=(m-n)*d/2;gr=y.createRadialGradient(cx,cy,0,cx,cy,d*.62);gr.addColorStop(0,'rgba(255,255,255,.8)');gr.addColorStop(1,'rgba(255,255,255,0)');y.fillStyle=gr;y.fillRect(cx-d,cy-d,d*2,d*2)}
x.strokeStyle='rgba(150,152,160,.6)';x.lineWidth=2.4;y.strokeStyle='#202020';y.lineWidth=7;
for(n=-6;n<=8;n++){
x.beginPath();x.moveTo(n*d,0);x.lineTo(n*d+s,s);x.moveTo(n*d,0);x.lineTo(n*d-s,s);x.stroke();
y.beginPath();y.moveTo(n*d,0);y.lineTo(n*d+s,s);y.moveTo(n*d,0);y.lineTo(n*d-s,s);y.stroke();}
for(n=-6;n<=8;n++)for(m=-6;m<=8;m++){var bx=(n+m)*d/2,by=(m-n)*d/2;
x.fillStyle='rgba(168,170,180,.95)';x.beginPath();x.arc(bx,by,5,0,6.3);x.fill();
x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(bx-1.4,by-1.4,1.8,0,6.3);x.fill();
y.fillStyle='#080808';y.beginPath();y.arc(bx,by,6,0,6.3);y.fill();}
var id=x.getImageData(0,0,s,s),dt=id.data;for(i=0;i<dt.length;i+=4){var v=(R()-.5)*9;dt[i]+=v;dt[i+1]+=v;dt[i+2]+=v}x.putImageData(id,0,0);
var ib=y.getImageData(0,0,s,s),db=ib.data;for(i=0;i<db.length;i+=4){var w=(R()-.5)*22;db[i]+=w;db[i+1]+=w;db[i+2]+=w}y.putImageData(ib,0,0);
var qc=tex(k,1),qb=tex(b,0);qc.repeat.set(4,4);qb.repeat.set(4,4);
return[qc,qb];
}
function env(){var k=mk(512,256),x=k.getContext('2d'),gr=x.createLinearGradient(0,0,0,256),i;
gr.addColorStop(0,'#dfeaff');gr.addColorStop(.45,'#ffffff');gr.addColorStop(.55,'#e9edf3');gr.addColorStop(1,'#8e98ab');x.fillStyle=gr;x.fillRect(0,0,512,256);
x.fillStyle='#ffffff';for(i=0;i<8;i++)x.fillRect(i*64+10,20,34,10);
x.fillStyle='rgba(94,200,255,.8)';x.fillRect(0,126,512,3);
var t=new T.CanvasTexture(k);t.mapping=T.EquirectangularReflectionMapping;t.encoding=T.sRGBEncoding;return t}
function scr(w,h,sv){var k=mk(w,h),x=k.getContext('2d'),i;
x.fillStyle='#04162a';x.fillRect(0,0,w,h);x.strokeStyle='rgba(94,200,255,.35)';x.lineWidth=1;
for(i=0;i<w;i+=w/12){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}
for(i=0;i<h;i+=h/6){x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}
x.strokeStyle='#7fe0ff';x.lineWidth=2;x.beginPath();
for(i=0;i<=w;i+=6){var yy=h*.5+Math.sin(i*.05+sv)*h*.22+Math.sin(i*.17)*h*.08;if(i)x.lineTo(i,yy);else x.moveTo(i,yy)}
x.stroke();x.fillStyle='rgba(94,200,255,.8)';
for(i=0;i<5;i++)x.fillRect(w*.06+i*w*.17,h*.8,w*.1,h*.08*(1+(i*sv)%3));
var t=new T.CanvasTexture(k);t.encoding=T.sRGBEncoding;return t}
function blob(){var k=mk(128,128),x=k.getContext('2d'),gr=x.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(40,48,66,.55)');gr.addColorStop(1,'rgba(40,48,66,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);return new T.CanvasTexture(k)}
function box(w,h,d,m,x,y,z){var b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);sc.add(b);return b}
function plane(w,h,m,x,y,z,rx,ry){var p=new T.Mesh(new T.PlaneGeometry(w,h),m);p.position.set(x,y,z);p.rotation.set(rx||0,ry||0,0);sc.add(p);return p}
function rrs(w,h,r){var s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
function ext(w,h,r,d,bv){var gm=new T.ExtrudeGeometry(rrs(w,h,r),{depth:d,bevelEnabled:true,bevelThickness:bv,bevelSize:bv,bevelSegments:5,curveSegments:10});gm.translate(0,0,-d/2);return gm}
function build(){
rn=new T.WebGLRenderer({alpha:true,antialias:true});
rn.setClearColor(0x000000,0);rn.outputEncoding=T.sRGBEncoding;rn.toneMapping=T.ACESFilmicToneMapping;rn.toneMappingExposure=1.25;
cv=rn.domElement;cv.style.cssText='display:block;width:100%;height:100%';
sc=new T.Scene();sc.environment=env();
cam=new T.PerspectiveCamera(64,448/512,.1,60);cam.rotation.order='YXZ';
var H=3.4,P=[[-4.2,4],[-4.2,-4],[-2.8,-8],[2.8,-8],[4.2,-4],[4.2,4]];
var wm=new T.MeshStandardMaterial({map:marble(1024,0),roughness:.3,metalness:0,envMapIntensity:.7,side:T.DoubleSide});
var fm=new T.MeshStandardMaterial({map:marble(1024,1),roughness:.07,metalness:.08,envMapIntensity:1.1,side:T.DoubleSide});
var cm=new T.MeshStandardMaterial({color:0xf4f5f8,roughness:.22,metalness:.15,envMapIntensity:1});
var ch=new T.MeshStandardMaterial({color:0xdfe3ea,metalness:1,roughness:.12,envMapIntensity:1.3});
var qq=quilt();
var lm=new T.MeshPhysicalMaterial({color:0xffffff,map:qq[0],bumpMap:qq[1],bumpScale:3,roughness:.42,metalness:0,clearcoat:.5,clearcoatRoughness:.35,envMapIntensity:.9});
var led=new T.MeshBasicMaterial({color:0x5ec8ff}),wh=new T.MeshBasicMaterial({color:0xffffff});
function wallSeg(a,b,y0,y1){var L=Math.hypot(b[0]-a[0],b[1]-a[1]),gm=new T.PlaneGeometry(L,y1-y0);suv(gm,L/4,(y1-y0)/4);var m=new T.Mesh(gm,wm);m.position.set((a[0]+b[0])/2,(y0+y1)/2,(a[1]+b[1])/2);m.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);sc.add(m)}
var i;
for(i=0;i<P.length;i++){var a=P[i],b=P[(i+1)%P.length];
wallSeg(a,b,0,H);
var L=Math.hypot(b[0]-a[0],b[1]-a[1]),ry=-Math.atan2(b[1]-a[1],b[0]-a[0]),mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;
[.04,H-.05].forEach(function(yy){var s=new T.Mesh(new T.BoxGeometry(L,.04,.04),led);s.position.set(mx,yy,mz);s.rotation.y=ry;sc.add(s)});
box(.2,H,.2,cm,a[0],H/2,a[1]);}
var sh=new T.Shape();P.forEach(function(p,j){if(j)sh.lineTo(p[0],-p[1]);else sh.moveTo(p[0],-p[1])});
var fg=new T.ShapeGeometry(sh);fg.rotateX(-Math.PI/2);suv(fg,.25,.25);
sc.add(new T.Mesh(fg,fm));
var cg=fg.clone(),ce=new T.Mesh(cg,wm);ce.position.y=H;sc.add(ce);
// window frame at the far end

// ceiling light panels
box(3.6,.03,1.0,wh,0,H-.03,-3.2);box(2.4,.03,.8,wh,0,H-.03,-6.2);box(2.4,.03,.8,wh,0,H-.03,0);
// main console in front of the window

// side consoles with long screens
[-1,1].forEach(function(s){box(.8,.8,3,cm,s*3.8,.4,-2.5);box(.9,.05,3.1,cm,s*3.8,.82,-2.5);plane(2.8,.3,new T.MeshBasicMaterial({map:scr(512,64,s+3)}),s*3.39,.62,-2.5,0,-s*Math.PI/2)});
// lights
sc.add(new T.HemisphereLight(0xffffff,0xb9c2d4,.55));
[[0,3.1,-3],[0,3.1,0.5],[0,3.1,-6.2],[0,3,3]].forEach(function(p){var l=new T.PointLight(0xffffff,.9,14);l.position.set(p[0],p[1],p[2]);sc.add(l)});
[-3.5,3.5].forEach(function(x){var l=new T.PointLight(0x5ec8ff,.5,8);l.position.set(x,.4,-4);sc.add(l)});
// seats: padded white leather on chrome pedestals
var bt=blob();
function seat(x,z,ry){
var G=new T.Group(),m;
m=new T.Mesh(new T.CylinderGeometry(.3,.34,.05,40),ch);m.position.y=.025;G.add(m);
m=new T.Mesh(new T.CylinderGeometry(.045,.06,.38,20),ch);m.position.y=.23;G.add(m);
m=new T.Mesh(new T.CylinderGeometry(.2,.24,.07,32),ch);m.position.y=.44;G.add(m);
m=new T.Mesh(ext(.6,.58,.12,.12,.04),lm);m.rotation.x=-Math.PI/2;m.position.set(0,.55,0);G.add(m);
m=new T.Mesh(ext(.58,.68,.2,.12,.045),lm);m.position.set(0,.98,.28);m.rotation.x=.16;G.add(m);
m=new T.Mesh(ext(.3,.17,.07,.1,.035),lm);m.position.set(0,1.4,.31);m.rotation.x=.16;G.add(m);
m=new T.Mesh(new T.CylinderGeometry(.03,.03,.1,16),ch);m.position.set(0,1.27,.3);G.add(m);
[-1,1].forEach(function(s){
m=new T.Mesh(new T.CapsuleGeometry(.04,.34,6,14),lm);m.rotation.x=Math.PI/2;m.position.set(s*.38,.8,.02);G.add(m);
m=new T.Mesh(new T.CylinderGeometry(.025,.025,.22,12),ch);m.position.set(s*.38,.66,.05);G.add(m)});
m=new T.Mesh(new T.PlaneGeometry(1.2,1.2),new T.MeshBasicMaterial({map:bt,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.01;G.add(m);
G.rotation.order='YXZ';G.position.set(x,0,z);G.rotation.y=ry;G.userData.p=[x,z];sc.add(G);SE.push(G);
}
// glass ball in the centre showing the view, seats in a ring around it facing it
var BX=0,BY=1.35,BZ=-2.2,k;
var gt=new T.CanvasTexture(document.getElementById('c'));gt.encoding=T.sRGBEncoding;gt.minFilter=T.LinearFilter;GT=gt;
var inner=new T.Mesh(new T.SphereGeometry(.95,64,48),new T.MeshBasicMaterial({map:gt}));inner.position.set(BX,BY,BZ);sc.add(inner);
var glass=new T.Mesh(new T.SphereGeometry(1.05,64,48),new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.14,roughness:0,metalness:0,clearcoat:1,clearcoatRoughness:0,envMapIntensity:2.5,depthWrite:false}));glass.position.set(BX,BY,BZ);sc.add(glass);
var rim=new T.Mesh(new T.TorusGeometry(.6,.03,16,64),led);rim.rotation.x=Math.PI/2;rim.position.set(BX,.32,BZ);sc.add(rim);
var ped=new T.Mesh(new T.CylinderGeometry(.5,.7,.22,48),ch);ped.position.set(BX,.11,BZ);sc.add(ped);
var stem=new T.Mesh(new T.CylinderGeometry(.22,.3,.55,32),ch);stem.position.set(BX,.5,BZ);sc.add(stem);
var bl=new T.PointLight(0x9fdcff,1.2,9);bl.position.set(BX,BY,BZ);sc.add(bl);
for(k=0;k<6;k++){var a=k*Math.PI/3+Math.PI/6;seat(BX+Math.sin(a)*2.3,BZ+Math.cos(a)*2.3,a)}
}
// the whole cockpit moves with the ship: sway, tilt, shake, a kick when firing, and the swivel look-around
function frame(){
if(!window._cv){run=0;return}
requestAnimationFrame(frame);
var W=c.clientWidth,Hh=c.clientHeight;
if(W&&(W!==lw||Hh!==lh)){lw=W;lh=Hh;rn.setPixelRatio(Math.min(2,window.devicePixelRatio||1));rn.setSize(W,Hh,false);cam.aspect=W/Hh;cam.updateProjectionMatrix()}
var s=window._sh,t=(Date.now()-t0)/1000,sx=0,sy=0,amp=0;
if(s){
var f1=[s[1],s[2],s[3]],u=[s[4],s[5],s[6]],r=[u[1]*f1[2]-u[2]*f1[1],u[2]*f1[0]-u[0]*f1[2],u[0]*f1[1]-u[1]*f1[0]];
if(pf){var d=[f1[0]-pf[0],f1[1]-pf[1],f1[2]-pf[2]],yw=d[0]*r[0]+d[1]*r[1]+d[2]*r[2],pt=d[0]*u[0]+d[1]*u[1]+d[2]*u[2];
vx+=(cl(-yw*500,9)-vx)*.15;vy+=(cl(pt*500,7)-vy)*.15}
pf=f1;
tl+=(cl((s[0]||0)*18,7)-tl)*.12;
var gs=window._gs||0,ag=Date.now()-(window.__bm||0);
amp=Math.min(1.6,Math.log(1+Math.abs(gs))/Math.LN10*.22);
if(ag<140)amp+=1.2*(1-ag/140);
sx=(Math.random()-.5)*2*amp;sy=(Math.random()-.5)*2*amp;
}
if(sw)ang+=.006;
GT.needsUpdate=true;
// the room stays still: only the seats tilt, sway and shake with the ship
SE.forEach(function(G,n){G.rotation.x=vy*.006+sy*.004;G.rotation.z=tl*.014+vx*.004+sx*.004;G.position.y=Math.abs(sy)*.01});
cam.position.set(Math.sin(ang)*3.4,1.5,-2.2+Math.cos(ang)*3.4);
cam.lookAt(0,1.2,-2.2);
rn.render(sc,cam);
}
function loadT(cb){
if(T){cb();return}
q.push(cb);if(loading)return;loading=1;
var s=document.createElement('script');
s.src='https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js';
s.onload=function(){T=window.THREE;var a=q;q=[];a.forEach(function(h){h()})};
s.onerror=function(){loading=0;q=[];window._cv=0};
document.head.appendChild(s);
}
var b=document.createElement('span');
b.textContent='COCKPIT VIEW';
b.style.cssText=f.style.cssText;
f.after(b);
var b2=document.createElement('span');
b2.textContent='SWIVEL';
b2.style.cssText=f.style.cssText;
b.after(b2);
b.onclick=function(){
if(window._cv){window._cv=0;if(cv&&cv.parentNode)cv.parentNode.removeChild(cv);pf=null;return}
window._cv=1;
loadT(function(){
if(!window._cv)return;
try{if(!built){build();built=1}c.appendChild(cv);if(!run){run=1;lw=0;frame()}}
catch(e){window._cv=0;try{c.innerHTML=''}catch(x){}}
});
};
b2.onclick=function(){sw=!sw};
})();
