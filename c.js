(function(){
var g=document.getElementById('gsrc'),f=document.getElementById('fsb'),c=document.getElementById('crt'),gc=document.getElementById('c');
if(!g||!f||!c||!gc)return;
g.textContent=g.textContent
.replace('var wz=window._wz,bk=30-wz*17,up=9-wz*5;CF=ship.f;','var wz=window._wz,bk=30-wz*17,up=9-wz*5;if(window._cv){bk=-3;up=1}CF=ship.f;')
.replace('drawDart(sc,rl);ctx.globalAlpha=1;','window._cv||drawDart(sc,rl);ctx.globalAlpha=1;')
.replace('(gLand?[]:[[-3,2.2]','(gLand||window._cv?[]:[[-3,2.2]');
var T,rn,sc,cam,cv,gt,ball,built=0,loading=0,run=0,sw=0,ang=.6,el=.25,dist=3,tgt=3,lw=0,lh=0,q=[],pd=0,seed=5;
function R(){seed=seed*16807%2147483647;return(seed-1)/2147483646}
function mk(w,h){var k=document.createElement('canvas');k.width=w;k.height=h;return k}
function env(){var k=mk(512,256),x=k.getContext('2d'),gr=x.createLinearGradient(0,0,0,256),i;
gr.addColorStop(0,'#1a2b55');gr.addColorStop(.5,'#9fb6e0');gr.addColorStop(.52,'#243055');gr.addColorStop(1,'#05060d');x.fillStyle=gr;x.fillRect(0,0,512,256);
x.fillStyle='#ffffff';for(i=0;i<6;i++)x.fillRect(i*85+12,30,40,12);
var t=new T.CanvasTexture(k);t.mapping=T.EquirectangularReflectionMapping;t.encoding=T.sRGBEncoding;return t}
function build(){
rn=new T.WebGLRenderer({alpha:false,antialias:true});
rn.setClearColor(0x02030a,1);rn.outputEncoding=T.sRGBEncoding;rn.toneMapping=T.ACESFilmicToneMapping;rn.toneMappingExposure=1.15;
cv=rn.domElement;cv.style.cssText='display:block;width:100%;height:100%;pointer-events:none';
sc=new T.Scene();sc.environment=env();
cam=new T.PerspectiveCamera(50,448/512,.01,400);
var n=2200,pos=new Float32Array(n*3),col=new Float32Array(n*3),i,a,b,r,cc=[[1,1,1],[1,.75,.5],[.6,.8,1],[1,.6,.9]];
for(i=0;i<n;i++){a=R()*6.2832;b=Math.acos(2*R()-1);r=70+R()*20;pos[i*3]=r*Math.sin(b)*Math.cos(a);pos[i*3+1]=r*Math.cos(b);pos[i*3+2]=r*Math.sin(b)*Math.sin(a);var q2=cc[R()*4|0];col[i*3]=q2[0];col[i*3+1]=q2[1];col[i*3+2]=q2[2]}
var sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(pos,3));sg.setAttribute('color',new T.BufferAttribute(col,3));
sc.add(new T.Points(sg,new T.PointsMaterial({size:.5,vertexColors:true,sizeAttenuation:true})));
gt=new T.CanvasTexture(gc);gt.encoding=T.sRGBEncoding;gt.minFilter=T.LinearFilter;gt.generateMipmaps=false;
ball=new T.Mesh(new T.SphereGeometry(.5,96,64),new T.MeshBasicMaterial({map:gt,side:T.DoubleSide}));sc.add(ball);
var glass=new T.Mesh(new T.SphereGeometry(.53,96,64),new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.1,roughness:0,metalness:0,clearcoat:1,clearcoatRoughness:0,envMapIntensity:3,depthWrite:false}));sc.add(glass);
var hl=new T.Mesh(new T.SphereGeometry(.56,48,32),new T.MeshBasicMaterial({color:0x6aa8ff,transparent:true,opacity:.07,side:T.BackSide,depthWrite:false}));sc.add(hl);
}
function frame(){
if(!window._cv){run=0;return}
requestAnimationFrame(frame);
var W=c.clientWidth,Hh=c.clientHeight;
if(W&&(W!==lw||Hh!==lh)){lw=W;lh=Hh;rn.setPixelRatio(Math.min(2,window.devicePixelRatio||1));rn.setSize(W,Hh,false);cam.aspect=W/Hh;cam.updateProjectionMatrix()}
gt.needsUpdate=true;
if(sw)ang+=.006;
dist+=(tgt-dist)*.12;
var ce=Math.cos(el);
cam.position.set(Math.sin(ang)*ce*dist,Math.sin(el)*dist,Math.cos(ang)*ce*dist);
cam.lookAt(0,0,0);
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
function zoom(k){tgt=Math.max(.02,Math.min(60,tgt*k))}
gc.addEventListener('wheel',function(e){if(!window._cv)return;e.preventDefault();zoom(e.deltaY>0?1.12:.89)},{passive:false});
function pdist(e){var a=e.touches[0],b=e.touches[1];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
gc.addEventListener('touchstart',function(e){if(window._cv&&e.touches.length===2)pd=pdist(e)},{passive:true});
gc.addEventListener('touchmove',function(e){if(window._cv&&e.touches.length===2){var d=pdist(e);if(pd)zoom(pd/d);pd=d}},{passive:true});
gc.addEventListener('touchend',function(){pd=0},{passive:true});
var b=document.createElement('span');
b.textContent='COCKPIT VIEW';
b.style.cssText=f.style.cssText;
f.after(b);
var b2=document.createElement('span');
b2.textContent='SWIVEL';
b2.style.cssText=f.style.cssText;
b.after(b2);
var bi=document.createElement('span');bi.textContent='ZOOM IN';bi.style.cssText=f.style.cssText;b2.after(bi);
var bo=document.createElement('span');bo.textContent='ZOOM OUT';bo.style.cssText=f.style.cssText;bi.after(bo);
b.onclick=function(){
if(window._cv){window._cv=0;if(cv&&cv.parentNode)cv.parentNode.removeChild(cv);return}
window._cv=1;
loadT(function(){
if(!window._cv)return;
try{if(!built){build();built=1}c.appendChild(cv);if(!run){run=1;lw=0;frame()}}
catch(e){window._cv=0;try{c.innerHTML=''}catch(x){}}
});
};
b2.onclick=function(){sw=!sw};
bi.onclick=function(){zoom(.6)};
bo.onclick=function(){zoom(1.7)};
})();
