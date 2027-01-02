// Fogyglow input + teleporter + alien-in-brig layer (v136 — safe one-shot alien loader)
// Loaded by c.js as i.js — save this whole file as i.js in the fogy-space repo
(function(){
var KR={u:0,d:0,l:0,r:0,q:0,e:0},kOn=0,pf0=0,pst=0,vrB=null,tsel=-1,tdn=null;
function kFlag(k){
if(k==='ArrowUp'||k==='w'||k==='W')return 'u';
if(k==='ArrowDown'||k==='s'||k==='S')return 'd';
if(k==='ArrowLeft'||k==='a'||k==='A')return 'l';
if(k==='ArrowRight'||k==='d'||k==='D')return 'r';
if(k==='q'||k==='Q')return 'q';
if(k==='e'||k==='E')return 'e';
return null}
window.addEventListener('keydown',function(e){
var k=e.key;if(!k)return;
if(k===' '||k==='f'||k==='F'){if(window._fl)window._fl(1);return}
if(!window._cv)return;var f=kFlag(k);if(f)KR[f]=1;
},true);
window.addEventListener('keyup',function(e){
var k=e.key;if(!k)return;
if(k===' '||k==='f'||k==='F'){if(window._fl)window._fl(0);return}
var f=kFlag(k);if(f)KR[f]=0;
},true);
function pad(){
try{var gps=navigator.getGamepads?navigator.getGamepads():[];for(var i=0;i<gps.length;i++){if(gps[i]&&gps[i].connected)return gps[i]}}catch(e){}
return null}
function others(){var u=window._U;return (u&&u.o)||[]}
function relCell(k){var m=MOVS[k];if(!m||m.rel)return;m.rel=1;m.st=0;m.tmr=0;m.cool=1;m.lo=-20;m.hi=20;m.zl=-20;m.zh=20;if(!window._fob){try{window._fob=buildFurn()}catch(e){}}m.ob=[[-2.45,-1.10,-2.15,-0.40],[-2.45,-1.10,-4.25,-2.45]].concat(window._fob||[]);m.w.position.x=0;m.w.position.z=-5.5;m.tx=null;navPick(m);try{if(m.alt)m.alt.visible=false;if(m.bm)m.bm.visible=true;if(m.an&&m.an.wA){if(m.an.iA)m.an.iA.fadeOut(.2);m.an.wA.paused=false;m.an.wA.enabled=true;m.an.wA.reset().play();m.an.wA.setEffectiveWeight(1)}if(!m.attm){m.wk=1;m.wl=999}}catch(e){}}
window._md=function(o,u){
if(o.k!=='f')return;
var x=o.x,W=320,H=200,E=(u&&u.o)||[],i;
x.save();
x.fillStyle='rgba(2,8,18,.88)';x.fillRect(0,H-42,W,42);
x.strokeStyle='rgba(94,200,255,.5)';x.lineWidth=1;x.strokeRect(.5,H-41.5,W-1,41);
x.font='11px monospace';x.textAlign='left';
if(!E.length){x.fillStyle='#5ec8ff';x.fillText('NO OTHER SHIPS ONLINE',10,H-16)}
else{
x.fillStyle='#5ec8ff';x.fillText('ONLINE SHIPS '+E.length+' - TAP ONE',8,H-28);
for(i=0;i<E.length&&i<4;i++){
var bx=8+i*76,on=(i===tsel);
x.fillStyle=on?'#ffb84d':'#143a52';x.fillRect(bx,H-24,64,17);
x.fillStyle=on?'#000':'#bfe8ff';x.fillText('SHIP '+(i+1),bx+9,H-11);
}}
x.fillStyle='rgba(2,8,18,.88)';x.fillRect(0,H-84,W,42);
x.strokeStyle='rgba(94,200,255,.5)';x.lineWidth=1;x.strokeRect(.5,H-83.5,W-1,41);
x.fillStyle='#5ec8ff';x.fillText('CELLS - LIVE FEED - TAP TO OPEN',8,H-70);
for(i=0;i<2;i++){
var cxm=8+i*80,cmv=MOVS[i],cfo=(cmv&&cmv.rel);
x.fillStyle=cfo?'#ffb84d':'#143a52';x.fillRect(cxm,H-66,72,20);
x.fillStyle=cfo?'#000':'#bfe8ff';x.fillText('CELL '+(i+1),cxm+6,H-52);
if(cmv){var cpx=cxm+54+Math.max(0,Math.min(12,Math.round((cmv.w.position.x+1)*5)));x.fillStyle=cfo?'#000':'#7fe0ff';x.fillRect(cpx,H-61,3,8)}
}
x.restore()};
document.addEventListener('pointerdown',function(e){tdn={x:e.clientX,y:e.clientY,t:Date.now()};},true);
document.addEventListener('pointerup',function(e){
if(!window._cv||!tdn)return;
var d=tdn;tdn=null;
if(Date.now()-d.t>450||Math.hypot(e.clientX-d.x,e.clientY-d.y)>10)return;
var T=window.THREE,cm=window._cm,M=window._mn;
if(!T||!cm||!M)return;
var c=document.getElementById('crt');if(!c)return;
var r=c.getBoundingClientRect();
var rc=new T.Raycaster();
rc.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),cm);
var hs=rc.intersectObjects(M.map(function(o){return o.s}),false);
if(!hs.length)return;
var mi=M.findIndex(function(o){return o.s===hs[0].object}),o=M[mi],uv=hs[0].uv;
if(!o||o.k!=='f'||!uv)return;
if(uv.y>0.44)return;
var px=uv.x*320;
if(uv.y>0.22){if(px>=8&&px<80)relCell(0);else if(px>=88&&px<160)relCell(1);return}
var E=others(),n=Math.min(E.length,4);
if(!n)return;
for(var i=0;i<n;i++){var bx=8+i*76;if(px>=bx&&px<=bx+64){tsel=(tsel===i?-1:i);return}}
},true);
// ---- alien in the BRIG cells (loads ONCE, never retries) ----
function hud(t,off){}
function lite(m,done){
try{
var Q=[],i=0;
m.traverse(function(o){
try{
if(o.isMesh){
var ms=Array.isArray(o.material)?o.material:[o.material];
for(var q=0;q<ms.length;q++){
var mt=ms[q];if(!mt)continue;
for(var kk in mt){
var tx=mt[kk];
if(tx&&tx.isTexture&&tx.image){
var im=tx.image,w=im.width||512,h=im.height||512;
if(w>128||h>128)Q.push([mt,kk,tx]);
}
}
try{mt.needsUpdate=true}catch(e){}
}
}
}catch(e){}
});
function step(){
try{
var t0=Date.now();
while(i<Q.length&&Date.now()-t0<8){
var j=Q[i++],mt=j[0],kk=j[1],tx=j[2];
try{
var im=tx.image,w=im.width||512,h=im.height||512,s2=128/Math.max(w,h),cv=document.createElement('canvas');
cv.width=Math.max(1,Math.round(w*s2));cv.height=Math.max(1,Math.round(h*s2));
cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
var nt=new window.THREE.CanvasTexture(cv);nt.flipY=tx.flipY;nt.wrapS=tx.wrapS;nt.wrapT=tx.wrapT;
if(tx.colorSpace!==undefined)nt.colorSpace=tx.colorSpace;
nt.needsUpdate=true;mt[kk]=nt;try{tx.dispose()}catch(e){}
}catch(e){}
}
}catch(e){}
if(i<Q.length)setTimeout(step,0);else if(done)try{done()}catch(e){}
}
if(Q.length)step();else if(done)try{done()}catch(e){}
}catch(e){if(done)try{done()}catch(e){}}
}
var alW=[],alX=null;
function alVis(){
try{
if(!alW.length)return;
var T=window.THREE,F=window._fg;
if(!T||!F)return;
for(var i=0;i<alW.length;i++){
var w=alW[i];if(!w.parent)continue;
if(!alX)alX=new T.Vector3();
w.getWorldPosition(alX);
var dx6=F.x-alX.x,dz6=F.z-alX.z;
w.visible=(dx6*dx6+dz6*dz6)<130;
}
}catch(e){}
}
function putAlien(){
if(window._alD)return;
var T=window.THREE;
if(!T||!T.GLTFLoader||!window._mn||!window._mn.length)return;
if(!window._mn[0].g||!window._mn[0].g.parent)return;
var sc=window._mn[0].g.parent,GS=[],i,o;
for(i=0;i<sc.children.length;i++){o=sc.children[i];if(Math.abs(Math.abs(o.position.x)-4.1285)<.01&&Math.abs(o.position.z+4.953)<.01)GS.push(o)}
if(!GS.length)return;
window._alD=1;
function loadInto(file,tag,cellx,next){
var urls=['https://cdn.jsdelivr.net/gh/gesbc/fogy-model@main/'+file,'https://raw.githubusercontent.com/gesbc/fogy-model/main/'+file],ui=0;
hud(tag+' LOADING');
function go(){
if(ui>=urls.length){hud(tag+' FAIL',6000);if(next)setTimeout(next,500);return}
new T.GLTFLoader().load(urls[ui],function(g){
try{
var m=g.scene;var ANI=(g.animations||[]).slice();g.animations=null;
lite(m,function(){
try{
m.updateMatrixWorld(true);
var bx=new T.Box3().setFromObject(m),h=bx.max.y-bx.min.y||1,k=1.8/h;
var cr=new T.Vector3();bx.getCenter(cr);
var dz=bx.max.z-bx.min.z||1,dx=bx.max.x-bx.min.x||1;
if(dz*k>.6)k=(.6/dz)*k;
if(dx*k>1.8)k=(1.8/dx)*k;
if(tag==='ALIEN')k*=2;
var zf=(bx.max.z-cr.z)*k,zc=-6.45-zf;
m.scale.setScalar(k);m.position.set(-cr.x*k,-bx.min.y*k,-cr.z*k);
var rad=Math.max(dx*k,dz*k)*.5;
var pg=[],pi;
for(pi=0;pi<GS.length;pi++){if(GS[pi].children&&GS[pi].children.length>30)pg.push(GS[pi])}
if(!pg.length)pg=[GS[0]];
var w=new T.Group();w.add(m);
try{window._bg=pg[0];pg[0].add(w);w.position.set(cellx,0,zc)}catch(e){w.position.set(0,0,-1.5);sc.add(w)}
var ANW=null;
try{if(ANI.length){for(var ak=0;ak<ANI.length;ak++){try{ANI[ak].tracks=ANI[ak].tracks.filter(function(tr){return !/\.position$/.test(tr.name)})}catch(e){}}var wi=0,ii=-1,sw=-1;for(var ak2=0;ak2<ANI.length;ak2++){var nmk=''+(ANI[ak2].name||'');if(/walk/i.test(nmk))wi=ak2;if(/slow/i.test(nmk))sw=ak2;if(/idle|stand|wait|breath/i.test(nmk))ii=ak2}if(tag==='CAPTAIN'&&sw>=0)wi=sw;var mx=new T.AnimationMixer(m),wA=mx.clipAction(ANI[wi]);wA.play();var iA=null;if(ii>=0&&ii!==wi){iA=mx.clipAction(ANI[ii]);iA.play();iA.setEffectiveWeight(0)}ANW={mx:mx,wA:wA,iA:iA};AMIX.push(mx)}}catch(e){}
var MV=null;try{MV={w:w,a:Math.random()*6.28,ch:1.5+Math.random()*2,lo:cellx-1.02+rad,hi:cellx+1.02-rad,zl:-8.92+rad,zh:-6.6,ob:[[cellx-.42,cellx+.42,-8.94,-7.04],[cellx+.56,cellx+1.14,-8.97,-8.53]],bm:m,nr:0,alt:null,an:ANW,st:0,tmr:0,cool:0,md:(tag==='ALIEN')?1:0,rel:0,attm:(tag==='ALIEN')?1:0,hit:0,hitT:0,hc:0,wk:0,wl:0,wt:1+Math.random()*1.5};MOVS.push(MV)}catch(e){}
if(tag==='CAPTAIN')try{loadMad(w,MV,'star_track_mad.glb')}catch(e){}if(tag==='ALIEN')try{loadMad(w,MV,'alein_mad_idle.glb')}catch(e){}if(tag==='ALIEN')try{loadMad(w,MV,'alein_hit.glb','hm')}catch(e){}if(tag==='ALIEN')try{loadMad(w,MV,'alein_lion.glb','lm')}catch(e){}if(tag==='ALIEN')try{loadMad(w,MV,'alein_fist.glb','fm')}catch(e){}if(tag==='CAPTAIN')try{loadMad(w,MV,'star_track_falling_dead.glb','dm')}catch(e){}if(tag==='CAPTAIN'||tag==='ALIEN')try{loadMad(w,MV,(tag==='CAPTAIN'?'star_track_slowwalk.glb':'alein_run.glb'),'wm')}catch(e){}try{if(MV&&MV.an&&MV.an.iA){MV.an.wA.stop();MV.an.iA.reset().play()}else if(MV&&MV.an){MV.an.wA.paused=true}}catch(e){}
hud(tag+' OK '+ANI.length+'c '+((ANI[wi]&&ANI[wi].name)||'?')+' at'+w.position.x.toFixed(1)+','+w.position.z.toFixed(1),0);
if(next)setTimeout(next,600);
}catch(e){hud(tag+' ERR',6000);if(next)setTimeout(next,500)}
});
}catch(e){hud(tag+' ERR',6000);if(next)setTimeout(next,500)}
},undefined,function(){ui++;go()});
}
go();
}
function loadMad(w,MV,fn,slot){
var mf2=fn||'star_track_mad.glb',urls=['https://cdn.jsdelivr.net/gh/gesbc/fogy-model@main/'+mf2,'https://raw.githubusercontent.com/gesbc/fogy-model/main/'+mf2],ui=0;
function go(){
if(ui>=urls.length)return;
new T.GLTFLoader().load(urls[ui],function(g){
try{
var m2=g.scene,AN2=(g.animations||[]).slice();g.animations=null;
lite(m2,function(){
try{
m2.updateMatrixWorld(true);
var bx2=new T.Box3().setFromObject(m2),h2=bx2.max.y-bx2.min.y||1,k2=1.8/h2;
var cr2=new T.Vector3();bx2.getCenter(cr2);
var dz2=bx2.max.z-bx2.min.z||1,dx2=bx2.max.x-bx2.min.x||1;
if(dz2*k2>.6)k2=(.6/dz2)*k2;
if(dx2*k2>1.8)k2=(1.8/dx2)*k2;
if(/alein/i.test(mf2))k2*=2;
m2.scale.setScalar(k2);m2.position.set(-cr2.x*k2,-bx2.min.y*k2,-cr2.z*k2);
m2.visible=false;w.add(m2);
if(AN2.length){if(slot!=='dm'){for(var ai=0;ai<AN2.length;ai++){try{AN2[ai].tracks=AN2[ai].tracks.filter(function(tr){return !/\.position$/.test(tr.name)})}catch(e){}}}var mx2=new T.AnimationMixer(m2);if(slot==='dm'){var ac2=mx2.clipAction(AN2[0]);ac2.setLoop(T.LoopOnce,1);ac2.clampWhenFinished=true;if(MV)MV.dmA=ac2}else{var ac3=mx2.clipAction(AN2[0]);ac3.play();if(MV&&slot==='lm')MV.lmA=ac3}AMIX.push(mx2)}
if(MV)MV[slot||'alt']=m2;
}catch(e){}
});
}catch(e){}
},undefined,function(){ui++;go()});
}
go();
}
loadInto('alein_walkin.glb','ALIEN',0,function(){loadInto('star_track_captin.glb','CAPTAIN',2.1)});
setInterval(function(){for(var i=0;i<MOVS.length;i++){var m=MOVS[i];if(0&&!m.rel){m.rel=1;m.st=0;m.tmr=0;m.cool=1;m.lo=-20;m.hi=20;m.zl=-20;m.zh=20;if(!window._fob){try{window._fob=buildFurn()}catch(e){}}m.ob=[[-2.45,-1.10,-2.15,-0.40],[-2.45,-1.10,-4.25,-2.45]].concat(window._fob||[]);m.w.position.x=(m.attm?1.6:-1.6);m.w.position.z=-5.5;m.tx=null;navPick(m);try{if(m.alt)m.alt.visible=false;if(m.bm)m.bm.visible=true;if(m.an&&m.an.wA){if(m.an.iA)m.an.iA.fadeOut(.2);m.an.wA.paused=false;m.an.wA.enabled=true;m.an.wA.reset().play();m.an.wA.setEffectiveWeight(1)}if(!m.attm){m.wk=1;m.wl=999}}catch(e){}}}},300);
}
function aw(mv,on){var a=mv.an;if(!a)return;try{if(a.iA){if(on){a.iA.fadeOut(.2);a.wA.reset().fadeIn(.2).play()}else{a.wA.fadeOut(.2);a.iA.reset().fadeIn(.2).play()}}else{a.wA.paused=!on}}catch(e){}}
var AMIX=[],MOVS=[],_pm=0;
var POOL=[],PBG=null,FBG=null,PBM={},BTEX=null;
function btex(){try{if(BTEX)return BTEX;var c=document.createElement('canvas');c.width=64;c.height=64;var g=c.getContext('2d');var gr=g.createRadialGradient(32,32,2,32,32,32);gr.addColorStop(0,'rgba(92,0,0,0.97)');gr.addColorStop(.5,'rgba(122,4,4,0.92)');gr.addColorStop(.78,'rgba(74,0,0,0.55)');gr.addColorStop(1,'rgba(46,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(32,32,32,0,6.29);g.fill();BTEX=new window.THREE.CanvasTexture(c);return BTEX}catch(e){return null}}
function puddle(x,z){try{var T=window.THREE;if(!T||!window._bg)return;if(!PBG)PBG=new T.PlaneGeometry(1,1);var tx=btex();if(!PBM.bl)PBM.bl=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});for(var i=0;i<6;i++){var m=new T.Mesh(PBG,PBM.bl);m.rotation.x=-Math.PI/2;m.rotation.z=Math.random()*6.28;var r=(i===0?(.5+Math.random()*.15):(.16+Math.random()*.3));var ox=(i===0?0:(Math.random()-.5)*.5),oz=(i===0?0:(Math.random()-.5)*.5);m.scale.set(r,r,1);m.position.set(x+ox,.012+i*.0015,z+oz);m.visible=false;window._bg.add(m);POOL.push({m:m,t:0,r:r,i:i})}}catch(e){}}
function grow(dt){try{for(var i=0;i<POOL.length;i++){var p=POOL[i];if(p.t>=1)continue;p.t+=dt/(p.i===0?3.4:2.2);if(p.t>1)p.t=1;p.m.visible=true;var s=p.r*(.2+.8*p.t);p.m.scale.set(s,s,1)}}catch(e){}}
function flesh(x,z,n,src){try{var T=window.THREE;if(!T||!window._bg)return;if(!FBG)FBG=new T.PlaneGeometry(1,1);var mats=[];try{if(src)src.traverse(function(o){if(o.isMesh&&o.material&&mats.indexOf(o.material)<0)mats.push(o.material)})}catch(e){}for(var i=0;i<n;i++){var mm=null;if(mats.length){try{mm=mats[Math.floor(Math.random()*mats.length)].clone();mm.side=T.DoubleSide;mm.vertexColors=false}catch(e){mm=null}}if(!mm){if(!PBM.rf)PBM.rf=new T.MeshBasicMaterial({color:0x8f0000,side:T.DoubleSide});mm=PBM.rf}var w=.05+Math.random()*.11,h=.05+Math.random()*.13;var m=new T.Mesh(FBG,mm);m.rotation.x=-Math.PI/2+(Math.random()-.5)*.5;m.rotation.z=Math.random()*6.28;m.scale.set(w,h,1);m.position.set(x+(Math.random()-.5)*.85,.02+Math.random()*.02,z+(Math.random()-.5)*.85);window._bg.add(m)}}catch(e){}}
function wOk(x,z){if(Math.abs(x)<=1.97&&z<=-0.35&&z>=-4.43)return 1;if(Math.abs(x)<=2.78&&z<=-5.07&&z>=-5.95)return 1;if(Math.abs(x)<=.50&&z<=-4.38&&z>=-5.12)return 1;if(Math.abs(x)<=.30&&z<=0.10&&z>=-0.40)return 1;if(Math.abs(x)<=.30&&z>=-0.10&&z<=1.5)return 1;return 0}
function wWOk(x,z){if(wOk(x,z))return 1;if(z<1.5)return 0;try{if(window._bg&&window._fgIn&&window.THREE){var v=new window.THREE.Vector3(x,0,z);window._bg.localToWorld(v);if(window._fgIn(v.x,v.z))return 1}}catch(e){}return 0}
function navAim(px,pz,tx,tz){var sp=pz<-4.75?0:(pz<-0.15?1:2),st=tz<-4.75?0:(tz<-0.15?1:2);if(sp!==st){var b=(sp<st)?(sp===0?-4.75:-0.15):(st===0?-4.75:-0.15),s=(sp<st)?1:-1;if(Math.abs(px)>0.22)return [0,b-s*0.55];return [0,b+s*0.55]}if(sp===2&&pz<1.55&&tz>1.55)return [0,2.0];return null}
function navPick(m){var k,ox,oz,i,ob,bad,z,zs=[[1.9,-4.38,-0.40],[2.7,-5.90,-5.15],[.25,-.05,1.3]],T2=window.THREE;for(k=0;k<24;k++){if(window._bg&&window._fgIn&&T2&&k<18){var wx3=(Math.random()*2-1)*3.7,wz3=-7.2+Math.random()*10.4;if(!window._fgIn(wx3,wz3))continue;var vv=new T2.Vector3(wx3,0,wz3);window._bg.worldToLocal(vv);ox=vv.x;oz=vv.z}else{z=zs[(Math.random()*zs.length)|0];ox=(Math.random()*2-1)*z[0];oz=z[1]+Math.random()*(z[2]-z[1])}bad=0;if(!wWOk(ox,oz))bad=1;if(!bad&&m.ob)for(i=0;i<m.ob.length;i++){ob=m.ob[i];if(ox>ob[0]-.2&&ox<ob[1]+.2&&oz>ob[2]-.2&&oz<ob[3]+.2){bad=1;break}}if(!bad)break}m.tx=ox;m.tz=oz}
function buildFurn(){
var out=[];try{
var T=window.THREE;if(!T||!window._mn||!window._mn[0]||!window._mn[0].g)return out;
var sc=window._mn[0].g.parent;if(!sc)return out;
var g=null;for(var i=0;i<MOVS.length;i++){if(MOVS[i]&&MOVS[i].w&&MOVS[i].w.parent){g=MOVS[i].w.parent;break}}
if(!g)return out;
sc.updateMatrixWorld(true);g.updateMatrixWorld(true);
var bx=new T.Box3(),v=new T.Vector3();
var dp=[];if(window._sd)window._sd.forEach(function(dd){dd.panels.forEach(function(pp2){pp2.o.traverse(function(oo){dp.push(oo)})})});
sc.traverse(function(o){
try{
if(!o.isMesh||!o.geometry||o.visible===false)return;
for(var dk=0;dk<dp.length;dk++){if(dp[dk]===o)return}
bx.setFromObject(o);
var h=bx.max.y-bx.min.y,w=bx.max.x-bx.min.x,d=bx.max.z-bx.min.z;
if(!isFinite(h)||h<0.05||h>1.45)return;
if(w>2.6||d>2.6)return;
if(bx.max.y<0.05)return;
var x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;
for(var c=0;c<8;c++){v.set((c&1)?bx.max.x:bx.min.x,(c&2)?bx.max.y:bx.min.y,(c&4)?bx.max.z:bx.min.z);g.worldToLocal(v);if(v.x<x0)x0=v.x;if(v.x>x1)x1=v.x;if(v.z<z0)z0=v.z;if(v.z>z1)z1=v.z}
if(x1-x0<0.08||z1-z0<0.08)return;
out.push([x0,x1,z0,z1]);
}catch(e){}
});
}catch(e){}
return out}
function figDoors(){
try{
if(!window._sd||!window.THREE)return;
for(var k=0;k<window._sd.length;k++){
var d=window._sd[k],near=0;
for(var j=0;j<MOVS.length;j++){
var mv=MOVS[j];if(!mv.w)continue;
var wv9=mv.w.getWorldPosition(new window.THREE.Vector3());
var wx=wv9.x-d.ox,wz=wv9.z-d.oz,lx=d.c*wx-d.sn*wz,lz=d.sn*wx+d.c*wz;
if(Math.abs(lx-d.dx)<.95&&Math.abs(lz-d.dz)<1.15)near=1;
}
if(near){d.open+=(1-d.open)*.25;d.panels.forEach(function(p){p.o.position.x=p.x0+p.dir*d.open*.62})}
}
}catch(e){}
}
function tick(){
requestAnimationFrame(tick);
try{var tn=performance.now()/1000,dt=_pm?Math.max(0,Math.min(.1,tn-_pm)):0;_pm=tn;for(var mi=0;mi<AMIX.length;mi++)AMIX[mi].update(dt);for(var vi=0;vi<MOVS.length;vi++){var mv=MOVS[vi],pp=mv.w.position,an=mv.an;mv._px=pp.x;mv._pz=pp.z;if(mv.htT>0)mv.htT-=dt;if(mv.st){mv.tmr-=dt;if(mv.tmr<=0){if(mv.st===1){mv.st=2;mv.tmr=2.5;if(mv.alt){mv.alt.visible=true;if(mv.bm)mv.bm.visible=false}}else if(mv.st===2){mv.st=3;mv.tmr=1.6;if(mv.alt&&!mv.md){mv.alt.visible=false;if(mv.bm)mv.bm.visible=true}}else{mv.st=0;mv.cool=1;if(mv.alt){mv.alt.visible=false;if(mv.bm)mv.bm.visible=true}if(an){if(an.iA){try{an.iA.fadeOut(.25)}catch(e){}}else{try{an.wA.paused=false}catch(e){}}try{an.wA.reset().fadeIn(.25).play()}catch(e){}}mv.wk=0;mv.wt=1.2+Math.random()*2;aw(mv,0);mv.a=Math.PI}}}else{if(mv.wk&&!mv.hit){mv.wl-=dt;if(mv.tx!=null){var ntx=mv.tx-pp.x,ntz=mv.tz-pp.z;if(ntx*ntx+ntz*ntz<.04){navPick(mv);ntx=mv.tx-pp.x;ntz=mv.tz-pp.z}var wna=navAim(pp.x,pp.z,mv.tx,mv.tz);if(wna){ntx=wna[0]-pp.x;ntz=wna[1]-pp.z}mv.a=Math.atan2(ntx,ntz)}pp.x+=Math.sin(mv.a)*.45*dt;pp.z+=Math.cos(mv.a)*.45*dt;if(pp.x<mv.lo){pp.x=mv.lo;mv.wl=0;mv.a=-mv.a}if(pp.x>mv.hi){pp.x=mv.hi;mv.wl=0;mv.a=-mv.a}if(pp.z<mv.zl){pp.z=mv.zl;mv.wl=0;mv.a=Math.PI-mv.a}if(pp.z>mv.zh){pp.z=mv.zh;mv.wl=0;mv.a=Math.PI-mv.a}}else{mv.wt-=dt;if(mv.wt<=0&&!(mv.rel&&mv.attm)){mv.wk=1;mv.wl=.45+Math.random()*.5;navPick(mv);aw(mv,1)}}for(var oi=0;oi<mv.ob.length;oi++){var ob=mv.ob[oi];if(pp.x>ob[0]&&pp.x<ob[1]&&pp.z>ob[2]&&pp.z<ob[3]){var dl=pp.x-ob[0],dr=ob[1]-pp.x,df=pp.z-ob[2],db=ob[3]-pp.z,mn=Math.min(dl,dr,df,db);if(mn===dl){pp.x=ob[0];mv.a=-mv.a}else if(mn===dr){pp.x=ob[1];mv.a=-mv.a}else if(mn===df){pp.z=ob[2];mv.a=Math.PI-mv.a}else{pp.z=ob[3];mv.a=Math.PI-mv.a}}}if(mv.wk&&mv.wl<=0){mv.wk=0;mv.wt=1.5+Math.random()*2.5;aw(mv,0)}if(mv.alt&&!mv.rel){if(mv.cool&&pp.z<-6.95)mv.cool=0;if(!mv.cool&&pp.z>-6.85){mv.st=1;mv.tmr=(mv.md?0.02:1.2);if(an){if(an.iA){try{an.wA.fadeOut(.2);an.iA.reset().fadeIn(.2).play()}catch(e){}}else{try{an.wA.paused=true}catch(e){}}}}}}if(mv.rel&&mv.attm){if(mv.hc>0)mv.hc-=dt;if(mv.hit){mv.hitT-=dt;if(mv.eatB&&mv.eatT&&performance.now()>mv.eatT)mv.hitT=0;if(mv.eatB&&mv.eatT&&mv.eatB.dm){try{var epr=Math.min(1,Math.max(0,1-(mv.eatT-performance.now())/120000));cutBody(mv.eatB,epr*8)}catch(e){}try{if(mv.eatB)holdBody(mv)}catch(e){}}if(mv.eatB&&mv.eatT){if(!window._drT)window._drT=0;window._drT-=dt;if(window._drT<=0&&performance.now()<mv.eatT){window._drT=.028+Math.random()*.03;try{dropBlood(pp.x+Math.sin(mv.a)*.2+(Math.random()-.5)*.16,.85+Math.random()*.35,pp.z+Math.cos(mv.a)*.2+(Math.random()-.5)*.16)}catch(e){}}if(!window._gsT)window._gsT=0;window._gsT-=dt;if(window._gsT<=0&&performance.now()<mv.eatT){window._gsT=.03+Math.random()*.03;try{var _gv=new window.THREE.Vector3();(mv.eatB.dm||mv.eatB.w).getWorldPosition(_gv);gushBlood(_gv.x+(Math.random()-.5)*.16,.2+Math.random()*.14,_gv.z+(Math.random()-.5)*.16);gushBlood(_gv.x+(Math.random()-.5)*.24,.26+Math.random()*.16,_gv.z+(Math.random()-.5)*.24)}catch(e){}}}if(mv.hitT<=0){mv.hit=0;mv.hc=2.2;mv.hs=(Math.random()<.5?1:-1)*(0.7+Math.random()*0.7);if(mv.hm)mv.hm.visible=false;if(mv.fm)mv.fm.visible=false;if(mv.lm)mv.lm.visible=false;if(mv.eatB){var bcp=mv.eatB.w.position;var bcm=mv.eatB.dm||mv.eatB.w;try{var _fv=new window.THREE.Vector3();(mv.eatB.dm||mv.eatB.w).getWorldPosition(_fv);flesh(_fv.x,_fv.z,30,bcm)}catch(e){}try{holdEnd(mv.eatB)}catch(e){}mv.eatB.eaten=1;mv.eatB=null}if(mv.bm)mv.bm.visible=true;if(mv.alt)mv.alt.visible=false}}else{var tgx=null,tgz=0,td=99,qi,ddx,ddz,ddt,tgm=null;for(qi=0;qi<MOVS.length;qi++){var oq=MOVS[qi];if(oq!==mv&&!oq.hit&&!(oq===mv.ht&&mv.htT>0)){ddx=oq.w.position.x-pp.x;ddz=oq.w.position.z-pp.z;ddt=Math.sqrt(ddx*ddx+ddz*ddz);if(ddt<td){td=ddt;tgx=oq.w.position.x;tgz=oq.w.position.z;tgm=oq}}}if(window._fg&&window.THREE){try{var pvv=new window.THREE.Vector3(window._fg.x,0,window._fg.z);if(window._bg)window._bg.worldToLocal(pvv);ddx=pvv.x-pp.x;ddz=pvv.z-pp.z;ddt=Math.sqrt(ddx*ddx+ddz*ddz);if(ddt<td){td=ddt;tgx=pvv.x;tgz=pvv.z;tgm=null}}catch(e){}}for(qi=0;qi<MOVS.length;qi++){var oc=MOVS[qi];if(oc!==mv&&oc.hit&&oc.dm&&oc.dm.visible&&!oc.eaten){tgx=oc.w.position.x;tgz=oc.w.position.z;td=Math.sqrt((tgx-pp.x)*(tgx-pp.x)+(tgz-pp.z)*(tgz-pp.z));tgm=oc;break}}if(!tgm&&window._fgX&&!window._fgX.eaten&&FGD&&FGD.visible){tgx=FGD.position.x;tgz=FGD.position.z;td=Math.sqrt((tgx-pp.x)*(tgx-pp.x)+(tgz-pp.z)*(tgz-pp.z));tgm=window._fgX}if(tgx!==null){if(mv.avT>0){mv.avT-=dt;if(mv.tx==null)navPick(mv);var avx=mv.tx-pp.x,avz=mv.tz-pp.z;if(avx*avx+avz*avz<.09){navPick(mv);avx=mv.tx-pp.x;avz=mv.tz-pp.z}tgx=pp.x+avx;tgz=pp.z+avz;td=9;tgm=null}var nax2=tgx,naz2=tgz,na3=navAim(pp.x,pp.z,tgx,tgz);if(na3){nax2=na3[0];naz2=na3[1]}if(td<0.55&&!(mv.hc>0)&&!(tgm&&tgm.hit)){mv.hit=1;mv.hitT=1.4;if(!tgm)try{fogyDie(mv.a)}catch(e){}if(mv.fm&&Math.random()<.5){mv.fm.visible=true;if(mv.bm)mv.bm.visible=false;if(mv.alt)mv.alt.visible=false}else if(mv.hm){mv.hm.visible=true;if(mv.bm)mv.bm.visible=false;if(mv.alt)mv.alt.visible=false}if(tgm&&!tgm.attm){tgm.hit=1;mv.ht=tgm;mv.htT=6;if(tgm.dm)tgm.dm.visible=true;if(tgm.dmA){try{tgm.dmA.stop();tgm.dmA.reset();tgm.dmA.enabled=true;tgm.dmA.setEffectiveWeight(1);tgm.dmA.paused=false;tgm.dmA.play()}catch(e){}}if(tgm.bm)tgm.bm.visible=false;if(tgm.wm)tgm.wm.visible=false;if(tgm.alt)tgm.alt.visible=false}try{puddle(tgx,tgz)}catch(e){}}else if(tgm&&tgm.hit&&td<0.8){mv.hit=1;mv.hitT=120.0;mv.eatT=performance.now()+120000;mv.eatB=tgm;try{holdStart(tgm)}catch(e){}if(mv.hm)mv.hm.visible=false;if(mv.fm)mv.fm.visible=false;if(mv.bm)mv.bm.visible=false;if(mv.alt)mv.alt.visible=false;if(mv.lm)mv.lm.visible=true;if(mv.lmA)mv.lmA.reset().play();mv.a=Math.atan2(tgx-pp.x,tgz-pp.z);try{puddle(pp.x+Math.sin(mv.a)*.45,pp.z+Math.cos(mv.a)*.45)}catch(e){}}else{if(mv.hc>0)mv.a=Math.atan2(pp.x-tgx,pp.z-tgz)+(mv.hs||0);else mv.a=Math.atan2(nax2-pp.x,naz2-pp.z);pp.x+=Math.sin(mv.a)*.9*dt;pp.z+=Math.cos(mv.a)*.9*dt;for(var oi2=0;oi2<mv.ob.length;oi2++){var ob2=mv.ob[oi2];if(pp.x>ob2[0]&&pp.x<ob2[1]&&pp.z>ob2[2]&&pp.z<ob2[3]){var dl2=pp.x-ob2[0],dr2=ob2[1]-pp.x,df2=pp.z-ob2[2],db2=ob2[3]-pp.z,mn2=Math.min(dl2,dr2,df2,db2);if(mn2===dl2){pp.x=ob2[0]}else if(mn2===dr2){pp.x=ob2[1]}else if(mn2===df2){pp.z=ob2[2]}else{pp.z=ob2[3]}}}if(pp.x<mv.lo)pp.x=mv.lo;if(pp.x>mv.hi)pp.x=mv.hi;if(pp.z<mv.zl)pp.z=mv.zl;if(pp.z>mv.zh)pp.z=mv.zh}}}}mv.w.rotation.y=mv.a}for(var s1=0;s1<MOVS.length;s1++)for(var s2=s1+1;s2<MOVS.length;s2++){var ap1=MOVS[s1].w.position,ap2=MOVS[s2].w.position,adx=ap2.x-ap1.x,adz=ap2.z-ap1.z,add=Math.sqrt(adx*adx+adz*adz);if(add<0.45){if(add<0.001){adx=0.01;adz=0;add=0.01}var apu=(0.45-add)*0.5;ap1.x-=adx/add*apu;ap1.z-=adz/add*apu;ap2.x+=adx/add*apu;ap2.z+=adz/add*apu}}for(var gi=0;gi<MOVS.length;gi++){var gmo=MOVS[gi];if(gmo.rel){try{var gpp=gmo.w.position,gx1=gpp.x,gz1=gpp.z;if(!wWOk(gx1,gz1)){gpp.x=gmo._px;gpp.z=gmo._pz;var bt2=Date.now();if(!gmo.blkT||bt2-gmo.blkT>600){gmo.blkT=bt2;gmo.a=(gmo.a+Math.PI)%6.28318;if(gmo.attm)gmo.avT=1.4;navPick(gmo)}gmo.stk=(gmo.stk||0)+1;if(gmo.stk>45){gmo.stk=0;navPick(gmo)}}else gmo.stk=0}catch(e){}}}}catch(e){}
try{var ds2='';for(var dq=0;dq<MOVS.length;dq++){var dm=MOVS[dq];ds2+=(dq?' | ':'')+(dm.attm?'A':'C')+' '+dm.w.position.x.toFixed(2)+','+dm.w.position.z.toFixed(2)+(dm.rel?' R':'-')+(dm.wk?' W':'-')}for(var dq2=0;dq2<MOVS.length;dq2++){var mm2=MOVS[dq2];if(mm2.rel){var wn2=mm2.attm?1:mm2.wk;if(mm2.wm)mm2.wm.visible=!!wn2&&!mm2.hit;if(mm2.bm)mm2.bm.visible=!wn2&&!mm2.hit;if(mm2.hit){if(mm2.alt)mm2.alt.visible=false;if(mm2.dm){mm2.dm.visible=true;if(mm2.dmA){try{var dcl=mm2.dmA.getClip();if(mm2.dmA.paused&&dcl&&mm2.dmA.time<dcl.duration-.01){mm2.dmA.paused=false;mm2.dmA.play()}}catch(e){}}}}}}}catch(e){}try{grow(dt)}catch(e){}try{growDrips(dt)}catch(e){}try{growGush(dt)}catch(e){}try{if(!FGD&&!window._fgTry){window._fgTry=1;loadFogyDead()}}catch(e){}try{putAlien()}catch(e){}try{if(!window._dStepW&&window._dStep){var _dso=window._dStep;window._dStep=function(){_dso();figDoors()};window._dStepW=1}}catch(e){}try{figDoors()}catch(e){}try{brigShell()}catch(e){}
if(vrB)vrB.style.display=window._cv?'block':'none';
var F=window._fg,gp=pad(),fire=0;
if(gp){var b=gp.buttons||[];if(b[0]&&(b[0].pressed||b[0].value>.5))fire=1;if(b[7]&&(b[7].pressed||b[7].value>.5))fire=1;
if(b[9]&&(b[9].pressed||b[9].value>.5)){if(!pst){pst=1;try{window._togF()}catch(e){}}}else pst=0}
if(fire&&!pf0){if(window._fl)window._fl(1)}else if(!fire&&pf0){if(window._fl)window._fl(0)}
pf0=fire;
if(window._cv&&F&&!F.seated){
var kx=(KR.r?1:0)-(KR.l?1:0),ky=(KR.d?1:0)-(KR.u?1:0),rx=0,ry=0;
if(gp){var a=gp.axes||[];if(a[0]&&Math.abs(a[0])>.18)kx+=a[0];if(a[1]&&Math.abs(a[1])>.18)ky+=a[1];if(a[2]&&Math.abs(a[2])>.18)rx=a[2];if(a[3]&&Math.abs(a[3])>.18)ry=a[3]}
if(kx||ky){var l=Math.hypot(kx,ky);if(l>1){kx/=l;ky/=l}F.jx=kx;F.jy=ky;kOn=1}
else if(kOn){F.jx=0;F.jy=0;kOn=0}
if(rx&&window._vk)window._vk(rx*.045,ry*.035);
if(KR.e&&window._vk)window._vk(.035,0);if(KR.q&&window._vk)window._vk(-.035,0);
var U9=window._U;
if(U9&&U9.s&&tsel>=0){
var E9=others(),t9=E9[tsel];
if(t9){
var d9=Math.min(Math.hypot(F.x-4.14,F.z-1.6),Math.hypot(F.x+4.14,F.z-1.6));
if(d9<0.9){
U9.s.x=t9.x;U9.s.y=t9.y;U9.s.z=t9.z;
tsel=-1;
try{var fd=document.createElement('div');fd.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;background:#bfe8ff;opacity:.9;pointer-events:none;z-index:99999;transition:opacity .8s';document.body.appendChild(fd);setTimeout(function(){fd.style.opacity='0'},60);setTimeout(function(){if(fd.parentNode)fd.parentNode.removeChild(fd)},900)}catch(e){}
}}
}
}
}
function startVR(){
var rn=window._rn;if(!rn||!navigator.xr)return;
navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor','bounded-floor']}).then(function(s){
try{rn.xr.enabled=true;rn.xr.setAnimationLoop(window._frameF);rn.xr.setSession(s)}catch(e){}
window._xrA=1;
s.addEventListener('end',function(){
window._xrA=0;
try{rn.xr.setAnimationLoop(null);rn.xr.enabled=false}catch(e){}
if(window._cv)f();
});
}).catch(function(){});
}
function f(){requestAnimationFrame(window._frameF)}
function mkVR(){
if(vrB||!navigator.xr||!navigator.xr.isSessionSupported)return;
navigator.xr.isSessionSupported('immersive-vr').then(function(ok){
if(!ok||vrB)return;
vrB=document.createElement('button');vrB.textContent='ENTER VR';
vrB.style.cssText='position:fixed;right:12px;bottom:12px;z-index:99999;padding:10px 14px;border-radius:10px;border:2px solid #5ec8ff;background:rgba(8,14,24,.85);color:#e8f4ff;font:bold 14px sans-serif;display:none;cursor:pointer';
vrB.addEventListener('pointerdown',function(e){e.stopPropagation()});
vrB.addEventListener('click',function(e){e.stopPropagation();startVR()});
document.body.appendChild(vrB);
}).catch(function(){});
}
var BTEX=null,BMAT=null,MEATG=null,GFLY=[],GGO=0;
function bloodTex(){
try{
if(BTEX)return BTEX;
var c=document.createElement('canvas');c.width=256;c.height=256;var x=c.getContext('2d');
x.clearRect(0,0,256,256);
var L=[['#1e0102','#100001'],['#300205','#3d0307'],['#4a0408','#5c0509']];
var k,i,a,d,r,px,py,g;
for(k=0;k<3;k++)for(i=0;i<26;i++){
a=Math.random()*6.2832;d=k===0?6+Math.random()*22:k===1?14+Math.random()*30:22+Math.random()*38;r=k===0?34+Math.random()*30:k===1?20+Math.random()*22:9+Math.random()*16;
px=128+Math.cos(a)*d;py=128+Math.sin(a)*d*.92;
g=x.createRadialGradient(px,py,0,px,py,r);
g.addColorStop(0,L[k][1]);g.addColorStop(.6,L[k][0]);g.addColorStop(1,'rgba(20,0,2,0)');
x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,6.2832);x.fill();
}
x.globalCompositeOperation='lighter';
for(i=0;i<18;i++){a=Math.random()*6.2832;d=Math.random()*54;r=1.5+Math.random()*6;px=128+Math.cos(a)*d;py=128+Math.sin(a)*d*.9;
g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,'rgba(150,20,20,.22)');g.addColorStop(1,'rgba(110,8,8,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,6.2832);x.fill();}
x.globalCompositeOperation='source-over';
BTEX=new window.THREE.CanvasTexture(c);return BTEX;
}catch(e){return null}
}
function puddle(x,z){
try{
var T=window.THREE;if(!T||!window._bg)return;
var tx=bloodTex();
if(tx){
if(!BMAT)BMAT=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});
for(var i=0;i<3;i++){
var m=new T.Mesh(new T.PlaneGeometry(1,1),BMAT);
m.rotation.x=-Math.PI/2;m.rotation.z=Math.random()*6.2832;
var r=(i===0?2.3:1.1+Math.random()*1.1);
m.position.set(x+(Math.random()-.5)*.2,.014+i*.0012,z+(Math.random()-.5)*.2);
m.visible=false;window._bg.add(m);POOL.push({m:m,t:0,r:r,i:i});
}
for(var s=0;s<60;s++){
var a=Math.random()*6.2832,dd=.5+Math.random()*1.5,sr=.025+Math.random()*.09;
var dm2=new T.Mesh(new T.CircleGeometry(sr,10),BMAT);
dm2.rotation.x=-Math.PI/2;dm2.position.set(x+Math.cos(a)*dd,.018,z+Math.sin(a)*dd);
dm2.visible=false;window._bg.add(dm2);POOL.push({m:dm2,t:-.12-Math.random()*.75,r:1,i:3});
}
}
var A=null,C=null,q;
for(q=0;q<MOVS.length;q++){if(MOVS[q]&&MOVS[q].eatB){A=MOVS[q];C=A.eatB;break}}
if(A&&C&&T){
var ap=A.w.position;var cp=new T.Vector3();(C.dm||C.w).getWorldPosition(cp);var bx=new T.Box3().setFromObject(C.dm||C.w);
var hh=Math.max(.2,bx.max.y-bx.min.y),cc;
for(cc=0;cc<24;cc++){(function(k){
setTimeout(function(){
try{
if(!window._bg)return;
if(!MEATG)MEATG=new T.IcosahedronGeometry(1,1);
var cloth=(k%3===0),pal=cloth?[0x141416,0x24242a,0x0d0d10,0x33333a]:[0x4a0104,0x6e0206,0x300103,0x8a0a0e,0x7a0206];
var col=pal[(Math.random()*pal.length)|0];
var m2=new T.Mesh(MEATG.clone(),new T.MeshBasicMaterial({color:col}));
var s2=.035+Math.random()*.065;
m2.scale.set(s2*(1+Math.random()*.8),s2*(.6+Math.random()*.6),s2*(1+Math.random()*.7));
m2.userData={sx:cp.x+(Math.random()-.5)*.35,sy:.05+Math.random()*hh*.8,sz:cp.z+(Math.random()-.5)*.35,tx:ap.x+(Math.random()-.5)*.12,ty:1.05+Math.random()*.15,tz:ap.z+(Math.random()-.5)*.12,t:0,d:.8+Math.random()*.4};
m2.position.set(m2.userData.sx,m2.userData.sy,m2.userData.sz);
window._bg.add(m2);GFLY.push(m2);
}catch(e){}
},k*4500);})(cc);
}
if(!GGO){GGO=1;var last=performance.now();
(function gstep(now){requestAnimationFrame(gstep);try{
var dt=Math.min(.05,(now-last)/1000);last=now;
for(var i2=GFLY.length-1;i2>=0;i2--){var o=GFLY[i2],u=o.userData;u.t+=dt/u.d;
if(u.t>=1){if(o.parent)o.parent.remove(o);GFLY.splice(i2,1);continue}
var e=u.t*u.t*(3-2*u.t),arc=Math.sin(u.t*3.1416)*.22;
o.position.set(u.sx+(u.tx-u.sx)*e,u.sy+(u.ty-u.sy)*e+arc,u.sz+(u.tz-u.sz)*e);
o.rotation.x+=dt*7;o.rotation.y+=dt*9;o.scale.multiplyScalar(1-dt*.9);
}
}catch(e){}})(last);}
}
}catch(e){}
}
function grow(dt){
try{
for(var i=0;i<POOL.length;i++){
var p=POOL[i];if(p.t>=1)continue;
if(p.i===3&&p.t<0){p.t+=dt/2.4;if(p.t<0)continue}
p.t+=dt/(p.i===0?12:7);if(p.t>1)p.t=1;
p.m.visible=true;var s=p.r*(.22+.78*p.t);p.m.scale.set(s,s,1)
}}catch(e){}
}
function flesh(x,z,n){
try{
var T=window.THREE;if(!T||!window._bg)return;
if(!MEATG)MEATG=new T.IcosahedronGeometry(1,1);
for(var i=0;i<n;i++){
var cloth=(i%3===0),pal=cloth?[0x141416,0x24242a,0x0d0d10]:[0x4a0104,0x6e0206,0x300103,0x8a0a0e];
var col=pal[(Math.random()*pal.length)|0];
var m=new T.Mesh(MEATG.clone(),new T.MeshBasicMaterial({color:col}));
var s=.035+Math.random()*.07,a=Math.random()*6.2832,d=.1+Math.random()*.8;
m.scale.set(s*(1+Math.random()*.8),s*(.6+Math.random()*.5),s*(1+Math.random()*.7));
m.rotation.set(Math.random()*3.14,Math.random()*6.28,Math.random()*3.14);
m.position.set(x+Math.cos(a)*d,s*.45,z+Math.sin(a)*d*.85);
window._bg.add(m);
}
}catch(e){}
}
var FGD=null,FGM=null,FGA=null;
function loadFogyDead(){try{var T=window.THREE;if(!T||!T.GLTFLoader||FGD||!window._bg)return;var urls=['https://cdn.jsdelivr.net/gh/gesbc/fogy-model@main/fogy_falls_dead.glb','https://raw.githubusercontent.com/gesbc/fogy-model/main/fogy_falls_dead.glb'],ui=0;function go(){if(ui>=urls.length)return;new T.GLTFLoader().load(urls[ui],function(g){try{var m=g.scene,AN=(g.animations||[]).slice();m.updateMatrixWorld(true);var bx=new T.Box3().setFromObject(m),h=bx.max.y-bx.min.y||1,k=1.8/h,cr=new T.Vector3();bx.getCenter(cr);m.scale.setScalar(k);m.position.set(-cr.x*k,-bx.min.y*k,-cr.z*k);var w=new T.Group();w.add(m);w.visible=false;window._bg.add(w);FGD=w;if(AN.length){FGM=new T.AnimationMixer(m);FGA=FGM.clipAction(AN[0]);FGA.setLoop(T.LoopOnce,1);FGA.clampWhenFinished=true;AMIX.push(FGM)}}catch(e){}},undefined,function(){ui++;go()})}go()}catch(e){}}
function fogyDie(a){try{var T=window.THREE;if(!T||!FGD||!window._bg||!window._fg)return;var v=new T.Vector3(window._fg.x,0,window._fg.z);window._bg.worldToLocal(v);FGD.position.set(v.x,0,v.z);FGD.rotation.y=(a||0)+Math.PI;FGD.visible=true;if(FGA){FGA.stop();FGA.reset();FGA.play()}if(FGM)FGM.update(0.001);window._fgX={hit:1,attm:0,eaten:0,dm:FGD,w:{position:FGD.position},dmS:1}}catch(e){}}
var DRIPS=[],DPM=null,DPMAT=null;
function dropBlood(x,y,z){try{var T=window.THREE;if(!T||!window._bg)return;if(DRIPS.length>340)return;if(!DPM)DPM=new T.SphereGeometry(1,6,5);if(!DPMAT)DPMAT=new T.MeshBasicMaterial({color:0x5a0206});var s=.005+Math.random()*.01;var m=new T.Mesh(DPM,DPMAT);m.scale.set(s,s,s);m.position.set(x,y,z);window._bg.add(m);DRIPS.push({m:m,y:y,vy:0,vx:(Math.random()-.5)*.5,vz:(Math.random()-.5)*.5,s:s})}catch(e){}}
function growDrips(dt){try{for(var i=0;i<DRIPS.length;i++){var d=DRIPS[i];if(d.y>.012){d.vy+=dt*1.6;d.y-=d.vy*dt;d.m.position.x+=d.vx*dt;d.m.position.z+=d.vz*dt;if(d.y<=.012){d.y=.012;d.m.scale.set(d.s*1.8,d.s*.22,d.s*1.8)}d.m.position.y=d.y}}}catch(e){}}
var GDR=[],GDPM=null,GDMAT=null;
function gushBlood(x,y,z){try{var T=window.THREE;if(!T||!window._bg)return;if(!GDPM)GDPM=new T.SphereGeometry(1,6,5);if(!GDMAT)GDMAT=new T.MeshBasicMaterial({color:0x5a0206});var d=null,i;for(i=0;i<GDR.length;i++){var q=GDR[i];if(q.y<=.012&&(!d||q.y<d.y))d=q}if(!d){if(GDR.length>=260)return;var s=.01+Math.random()*.018,m=new T.Mesh(GDPM,GDMAT);m.scale.set(s,s,s);m.position.set(x,y,z);window._bg.add(m);d={m:m,y:y,vy:0,vx:0,vz:0,s:s};GDR.push(d)}var a=Math.random()*6.2832,sp=.25+Math.random()*1.0;d.y=y;d.m.position.set(x,y,z);d.m.scale.set(d.s,d.s,d.s);d.vy=-(2.1+Math.random()*2.1);d.vx=Math.cos(a)*sp;d.vz=Math.sin(a)*sp}catch(e){}}
function growGush(dt){try{for(var i=0;i<GDR.length;i++){var d=GDR[i];if(d.y>.012){d.vy+=dt*5.4;d.y-=d.vy*dt;d.m.position.x+=d.vx*dt;d.m.position.z+=d.vz*dt;if(d.y<=.012){d.y=.012;d.m.scale.set(d.s*2.2,d.s*.25,d.s*2.2)}d.m.position.y=d.y}}}catch(e){}}
function wReal(x,z){try{var T=window.THREE;if(T&&window._bg&&window._fgIn){var v=new T.Vector3(x,0,z);window._bg.localToWorld(v);return window._fgIn(v.x,v.z)?1:0}return wWOk(x,z)}catch(e){return wWOk(x,z)}}
function bFits(x,z,hx,hz){try{for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++){if(!wWOk(x+i*hx,z+j*hz))return 0}return 1}catch(e){return 1}}
function bFitsM(x,z,hx,hz,m){try{for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++){if(!wWOk(x+i*(hx+m),z+j*(hz+m)))return 0}return 1}catch(e){return 1}}
function bFindM(x,z,hx,hz,m){try{if(bFitsM(x,z,hx,hz,m))return[x,z];for(var st=.06;st<=1.3;st+=.06){for(var k=0;k<16;k++){var a=k*.3927,nx=x+Math.cos(a)*st,nz=z+Math.sin(a)*st;if(bFitsM(nx,nz,hx,hz,m))return[nx,nz]}}return null}catch(e){return null}}
function bFitSpot(x,z,hx,hz){try{if(bFits(x,z,hx,hz))return[x,z];for(var st=.1;st<=1.2;st+=.1){for(var k=0;k<8;k++){var a=k*.7854,nx=x+Math.cos(a)*st,nz=z+Math.sin(a)*st;if(bFits(nx,nz,hx,hz))return[nx,nz]}}return[x,z]}catch(e){return[x,z]}}
function bFind(x,z,hx,hz){try{if(bFits(x,z,hx,hz))return[x,z];for(var st=.08;st<=1.3;st+=.08){for(var k=0;k<16;k++){var a=k*.3927,nx=x+Math.cos(a)*st,nz=z+Math.sin(a)*st;if(bFits(nx,nz,hx,hz))return[nx,nz]}}return null}catch(e){return null}}
function holdStart(c){try{var T=window.THREE,o=c&&c.dm;if(!o||!T||!o.parent)return;if(!c.jg){var g0=new T.Group();o.parent.add(g0);g0.add(o);c.jg=g0}var G=c.jg;o.updateMatrixWorld(true);G.updateMatrixWorld(true);var bx=new T.Box3().setFromObject(o),ctr=bx.getCenter(new T.Vector3());c.jc=G.worldToLocal(ctr.clone());c.jcp=G.parent.worldToLocal(ctr.clone());var bg0=window._bg;if(bg0){c.jcpB=bg0.worldToLocal(ctr.clone());var mnx=1e9,mxx=-1e9,mnz=1e9,mxz=-1e9;for(var ci=0;ci<8;ci++){var vv=new T.Vector3((ci&1)?bx.max.x:bx.min.x,0,(ci&2)?bx.max.z:bx.min.z);bg0.worldToLocal(vv);if(vv.x<mnx)mnx=vv.x;if(vv.x>mxx)mxx=vv.x;if(vv.z<mnz)mnz=vv.z;if(vv.z>mxz)mxz=vv.z}c.hx=(mxx-mnx)*.38;c.hz=(mxz-mnz)*.38}else{c.hx=(bx.max.x-bx.min.x)*.4;c.hz=(bx.max.z-bx.min.z)*.4}c.gx=G.position.x;c.gy=G.position.y;c.gz=G.position.z;c.gr=G.rotation.y;try{if(c.dmA){c.dmA.paused=false;c.dmA.play()}}catch(e){}}catch(e){}}
function holdEnd(c){}
function holdBody(mv){try{var T=window.THREE,bg=window._bg,c=mv.eatB,G=c&&c.jg;if(!T||!bg||!G||!G.parent||!c.jcp)return;try{if(c.dmA&&c.dmA.paused){c.dmA.paused=false;c.dmA.play()}}catch(e){}c.hf=(c.hf||0)+1;var o=c.dm,pp=mv.w.position,fx=Math.sin(mv.a),fz=Math.cos(mv.a);if(!c.ev||c.hf%12===0){var mnx=1e9,mxx=-1e9,mnz=1e9,mxz=-1e9,hasB=0;try{o.traverse(function(n){if(n.isBone){var bp=new T.Vector3();n.getWorldPosition(bp);bg.worldToLocal(bp);if(bp.x<mnx)mnx=bp.x;if(bp.x>mxx)mxx=bp.x;if(bp.z<mnz)mnz=bp.z;if(bp.z>mxz)mxz=bp.z;hasB=1}})}catch(e){}if(!hasB){var bx=new T.Box3().setFromObject(o),ci,vv;for(ci=0;ci<8;ci++){vv=new T.Vector3((ci&1)?bx.max.x:bx.min.x,0,(ci&2)?bx.max.z:bx.min.z);bg.worldToLocal(vv);if(vv.x<mnx)mnx=vv.x;if(vv.x>mxx)mxx=vv.x;if(vv.z<mnz)mnz=vv.z;if(vv.z>mxz)mxz=vv.z}}c.ev={hx:(mxx-mnx)*.5+.14,hz:(mxz-mnz)*.5+.14,cx:(mnx+mxx)*.5,cz:(mnz+mxz)*.5}}var hx=c.ev.hx,hz=c.ev.hz,cx=c.ev.cx,cz=c.ev.cz,nx=cx,nz=cz;try{if(!c.nb){c.nb=null;o.traverse(function(n){if(n&&n.isBone&&!c.nb&&/head|neck/i.test(n.name||''))c.nb=n})}if(c.nb){var nw=new T.Vector3();c.nb.getWorldPosition(nw);var nl=bg.worldToLocal(nw.clone());nx=nl.x;nz=nl.z}}catch(e){}var ox=nx-cx,oz=nz-cz,tx=pp.x+fx*.3-ox,tz=pp.z+fz*.3-oz;if(!bFitsM(tx,tz,hx,hz,.08)){if(c.lsx!==undefined&&Math.abs(c.lsx-tx)<.9&&Math.abs(c.lsz-tz)<.9&&bFitsM(c.lsx,c.lsz,hx,hz,.08)){tx=c.lsx;tz=c.lsz}else{var sp=bFindM(tx,tz,hx,hz,.16);if(!sp)sp=bFindM(tx,tz,hx,hz,.06);if(!sp)sp=bFind(tx,tz,hx,hz);if(!sp)sp=bFind(cx,cz,hx,hz);if(sp){tx=sp[0];tz=sp[1];c.lsx=tx;c.lsz=tz}else{tx=cx;tz=cz}}}var sx=(tx-cx)*.28,sz=(tz-cz)*.28;var p1=G.parent.worldToLocal(bg.localToWorld(new T.Vector3(cx,0,cz))),p2=G.parent.worldToLocal(bg.localToWorld(new T.Vector3(cx+sx,0,cz+sz)));G.position.x+=p2.x-p1.x;G.position.z+=p2.z-p1.z;c.ev.cx=cx+sx;c.ev.cz=cz+sz;try{if(Math.abs(sx)+Math.abs(sz)>.0008){for(var pi2=0;pi2<POOL.length;pi2++){var pm=POOL[pi2].m;if(Math.abs(pm.position.x-cx)<3.2&&Math.abs(pm.position.z-cz)<3.2){pm.position.x+=sx;pm.position.z+=sz}}c.mvd=(c.mvd||0)+Math.abs(sx)+Math.abs(sz);if(!c.rp&&c.mvd>.45){c.rp=1;try{puddle(tx,tz)}catch(e){}}}}catch(e){}var jx=tx+ox,jz=tz+oz,dx=jx-pp.x,dz=jz-pp.z,dl=Math.sqrt(dx*dx+dz*dz);if(dl>.02){mv.a=Math.atan2(dx,dz);var nx2=jx-Math.sin(mv.a)*.3,nz2=jz-Math.cos(mv.a)*.3;if(wWOk(nx2,nz2)){pp.x+=(nx2-pp.x)*.25;pp.z+=(nz2-pp.z)*.25}}}catch(e){}}
function cutBody(C,frac){try{var T=window.THREE;if(!T||!C||!C.dm)return;var rn=window._rn;if(rn)rn.localClippingEnabled=true;var o=C.dm;if(!C.cutP){o.updateMatrixWorld(true);var bx=new T.Box3().setFromObject(o);var y0=bx.min.y,y1=bx.max.y;if(!(y1>y0))return;C.cutP=new T.Plane(new T.Vector3(0,-1,0),y1);C.cutY0=y0;C.cutY1=y1;o.traverse(function(mm){if(mm.isMesh&&mm.material){var arr=Array.isArray(mm.material)?mm.material:[mm.material];for(var ci=0;ci<arr.length;ci++){var mt=arr[ci];if(mt){mt.clippingPlanes=[C.cutP];mt.clipShadows=false;mt.needsUpdate=true}}}})}var y=C.cutY1-(C.cutY1-C.cutY0)*.5*Math.min(1,Math.max(0,frac));C.cutP.constant=y}catch(e){}}
function brigShell(){try{if(window._bsG)return;var T=window.THREE,bg=window._bg;if(!T||!bg)return;window._bsG=1;var m=new T.MeshBasicMaterial({color:0xf4f5f8,side:T.DoubleSide});function pl(w,h,x,y,z,rx,ry){var p=new T.Mesh(new T.PlaneGeometry(w,h),m);p.position.set(x,y,z);p.rotation.set(rx||0,ry||0,0);bg.add(p)}
pl(11,3.6,0,1.8,-9.7);
pl(3.6,5.8,-5.25,1.8,-6.8,0,Math.PI/2);
pl(3.6,5.8,5.25,1.8,-6.8,0,Math.PI/2);
pl(11,5.8,0,3.55,-6.8,Math.PI/2);
pl(11,5.8,0,0.02,-6.8,Math.PI/2)}catch(e){}}
mkVR();
tick();
})();
