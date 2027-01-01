(function(){
var g=document.getElementById('gsrc'),f=document.getElementById('fsb'),c=document.getElementById('crt'),gc=document.getElementById('c');
if(!g||!f||!c||!gc)return;
var _cvn=document.getElementById('c'),_dpr=window.devicePixelRatio||1,_cw=_cvn?(_cvn.clientWidth||448):448,_kk=Math.max(2,Math.min(6,Math.round(_cw*_dpr/224)));
if(_cvn&&_kk>2){_cvn.width=224*_kk;_cvn.height=256*_kk;try{_cvn.style.imageRendering='auto'}catch(e){}}
g.textContent=g.textContent.split('ctx.setTransform(2,0,0,2,0,0)').join('ctx.setTransform('+_kk+',0,0,'+_kk+',0,0)');
g.textContent=g.textContent.replace("vis.forEach(function(v){var e=v[1],c=v[0],Ad=sp2(c);","vis.forEach(function(v){var e=v[1],c=v[0];if(c[2]<60)return;var Ad=sp2(c);");
g.textContent=g.textContent.replace('if(c2[2]>4&&!o2.s)drawTie(c2,o2[3]);','if(c2[2]>60&&!o2.s)drawTie(c2,o2[3]);');
g.textContent=g.textContent.replace("function drawDart(c,rl){var A=sp2(c),R=A[2]*4.6,i;ctx.save();ctx.translate(A[0],A[1]);ctx.rotate(-rl);ctx.lineWidth=R*.03;ctx.fillStyle='#e4eaf1';ctx.strokeStyle='#4c5561';ctx.beginPath();ctx.moveTo(-R*1.7,R*.03);ctx.lineTo(-R*.22,-R*.23);ctx.lineTo(R*.22,-R*.23);ctx.lineTo(R*1.7,R*.03);ctx.lineTo(R*.42,R*.26);ctx.lineTo(-R*.42,R*.26);ctx.closePath();ctx.fill();ctx.stroke();for(i=-1;i<2;i+=2){ctx.fillStyle='#c9671f';ctx.beginPath();ctx.arc(i*R*.36,R*.1,R*.17,0,6.283);ctx.fill();ctx.fillStyle='#ffb15c';ctx.beginPath();ctx.arc(i*R*.36,R*.09,R*.105,0,6.283);ctx.fill();ctx.fillStyle='#170c05';ctx.beginPath();ctx.arc(i*R*.36,R*.1,R*.06,0,6.283);ctx.fill()}ctx.fillStyle='#a8dcff';ctx.strokeStyle='#22303f';ctx.beginPath();ctx.ellipse(0,-R*.1,R*.2,R*.14,0,0,6.283);ctx.fill();ctx.stroke();ctx.fillStyle='#f33';ctx.fillRect(-R*1.68,R*.01,R*.08,R*.08);ctx.fillStyle='#3f6';ctx.fillRect(R*1.6,R*.01,R*.08,R*.08);ctx.restore()}","function drawDart(c,rl){var A=sp2(c),R=A[2]*4.6,i;if(!window._di){window._di=new Image();window._di.onerror=function(){if(!window._d2){window._d2=1;window._di.src='https://manage.wix.com/_serverless/ai-scheduling-assistant-server/attachment?file=499069_d6c354f7694942eea4d32a15d27b0e21~mv2.png'}};window._di.src='https://cdn.jsdelivr.net/gh/gesbc/fogy-space@main/ship.png';}var im=window._di;if(im&&im.complete&&im.naturalWidth){var W=im.naturalWidth,H=im.naturalHeight,s=(R*3.4)/(W*.8),sm1=ctx.imageSmoothingEnabled,sq1=ctx.imageSmoothingQuality;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.save();ctx.translate(A[0],A[1]);ctx.rotate(-rl);ctx.drawImage(im,-W*s/2,-H*s*.505,W*s,H*s);ctx.restore();ctx.imageSmoothingEnabled=sm1;ctx.imageSmoothingQuality=sq1;return}ctx.save();ctx.translate(A[0],A[1]);ctx.rotate(-rl);ctx.lineWidth=R*.03;ctx.fillStyle='#e4eaf1';ctx.strokeStyle='#4c5561';ctx.beginPath();ctx.moveTo(-R*1.7,R*.03);ctx.lineTo(-R*.22,-R*.23);ctx.lineTo(R*.22,-R*.23);ctx.lineTo(R*1.7,R*.03);ctx.lineTo(R*.42,R*.26);ctx.lineTo(-R*.42,R*.26);ctx.closePath();ctx.fill();ctx.stroke();for(i=-1;i<2;i+=2){ctx.fillStyle='#c9671f';ctx.beginPath();ctx.arc(i*R*.36,R*.1,R*.17,0,6.283);ctx.fill();ctx.fillStyle='#ffb15c';ctx.beginPath();ctx.arc(i*R*.36,R*.09,R*.105,0,6.283);ctx.fill();ctx.fillStyle='#170c05';ctx.beginPath();ctx.arc(i*R*.36,R*.1,R*.06,0,6.283);ctx.fill()}ctx.fillStyle='#a8dcff';ctx.strokeStyle='#22303f';ctx.beginPath();ctx.ellipse(0,-R*.1,R*.2,R*.14,0,0,6.283);ctx.fill();ctx.stroke();ctx.fillStyle='#f33';ctx.fillRect(-R*1.68,R*.01,R*.08,R*.08);ctx.fillStyle='#3f6';ctx.fillRect(R*1.6,R*.01,R*.08,R*.08);ctx.restore()}");
g.textContent=g.textContent
.replace('var wz=window._wz,bk=30-wz*17,up=9-wz*5;CF=ship.f;','var wz=window._wz,bk=30-wz*17,up=9-wz*5;try{window._U={s:ship,p:PLN,sun:SUNP,e:EN,o:typeof OT!=="undefined"?Object.keys(OT).map(function(k){var q=OT[k];return q&&!q.s&&Date.now()-(q.t||0)<5000?{x:q[0],y:q[1],z:q[2]}:null}).filter(Boolean):[]};window._gs=typeof gSp==\'number\'?gSp:0;window._sh=[ship.bank,ship.f[0],ship.f[1],ship.f[2],ship.u[0],ship.u[1],ship.u[2]]}catch(e){}CF=ship.f;')
.replace('drawDart(sc,rl);ctx.globalAlpha=1;','if(window._cv&&window._ob>34){var cc9=tc(ship.x,ship.y,ship.z);if(cc9[2]>1){var A9=sp2(cc9);ctx.globalAlpha=1;ctx.strokeStyle=\'#5ec8ff\';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(A9[0],A9[1],7+2*Math.sin(Date.now()/150),0,6.283);ctx.stroke();ctx.fillStyle=\'#ff8a1e\';ctx.beginPath();ctx.arc(A9[0],A9[1],3.5,0,6.283);ctx.fill();if(cc9[2]<400)drawDart(cc9,rl)}}else{var A8=sp2(sc);window._sp=[A8[0]/W,A8[1]/H,A8[2]*4.6/W,Date.now()];drawDart(sc,rl)}ctx.globalAlpha=1;')
.replace('var keys={l:0,r:0,f:0,u:0,d:0,q:0,e:0},fireLatch=0;','var keys={l:0,r:0,f:0,u:0,d:0,q:0,e:0},fireLatch=0;window._fl=function(v){audio();window._fb=v;if(v&&!keys.f)fireLatch=1;keys.f=v};')
.replace('(keys.f||fireLatch)&&cd<=0','window._fb&&cd<=0')
.replace('tone(1900,.13,\'square\',.022,260);tone(950,.1,\'sine\',.02,160)','tone(1900,.13,\'square\',.12,260);tone(950,.1,\'sine\',.1,160)')
.replace('(gLand?[]:[[-3,2.2]','(gLand||(window._cv&&window._ob>34)?[]:[[-3,2.2]')
.replace('CU=ship.u;CR=crs(CU,CF);CAM=[ship.x-CF[0]*bk+CU[0]*up,ship.y-CF[1]*bk+CU[1]*up,ship.z-CF[2]*bk+CU[2]*up]}','CU=ship.u;CR=crs(CU,CF);CAM=[ship.x-CF[0]*bk+CU[0]*up,ship.y-CF[1]*bk+CU[1]*up,ship.z-CF[2]*bk+CU[2]*up];if(window._cv&&window._ob>34){var oa=window._oa||0,ca=Math.cos(oa),sa=Math.sin(oa),dr=[-CF[0]*ca+CR[0]*sa+CU[0]*.35,-CF[1]*ca+CR[1]*sa+CU[1]*.35,-CF[2]*ca+CR[2]*sa+CU[2]*.35],dl=Math.hypot(dr[0],dr[1],dr[2]),ob=window._ob,uu=ship.u,nf=[-dr[0]/dl,-dr[1]/dl,-dr[2]/dl],ud=uu[0]*nf[0]+uu[1]*nf[1]+uu[2]*nf[2],nu=[uu[0]-nf[0]*ud,uu[1]-nf[1]*ud,uu[2]-nf[2]*ud],nl=Math.hypot(nu[0],nu[1],nu[2])||1;CAM=[ship.x+dr[0]/dl*ob,ship.y+dr[1]/dl*ob,ship.z+dr[2]/dl*ob];CF=nf;CU=[nu[0]/nl,nu[1]/nl,nu[2]/nl];CR=crs(CU,CF)}}')
.replace("state='dying';timer=90;","state='dying';window._dy=Date.now();timer=90;")
.replace("state='play';invul=300}return}","state='play';window._dy=0;invul=300}return}")
.replace("state='play';timer=0;invul=240}","state='play';window._dy=0;timer=0;invul=240}")
.replace("function mkDeb(","function fgOut(){var dy=window._dy;if(!dy||typeof ship==='undefined')return;var o=window._fo;if(!o||o.t!==dy){var F=ship.f,U=ship.u;o=window._fo={t:dy,x:ship.x+F[0]*6,y:ship.y+F[1]*6,z:ship.z+F[2]*6,vx:F[0]*.9+U[0]*.7,vy:F[1]*.9+U[1]*.7,vz:F[2]*.9+U[2]*.7}}var n=Math.min(400,(Date.now()-dy)/16.7),x=o.x+o.vx*n,y=o.y+o.vy*n,z=o.z+o.vz*n,c=tc(x,y,z);if(c[2]<3)return;var A=sp2(c),h=Math.max(9,Math.min(56,A[2]*6.5)),sw=Math.sin(n*.35)*.9;ctx.save();ctx.globalAlpha=1;ctx.translate(A[0],A[1]);ctx.rotate(n*.09);ctx.lineCap='round';ctx.lineWidth=Math.max(1,h*.075);ctx.strokeStyle='#5ec8ff';ctx.beginPath();ctx.moveTo(-h*.03,-h*.04);ctx.lineTo(-h*.05-sw*h*.05,h*.3);ctx.moveTo(h*.03,-h*.04);ctx.lineTo(h*.05+sw*h*.05,h*.3);ctx.stroke();ctx.fillStyle='#fff';ctx.fillRect(-h*.09-sw*h*.05,h*.3,h*.09,h*.04);ctx.fillRect(h*.0+sw*h*.05,h*.3,h*.09,h*.04);ctx.fillStyle='#16161a';ctx.fillRect(-h*.07,-h*.33,h*.14,h*.3);ctx.strokeStyle='#16161a';ctx.lineWidth=Math.max(1,h*.05);ctx.beginPath();ctx.moveTo(-h*.07,-h*.3);ctx.lineTo(-h*.12,-h*.08+sw*h*.08);ctx.moveTo(h*.07,-h*.3);ctx.lineTo(h*.12,-h*.08-sw*h*.08);ctx.stroke();ctx.fillStyle='#ff9a2e';ctx.fillRect(-h*.05,-h*.27,h*.04,h*.04);ctx.fillStyle='#5ec8ff';ctx.fillRect(h*.01,-h*.2,h*.04,h*.04);ctx.fillStyle='#fff';ctx.fillRect(-h*.03,-h*.13,h*.03,h*.03);ctx.fillStyle='#000';ctx.beginPath();ctx.arc(0,-h*.41,h*.075,0,6.283);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(-h*.04,-h*.42,h*.025,h*.02);ctx.fillRect(h*.015,-h*.42,h*.025,h*.02);ctx.restore()}function mkDeb(")
.replace("function drawDeb(){ctx.save();","function drawDeb(){try{fgOut()}catch(e){}ctx.save();")
.replace("camSet();var tn=Date.now()/400,i;","if(window._mpP)window._mpP();else camSet();var tn=Date.now()/400,i;")
.replace("if(d<p.r){gIn=p;return}","if(d<p.r){if(window._mpP)return;gIn=p;return}")
.replace("function draw(){\nif(state==='title'){draw2d();return}","function mapDraw(){var P=window._mpCam,mx=window._mpx;if(!P||!mx||state==='title'||gIn||gFade>.02)return;window._mpf=(window._mpf||0)+1;if(window._mpf%3)return;var o=[ctx,CAM,CF,CR,CU,gIn,gLastIn,gFade,window._bz,window._bd,window._ob,txt];try{ctx=mx;txt=function(){};window._ob=99;window._mpP=function(){CF=P.f;CU=P.up;CR=P.rt;CAM=[P.c[0]-P.f[0]*P.d,P.c[1]-P.f[1]*P.d,P.c[2]-P.f[2]*P.d]};draw1();window._mpOK=1}catch(e){window._mpErr=e.message}ctx=o[0];CAM=o[1];CF=o[2];CR=o[3];CU=o[4];gIn=o[5];gLastIn=o[6];gFade=o[7];window._bz=o[8];window._bd=o[9];window._ob=o[10];txt=o[11];window._mpP=0;window._ds=0}function draw(){draw1();try{mapDraw()}catch(e){}}function draw1(){\nif(state==='title'){draw2d();return}");
g.textContent=g.textContent.replace("function draw(){draw1();try{mapDraw()}catch(e){}}","function draw(){window._st=state;window._tm=timer;draw1();try{mapDraw()}catch(e){}}");
var SE=[],GT,T,rn,sc,cam,cv,built=0,loading=0,run=0,sw=0,ang=0,el=.2,dist=3.4,tgt=3.4,uz=0,tuz=0,tz=1,ttz=1,gt,disc,UG,UGg,UP=[],UF=[],US,UM,UB,UE,US2,pd=0,vx=0,vy=0,tl=0,pf=null,t0=Date.now(),lw=0,lh=0,q=[],seed=7;
var DB={dn:0,on:0,mv:0,z:0},us=1,BX=0,BY=1.1,BZ=-2.2,CC=null,dg=null,ps={},pp=0;var lk=null,lk2=null,lpd=0,fz=1,lyaw=0,lpit=0,ft=null,dd0=0,fxO=[],fxL=0,fxT0=0;
function pdp(){var k=Object.keys(ps);if(k.length<2)return 0;var a=ps[k[0]],b=ps[k[1]];return Math.hypot(a[0]-b[0],a[1]-b[1])}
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
function rdot(){var k=mk(64,64),x=k.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,30);g.addColorStop(0,'#fff');g.addColorStop(.7,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(k)}
function carpet(){var sz=1024,k=mk(sz,sz),x=k.getContext('2d'),i,j,id,d;x.fillStyle='#f3f4f7';x.fillRect(0,0,sz,sz);
x.strokeStyle='rgba(150,162,190,.55)';x.lineWidth=2.5;x.fillStyle='rgba(150,162,190,.22)';
for(i=0;i<8;i++)for(j=0;j<8;j++){var cx=i*128+64,cy=j*128+64,o=(i+j)%2;x.save();x.translate(cx,cy);
if(o){x.beginPath();x.moveTo(0,-34);x.lineTo(24,26);x.lineTo(0,12);x.lineTo(-24,26);x.closePath();x.fill();x.stroke()}
else{x.beginPath();for(var q=0;q<5;q++){var a=-1.5708+q*1.2566,b=a+.6283;x.lineTo(Math.cos(a)*26,Math.sin(a)*26);x.lineTo(Math.cos(b)*11,Math.sin(b)*11)}x.closePath();x.stroke()}
x.restore();x.strokeStyle='rgba(150,162,190,.3)';x.lineWidth=1.4;x.strokeRect(i*128+6,j*128+6,116,116);x.strokeStyle='rgba(150,162,190,.55)';x.lineWidth=2.5}
for(i=0;i<sz;i+=3){x.fillStyle='rgba(120,130,150,.07)';x.fillRect(0,i,sz,1)}for(i=0;i<sz;i+=3){x.fillStyle='rgba(120,130,150,.05)';x.fillRect(i,0,1,sz)}
id=x.getImageData(0,0,sz,sz);d=id.data;for(i=0;i<d.length;i+=4){var v=(R()-.5)*26;d[i]+=v;d[i+1]+=v;d[i+2]+=v}x.putImageData(id,0,0);return tex(k,1)}
function carpet2(){var sz=1024,c=mk(sz,sz),x=c.getContext('2d'),b=mk(sz,sz),y=b.getContext('2d'),i,j,k,id,d,ib,db,v,a,l,px,py;
x.fillStyle='#eceef2';x.fillRect(0,0,sz,sz);y.fillStyle='#808080';y.fillRect(0,0,sz,sz);
for(i=0;i<0;i++)for(j=0;j<0;j++){var X=i*128,Y=j*128,cx=X+64,cy=Y+64,o=(i+j)%2;
x.fillStyle=o?'rgba(176,188,212,.4)':'rgba(200,208,226,.32)';x.fillRect(X+8,Y+8,112,112);y.fillStyle=o?'#9c9c9c':'#8a8a8a';y.fillRect(X+8,Y+8,112,112);
x.strokeStyle='rgba(120,134,164,.65)';x.lineWidth=2.4;x.strokeRect(X+8,Y+8,112,112);y.strokeStyle='#262626';y.lineWidth=4;y.strokeRect(X+6,Y+6,116,116);
x.fillStyle='rgba(108,124,160,.75)';y.fillStyle='#d4d4d4';x.strokeStyle='rgba(108,124,160,.7)';y.strokeStyle='#d4d4d4';
if(o){[x,y].forEach(function(t){t.beginPath();t.moveTo(cx,cy-36);t.lineTo(cx+28,cy+32);t.lineTo(cx,cy+15);t.lineTo(cx-28,cy+32);t.closePath();t.fill()})}
else{[x,y].forEach(function(t){t.lineWidth=5;t.beginPath();t.arc(cx,cy,31,0,6.283);t.stroke();t.beginPath();t.arc(cx,cy,9,0,6.283);t.fill()})}}
for(k=0;k<0;k++){px=R()*sz;py=R()*sz;a=R()*6.283;l=3+R()*5;x.strokeStyle='rgba('+(R()<.5?'255,255,255':'110,120,145')+','+(.05+R()*.1)+')';x.lineWidth=1;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke();y.strokeStyle=R()<.5?'rgba(255,255,255,.18)':'rgba(0,0,0,.2)';y.lineWidth=1.2;y.beginPath();y.moveTo(px,py);y.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);y.stroke()}
id=x.getImageData(0,0,sz,sz);d=id.data;for(k=0;k<d.length;k+=4){v=(R()-.5)*4;d[k]+=v;d[k+1]+=v;d[k+2]+=v}x.putImageData(id,0,0);
ib=y.getImageData(0,0,sz,sz);db=ib.data;for(k=0;k<db.length;k+=4){v=(R()-.5)*6;db[k]+=v;db[k+1]+=v;db[k+2]+=v}y.putImageData(ib,0,0);
return[tex(c,1),tex(b,0)]}
function build(){
rn=new T.WebGLRenderer({alpha:true,antialias:true});
rn.setClearColor(0x000000,1);rn.outputEncoding=T.sRGBEncoding;rn.toneMapping=T.ACESFilmicToneMapping;rn.toneMappingExposure=1.25;
cv=rn.domElement;cv.style.cssText='display:block;width:100%;height:100%;pointer-events:none';
sc=new T.Scene();sc.environment=env();
cam=new T.PerspectiveCamera(64,448/512,.03,60);
var H=3.4,P=(function(){var a=[[-4.2,3],[-4.2,-4.5]],k;for(k=1;k<12;k++)a.push([-4.2*Math.cos(k*Math.PI/12),-4.5-3.5*Math.sin(k*Math.PI/12)]);a.push([4.2,-4.5],[4.2,3],[3+1.2*Math.cos(Math.PI/6),3+Math.sin(Math.PI/6)],[3+1.2*Math.cos(Math.PI/3),3+Math.sin(Math.PI/3)],[3,4],[-3,4],[-3+1.2*Math.cos(2*Math.PI/3),3+Math.sin(2*Math.PI/3)],[-3+1.2*Math.cos(5*Math.PI/6),3+Math.sin(5*Math.PI/6)]);return a})();
var cp2=carpet2(),cpm=function(r){return new T.MeshPhysicalMaterial({map:cp2[0],bumpMap:cp2[1],bumpScale:.25,roughness:r,metalness:0,sheen:.5,sheenRoughness:.9,sheenColor:new T.Color(0xffffff),envMapIntensity:.1,side:T.DoubleSide})},wm=cpm(.96);
var fm=cpm(.97);
var cm=new T.MeshStandardMaterial({color:0xf4f5f8,roughness:.22,metalness:.15,envMapIntensity:1});
var ch=new T.MeshStandardMaterial({color:0xdfe3ea,metalness:1,roughness:.12,envMapIntensity:1.3});
var qq=quilt();
var lm=new T.MeshPhysicalMaterial({color:0xffffff,map:qq[0],bumpMap:qq[1],bumpScale:3,roughness:.42,metalness:0,clearcoat:.5,clearcoatRoughness:.35,envMapIntensity:.9});
var led=new T.MeshBasicMaterial({color:0x5ec8ff}),wh=new T.MeshBasicMaterial({color:0xffffff});
function wallSeg(a,b,y0,y1){if(a[0]===b[0]&&Math.abs(a[0])>4){var lo=Math.min(a[1],b[1]),hi=Math.max(a[1],b[1]),fw=a[1]<b[1];[[lo,.2,y0,y1],[3,hi,y0,y1],[.2,3,y0,.1],[.2,3,2.9,y1]].forEach(function(p){wallSeg2([a[0],fw?p[0]:p[1]],[a[0],fw?p[1]:p[0]],p[2],p[3])});return}wallSeg2(a,b,y0,y1)}
function wallSeg2(a,b,y0,y1){var L=Math.hypot(b[0]-a[0],b[1]-a[1]),gm=new T.PlaneGeometry(L,y1-y0);suv(gm,L/4,(y1-y0)/4);var m=new T.Mesh(gm,wm);m.position.set((a[0]+b[0])/2,(y0+y1)/2,(a[1]+b[1])/2);m.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);sc.add(m)}
function crnDoor(a,b,H){var dx=b[0]-a[0],dz=b[1]-a[1],f1=.04,f2=.96,p1=[a[0]+dx*f1,a[1]+dz*f1],p2=[a[0]+dx*f2,a[1]+dz*f2];wallSeg2(a,p1,0,H);wallSeg2(p2,b,0,H);wallSeg2(p1,p2,2.3,H)}
var i;
for(i=0;i<P.length;i++){var a=P[i],b=P[(i+1)%P.length];
if(Math.abs(Math.abs((a[0]+b[0])/2)-4.1285)<.05&&Math.abs((a[1]+b[1])/2+4.953)<.06){crnDoor(a,b,H)}else{wallSeg(a,b,0,H)}
var L=Math.hypot(b[0]-a[0],b[1]-a[1]),ry=-Math.atan2(b[1]-a[1],b[0]-a[0]),mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;
[.04,H-.05].forEach(function(yy){var s=new T.Mesh(new T.BoxGeometry(L,.04,.04),led);s.position.set(mx,yy,mz);s.rotation.y=ry;sc.add(s)});
box(.2,H,.2,cm,a[0],H/2,a[1]);}
var sh=new T.Shape();P.forEach(function(p,j){if(j)sh.lineTo(p[0],-p[1]);else sh.moveTo(p[0],-p[1])});
var fg=new T.ShapeGeometry(sh);fg.rotateX(-Math.PI/2);suv(fg,.25,.25);
sc.add(new T.Mesh(fg,fm));
var cg=fg.clone(),ce=new T.Mesh(cg,wm);ce.position.y=H;sc.add(ce);
// ceiling light panels
box(3.6,.03,1.0,wh,0,H-.03,-3.2);box(2.4,.03,.8,wh,0,H-.03,-6.2);box(2.4,.03,.8,wh,0,H-.03,0);
// side consoles with long screens
[-1,1].forEach(function(s){box(.8,.8,3,cm,s*3.8,.4,-2.5);box(.9,.05,3.1,cm,s*3.8,.82,-2.5);plane(2.8,.3,new T.MeshBasicMaterial({map:scr(512,64,s+3)}),s*3.39,.62,-2.5,0,-s*Math.PI/2)});
window._mn=[];window._mz=-1;
function mon(x,z,ry,kind){var G=new T.Group(),m,k=mk(320,200),tx=new T.CanvasTexture(k);tx.encoding=T.sRGBEncoding;tx.minFilter=T.LinearFilter;tx.generateMipmaps=false;
m=new T.Mesh(new T.CylinderGeometry(.16,.19,.03,24),ch);m.position.y=.015;G.add(m);
m=new T.Mesh(new T.BoxGeometry(.06,.22,.05),ch);m.position.set(0,.14,-.02);G.add(m);
m=new T.Mesh(new T.BoxGeometry(.86,.56,.05),new T.MeshStandardMaterial({color:0x14161c,roughness:.4,metalness:.5}));m.position.set(0,.48,0);G.add(m);
m=new T.Mesh(new T.PlaneGeometry(.78,.48),new T.MeshBasicMaterial({map:tx,toneMapped:false}));m.position.set(0,.48,.027);G.add(m);
G.position.set(x,.845,z);G.rotation.y=ry;sc.add(G);window._mn.push({c:k,x:k.getContext('2d'),t:tx,k:kind,g:G,s:m,sel:-1,cur:0,np:0})}
mon(3.8,-2.5,-Math.PI/2,'f');mon(-3.8,-3.3,Math.PI/2,'p');mon(-3.8,-1.7,Math.PI/2,'b');
window._sd=[];window._ffm=[];
(function(){try{
var steelD=new T.MeshStandardMaterial({color:0x8d939c,metalness:.8,roughness:.35,envMapIntensity:.9});
var wl9=new T.MeshStandardMaterial({color:0xe9e4d6,roughness:.88,metalness:0,envMapIntensity:.25});
var fl9=new T.MeshStandardMaterial({color:0x3e4652,roughness:.75,metalness:.05});
var gl9=new T.MeshPhysicalMaterial({color:0xdff3ff,transparent:true,opacity:.3,roughness:.05,metalness:0,clearcoat:1,clearcoatRoughness:0,envMapIntensity:2,depthWrite:false});
var sheetM=new T.MeshStandardMaterial({color:0xf2f1ea,roughness:.95});
var quiltM=new T.MeshStandardMaterial({color:0x7d8ba0,roughness:.9});
var plateM=new T.MeshStandardMaterial({color:0xffb060,roughness:.5,metalness:.3});
var lwhite=new T.MeshBasicMaterial({color:0xffffff});
function lcars(w,h,sd9){var k=mk(w,h),c=k.getContext('2d'),i;c.fillStyle='#090f1a';c.fillRect(0,0,w,h);var cols=['#ffa040','#ff7a20','#6cc8ff','#b48cff','#ffd9a0'];for(i=0;i<8;i++){c.fillStyle=cols[i%cols.length];c.fillRect(i*w/8+1,1,w/8-3,h*(.06+.1*Math.abs(Math.sin(i*1.3+sd9))))}c.fillStyle='#ffa040';c.fillRect(w*.04,h*.22,w*.15,h*.07);c.fillStyle='#6cc8ff';c.fillRect(w*.22,h*.22,w*.3,h*.07);c.fillStyle='#ffd9a0';for(i=0;i<24;i++){c.fillRect(w*.05+i*w*.037,h*.36,w*.02,h*.14*(.4+Math.abs(Math.sin(i+sd9))))}c.fillStyle='#b48cff';c.fillRect(w*.04,h*.64,w*.5,h*.05);c.fillStyle='#ffa040';c.fillRect(0,h*.84,w,h*.16);var t=new T.CanvasTexture(k);t.encoding=T.sRGBEncoding;return t}
function fft(){var k=mk(64,64),c=k.getContext('2d'),j;for(j=0;j<64;j+=6){c.fillStyle='rgba(255,175,80,.55)';c.fillRect(0,j,64,2)}var t=new T.CanvasTexture(k);t.wrapS=t.wrapT=T.RepeatWrapping;return t}
[-1,1].forEach(function(s){
var ry9=s>0?-1.4142:1.4142,G=new T.Group();G.position.set(s*4.1285,0,-4.953);G.rotation.y=ry9;sc.add(G);
function bx(w,h,d,m,x,y,z){var b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);G.add(b);return b}
function pl(w,h,m,x,y,z,rx,ry2){var p=new T.Mesh(new T.PlaneGeometry(w,h),m);p.position.set(x,y,z);p.rotation.set(rx||0,ry2||0,0);G.add(p);return p}
var W=2.35,D=4.75,CH=3.05;
bx(W-.44,CH,.06,wl9,(W+.44)/2,CH/2,-.03);bx(W-.44,CH,.06,wl9,-(W+.44)/2,CH/2,-.03);
bx(2*W,.04,D,fl9,0,-.02,-D/2);bx(2*W,.04,D,wl9,0,CH,-D/2);
bx(.06,CH,D,wl9,-W,CH/2,-D/2);bx(.06,CH,D,wl9,W,CH/2,-D/2);
bx(1.55,CH,.06,wl9,-1.575,CH/2,-D);bx(1.55,CH,.06,wl9,1.575,CH/2,-D);bx(1.6,CH-2.35,.06,wl9,0,2.35+(CH-2.35)/2,-D);
bx(.08,2.3,.14,ch,-.44,1.15,0);bx(.08,2.3,.14,ch,.44,1.15,0);bx(.96,.1,.14,ch,0,2.3,0);
var c9=mk(256,64),x9=c9.getContext('2d');x9.fillStyle='#0a1c2e';x9.fillRect(0,0,256,64);x9.fillStyle='#8fd8ff';x9.font='bold 20px monospace';x9.textAlign='center';x9.fillText('LIVING QUARTERS',128,40);var st9=new T.CanvasTexture(c9);st9.encoding=T.sRGBEncoding;
pl(1.2,.3,new T.MeshBasicMaterial({map:st9}),0,2.58,.06);
var e1=new T.Mesh(new T.PlaneGeometry(.42,2.2),gl9);e1.position.set(-.21,1.15,.02);G.add(e1);
var e2=new T.Mesh(new T.PlaneGeometry(.42,2.2),gl9);e2.position.set(.21,1.15,.02);G.add(e2);
window._sd.push({ox:s*4.1285,oz:-4.953,c:Math.cos(ry9),sn:Math.sin(ry9),dx:0,dz:0,open:0,panels:[{o:e1,x0:-.21,dir:-1},{o:e2,x0:.21,dir:1}]});
bx(.1,2.45,.12,ch,-.85,1.225,-D);bx(.1,2.45,.12,ch,.85,1.225,-D);bx(1.8,.1,.12,ch,0,2.42,-D);
var h1=new T.Mesh(new T.PlaneGeometry(.78,2.3),gl9);h1.position.set(-.4,1.15,-D+.05);G.add(h1);
var h2=new T.Mesh(new T.PlaneGeometry(.78,2.3),gl9);h2.position.set(.4,1.15,-D+.05);G.add(h2);
window._sd.push({ox:s*4.1285,oz:-4.953,c:Math.cos(ry9),sn:Math.sin(ry9),dx:0,dz:-D,open:0,panels:[{o:h1,x0:-.4,dir:-1},{o:h2,x0:.4,dir:1}]});
var cB=mk(256,64),xB=cB.getContext('2d');xB.fillStyle='#160b0b';xB.fillRect(0,0,256,64);xB.fillStyle='#ff9a5a';xB.font='bold 22px monospace';xB.textAlign='center';xB.fillText('BRIG',128,40);var stB=new T.CanvasTexture(cB);stB.encoding=T.sRGBEncoding;
pl(1.1,.28,new T.MeshBasicMaterial({map:stB}),0,2.6,-D+.07);
function bed(x,z){bx(.95,.26,1.9,steelD,x,.13,z);bx(.88,.16,1.78,sheetM,x,.33,z);bx(.62,.1,.32,sheetM,x,.44,z+.72);bx(.9,.05,1.15,quiltM,x,.42,z-.28)}
bed(-1.78,-1.25);bed(-1.78,-3.35);
pl(1.5,.5,new T.MeshBasicMaterial({map:lcars(256,96,1)}),-W+.05,1.9,-1.25,0,Math.PI/2);
pl(1.5,.5,new T.MeshBasicMaterial({map:lcars(256,96,2)}),-W+.05,1.9,-3.35,0,Math.PI/2);
[-1.55,-3.15].forEach(function(z9){bx(1.15,.05,.78,ch,1.62,.82,z9);bx(.12,.78,.12,steelD,1.62,.41,z9);
bx(.5,.05,.5,quiltM,1.05,.46,z9);bx(.06,.42,.06,steelD,1.05,.23,z9);
bx(.5,.05,.5,quiltM,2.19,.46,z9);bx(.06,.42,.06,steelD,2.19,.23,z9);
var pp=new T.Mesh(new T.CylinderGeometry(.11,.09,.02,20),plateM);pp.position.set(1.62,.85,z9);G.add(pp)});
bx(.08,.5,1.2,steelD,W-.09,1.6,-2.4);pl(1.05,.36,new T.MeshBasicMaterial({map:lcars(256,96,3)}),W-.14,1.6,-2.4,0,-Math.PI/2);
pl(1.7,.45,lwhite,0,CH-.03,-1.2,Math.PI/2);pl(1.7,.45,lwhite,0,CH-.03,-3.4,Math.PI/2);
var L1=new T.PointLight(0xffe8c8,.85,8);L1.position.set(0,2.55,-1.3);G.add(L1);
var L2=new T.PointLight(0xdcecff,.55,7);L2.position.set(0,2.55,-3.5);G.add(L2);
var HX=3.15;
bx(2*HX,.04,1.5,fl9,0,-.02,-5.5);bx(2*HX,.04,1.5,wl9,0,CH,-5.5);
bx(.06,CH,1.5,wl9,-HX,CH/2,-5.5);bx(.06,CH,1.5,wl9,HX,CH/2,-5.5);
bx(2*HX,CH-2.35,.08,wl9,0,2.35+(CH-2.35)/2,-6.25);bx(2*HX,.25,.08,wl9,0,.125,-6.25);
[-1.05,1.05].forEach(function(cx){bx(.12,2.4,.12,steelD,cx,1.2,-6.25)});
bx(.12,2.4,.12,steelD,-3.12,1.2,-6.25);bx(.12,2.4,.12,steelD,3.12,1.2,-6.25);
[-2.1,0,2.1].forEach(function(cx){var fm=new T.MeshBasicMaterial({map:fft(),transparent:true,opacity:.5,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending});fm.map.repeat.set(1,3);var f=new T.Mesh(new T.PlaneGeometry(1.95,2.05),fm);f.position.set(cx,1.2,-6.25);G.add(f);window._ffm.push(fm)});
bx(2*HX-.1,.04,2.7,fl9,0,-.02,-7.65);bx(2*HX-.1,.04,2.7,wl9,0,CH,-7.65);
bx(2*HX-.1,CH,.06,wl9,0,CH/2,-9.0);bx(.06,CH,2.7,wl9,-HX,CH/2,-7.65);bx(.06,CH,2.7,wl9,HX,CH/2,-7.65);
[-1.05,1.05].forEach(function(cx){bx(.08,CH,2.7,wl9,cx,CH/2,-7.65)});
[-2.1,0,2.1].forEach(function(cx){bx(.75,.22,1.8,steelD,cx,.25,-8.0);bx(.68,.12,1.7,quiltM,cx,.42,-8.0);bx(.6,.08,.3,sheetM,cx,.48,-7.33);bx(.5,.3,.4,steelD,cx+.85,.15,-8.75)});
bx(.9,.03,.9,lwhite,0,CH-.03,-5.5);
var L3=new T.PointLight(0xffd0a0,.7,8);L3.position.set(0,2.5,-5.5);G.add(L3);
var L4=new T.PointLight(0xff6a3a,.35,7);L4.position.set(0,2.3,-8);G.add(L4);
});
}catch(e){}})();
window._dStep=function(){var F=window._fg;if(!F||!window._sd)return;window._sd.forEach(function(d){var wx=F.x-d.ox,wz=F.z-d.oz,lx=d.c*wx-d.sn*wz,lz=d.sn*wx+d.c*wz;var near=(Math.abs(lx-d.dx)<.95&&Math.abs(lz-d.dz)<1.15)?1:0;d.open+=(near-d.open)*.2;d.panels.forEach(function(p){p.o.position.x=p.x0+p.dir*d.open*.62})});if(window._ffm)window._ffm.forEach(function(m){m.map.offset.y-=.02})};
window._fgIn=function(x,z){var i,d,wx,wz,lx,lz,xl=3.9,q;if(z<=3.7&&z>=-7.5){xl=3.9;if(z<-4.5){q=(-4.5-z)/3.4;xl=3.9*Math.sqrt(Math.max(.02,1-q*q))}if(Math.abs(x)<=xl+(z<-4.5?.3:0))return 1}if(window._sd)for(i=0;i<window._sd.length;i++){d=window._sd[i];wx=x-d.ox;wz=z-d.oz;lx=d.c*wx-d.sn*wz;lz=d.sn*wx+d.c*wz;if(Math.abs(lx)<=2.15&&lz<=.02&&lz>=-4.6)return 1;if(Math.abs(lx)<=.85&&lz<=-4.5&&lz>=-5.2)return 1;if(Math.abs(lx)<=3.25&&lz<=-4.8&&lz>=-6.3)return 1;if(Math.abs(lx)<=.5&&lz>=-.6&&lz<=1.5)return 1}return 0};
window._fgClamp=function(x,z,F){var i,d,wx,wz,lx,lz,ok=-1;if(window._sd)for(i=0;i<window._sd.length;i++){d=window._sd[i];wx=x-d.ox;wz=z-d.oz;lx=d.c*wx-d.sn*wz;lz=d.sn*wx+d.c*wz;if((Math.abs(lx)<=.40&&lz>=-.6&&lz<=1.4)||(Math.abs(lx)<=2.3&&lz<=.2&&lz>=-4.72&&!((lx<=-1.05&&lz<=-.08&&lz>=-4.5)||(lx>=.67&&((lz>=-2.14&&lz<=-.96)||(lz>=-3.74&&lz<=-2.56)))))||(Math.abs(lx)<=.8&&lz<=-4.55&&lz>=-5.05)||(Math.abs(lx)<=3.1&&lz<=-4.85&&lz>=-6.2)){ok=i;break}}if(ok>=0){F.zone=ok;F.lx0=x;F.lz0=z;return [x,z]}var xl=3.9,q;if(z>3.5)z=3.5;if(z<-7.5)z=-7.5;if(z<-4.5){q=(-4.5-z)/3.4;xl=3.9*Math.sqrt(Math.max(.02,1-q*q))}if(Math.abs(x)<=xl){F.zone=-1;F.lx0=x;F.lz0=z;return [x,z]}if(F.zone>=0&&F.lx0!==undefined)return [F.lx0,F.lz0];if(x>xl)x=xl;if(x<-xl)x=-xl;F.zone=-1;F.lx0=x;F.lz0=z;return [x,z]};
// lights
sc.add(new T.HemisphereLight(0xffffff,0xb9c2d4,.55));
[[0,3.1,-3],[0,3.1,0.5],[0,3.1,-6.2],[0,3,3]].forEach(function(p){var l=new T.PointLight(0xffffff,.9,14);l.position.set(p[0],p[1],p[2]);sc.add(l)});
[-3.5,3.5].forEach(function(x){var l=new T.PointLight(0x5ec8ff,.5,8);l.position.set(x,.4,-4);sc.add(l)});
// seats: plain white rubber chairs
var bt=blob(),rb=new T.MeshStandardMaterial({color:0xf4f4f0,roughness:.92,metalness:0,envMapIntensity:.35});
function seat(x,z,ry){
var G=new T.Group(),m;
m=new T.Mesh(new T.CylinderGeometry(.34,.42,.05,40),rb);m.position.y=.025;G.add(m);
m=new T.Mesh(new T.CylinderGeometry(.08,.12,.36,24),rb);m.position.y=.23;G.add(m);
m=new T.Mesh(new T.CylinderGeometry(.2,.24,.06,32),rb);m.position.y=.44;G.add(m);
m=new T.Mesh(ext(.62,.6,.16,.11,.045),rb);m.rotation.x=-Math.PI/2;m.position.set(0,.55,0);G.add(m);
m=new T.Mesh(ext(.56,.72,.2,.1,.045),rb);m.position.set(0,1.0,.3);m.rotation.x=.17;G.add(m);
m=new T.Mesh(ext(.34,.16,.09,.09,.035),rb);m.position.set(0,1.42,.36);m.rotation.x=.17;G.add(m);
[-1,1].forEach(function(s){
m=new T.Mesh(new T.CapsuleGeometry(.045,.36,8,16),rb);m.rotation.x=Math.PI/2;m.position.set(s*.38,.8,.04);G.add(m);
m=new T.Mesh(new T.CylinderGeometry(.035,.035,.2,14),rb);m.position.set(s*.38,.66,.06);G.add(m)});
m=new T.Mesh(new T.PlaneGeometry(1.2,1.2),new T.MeshBasicMaterial({map:bt,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.01;G.add(m);
G.rotation.order='YXZ';G.position.set(x,0,z);G.rotation.y=ry;sc.add(G);SE.push(G);
}
// tiny glass ball in the centre with the whole game universe inside, seats in a ring around it
UG=new T.Group();UG.visible=false;UG.position.set(BX,BY,BZ);sc.add(UG);UGg=new T.SphereGeometry(1,20,14);
var bk0=new T.Mesh(new T.SphereGeometry(.22,48,32),new T.MeshBasicMaterial({color:0x02030a,side:T.BackSide}));bk0.position.set(BX,BY,BZ);sc.add(bk0);
gt=new T.CanvasTexture(gc);gt.encoding=T.sRGBEncoding;gt.minFilter=T.LinearFilter;gt.generateMipmaps=false;gt.repeat.set(1,.875);gt.offset.set(0,.0625);
disc=new T.Mesh(new T.CircleGeometry(.2,64),new T.MeshBasicMaterial({map:gt}));disc.position.set(BX,BY,BZ);sc.add(disc);
var stp=new Float32Array(900),q0;for(q0=0;q0<300;q0++){var u1=R()*6.283,u2=Math.acos(2*R()-1),u3=.05+R()*.15;stp[q0*3]=Math.sin(u2)*Math.cos(u1)*u3;stp[q0*3+1]=Math.cos(u2)*u3;stp[q0*3+2]=Math.sin(u2)*Math.sin(u1)*u3}
var stg=new T.BufferGeometry();stg.setAttribute('position',new T.BufferAttribute(stp,3));UG.add(new T.Points(stg,new T.PointsMaterial({color:0xffffff,size:.003})));
US=new T.Mesh(UGg,new T.MeshBasicMaterial({color:0xffc860}));var sgl=new T.Mesh(UGg,new T.MeshBasicMaterial({color:0xff9a2e,transparent:true,opacity:.25,side:T.BackSide,depthWrite:false}));sgl.scale.setScalar(1.7);US.add(sgl);try{[[5,.55,0xffa030],[2.6,.8,0xffd080]].forEach(function(q9){var sp9=new T.Sprite(new T.SpriteMaterial({map:rdot(),color:q9[2],transparent:true,opacity:q9[1],blending:T.AdditiveBlending,depthWrite:false}));sp9.scale.setScalar(q9[0]);US.add(sp9)})}catch(e){}UG.add(US);
UM=new T.Mesh(new T.ConeGeometry(.5,1.8,10),new T.MeshBasicMaterial({color:0xff8a1e,depthTest:true,transparent:true,visible:false}));UM.renderOrder=10;UG.add(UM);
UB=new T.Mesh(UGg,new T.MeshBasicMaterial({color:0x5ec8ff,transparent:true,opacity:.3,depthWrite:false,depthTest:true}));UB.renderOrder=9;UG.add(UB);
var ueg=new T.BufferGeometry();ueg.setAttribute('position',new T.BufferAttribute(new Float32Array(600),3));UE=new T.Points(ueg,new T.PointsMaterial({color:0xff3b3b,size:6,map:rdot(),alphaTest:.4,sizeAttenuation:false,depthTest:true,transparent:true}));UE.renderOrder=8;UE.frustumCulled=false;UG.add(UE);
var sg1=new T.BufferGeometry();sg1.setAttribute('position',new T.BufferAttribute(new Float32Array(3),3));US2=new T.Points(sg1,new T.PointsMaterial({color:0xff8a1e,size:5,map:rdot(),alphaTest:.4,sizeAttenuation:false,depthTest:true,transparent:true}));US2.renderOrder=11;US2.frustumCulled=false;UG.add(US2);
var glass=new T.Mesh(new T.SphereGeometry(.25,64,48),new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.12,roughness:0,metalness:0,clearcoat:1,clearcoatRoughness:0,envMapIntensity:3,depthWrite:false}));glass.position.set(BX,BY,BZ);sc.add(glass);
var ped=new T.Mesh(new T.CylinderGeometry(.3,.42,.12,48),ch);ped.position.set(BX,.06,BZ);sc.add(ped);
var stem=new T.Mesh(new T.CylinderGeometry(.06,.11,.72,32),ch);stem.position.set(BX,.48,BZ);sc.add(stem);
var rim=new T.Mesh(new T.TorusGeometry(.34,.015,16,64),led);rim.rotation.x=Math.PI/2;rim.position.set(BX,.13,BZ);sc.add(rim);
var bl=new T.PointLight(0x9fdcff,.9,6);bl.position.set(BX,BY+.1,BZ);sc.add(bl);
function vault(x,z,ry,lc,bl2){var G=new T.Group(),m,i,a,dk=mk(512,512),dx=dk.getContext('2d');
dx.fillStyle='#eceae4';dx.fillRect(0,0,512,512);
for(i=0;i<3000;i++){var yy=R()*512,xx=R()*512,ll=20+R()*160;dx.strokeStyle='rgba(110,110,100,'+(R()*.09)+')';dx.lineWidth=1;dx.beginPath();dx.moveTo(xx,yy);dx.lineTo(xx+ll,yy+(R()-.5)*2);dx.stroke()}
for(i=0;i<40;i++){var sx2=R()*512,sy2=R()*512;dx.strokeStyle='rgba(120,120,110,'+(.08+R()*.12)+')';dx.lineWidth=.8;dx.beginPath();dx.moveTo(sx2,sy2);dx.lineTo(sx2+(R()-.5)*90,sy2+(R()-.5)*90);dx.stroke()}
[236,196,120].forEach(function(r){dx.strokeStyle='rgba(120,120,110,.35)';dx.lineWidth=3;dx.beginPath();dx.arc(256,256,r,0,6.283);dx.stroke();dx.strokeStyle='rgba(255,255,255,.7)';dx.lineWidth=2;dx.beginPath();dx.arc(256,256,r+3,0,6.283);dx.stroke()});
var vg=dx.createRadialGradient(256,256,60,256,256,300);vg.addColorStop(0,'rgba(255,255,255,.1)');vg.addColorStop(1,'rgba(90,90,80,.3)');dx.fillStyle=vg;dx.fillRect(0,0,512,512);
var dt=new T.CanvasTexture(dk);dt.encoding=T.sRGBEncoding;
var bm=new T.MeshStandardMaterial({color:0xe4e2dc,metalness:.05,roughness:.55,envMapIntensity:.5}),dm=new T.MeshStandardMaterial({map:dt,color:0xffffff,metalness:.05,roughness:.6,envMapIntensity:.5}),bo=new T.MeshStandardMaterial({color:0xcfcdc6,metalness:.1,roughness:.45,envMapIntensity:.6});
var FR=new T.Group();[[0,1.0875,2.35,.175],[0,-1.0875,2.35,.175],[1.0875,0,.175,2],[-1.0875,0,.175,2]].forEach(function(q){var fb=new T.Mesh(new T.BoxGeometry(q[2],q[3],.14),bm);fb.position.set(q[0],q[1],-.05);FR.add(fb)});var cvs=new T.Shape();cvs.moveTo(-1.05,-1.05);cvs.lineTo(1.05,-1.05);cvs.lineTo(1.05,1.05);cvs.lineTo(-1.05,1.05);cvs.lineTo(-1.05,-1.05);var cvh=new T.Path();cvh.absarc(0,0,.97,0,6.2832,true);cvs.holes.push(cvh);var cvg=new T.ShapeGeometry(cvs,48);suv(cvg,.25,.25);var cvm=new T.Mesh(cvg,wm);cvm.position.z=-.12;FR.add(cvm);
m=new T.Mesh(new T.TorusGeometry(1.0,.1,20,72),bm);m.position.z=.03;G.add(m);
m=new T.Mesh(new T.TorusGeometry(.88,.04,12,72),bo);m.position.z=.08;G.add(m);
var gwin=new T.MeshPhysicalMaterial({color:0xdcecff,metalness:0,roughness:.03,transparent:true,opacity:.2,clearcoat:1,clearcoatRoughness:0,envMapIntensity:2.8,side:T.DoubleSide,depthWrite:false});m=new T.Mesh(new T.CylinderGeometry(.86,.86,.05,64).rotateX(Math.PI/2),gwin);m.position.z=.06;G.add(m);
m=new T.Mesh(new T.TorusGeometry(.74,.025,10,64),bo);m.position.z=.17;G.add(m);
for(i=0;i<16;i++){a=i*Math.PI/8;m=new T.Mesh(new T.CylinderGeometry(.045,.05,.07,14).rotateX(Math.PI/2),bo);m.position.set(Math.cos(a)*.8,Math.sin(a)*.8,.17);G.add(m)}
for(i=0;i<8;i++){a=i*Math.PI/4+.39;m=new T.Mesh(new T.BoxGeometry(.2,.14,.12),bo);m.position.set(Math.cos(a)*.97,Math.sin(a)*.97,.05);m.rotation.z=a;G.add(m)}
[-.45,.45].forEach(function(hy){m=new T.Mesh(new T.CylinderGeometry(.07,.07,.4,16),bo);m.position.set(-.98,hy,.1);G.add(m);m=new T.Mesh(new T.BoxGeometry(.22,.38,.1),bm);m.position.set(-.9,hy,.1);G.add(m)});
var w0=G.children.length;m=new T.Mesh(new T.CylinderGeometry(.2,.22,.12,32).rotateX(Math.PI/2),bo);m.position.z=.24;G.add(m);
m=new T.Mesh(new T.TorusGeometry(.4,.04,12,48),bo);m.position.z=.28;G.add(m);
for(i=0;i<4;i++){m=new T.Mesh(new T.CylinderGeometry(.03,.03,.4,10),bo);m.rotation.z=i*Math.PI/4+Math.PI/2;m.position.z=.28;G.add(m);m.updateMatrix();}
for(i=0;i<4;i++){a=i*Math.PI/2;m=new T.Mesh(new T.SphereGeometry(.06,16,12),bo);m.position.set(Math.cos(a)*.4,Math.sin(a)*.4,.3);G.add(m)}
m=new T.Mesh(new T.BoxGeometry(.5,.07,.08),bo);m.position.set(.4,-.62,.2);G.add(m);for(i=w0;i<G.children.length;i++)G.children[i].visible=false;
m=new T.Mesh(new T.CylinderGeometry(.08,.08,.05,24).rotateX(Math.PI/2),bm);m.position.set(.58,.58,.18);G.add(m);
var lm2=new T.MeshBasicMaterial({color:lc,transparent:true,opacity:1,depthWrite:false}),lp=new T.PointLight(lc,1,5);m=new T.Mesh(new T.SphereGeometry(.07,16,12),lm2);m.position.set(.58,.58,.22);G.add(m);m=new T.Mesh(new T.TorusGeometry(.93,.03,12,72),lm2);m.position.z=.1;G.add(m);lp.position.set(0,0,.7);G.add(lp);window._vl.push({m:lm2,l:lp,r:bl2});
m=new T.Mesh(new T.CylinderGeometry(.012,.012,.02,8),bo);m.position.set(.5,.58,.2);G.add(m);
G.position.set(x,1.5,z);G.rotation.y=ry;sc.add(G);FR.position.set(x,1.5,z);FR.rotation.y=ry;sc.add(FR);G.scale.setScalar(1.4);FR.scale.setScalar(1.4);(window._vg=window._vg||[]).push({g:G,t:0,p:0,ch:null})}
window._vl=[];vault(4.14,1.6,-Math.PI/2,0xff2a1a,1);vault(-4.14,1.6,Math.PI/2,0x2aff6a,0);
function mkCh(vg){var C=new T.Group(),m,i,k,Lg=10,N=20,tubes=[],L=[],f=0,wf=function(t){return .02+(1-t)};
C.position.set(vg.position.x,vg.position.y,vg.position.z);C.rotation.y=vg.rotation.y;C.scale.setScalar(1.4);sc.add(C);
var wallMat=new T.MeshStandardMaterial({color:0xf4f5f8,metalness:0,roughness:.9,side:T.DoubleSide,envMapIntensity:.3}),ribMat=new T.MeshStandardMaterial({color:0xe9ebf0,metalness:.05,roughness:.7,envMapIntensity:.3}),orMat=new T.MeshBasicMaterial({color:0xffffff});
var pos=[],idx=[];
for(i=0;i<=N;i++){var t0=i/N,w0=wf(t0),z0=-t0*Lg;pos.push(-w0,-w0,z0,w0,-w0,z0,w0,w0,z0,-w0,w0,z0)}
for(i=0;i<N;i++){var a0=i*4,b0=(i+1)*4;for(k=0;k<4;k++){var k2=(k+1)%4;idx.push(a0+k,a0+k2,b0+k2,a0+k,b0+k2,b0+k)}}
var lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(pos,3));lg.setIndex(idx);lg=lg.toNonIndexed();lg.computeVertexNormals();
m=new T.Mesh(lg,wallMat);C.add(m);
for(i=0;i<N;i+=2){var t1=i/N,w1=wf(t1),z1=-t1*Lg,d1=.12*(1-t1*.6);
[[0,w1,2*w1+.14,.08,0],[0,-w1,2*w1+.14,.08,0],[w1,0,.08,2*w1+.14,0],[-w1,0,.08,2*w1+.14,0]].forEach(function(q){m=new T.Mesh(new T.BoxGeometry(q[2],q[3],d1),ribMat);m.position.set(q[0],q[1],z1);C.add(m)});
[[0,w1-.06,2*w1-.04,.022],[0,-w1+.06,2*w1-.04,.022],[w1-.06,0,.022,2*w1-.04],[-w1+.06,0,.022,2*w1-.04]].forEach(function(q){m=new T.Mesh(new T.BoxGeometry(q[2],q[3],.03),orMat);m.position.set(q[0],q[1],z1+d1/2);C.add(m)})}
function drawT(o){var x=o.x,W=o.W,H=o.H,j,q,px,n=9,yy;x.clearRect(0,0,W,H);
var g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(255,70,0,.06)');g.addColorStop(.5,'rgba(255,110,10,.5)');g.addColorStop(1,'rgba(255,70,0,.06)');x.fillStyle=g;x.fillRect(0,0,W,H);
x.lineJoin='round';x.lineCap='round';
for(j=0;j<3;j++){x.beginPath();x.moveTo(W*(.4+Math.random()*.2),0);for(q=1;q<=n;q++){px=W*(.5+(Math.random()-.5)*.85*Math.sin(q/n*3.14));x.lineTo(px,H*q/n)}
x.shadowBlur=14;x.shadowColor='#ff5a00';x.strokeStyle='rgba(255,140,40,.5)';x.lineWidth=5;x.stroke();x.shadowBlur=6;x.strokeStyle='rgba(255,245,225,.95)';x.lineWidth=1.8;x.stroke()}
yy=H*(.15+Math.random()*.7);x.beginPath();x.moveTo(W*.5,yy);for(q=1;q<=4;q++)x.lineTo(W*.5+(W*(Math.random()<.5?-.46:.46))*q/4+(Math.random()-.5)*W*.2,yy+(Math.random()-.5)*H*.08*q);
x.shadowBlur=12;x.shadowColor='#ff5a00';x.strokeStyle='rgba(255,235,200,.9)';x.lineWidth=1.6;x.stroke();x.shadowBlur=0}
function tube(x,y,z,r,h){var G=new T.Group(),cvs=mk(96,192),o={x:cvs.getContext('2d'),W:96,H:192,tx:null},tx=new T.CanvasTexture(cvs);o.tx=tx;
var gl=new T.Mesh(new T.CylinderGeometry(r,r,h,32,1,true),new T.MeshPhysicalMaterial({color:0xffe9d2,transparent:true,opacity:.16,roughness:0,metalness:0,clearcoat:1,clearcoatRoughness:0,envMapIntensity:4,depthWrite:false,side:T.DoubleSide}));G.add(gl);
m=new T.Mesh(new T.CylinderGeometry(r*.94,r*.94,h*.98,28),new T.MeshBasicMaterial({color:0xff4a00,transparent:true,opacity:.3,blending:T.AdditiveBlending,depthWrite:false}));G.add(m);
m=new T.Mesh(new T.CylinderGeometry(r*1.06,r*1.06,h*.98,28,1,true),new T.MeshBasicMaterial({color:0xff7a20,transparent:true,opacity:.18,blending:T.AdditiveBlending,depthWrite:false,side:T.BackSide}));G.add(m);
m=new T.Mesh(new T.CylinderGeometry(r*.1,r*.1,h,10),ch);G.add(m);
[-1,1].forEach(function(s){m=new T.Mesh(new T.CylinderGeometry(r*1.2,r*1.28,.07,32),ch);m.position.y=s*h/2;G.add(m);m=new T.Mesh(new T.TorusGeometry(r*1.2,.012,8,32),orMat);m.rotation.x=Math.PI/2;m.position.y=s*h/2+(s>0?-.04:.04);G.add(m)});
[0,Math.PI/2].forEach(function(ry2){m=new T.Mesh(new T.PlaneGeometry(r*1.9,h*.96),new T.MeshBasicMaterial({map:tx,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));m.rotation.y=ry2;G.add(m)});
G.position.set(x,y,z);C.add(G);tubes.push(o);drawT(o)}
for(k=0;k<6;k++){var zz=-1.3-k*1.3,tt=-zz/Lg,ww=wf(tt),sd=k%2?1:-1,hh=Math.max(.5,1.45*ww+.2);tube(sd*ww*.55,-ww+hh/2+.1,zz,.07+.11*ww,hh)}
tube(0,-wf(.78)+.5,-7.9,.09,.8);
m=new T.Sprite(new T.SpriteMaterial({map:rdot(),color:0xff5a00,transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false}));m.scale.set(1.6,1.6,1);m.position.set(0,0,-Lg+.4);C.add(m);
var spg=new T.BufferGeometry(),spa=new Float32Array(90),sj;for(sj=0;sj<30;sj++){spa[sj*3]=(Math.random()-.5)*1.2;spa[sj*3+1]=(Math.random()-.5)*1.2;spa[sj*3+2]=-.4-Math.random()*8.5}
spg.setAttribute('position',new T.BufferAttribute(spa,3));var sps=new T.Points(spg,new T.PointsMaterial({color:0xffaa55,size:.06,map:rdot(),transparent:true,blending:T.AdditiveBlending,depthWrite:false}));sps.frustumCulled=false;C.add(sps);
C.updateMatrixWorld(true);
[[-1.8,3.2],[-4.6,2.6],[-7.4,2]].forEach(function(q){var lt=new T.PointLight(0xff5a10,0,7),v=C.localToWorld(new T.Vector3(0,-.2,q[0]));lt.position.copy(v);sc.add(lt);L.push({o:lt,b:q[1]})});
C.userData={l:{intensity:0},b:[],step:function(t,p){var j;L.forEach(function(l,j2){l.o.intensity=p*l.b*(1+.35*Math.sin(t*17+j2*2)+.25*Math.sin(t*43+j2)+(Math.random()<.08?.6:0))});if(!C.visible)return;f++;if(f%2===0)tubes.forEach(function(o){drawT(o);o.tx.needsUpdate=true});for(j=0;j<30;j++){spa[j*3+1]+=.004+(j%5)*.0007;if(spa[j*3+1]>.7)spa[j*3+1]=-.7}spg.attributes.position.needsUpdate=true}};
C.visible=false;return C}
function mkChOld(vg){var C=new T.Group(),m,sg=new T.ConeGeometry(1.45,4.5,4,1,true),B=[];sg.rotateY(Math.PI/4);
C.position.set(vg.position.x,1.5,vg.position.z);C.rotation.y=vg.rotation.y;
m=new T.Mesh(sg,new T.MeshStandardMaterial({color:0x23262e,metalness:.9,roughness:.22,side:T.DoubleSide,envMapIntensity:1.3}));m.rotation.x=-Math.PI/2;m.position.set(0,0,-2.3);C.add(m);
m=new T.LineSegments(new T.EdgesGeometry(sg),new T.LineBasicMaterial({color:0xff8a1e}));m.rotation.x=-Math.PI/2;m.position.set(0,0,-2.3);C.add(m);
[[-.5,-.9,.18,1.2],[.5,-.9,.18,1.2],[-.28,-1.9,.12,.8],[.28,-1.9,.12,.8],[0,-2.8,.08,.5]].forEach(function(q){var x=q[0],z=q[1],r=q[2],h=q[3],j;
m=new T.Mesh(new T.CylinderGeometry(r*.82,r*.82,h*.96,20),new T.MeshBasicMaterial({color:0xff6a00,transparent:true,opacity:.55,blending:T.AdditiveBlending,depthWrite:false}));m.position.set(x,-.1,z);C.add(m);
m=new T.Mesh(new T.CylinderGeometry(r,r,h,28),new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.18,roughness:0,metalness:0,clearcoat:1,clearcoatRoughness:0,envMapIntensity:3,depthWrite:false}));m.position.set(x,-.1,z);C.add(m);
[-1,1].forEach(function(s){m=new T.Mesh(new T.CylinderGeometry(r*1.15,r*1.15,.05,28),ch);m.position.set(x,-.1+s*h/2,z);C.add(m)});
for(j=0;j<3;j++){var gg=new T.BufferGeometry();gg.setAttribute('position',new T.BufferAttribute(new Float32Array(30),3));var ln=new T.Line(gg,new T.LineBasicMaterial({color:0xffe0a0,transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false}));ln.position.set(x,-.1,z);ln.frustumCulled=false;C.add(ln);B.push({l:ln,r:r,h:h})}});
var pl2=new T.PointLight(0xff7a18,1.4,6);pl2.position.set(0,-.1,-1);C.add(pl2);C.userData={l:pl2,b:B};C.visible=false;sc.add(C);return C}
window._vg.forEach(function(o){o.ch=mkCh(o.g)});
var om=new T.MeshStandardMaterial({color:0xb4520a,roughness:.97,metalness:0}),tm=new T.MeshStandardMaterial({color:0xd4801f,roughness:.9,metalness:0});
box(1.1,.02,6.1,om,0,.011,.85);box(8.3,.02,1.1,om,0,.013,1.6);
box(.06,.024,3.28,tm,-.52,.012,-.56);box(.06,.024,3.28,tm,.52,.012,-.56);box(.06,.024,1.78,tm,-.52,.012,3.01);box(.06,.024,1.78,tm,.52,.012,3.01);
box(3.6,.026,.06,tm,-2.35,.014,1.08);box(3.6,.026,.06,tm,2.35,.014,1.08);box(3.6,.026,.06,tm,-2.35,.014,2.12);box(3.6,.026,.06,tm,2.35,.014,2.12);
function gasTex(pal,sd){var k2=mk(512,512),x2=k2.getContext('2d'),arm,t,j,n=4+sd;x2.globalCompositeOperation='lighter';
for(arm=0;arm<n;arm++)for(t=0;t<1;t+=.006){var rr3=10+t*236,an2=arm*6.283/n+t*(5.2+sd*.6)+(R()-.5)*.25,cx2=256+Math.cos(an2)*rr3+(R()-.5)*18,cy2=256+Math.sin(an2)*rr3+(R()-.5)*18,bs=14+t*46+R()*20,col=pal[(Math.random()*pal.length)|0],g2=x2.createRadialGradient(cx2,cy2,0,cx2,cy2,bs);g2.addColorStop(0,'rgba('+col+','+(.1+(1-t)*.08)+')');g2.addColorStop(1,'rgba('+col+',0)');x2.fillStyle=g2;x2.fillRect(cx2-bs,cy2-bs,bs*2,bs*2)}
for(j=0;j<70;j++){var bx2=256+(R()-.5)*420,by2=256+(R()-.5)*420,bb=20+R()*50,cc=pal[(Math.random()*pal.length)|0],g3=x2.createRadialGradient(bx2,by2,0,bx2,by2,bb);g3.addColorStop(0,'rgba('+cc+',.06)');g3.addColorStop(1,'rgba('+cc+',0)');x2.fillStyle=g3;x2.fillRect(bx2-bb,by2-bb,bb*2,bb*2)}
x2.globalCompositeOperation='destination-in';var mk2=x2.createRadialGradient(256,256,60,256,256,256);mk2.addColorStop(0,'rgba(0,0,0,1)');mk2.addColorStop(.75,'rgba(0,0,0,.9)');mk2.addColorStop(1,'rgba(0,0,0,0)');x2.fillStyle=mk2;x2.fillRect(0,0,512,512);
x2.globalCompositeOperation='lighter';var cg=x2.createRadialGradient(256,256,0,256,256,70);cg.addColorStop(0,'rgba(255,255,255,.9)');cg.addColorStop(.4,'rgba(160,200,255,.35)');cg.addColorStop(1,'rgba(80,120,255,0)');x2.fillStyle=cg;x2.fillRect(0,0,512,512);
var tx=new T.CanvasTexture(k2);tx.encoding=T.sRGBEncoding;return tx}
function gasPl(sz,tx,zz,op){var mt=new T.Mesh(new T.PlaneGeometry(sz,sz),new T.MeshBasicMaterial({map:tx,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));mt.position.z=zz;return mt}
var PG=new T.Group(),pbk=new T.Mesh(new T.CircleGeometry(1.2,64),new T.MeshBasicMaterial({color:0x02030c,side:T.DoubleSide}));
PG.add(pbk);
var pt=gasPl(2.6,gasTex(['94,60,255','60,160,255','140,80,255','40,220,255'],0),.01,1),pt2=gasPl(2.4,gasTex(['255,90,170','255,150,60','180,70,255','90,120,255'],1),.02,.85),pt3=gasPl(1.5,gasTex(['200,230,255','120,180,255','255,255,255'],2),.03,.9);
PG.add(pt);PG.add(pt2);PG.add(pt3);window._pt=pt;window._pt2=pt2;window._pt3=pt3;
var hk=mk(256,256),hx=hk.getContext('2d'),hg=hx.createRadialGradient(128,128,40,128,128,128);hg.addColorStop(0,'rgba(120,150,255,.35)');hg.addColorStop(.6,'rgba(90,60,255,.12)');hg.addColorStop(1,'rgba(40,20,120,0)');hx.fillStyle=hg;hx.fillRect(0,0,256,256);
PG.add(gasPl(3.8,new T.CanvasTexture(hk),.0,1));
PG.position.set(0,1.5,3.93);PG.rotation.y=Math.PI;sc.add(PG);
var plt=new T.PointLight(0x7a6cff,.9,6);plt.position.set(0,1.5,3.2);sc.add(plt);
var bsp=new T.Mesh(new T.SphereGeometry(50,24,16),new T.MeshBasicMaterial({color:0x000000,side:T.BackSide,transparent:true,opacity:0,depthWrite:false}));bsp.userData.fx=1;bsp.visible=false;sc.add(bsp);
var sa2=new Float32Array(1800),si;for(si=0;si<600;si++){var s1=R()*6.283,s2=Math.acos(2*R()-1);sa2[si*3]=Math.sin(s2)*Math.cos(s1)*45;sa2[si*3+1]=Math.cos(s2)*45;sa2[si*3+2]=Math.sin(s2)*Math.sin(s1)*45}
var sg2=new T.BufferGeometry();sg2.setAttribute('position',new T.BufferAttribute(sa2,3));var spt=new T.Points(sg2,new T.PointsMaterial({color:0xffffff,size:.25,transparent:true,opacity:0,depthWrite:false}));bsp.add(spt);window._bsp=bsp;window._bst=spt;
var k;for(k=0;k<6;k++){var aa=k*Math.PI/3+Math.PI/6;seat(BX+Math.sin(aa)*2.3,BZ+Math.cos(aa)*2.3,aa)}
}
// the room stays still: only the seats tilt, sway and shake with the ship, and kick when firing
function vStep(){var V=window._vg,t=Date.now()/1000;if(!V)return;V.forEach(function(o){var tg=o.t?1:0;o.p+=(tg-o.p)*.07;if(Math.abs(tg-o.p)<.002)o.p=tg;o.g.position.y=1.5;if(o.ry0===undefined){o.ry0=o.g.rotation.y;o.x0=o.g.position.x;o.z0=o.g.position.z}o.g.rotation.y=o.ry0;o.g.position.x=o.x0;o.g.position.z=o.z0-o.p*2.83;var C=o.ch;if(!C)return;C.visible=1;var cs=C.userData.step;if(cs)try{cs(t,.45+.55*o.p)}catch(e){}if(!C.visible)return;o.f=(o.f||0)+1;C.userData.l.intensity=(1.1+.7*Math.sin(t*23)+.4*Math.sin(t*61))*Math.min(1,o.p*1.5);C.userData.b.forEach(function(b){if(o.f%2)return;var a=b.l.geometry.attributes.position.array,j,u,s;for(j=0;j<10;j++){u=j/9;s=Math.sin(u*3.14);a[j*3]=(Math.random()-.5)*b.r*1.5*s;a[j*3+1]=-b.h/2+u*b.h;a[j*3+2]=(Math.random()-.5)*b.r*1.5*s}b.l.geometry.attributes.position.needsUpdate=true;b.l.material.opacity=Math.random()<.15?.25:.95})})}
function md(a,b){return((a%b)+b)%b}
function fmd(v){return v>=1e9?(v/1e9).toFixed(1)+'B':v>=1e6?(v/1e6).toFixed(1)+'M':v>=1e3?(v/1e3).toFixed(1)+'K':v.toFixed(0)}
function radar(x,U,W,H){var s=U.s,cx=W-44,cy=64,R=38,i,p,f=s.f,u=s.u,t=Date.now()/1000,rt=[u[1]*f[2]-u[2]*f[1],u[2]*f[0]-u[0]*f[2],u[0]*f[1]-u[1]*f[0]],L=[],E=U.e||[],P=U.p||[],FA=window.FARS||[],O=U.o||window.OTHERS||[],Rg=1e3,ne=Math.min(E.length,200);
function add(q,c,z,w){var dx=q.x-s.x,dy=q.y-s.y,dz=q.z-s.z,l=Math.hypot(dx,dy,dz);L.push([dx*rt[0]+dy*rt[1]+dz*rt[2],dx*f[0]+dy*f[1]+dz*f[2],l,c,z]);if(w&&l>Rg)Rg=l}
for(i=0;i<ne;i++)add(E[i],'#ff4d4d',2,1);for(i=0;i<O.length;i++)if(O[i])add(O[i],'#4dff7a',3,1);for(i=0;i<P.length;i++)add(P[i],'#5ec8ff',3,0);for(i=0;i<FA.length;i++)if(FA[i]&&FA[i].ms)add(FA[i],'#ffa030',4,0);
var L0=Rg/300,den=Math.log(1+Rg/L0);
x.save();x.fillStyle='rgba(2,12,28,.78)';x.beginPath();x.arc(cx,cy,R+2,0,6.283);x.fill();x.strokeStyle='rgba(94,200,255,.5)';x.lineWidth=1;[R,R*.66,R*.33].forEach(function(r){x.beginPath();x.arc(cx,cy,r,0,6.283);x.stroke()});x.beginPath();x.moveTo(cx-R,cy);x.lineTo(cx+R,cy);x.moveTo(cx,cy-R);x.lineTo(cx,cy+R);x.stroke();
x.strokeStyle='rgba(120,255,160,.5)';x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(t*2)*R,cy+Math.sin(t*2)*R);x.stroke();
for(i=0;i<L.length;i++){p=L[i];var ph=Math.hypot(p[0],p[1]),k=Math.min(1,Math.log(1+p[2]/L0)/den),dx=ph>1e-9?p[0]/ph*R*k:0,dy=ph>1e-9?-p[1]/ph*R*k:0;x.fillStyle=p[3];x.beginPath();x.arc(cx+dx,cy+dy,p[4],0,6.283);x.fill()}
x.fillStyle='#ffb84d';x.beginPath();x.moveTo(cx,cy-5);x.lineTo(cx+4,cy+4);x.lineTo(cx-4,cy+4);x.closePath();x.fill();
x.fillStyle='#4dff7a';x.font='9px monospace';x.textAlign='center';x.fillText('FOES '+ne+(O.length?'  PLAYERS '+O.length:''),cx,cy+R+12);x.restore()}
function monDraw(o,U){
var x=o.x,W=320,H=200,s=U.s,t=Date.now()/1000,i,p,fw=null,up,rt,ds=0,tg=null,ttl='',info='',idx=0,n=0,cx=W/2,cy=H/2;
x.fillStyle='#020611';x.fillRect(0,0,W,H);
var ox=(s.f[0]+s.f[2])*500;x.fillStyle='#8aa0c8';for(i=0;i<50;i++)x.fillRect(md(i*97.3+ox,W),md(i*53.7+s.f[1]*300,H),1,1);
if(o.k==='f'){var E=U.e||[],bd=1e99,d2;n=Math.min(E.length,200);ttl='FIGHTERS';for(i=0;i<n;i++){p=E[i];d2=(p.x-s.x)*(p.x-s.x)+(p.y-s.y)*(p.y-s.y)+(p.z-s.z)*(p.z-s.z);if(d2<bd){bd=d2;tg=p}}ds=Math.sqrt(bd);info=n+' CONTACTS'}
else if(o.k==='p'){var P=U.p||[],bd2=1e99;ttl='PLANETS';for(i=0;i<P.length;i++){p=P[i];d2=(p.x-s.x)*(p.x-s.x)+(p.y-s.y)*(p.y-s.y)+(p.z-s.z)*(p.z-s.z);if(d2<bd2){bd2=d2;tg=p;idx=i}}ds=Math.sqrt(bd2);if(o.sel>=0&&o.sel<P.length){idx=o.sel;tg=P[idx];ds=Math.hypot(tg.x-s.x,tg.y-s.y,tg.z-s.z)}o.cur=idx;o.np=P.length;info=tg&&tg.n?'> '+String(tg.n).toUpperCase():''}
else{var FA=window.FARS||[];ttl='BLACK HOLE';for(i=0;i<FA.length;i++)if(FA[i]&&FA[i].ms){tg=FA[i];break}if(tg)ds=Math.hypot(tg.x-s.x,tg.y-s.y,tg.z-s.z);info='EVENT HORIZON'}
if(tg&&ds>1e-6){fw=[(tg.x-s.x)/ds,(tg.y-s.y)/ds,(tg.z-s.z)/ds];var u0=s.u,rl;rt=[u0[1]*fw[2]-u0[2]*fw[1],u0[2]*fw[0]-u0[0]*fw[2],u0[0]*fw[1]-u0[1]*fw[0]];rl=Math.hypot(rt[0],rt[1],rt[2]);if(rl<1e-4){u0=[1,0,0];rt=[u0[1]*fw[2]-u0[2]*fw[1],u0[2]*fw[0]-u0[0]*fw[2],u0[0]*fw[1]-u0[1]*fw[0]];rl=Math.hypot(rt[0],rt[1],rt[2])||1}rt=[rt[0]/rl,rt[1]/rl,rt[2]/rl];up=[fw[1]*rt[2]-fw[2]*rt[1],fw[2]*rt[0]-fw[0]*rt[2],fw[0]*rt[1]-fw[1]*rt[0]]}else fw=null;
function pr(q,Fq){var dx=q.x-s.x,dy=q.y-s.y,dz=q.z-s.z,z=dx*fw[0]+dy*fw[1]+dz*fw[2];if(z<=0)return null;return[cx+(dx*rt[0]+dy*rt[1]+dz*rt[2])/z*Fq,cy-(dx*up[0]+dy*up[1]+dz*up[2])/z*Fq,z]}
if(!fw){x.fillStyle='#5ec8ff';x.font='14px monospace';x.textAlign='center';x.fillText('NO SIGNAL',cx,cy);x.textAlign='left'}
else if(o.k==='f'){var A=[],m=0,a,F2;for(i=0;i<n;i++){p=E[i];a=pr(p,1);if(a&&a[2]<=ds*5){A.push(a);m=Math.max(m,Math.abs(a[0]-cx),Math.abs(a[1]-cy))}}
F2=Math.max(30,Math.min(900,80/Math.max(m,1e-6)));
x.strokeStyle='rgba(94,200,255,.25)';x.beginPath();x.moveTo(cx-10,cy);x.lineTo(cx+10,cy);x.moveTo(cx,cy-10);x.lineTo(cx,cy+10);x.stroke();
for(i=0;i<A.length;i++){a=A[i];var px=cx+(a[0]-cx)*F2,py=cy+(a[1]-cy)*F2,sz=2+Math.min(9,6*ds/a[2]);x.fillStyle='#ff4d4d';x.beginPath();x.moveTo(px,py-sz);x.lineTo(px+sz,py+sz*.7);x.lineTo(px-sz,py+sz*.7);x.closePath();x.fill()}
x.strokeStyle='#ffb84d';x.strokeRect(cx-14,cy-14,28,28)}
else if(o.k==='p'){var R=Math.max(12,Math.min(78,tg.r/ds*H*1.2)),col='hsl('+(((idx*.173)%1)*360|0)+',55%,55%)',g;
for(i=0;i<P.length;i++){if(i===idx)continue;var q=pr(P[i],H*.9);if(q&&q[0]>0&&q[0]<W&&q[1]>0&&q[1]<H){x.fillStyle='#bcd';x.fillRect(q[0]-1,q[1]-1,3,3)}}
x.save();x.beginPath();x.arc(cx,cy,R,0,6.283);x.clip();x.fillStyle=col;x.fillRect(cx-R,cy-R,R*2,R*2);
for(i=0;i<7;i++){x.fillStyle='rgba(255,255,255,'+(.06+.05*Math.sin(i*2+t*.5))+')';x.fillRect(cx-R,cy-R+((i*R*.32+t*4)%(R*2)),R*2,R*.12)}
g=x.createRadialGradient(cx-R*.4,cy-R*.4,R*.1,cx,cy,R*1.1);g.addColorStop(0,'rgba(255,255,255,.25)');g.addColorStop(1,'rgba(0,0,10,.85)');x.fillStyle=g;x.fillRect(cx-R,cy-R,R*2,R*2);x.restore();
x.strokeStyle='rgba(120,180,255,.5)';x.beginPath();x.arc(cx,cy,R+1,0,6.283);x.stroke()}
else{var RB=Math.max(12,Math.min(56,tg.R/ds*H*.8)),gg=x.createRadialGradient(cx,cy,RB,cx,cy,RB*4);gg.addColorStop(0,'rgba(255,150,40,.55)');gg.addColorStop(1,'rgba(255,100,20,0)');x.fillStyle=gg;x.fillRect(0,0,W,H);
x.save();x.translate(cx,cy);x.rotate(-.35);for(i=0;i<3;i++){x.strokeStyle='rgba(255,'+(150+i*35)+','+(60+i*50)+','+(.75-i*.2)+')';x.lineWidth=3-i;x.beginPath();x.ellipse(0,0,RB*(2.4+i*.45),RB*(.62+i*.12),0,0,6.283);x.stroke()}
x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.ellipse(0,0,RB*2.4,RB*.62,0,t*2,t*2+1.2);x.stroke();x.restore();
x.fillStyle='#000';x.beginPath();x.arc(cx,cy,RB,0,6.283);x.fill();x.strokeStyle='rgba(255,230,180,.8)';x.lineWidth=1;x.stroke()}
try{radar(x,U,W,H)}catch(e){}x.fillStyle='#5ec8ff';x.font='11px monospace';x.textAlign='left';x.fillText(ttl,8,14);x.fillText(info,8,H-8);if(fw){x.textAlign='right';x.fillText('DIST '+fmd(ds),W-8,H-8)}
x.fillStyle=Math.sin(t*5)>0?'#ff4d4d':'#601818';x.beginPath();x.arc(W-14,10,4,0,6.283);x.fill();x.textAlign='right';x.fillStyle='#ff8a8a';x.fillText('LIVE',W-22,14);x.textAlign='left';
x.fillStyle='rgba(0,0,0,.18)';for(i=0;i<H;i+=3)x.fillRect(0,i,W,1);
x.strokeStyle='#1b4a66';x.lineWidth=2;x.strokeRect(1,1,W-2,H-2)}
function monStep(U){var M=window._mn;if(!M||!U||!U.s)return;window._mf=(window._mf||0)+1;if(window._mf%2)return;M.forEach(function(o){monDraw(o,U);try{if(window._md)window._md(o,U)}catch(e){}o.t.needsUpdate=true})}
function updU(U){
if(!CC){var n0=1,sx0=U.sun[0],sy0=U.sun[1],sz0=U.sun[2],F0=window.FARS||[],j0;for(j0=0;j0<U.p.length;j0++){sx0+=U.p[j0].x;sy0+=U.p[j0].y;sz0+=U.p[j0].z;n0++}for(j0=0;j0<F0.length;j0++){if(F0[j0]&&F0[j0].big){sx0+=F0[j0].x;sy0+=F0[j0].y;sz0+=F0[j0].z;n0++}}CC=[sx0/n0,sy0/n0,sz0/n0]}
var s=U.s,t=Date.now()/1e3,Lm=1.2e11*Math.pow(1e-8,uz),L0=1e3*Math.pow(.002,uz),den=Math.log(1+Lm/L0),fx=CC[0],fy=CC[1],fz=CC[2],i,m,p;
function ml(l){return .19*Math.log(1+Math.min(l,Lm)/L0)/den}
function put(o,x,y,z,r,a,b){var dx=x-fx,dy=y-fy,dz=z-fz,l=Math.hypot(dx,dy,dz),k=l>1e-9?ml(l)/l:0,rr=Math.max(a,Math.min(b,(ml(l+r)-ml(Math.max(0,l-r)))/2));o.position.set(dx*k,dy*k,dz*k);o.scale.setScalar(rr);o.visible=true}
put(US,U.sun[0],U.sun[1],U.sun[2],1e9,.015,.17);
for(i=0;i<U.p.length;i++){p=U.p[i];m=UP[i];if(!m){var pu=p.n==='earth'?'https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg':({mercury:'mercurymap.jpg',venus:'venusmap.jpg',mars:'marsmap1k.jpg',jupiter:'jupitermap.jpg',saturn:'saturnmap.jpg',uranus:'uranusmap.jpg',neptune:'neptunemap.jpg',moon:'moonmap1k.jpg'}[p.n]?'https://cdn.jsdelivr.net/gh/jeromeetienne/threex.planets@master/images/'+{mercury:'mercurymap.jpg',venus:'venusmap.jpg',mars:'marsmap1k.jpg',jupiter:'jupitermap.jpg',saturn:'saturnmap.jpg',uranus:'uranusmap.jpg',neptune:'neptunemap.jpg',moon:'moonmap1k.jpg'}[p.n]:null),pm=new T.MeshBasicMaterial({color:new T.Color().setHSL((i*.173)%1,.55,.55)});m=UP[i]=new T.Mesh(new T.SphereGeometry(1,40,28),pm);if(pu){try{var tl2=new T.TextureLoader();tl2.setCrossOrigin('anonymous');tl2.load(pu,function(tx){tx.encoding=T.sRGBEncoding;pm.map=tx;pm.color.set(0xffffff);pm.needsUpdate=true},undefined,function(){})}catch(e){}}try{var at9=new T.Mesh(UGg,new T.MeshBasicMaterial({color:p.atm?0x7fb8ff:0xb8c4d8,transparent:true,opacity:p.atm?.22:.08,side:T.BackSide,depthWrite:false}));at9.scale.setScalar(1.14);m.add(at9);if(p.n==='saturn'){var rg9=new T.Mesh(new T.RingGeometry(1.35,2.3,64),new T.MeshBasicMaterial({color:0xd8bb78,transparent:true,opacity:.75,side:T.DoubleSide,depthWrite:false}));rg9.rotation.x=1.3;m.add(rg9)}}catch(e){}UG.add(m)}m.rotation.y+=.004;put(m,p.x,p.y,p.z,p.r,.006,.17)}
for(;i<UP.length;i++)UP[i].visible=false;
var F=window.FARS||[];
for(i=0;i<F.length;i++){p=F[i];if(!p||!p.big)continue;m=UF[i];if(!m){m=UF[i]=new T.Mesh(UGg,new T.MeshBasicMaterial({color:p.ms?0x000000:0xffe0a0}));if(p.ms){var rg=new T.Mesh(UGg,new T.MeshBasicMaterial({color:0xffffff,wireframe:true}));rg.scale.setScalar(1.35);m.add(rg);try{var tr9=new T.Mesh(new T.TorusGeometry(2,.16,8,72),new T.MeshBasicMaterial({color:0xff9a2e}));tr9.rotation.x=1.2;m.add(tr9);var tr8=new T.Mesh(new T.TorusGeometry(2.7,.08,8,72),new T.MeshBasicMaterial({color:0xffe0a0,transparent:true,opacity:.7}));tr8.rotation.x=1.2;m.add(tr8)}catch(e){}}UG.add(m)}put(m,p.x,p.y,p.z,p.ms?3e9:(p.R||1e6),.01,.05);if(p.pl&&!p.ms){var q8=window._UF2||(window._UF2={});for(var k8=0;k8<p.pl.length;k8++){var o8=p.pl[k8],kk=i+'_'+k8,pm8=q8[kk];if(!pm8){var cs8=o8.c.split(',');pm8=q8[kk]=new T.Mesh(new T.SphereGeometry(1,16,12),new T.MeshBasicMaterial({color:new T.Color(cs8[0]/255,cs8[1]/255,cs8[2]/255)}));UG.add(pm8)}var an8=o8.ph+t*o8.sp*6;put(pm8,p.x+Math.cos(an8)*o8.od,p.y,p.z+Math.sin(an8)*o8.od,o8.r,.005,.06)}}}
var E=U.e||[],ar=UE.geometry.attributes.position.array,nn=Math.min(E.length,200),dx,dy,dz,l,k;
for(i=0;i<nn;i++){p=E[i];dx=p.x-fx;dy=p.y-fy;dz=p.z-fz;l=Math.hypot(dx,dy,dz);k=l>1e-9?ml(l)/l:0;ar[i*3]=dx*k;ar[i*3+1]=dy*k;ar[i*3+2]=dz*k}
UE.geometry.setDrawRange(0,nn);UE.geometry.attributes.position.needsUpdate=true;
put(UM,s.x,s.y,s.z,0,.05,.05);UM.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(s.f[0],s.f[1],s.f[2]||1e-6).normalize());US2.position.copy(UM.position);US2.visible=true;
put(UB,s.x,s.y,s.z,0,.02*(1+.25*Math.sin(t*4)),1);
}
function mapStep(){try{var U=window._U;if(!U||!cam||!CC||!T||!sc)return;if(!window._mpc){window._mpc=mk(448,512);window._mpx=window._mpc.getContext('2d')}
var MP=window._MP;if(!MP){var mt=new T.CanvasTexture(window._mpc);mt.encoding=T.sRGBEncoding;mt.minFilter=T.LinearFilter;mt.generateMipmaps=false;mt.repeat.set(1,.875);mt.offset.set(0,.1133);MP=window._MP=new T.Mesh(new T.CircleGeometry(.2,64),new T.MeshBasicMaterial({map:mt,transparent:true,depthWrite:false}));MP.renderOrder=5;sc.add(MP)}
cam.updateMatrixWorld();var m=cam.matrixWorld.elements,Lm=1.2e11*Math.pow(1e-8,uz),d=Lm*1.5,i,p,dd;
for(i=0;i<U.p.length;i++){p=U.p[i];dd=Math.hypot(CC[0]-p.x,CC[1]-p.y,CC[2]-p.z);if(dd<p.r*3)d=Math.max(d,p.r*3.2)}
window._mpCam={rt:[m[0],m[1],m[2]],up:[m[4],m[5],m[6]],f:[-m[8],-m[9],-m[10]],c:[CC[0],CC[1],CC[2]],d:d};
MP.visible=!!window._mpOK;if(window._mpOK){UG.visible=false;MP.position.set(BX,BY,BZ);MP.scale.setScalar(us);MP.lookAt(cam.position);MP.material.map.needsUpdate=true}}catch(e){}}
function frame(){
if(!window._cv){run=0;return}
if(!window._xrA)requestAnimationFrame(frame);
var W=c.clientWidth,Hh=c.clientHeight;
if(W&&(W!==lw||Hh!==lh)){lw=W;lh=Hh;rn.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));rn.setSize(W,Hh,false);cam.aspect=W/Hh;cam.updateProjectionMatrix()}
var s=window._sh,sx=0,sy=0,amp=0;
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
tz+=(ttz-tz)*.18;window._ob=30;uz=1-tz;
if(!window._dbe){var de=document.createElement('div');de.style.cssText='display:none;position:fixed;left:6px;top:6px;z-index:99999;color:#39ff6a;font:12px/1.35 monospace;pointer-events:none;text-shadow:0 0 3px #000;background:rgba(0,0,0,.45);padding:4px 6px';document.body.appendChild(de);window._dbe=de}
(function(){var Lm=1.2e11*Math.pow(1e-8,uz),L0=1e3*Math.pow(.002,uz),cc=CC||[0,0,0];window._dbe.innerHTML='ZOOM '+((uz)*100).toFixed(0)+'% (target '+((1-ttz)*100).toFixed(0)+'%)<br>SEES OUT TO '+fmd(Lm)+'<br>FINEST '+fmd(L0)+'<br>CENTRE '+fmd(cc[0])+' , '+fmd(cc[1])+' , '+fmd(cc[2])+'<br>BALL '+(tgt<1.5?'TAPPED (big)':'small')+' size x'+us.toFixed(2)+'<br>FINGERS DOWN '+DB.dn+' | took map '+DB.on+'<br>SWIPES MOVED MAP '+DB.mv+'<br>PINCHES ZOOMED '+DB.z+'<br>look:'+(lk?1:0)+(lk2?1:0)+' drag:'+(dg?1:0)+' ptr:'+Object.keys(ps).length})();us+=(1-us)*.15;UG.scale.setScalar(us);UG.visible=true;disc.visible=false;if(window._U){updU(window._U);try{monStep(window._U)}catch(e){}}gt.needsUpdate=true;mapStep();fxStep();fgStep();try{vStep()}catch(e){}if(window._vl)window._vl.forEach(function(v){var t3=Date.now()/1000,k3=v.r?(Math.sin(t3*3.2)>.35?1:.06):(.5+.5*Math.sin(t3*9));v.m.opacity=.2+.8*k3;v.l.intensity=.1+1.5*k3});if(window._pt){window._pt.rotation.z+=.006;window._pt2.rotation.z-=.009;window._pt3.rotation.z+=.02}
if(!dd0)SE.forEach(function(G){G.rotation.x=vy*.006+sy*.004;G.rotation.z=tl*.014+vx*.004+sx*.004;G.position.y=Math.abs(sy)*.01});
dist+=(tgt-dist)*.12;try{window._dStep&&window._dStep()}catch(e){}
var ce=Math.cos(el);
cam.position.set(BX+Math.sin(ang)*ce*dist,BY+Math.sin(el)*dist,BZ+Math.cos(ang)*ce*dist);var F9=window._fg,tp9=F9&&!F9.seated&&!dd0?1:0,lx9=BX,ly9=BY,lz9=BZ;if(F9){F9.tv=(F9.tv||0)+(tp9-(F9.tv||0))*.1;var tv9=F9.tv;if(tv9>.001){if(F9.cy===undefined){var qx0=F9.x-cam.position.x,qz0=F9.z-cam.position.z;if(qx0*qx0+qz0*qz0<1e-6){qx0=0;qz0=-1}F9.cy=Math.atan2(qx0,qz0)}var cyaw=F9.cy+lyaw,fw9=new T.Vector3(Math.sin(cyaw),0,Math.cos(cyaw));var rm9=0,ri9,rd9,rwx,rwz,rlx,rlz;if(window._sd)for(ri9=0;ri9<window._sd.length;ri9++){rd9=window._sd[ri9];rwx=F9.x-rd9.ox;rwz=F9.z-rd9.oz;rlx=rd9.c*rwx-rd9.sn*rwz;rlz=rd9.sn*rwx+rd9.c*rwz;if((Math.abs(rlx)<=2.3&&rlz<=.2&&rlz>=-4.72)||(Math.abs(rlx)<=.8&&rlz<=-4.55&&rlz>=-5.05)||(Math.abs(rlx)<=3.1&&rlz<=-4.85&&rlz>=-6.2)){rm9=1;break}}var mxd9=2.4,d9=.35,si9;if(window._fgIn){d9=0;for(si9=.1;si9<=mxd9;si9+=.1){if(!window._fgIn(F9.x-fw9.x*si9,F9.z-fw9.z*si9))break;d9=si9}if(d9<.3)d9=.35}else d9=mxd9;if(F9.cd===undefined)F9.cd=d9;F9.cd+=(d9-F9.cd)*(d9<F9.cd?.65:.12);var dx9=F9.x-fw9.x*F9.cd,dz9=F9.z-fw9.z*F9.cd,px9=dx9,py9=1.75,pz9=dz9;cam.position.x+=(px9-cam.position.x)*tv9;cam.position.y+=(py9-cam.position.y)*tv9;cam.position.z+=(pz9-cam.position.z)*tv9;lx9+=(F9.x-BX)*tv9;ly9+=(1.45-BY)*tv9;lz9+=(F9.z-BZ)*tv9}}
cam.lookAt(lx9,ly9,lz9);var Mz=window._mn,mzo=Mz&&window._mz>=0&&!dd0?Mz[window._mz]:null;window._mzv=(window._mzv||0)+((mzo?1:0)-(window._mzv||0))*.14;if(window._mzv>.002&&(mzo||window._mzl)){if(mzo)window._mzl=mzo;var mo=window._mzl,mv9=window._mzv,pp9=mo.g.localToWorld(new T.Vector3(0,.48,.8)),lp9=mo.g.localToWorld(new T.Vector3(0,.48,0));cam.position.x+=(pp9.x-cam.position.x)*mv9;cam.position.y+=(pp9.y-cam.position.y)*mv9;cam.position.z+=(pp9.z-cam.position.z)*mv9;lx9+=(lp9.x-lx9)*mv9;ly9+=(lp9.y-ly9)*mv9;lz9+=(lp9.z-lz9)*mv9;cam.lookAt(lx9,ly9,lz9)}if(window._mzv<=.002)window._mzl=null;var kq=1-(window._mzv||0);if(!(F9&&F9.tv>.001))cam.rotateOnWorldAxis(new T.Vector3(0,1,0),lyaw*kq);cam.rotateX(lpit*kq);cam.fov=64*fz;cam.updateProjectionMatrix();disc.lookAt(cam.position);
rn.render(sc,cam);
}
function sit(){
if(window._sD||!SE[2])return;
if(!T.GLTFLoader){window._sR=(window._sR||0)+1;if(window._sR<25)setTimeout(sit,400);return}
window._sD=1;
var us=['https://cdn.jsdelivr.net/gh/gesbc/fogy-model@main/d0f188fc-9403-4695-8550-cb24fffdc698.glb','https://raw.githubusercontent.com/gesbc/fogy-model/main/d0f188fc-9403-4695-8550-cb24fffdc698.glb'],ui=window._sI||0;
new T.GLTFLoader().load(us[ui],function(g){
try{
var m=g.scene,bx=new T.Box3().setFromObject(m),h=bx.max.y-bx.min.y||1,k=1.7/h,P=new T.Group(),th=[],sn=[],pl=new T.Plane(new T.Vector3(0,1,0),-.6);
m.scale.setScalar(k);m.position.y=-bx.min.y*k;
m.traverse(function(o){
if(o.isBone){var n=o.name||'';if(/upleg|thigh|up_leg/i.test(n))th.push(o);else if(/calf|shin|lowleg|leg/i.test(n)&&!/upleg|thigh|up_leg/i.test(n))sn.push(o)}
});
var sv=[];m.traverse(function(o){if(o.isBone)sv.push([o,o.quaternion.clone()])});
var ar=[];m.traverse(function(o){if(o.isBone){var nn2=o.name||'';if(/arm/i.test(nn2)&&!/fore|lower|hand|twist|armature/i.test(nn2))ar.push(o)}});
var hp=null;if(th.length>=2){var V=T.Vector3,Q=T.Quaternion;m.updateMatrixWorld(true);var aim=function(b,d){var c=null,i;for(i=0;i<b.children.length;i++)if(b.children[i].isBone){c=b.children[i];break}if(!c||!b.parent)return;m.updateMatrixWorld(true);var p0=new V(),p1=new V(),bq=new Q(),pq=new Q();b.getWorldPosition(p0);c.getWorldPosition(p1);var cur=p1.sub(p0).normalize(),dq=new Q().setFromUnitVectors(cur,new V(d[0],d[1],d[2]).normalize());b.getWorldQuaternion(bq);b.parent.getWorldQuaternion(pq);b.quaternion.copy(pq.invert().multiply(dq.multiply(bq)));b.updateMatrixWorld(true)};th.forEach(function(b){aim(b,[0,0,1])});sn.forEach(function(b){aim(b,[0,-1,0])});m.traverse(function(o){if(o.isBone&&/foot/i.test(o.name||'')&&!/toe/i.test(o.name||''))aim(o,[0,-.35,1])});m.updateMatrixWorld(true);hp=new V();th[0].getWorldPosition(hp);var h2=new V();th[1].getWorldPosition(h2);hp.add(h2).multiplyScalar(.5)}
else{rn.localClippingEnabled=true;m.traverse(function(o){if(o.isMesh&&o.material){var ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(function(x){x.clippingPlanes=[pl]})}})}
P.add(m);P.rotation.y=Math.PI;P.position.set(hp?hp.x:0,hp?.64-hp.y:-.23,hp?.02+hp.z:-.02);SE[2].add(P);
var sq=[];m.traverse(function(o){if(o.isBone)sq.push([o,o.quaternion.clone()])});window._fg={P:P,m:m,sv:sv,sq:sq,sp:P.position.clone(),pl:pl,hp:hp,seated:1,x:0,z:0,tx:0,tz:0,th:th,sn:sn,ar:ar,ph:0,amp:0,jx:0,jy:0,posed:0};
}catch(e){}
},undefined,function(){window._sD=0;window._sR=0;if(ui+1<us.length){window._sI=ui+1;setTimeout(sit,300)}});
}
function loadT(cb){
if(T){cb();return}
q.push(cb);if(loading)return;loading=1;
var s=document.createElement('script');
s.src='https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js';
s.onload=function(){T=window.THREE;var go=function(){var a=q;q=[];a.forEach(function(h){h()})},s2=document.createElement('script');s2.src='https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/loaders/GLTFLoader.js';s2.onload=go;s2.onerror=go;document.head.appendChild(s2)};
s.onerror=function(){loading=0;q=[];window._cv=0};
document.head.appendChild(s);
}
var FP=null,FL=[],FLi=0,FLT=null,fxNx=0;
function fe(x,y,z,vx,vy,vz,l){var f=FP,i=f.i;f.i=(i+1)%f.n;f.pos[i*3]=x;f.pos[i*3+1]=y;f.pos[i*3+2]=z;f.v[i*3]=vx;f.v[i*3+1]=vy;f.v[i*3+2]=vz;f.l[i]=l;f.m[i]=l}
function fb(x,y,z,n,sp,big){var j,a,u,r,s,q;for(j=0;j<n;j++){a=R()*6.283;u=R()*2-1;r=Math.sqrt(1-u*u);s=sp*(.3+R());fe(x,y,z,r*Math.cos(a)*s,u*s,r*Math.sin(a)*s,.5+R()*(big?1.4:.8))}q=FL[FLi=(FLi+1)%FL.length];q.m.position.set(x,y,z);q.t=0;q.s=big?2.8:1.1;q.m.visible=true}
function fireInit(){if(!FP){var N=2800,g=new T.BufferGeometry(),pos=new Float32Array(N*3),col=new Float32Array(N*3),k=mk(64,64),x=k.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32),j;gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));var p=new T.Points(g,new T.PointsMaterial({size:.55,map:new T.CanvasTexture(k),vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));p.frustumCulled=false;p.userData.fx=1;sc.add(p);FP={p:p,pos:pos,col:col,v:new Float32Array(N*3),l:new Float32Array(N),m:new Float32Array(N).fill(1),n:N,i:0};
for(j=0;j<6;j++){var fm=new T.Mesh(new T.SphereGeometry(1,16,12),new T.MeshBasicMaterial({color:0xffb040,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));fm.userData.fx=1;fm.visible=false;sc.add(fm);FL.push({m:fm,t:9,s:1})}
FLT=new T.PointLight(0xff7a1a,0,14);FLT.position.set(BX,1.5,BZ);sc.add(FLT)}
FP.p.visible=true;FP.l.fill(0);fxNx=0;fb(BX,1.4,BZ,300,9,1)}
function fireOff(){if(FP)FP.p.visible=false;FL.forEach(function(q){q.m.visible=false});if(FLT)FLT.intensity=0}
function fireStep(dt,tt){var f=FP;if(!f)return;var P=fxO,n=P.length,i,e,p,F=window._fg;
if(n){for(i=0;i<70;i++){e=P[(Math.random()*n)|0];if(!e)continue;p=e.o.position;fe(p.x+(R()-.5)*.3,p.y+(R()-.5)*.3,p.z+(R()-.5)*.3,(R()-.5)*.6,.8+R()*1.2,(R()-.5)*.6,.5+R()*.7)}
if(tt>=fxNx){e=P[(Math.random()*n)|0];if(e){p=e.o.position;fb(p.x,p.y,p.z,70,6,0)}fxNx=tt+(tt<3?.16:.5)}}
if(F&&F.P){p=F.P.position;for(i=0;i<10;i++)fe(p.x+(R()-.5)*.3,p.y+R()*.9,p.z+(R()-.5)*.3,(R()-.5)*.8,.6+R()*1.2,(R()-.5)*.8,.5+R()*.6)}
var a=f.pos,c=f.col,v=f.v,l=f.l,m=f.m,L,t,fa;
for(i=0;i<f.n;i++){if(l[i]>0){l[i]-=dt;L=Math.max(0,l[i]);t=1-L/m[i];fa=L/m[i]*1.1;v[i*3+1]+=2*dt;a[i*3]+=v[i*3]*dt;a[i*3+1]+=v[i*3+1]*dt;a[i*3+2]+=v[i*3+2]*dt;c[i*3]=(1-t*.45)*fa;c[i*3+1]=Math.max(0,.95-t*1.5)*fa;c[i*3+2]=Math.max(0,.6-t*1.4)*fa}else{c[i*3]=c[i*3+1]=c[i*3+2]=0}}
f.p.geometry.attributes.position.needsUpdate=true;f.p.geometry.attributes.color.needsUpdate=true;
FL.forEach(function(q){if(!q.m.visible)return;q.t+=dt;var k=q.t/.45;if(k>=1){q.m.visible=false;return}q.m.scale.setScalar(q.s*(.3+k*1.2));q.m.material.opacity=(1-k)*.9});
if(FLT)FLT.intensity=3+Math.random()*3}
function fxStep(){var F=window._fg,t=Date.now();
if(window._dy&&!dd0&&T&&sc&&window._bsp){dd0=1;fxL=t;fxT0=t;fxO=[];
if(F){var dv=new T.Vector3();cam.getWorldDirection(dv);if(F.seated)sc.attach(F.P);fgClip(F,0);F.seated=0;F.fv=dv.multiplyScalar(4).add(new T.Vector3(0,.8,0));F.fw=new T.Vector3(2.2,1.6,1.1)}
var cx=new T.Vector3(BX,1.5,BZ);
sc.children.forEach(function(o){if(o.isLight||o.userData.fx||(F&&o===F.P))return;var v=o.position.clone().sub(cx);if(v.length()<.3)v.set(R()-.5,R()-.1,R()-.5);v.normalize().multiplyScalar(2.5+R()*6);fxO.push({o:o,p:o.position.clone(),r:o.rotation.clone(),v:v,w:new T.Vector3(R()-.5,R()-.5,R()-.5).multiplyScalar(3)})});
window._bsp.visible=true;window._bsp.renderOrder=-1;window._bst.renderOrder=-1;fireInit()}
if(!dd0)return;
var dt=Math.min(.05,(t-fxL)/1000),tt=(t-fxT0)/1000;fxL=t;
fxO.forEach(function(a){a.o.position.addScaledVector(a.v,dt);a.o.rotation.x+=a.w.x*dt;a.o.rotation.y+=a.w.y*dt;a.o.rotation.z+=a.w.z*dt});
if(F&&F.fv){F.P.position.addScaledVector(F.fv,dt);F.P.rotation.x+=F.fw.x*dt;F.P.rotation.y+=F.fw.y*dt;F.P.rotation.z+=F.fw.z*dt}
fireStep(dt,tt);window._bsp.material.opacity=Math.min(1,tt*1.2);window._bst.material.opacity=Math.min(1,Math.max(0,tt-.4)*1.5);
if(!window._dy){fxO.forEach(function(a){a.o.position.copy(a.p);a.o.rotation.copy(a.r)});
if(F){F.fv=null;F.seated=0;fgSit()}
fireOff();window._bsp.visible=false;window._bsp.material.opacity=0;window._bst.material.opacity=0;dd0=0;fxO=[]}}
function fgClip(F,on){F.m.traverse(function(o){if(o.isMesh&&o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(function(x){x.clippingPlanes=on?[F.pl]:[]})}})}
function fgStand(){var F=window._fg;if(!F||!F.seated)return;lyaw=0;lpit=0;F.cy=undefined;F.pose=null;var s2=SE[2].position;F.x=BX+(s2.x-BX)*.7;F.z=BZ+(s2.z-BZ)*.7;F.tx=F.x;F.tz=F.z;F.sv.forEach(function(a){a[0].quaternion.copy(a[1])});fgClip(F,0);sc.add(F.P);F.P.position.set(F.x,0,F.z);F.ry=Math.atan2(BX-F.x,BZ-F.z);F.P.rotation.y=F.ry;F.m.updateMatrixWorld(true);F.ph=0;F.amp=0;F.posed=0;F.jx=0;F.jy=0;F.seated=0}
function fgSit(){var F=window._fg;if(!F||F.seated)return;lyaw=0;lpit=0;F.cy=undefined;F.pose=null;SE[2].add(F.P);F.sq.forEach(function(a){a[0].quaternion.copy(a[1])});F.P.position.copy(F.sp);F.P.rotation.set(0,Math.PI,0);if(!F.hp)fgClip(F,1);F.m.updateMatrixWorld(true);F.posed=0;F.amp=0;F.seated=1}
function fgStep(){var F=window._fg;if(!F||F.seated||dd0)return;if((window._gs||0)>=1){fgSit();return}
if(F.pose){if(F.pose.on){if(F.jx||F.jy){fgUp(F)}else{F.x=F.pose.cx;F.z=F.pose.cz;F.P.rotation.order='YXZ';F.P.rotation.set(F.pose.rx,F.pose.ry,0);F.P.position.set(F.pose.px,F.pose.py,F.pose.pz);F.amp=0;fgWalk(F,0);return}}}
var nw9=Date.now(),dt9=Math.min(.05,(nw9-(window._fgDt||nw9-16))/1000);window._fgDt=nw9;
var mv=0;if(F.jx||F.jy){var cd=new T.Vector3();cam.getWorldDirection(cd);cd.y=0;if(cd.length()<1e-4)cd.set(0,0,-1);cd.normalize();var cr2=new T.Vector3(-cd.z,0,cd.x),mx=cd.x*(-F.jy)+cr2.x*F.jx,mz=cd.z*(-F.jy)+cr2.z*F.jx;F.x+=mx*1.9*dt9;F.z+=mz*1.9*dt9;F.tx=F.x;F.tz=F.z;F.sitGo=0;F.ry=Math.atan2(mx,mz);mv=1}
var dx=F.tx-F.x,dz=F.tz-F.z,d=Math.hypot(dx,dz);if(F.sitGo&&d<.1){F.sitGo=0;fgSit();return}if(!mv&&d>.04){var st=Math.min(d,(F.sitGo?2.2:1.5)*dt9);F.x+=dx/d*st;F.z+=dz/d*st;F.ry=Math.atan2(dx,dz);mv=1}
if(F.pose&&!F.pose.on&&d<.16){F.pose.on=1;F.ry=F.pose.ry;F.x=F.pose.cx;F.z=F.pose.cz;F.P.rotation.order='YXZ';F.P.rotation.set(F.pose.rx,F.pose.ry,0);F.P.position.set(F.pose.px,F.pose.py,F.pose.pz);F.amp=0;fgWalk(F,0);return}
var bx=F.x-BX,bz=F.z-BZ,bd=Math.hypot(bx,bz);if(bd<.55&&bd>1e-6){F.x=BX+bx/bd*.55;F.z=BZ+bz/bd*.55}
var i2,sx2,sz2,sd2;for(i2=0;i2<SE.length;i2++){if(F.sitGo&&i2===2)continue;sx2=F.x-SE[i2].position.x;sz2=F.z-SE[i2].position.z;sd2=Math.hypot(sx2,sz2);if(sd2<.5&&sd2>1e-6){F.x=SE[i2].position.x+sx2/sd2*.5;F.z=SE[i2].position.z+sz2/sd2*.5}}
if((F.zone===undefined||F.zone<0)&&Math.abs(F.x)>3.12&&F.z<-.75&&F.z>-4.25){F.x=F.x<0?-3.12:3.12}
var qq9=window._fgClamp?window._fgClamp(F.x,F.z,F):null;if(qq9){F.x=qq9[0];F.z=qq9[1]}
var cr=F.P.rotation.y,ta=F.ry===undefined?cr:F.ry,da=(ta-cr+Math.PI*3)%(Math.PI*2)-Math.PI;F.P.rotation.y=cr+da*.2;F.P.position.set(F.x,mv?Math.abs(Math.sin(F.ph))*.03:0,F.z);fgWalk(F,mv)}
function sdg(b){return /left|[_.]l$|[_.]l[_.]/i.test(b.name||'')?1:-1}
function fgRest(F,b){var j;for(j=0;j<F.sv.length;j++)if(F.sv[j][0]===b){b.quaternion.copy(F.sv[j][1]);return}}
function fgPose(F,b,ax,ang){fgRest(F,b);if(!b.parent)return;var pq=new T.Quaternion();b.parent.getWorldQuaternion(pq);var dq=new T.Quaternion().setFromAxisAngle(ax,ang),r=b.quaternion.clone();b.quaternion.copy(pq.clone().invert().multiply(dq).multiply(pq).multiply(r))}
function fgWalk(F,mv){F.amp+=((mv?1:0)-F.amp)*.2;var dd=F.lx===undefined?0:Math.min(.08,Math.hypot(F.x-F.lx,F.z-F.lz));F.lx=F.x;F.lz=F.z;
if(!F.L&&F.th[0]){F.P.updateMatrixWorld(true);var hv=new T.Vector3();F.th[0].getWorldPosition(hv);F.L=Math.max(.5,hv.y-F.P.position.y)}
var A=.42,L=F.L||.85;if(mv)F.ph+=dd*Math.PI/(2*L*Math.sin(A));var s=Math.sin(F.ph)*F.amp;
if(F.amp>.03){F.P.updateMatrixWorld(true);var ax=new T.Vector3(1,0,0).applyQuaternion(F.P.getWorldQuaternion(new T.Quaternion()));
F.th.forEach(function(b){fgPose(F,b,ax,s*A*sdg(b))});
(F.sn||[]).forEach(function(b){var k=Math.max(0,-Math.cos(F.ph)*sdg(b))*.7*F.amp;fgPose(F,b,ax,k)});
F.ar.forEach(function(b){fgPose(F,b,ax,-s*.3*sdg(b))});F.posed=1}
else if(F.posed){F.th.concat(F.ar).concat(F.sn||[]).forEach(function(b){fgRest(F,b)});F.posed=0}}
function fgRay(e){var r=c.getBoundingClientRect(),rc=new T.Raycaster();rc.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),cam);return rc}
function fgHit(e){var F=window._fg;if(!F||!cam||!T||dd0)return 0;var rc=fgRay(e),b=new T.Vector3(),i,ys=[.3,.7,1.1,1.45];if(F.seated)F.P.getWorldPosition(b);else b.set(F.x,0,F.z);for(i=0;i<4;i++){if(rc.ray.distanceToPoint(new T.Vector3(b.x,b.y+ys[i],b.z))<.42)return 1}return 0}
function fgUp(F){if(!F.pose)return;if(F.pose.on){F.x=F.pose.gx;F.z=F.pose.gz;F.tx=F.x;F.tz=F.z;F.P.rotation.set(0,F.ry||0,0);F.P.position.set(F.x,0,F.z)}F.pose=null}
function fgFurn(x,z,kd){var S=window._sd;if(!S)return null;for(var i=0;i<S.length;i++){var d=S[i],wx=x-d.ox,wz=z-d.oz,lx=d.c*wx-d.sn*wz,lz=d.sn*wx+d.c*wz;
if(kd==='b'&&lx<=-1.05&&lx>=-2.45&&lz<=-0.12&&lz>=-4.45){var bz=lz<-2.3?-3.35:-1.25,cxw=d.ox+d.c*-1.78+d.sn*bz,czw=d.oz-d.sn*-1.78+d.c*bz,gxw=d.ox+d.c*-.85+d.sn*bz,gzw=d.oz-d.sn*-.85+d.c*bz;return{t:'b',on:0,px:cxw-d.sn*.85,py:.46,pz:czw-d.c*.85,rx:-Math.PI/2,ry:Math.atan2(d.sn,d.c)+Math.PI,cx:cxw,cz:czw,gx:gxw,gz:gzw}}
if(kd==='t'&&lx>=.6&&lx<=2.45){var zc=lz<-2.35?-3.15:-1.55;if(Math.abs(lz-zc)<=.6){var sxw=d.ox+d.c*1.05+d.sn*zc,szw=d.oz-d.sn*1.05+d.c*zc,axw=d.ox+d.c*.55+d.sn*zc,azw=d.oz-d.sn*.55+d.c*zc;return{t:'t',on:0,px:sxw,py:-.42,pz:szw,rx:0,ry:Math.atan2(d.c,-d.sn),cx:sxw,cz:szw,gx:axw,gz:azw}}}}
return null}
function fgTap(e){var V9=window._vg;if(V9&&cam&&T&&!dd0){var l9=[],hv;V9.forEach(function(o){l9.push(o.g);if(o.ch&&o.ch.visible)l9.push(o.ch)});hv=fgRay(e).intersectObjects(l9,true);if(hv.length){var o9=V9.find(function(o){var p=hv[0].object;while(p){if(p===o.g||p===o.ch)return 1;p=p.parent}return 0});if(o9){o9.t=o9.t?0:1;return}}}var Mq=window._mn;if(Mq&&Mq.length&&cam&&T&&!dd0){var hs=fgRay(e).intersectObjects(Mq.map(function(o){return o.s}),false);if(hs.length){var mi=Mq.findIndex(function(o){return o.s===hs[0].object}),mo2=Mq[mi],uv=hs[0].uv;if(mo2.k==='p'&&uv&&uv.y<.22&&uv.x<.72&&mo2.np>1){mo2.sel=((mo2.sel>=0?mo2.sel:(mo2.cur||0))+1)%mo2.np;return}if(window._mz>=0){window._mz=-1;return}window._mz=mi;return}}if(window._mz>=0){window._mz=-1;return}var F=window._fg;if(!F||!cam||!T||dd0)return;
if(fgHit(e)){if(F.seated){if((window._gs||0)<1)fgStand()}else{fgUp(F);var s9=SE[2].position;F.tx=s9.x;F.tz=s9.z;F.sitGo=1}return}
if(!F.seated){fgUp(F);var rc9=fgRay(e),O9=rc9.ray.origin,cs=[],P0=new T.Vector3(),tp9;
tp9=rc9.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),-.84),P0);if(tp9)cs.push([O9.distanceTo(P0),'t',P0.clone()]);
tp9=rc9.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),-.42),P0);if(tp9)cs.push([O9.distanceTo(P0),'b',P0.clone()]);
tp9=rc9.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),P0);if(tp9)cs.push([O9.distanceTo(P0),'f',P0.clone()]);
cs.sort(function(a,b){return a[0]-b[0]});
for(var k9=0;k9<cs.length;k9++){var c1=cs[k9],fh2=null;if(c1[1]==='t')fh2=fgFurn(c1[2].x,c1[2].z,'t');else if(c1[1]==='b')fh2=fgFurn(c1[2].x,c1[2].z,'b');
if(fh2){F.pose=fh2;F.tx=fh2.gx;F.tz=fh2.gz;F.sitGo=0;break}
if(c1[1]==='f'){F.tx=c1[2].x;F.tz=c1[2].z;break}}}}
function zoom(k,mx,my){DB.z++;var l=Math.log(k)*.075,o=ttz;ttz=Math.max(0,Math.min(1,ttz+l));var dl=ttz-o;if(mx===undefined||dl>=0||!CC||!cam||!T||!window._U)return;try{var U=window._U,s=U.s,Lm=1.2e11*Math.pow(1e-8,uz),L0=1e3*Math.pow(.002,uz),den=Math.log(1+Lm/L0),r=c.getBoundingClientRect(),L=[[U.sun[0],U.sun[1],U.sun[2]],[s.x,s.y,s.z]],F=window.FARS||[],E=U.e||[],i,p,best=null,bd=1e99;for(i=0;i<U.p.length;i++)L.push([U.p[i].x,U.p[i].y,U.p[i].z]);for(i=0;i<F.length;i++)if(F[i]&&F[i].big)L.push([F[i].x,F[i].y,F[i].z]);for(i=0;i<Math.min(E.length,200);i++)L.push([E[i].x,E[i].y,E[i].z]);for(i=0;i<L.length;i++){p=L[i];var dx=p[0]-CC[0],dy=p[1]-CC[1],dz=p[2]-CC[2],ln=Math.hypot(dx,dy,dz),kk=ln>1e-9?.19*Math.log(1+Math.min(ln,Lm)/L0)/den/ln:0,v=new T.Vector3(BX+dx*kk*us,BY+dy*kk*us,BZ+dz*kk*us).project(cam),sx=(v.x+1)/2*r.width+r.left,sy=(1-v.y)/2*r.height+r.top,dd=Math.hypot(sx-mx,sy-my);if(dd<bd){bd=dd;best=p}}if(best){var a=Math.min(.35,-dl*50);CC[0]+=(best[0]-CC[0])*a;CC[1]+=(best[1]-CC[1])*a;CC[2]+=(best[2]-CC[2])*a}}catch(e){}}
function mvMap(dx,dy){var rr=bpx();if(!rr||!CC)return;DB.mv++;var Lm=1.2e11*Math.pow(1e-8,uz),L0=1e3*Math.pow(.002,uz),S=1.3*L0*Math.pow(1+Lm/L0,.75)/rr,rt=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,0),up=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,1);CC[0]+=(-rt.x*dx+up.x*dy)*S;CC[1]+=(-rt.y*dx+up.y*dy)*S;CC[2]+=(-rt.z*dx+up.z*dy)*S;try{var U2=window._U;if(U2&&U2.s){var a0=U2.s,ex=CC[0]-a0.x,ey=CC[1]-a0.y,ez=CC[2]-a0.z,mm=Math.hypot(ex,ey,ez),RR=1.2e11;if(mm>RR){CC[0]=a0.x+ex*RR/mm;CC[1]=a0.y+ey*RR/mm;CC[2]=a0.z+ez*RR/mm}}}catch(e){}}
function hit(e){if(!window._cv||!cam||!T)return 0;if(tgt<1.5)return 1;var r=c.getBoundingClientRect(),p=e.changedTouches&&e.changedTouches[0]?e.changedTouches[0]:e,v=new T.Vector3(BX,BY,BZ),w=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,0).multiplyScalar(.25).add(v);v.project(cam);w.project(cam);var cx=(v.x+1)/2*r.width+r.left,cy=(1-v.y)/2*r.height+r.top,rr=Math.max(70,Math.hypot((w.x-v.x)/2*r.width,(w.y-v.y)/2*r.height)*1.3);return Math.hypot(p.clientX-cx,p.clientY-cy)<rr}
function bpx(){var r=c.getBoundingClientRect(),v=new T.Vector3(BX,BY,BZ),w=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,0).multiplyScalar(.25).add(v);v.project(cam);w.project(cam);return Math.hypot((w.x-v.x)/2*r.width,(w.y-v.y)/2*r.height)}
document.addEventListener('pointerdown',function(e){
if(!window._cv)return;
if(e.target===gc&&!ft&&!lk&&!Object.keys(ps).length&&fgHit(e)){ft={id:e.pointerId,x:e.clientX,y:e.clientY,t:Date.now(),m:0};try{gc.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault();e.stopPropagation();return}
var on=hit(e);DB.on=on?1:0;DB.dn++;if(!on&&!dg){if(e.target===gc&&!Object.keys(ps).length){if(!lk){lk={id:e.pointerId,x:e.clientX,y:e.clientY,t:Date.now(),sx:e.clientX,sy:e.clientY}}else if(!lk2){lk2={id:e.pointerId,x:e.clientX,y:e.clientY};lpd=Math.hypot(lk.x-lk2.x,lk.y-lk2.y)}try{gc.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault();e.stopPropagation()}return}
ps[e.pointerId]=[e.clientX,e.clientY];
if(Object.keys(ps).length>=2){pp=pdp();dg=null;e.preventDefault();e.stopPropagation();return}
if(dg)return;
dg={id:e.pointerId,t:Date.now(),x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,m:0,o:0};
try{(ov||c).setPointerCapture(e.pointerId)}catch(x){}
e.preventDefault();
e.stopPropagation();
},true);
document.addEventListener('pointermove',function(e){
if(ft&&e.pointerId===ft.id){if(Math.hypot(e.clientX-ft.x,e.clientY-ft.y)>10){ft.m=1;var FF=window._fg;if(FF&&!FF.seated&&!dd0){lk={id:ft.id,x:ft.x,y:ft.y,sx:ft.x,sy:ft.y,t:0,j:1};ft=null}}e.stopPropagation();return}if(lk&&lk2&&(e.pointerId===lk.id||e.pointerId===lk2.id)){var q1=e.pointerId===lk.id?lk:lk2;q1.x=e.clientX;q1.y=e.clientY;var dd=Math.hypot(lk.x-lk2.x,lk.y-lk2.y);if(lpd&&dd){var mp={clientX:(lk.x+lk2.x)/2,clientY:(lk.y+lk2.y)/2},rb=c.getBoundingClientRect(),bv=new T.Vector3(BX,BY,BZ).project(cam),bcx=(bv.x+1)/2*rb.width+rb.left,bcy=(1-bv.y)/2*rb.height+rb.top;if(tgt<1.5||Math.hypot(mp.clientX-bcx,mp.clientY-bcy)<Math.max(170,bpx()*3))zoom(lpd/dd,mp.clientX,mp.clientY);else fz=Math.max(.25,Math.min(1.4,fz*lpd/dd))}lpd=dd;e.stopPropagation();return}if(lk&&e.pointerId===lk.id){var FJ=window._fg;if(FJ&&!FJ.seated&&!dd0&&(lk.j||lk.sx<gc.getBoundingClientRect().left+gc.clientWidth/2)){var jx=e.clientX-lk.sx,jy=e.clientY-lk.sy,jl=Math.hypot(jx,jy);if(jl>12){var jm=Math.min(1,(jl-12)/50);FJ.jx=jx/jl*jm;FJ.jy=jy/jl*jm}else{FJ.jx=0;FJ.jy=0}}else{lyaw+=(e.clientX-lk.x)*.006;lpit=cl(lpit+(e.clientY-lk.y)*.006,1.4)}lk.x=e.clientX;lk.y=e.clientY;e.stopPropagation();return}
if(ps[e.pointerId]){ps[e.pointerId]=[e.clientX,e.clientY];if(Object.keys(ps).length>=2){var d2=pdp();if(pp&&d2){var ks=Object.keys(ps);zoom(pp/d2,(ps[ks[0]][0]+ps[ks[1]][0])/2,(ps[ks[0]][1]+ps[ks[1]][1])/2)}pp=d2;e.preventDefault();e.stopPropagation();return}}
if(!dg||e.pointerId!==dg.id)return;
e.stopPropagation();
var dx=e.clientX-dg.lx,dy=e.clientY-dg.ly;dg.lx=e.clientX;dg.ly=e.clientY;
if(!dg.m&&Math.hypot(e.clientX-dg.x,e.clientY-dg.y)>8){dg.m=1;dg.o=Date.now()-dg.t>400}
if(!dg.m)return;
if(dg.o&&tgt>=1.5){ang-=dx*.01;el=cl(el+dy*.01,1.3);return}
window._pm=Date.now();mvMap(dx,dy);return;
var rr=bpx();if(!rr)return;DB.mv++;
var u=.25/rr/us,Lm=1.2e11*Math.pow(1e-8,uz),L0=1e3*Math.pow(.002,uz),S=Math.log(1+Lm/L0)*L0/.19*u,
rt=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,0),up=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,1);
if(CC){CC[0]+=(-rt.x*dx+up.x*dy)*S;CC[1]+=(-rt.y*dx+up.y*dy)*S;CC[2]+=(-rt.z*dx+up.z*dy)*S}
},true);
document.addEventListener('pointerup',function(e){
if(!dg||e.pointerId!==dg.id)return;
e.stopPropagation();
if(!dg.m&&Date.now()-dg.t<300){tgt=tgt<1.5?3.4:.7}
dg=null;
},true);
document.addEventListener('pointercancel',function(e){if(ft&&e.pointerId===ft.id)ft=null;if(window._fg){window._fg.jx=0;window._fg.jy=0}if(lk2&&e.pointerId===lk2.id){lk2=null;lpd=0}else if(lk&&e.pointerId===lk.id){lk=lk2;lk2=null;lpd=0}delete ps[e.pointerId];pp=0;dg=null},true);
document.addEventListener('pointerup',function(e){if(ft&&e.pointerId===ft.id){var f0=ft;ft=null;if(!f0.m&&Date.now()-f0.t<500)fgTap(e);e.stopPropagation();return}if(lk2&&e.pointerId===lk2.id){lk2=null;lpd=0}else if(lk&&e.pointerId===lk.id){if(window._fg){window._fg.jx=0;window._fg.jy=0}if(!lk2&&lk.t&&Date.now()-lk.t<350&&Math.hypot(e.clientX-lk.sx,e.clientY-lk.sy)<10)fgTap(e);lk=lk2;lk2=null;lpd=0} delete ps[e.pointerId];pp=0},true);
document.addEventListener('wheel',function(e){if(!window._cv)return;var r=gc.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;e.preventDefault();if(hit(e))zoom(e.deltaY>0?1.12:.89,e.clientX,e.clientY);else fz=Math.max(.25,Math.min(1.4,fz*(e.deltaY>0?1.1:.9)))},{passive:false});
function pdist(e){var a=e.touches[0],b=e.touches[1];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
document.addEventListener('touchstart',function(e){if(!window._cv)return;if(e.touches.length===2){pd=pdist(e);if(e.cancelable)e.preventDefault();return}if(hit(e.touches[0]?{changedTouches:e.touches}:e)&&e.cancelable)e.preventDefault()},{passive:false});
document.addEventListener('touchmove',function(e){if(!window._cv)return;if(e.touches.length===2){if(e.cancelable)e.preventDefault();var d3=pdist(e),a3=e.touches[0],b3=e.touches[1];if(pd&&d3&&!pp&&(hit(a3)||hit(b3)||hit({clientX:(a3.clientX+b3.clientX)/2,clientY:(a3.clientY+b3.clientY)/2})))zoom(pd/d3,(a3.clientX+b3.clientX)/2,(a3.clientY+b3.clientY)/2);pd=d3;return}if(e.touches.length===1){var t1=e.touches[0],lp=window._tp;window._tp=[t1.clientX,t1.clientY];if(tgt<1.5&&lp&&!ft&&!lk&&Date.now()-(window._pm||0)>60){mvMap(t1.clientX-lp[0],t1.clientY-lp[1]);if(e.cancelable)e.preventDefault()}}if(dg&&e.cancelable)e.preventDefault()},{passive:false});
document.addEventListener('touchend',function(){pd=0;window._tp=null},{passive:true});
var thr=document.getElementById('th'),cb=document.createElement('span');
cb.style.cssText='display:inline-block;width:20px;height:20px;border:1px solid #c97a2a;border-radius:50%;box-sizing:border-box;vertical-align:middle;margin:0 0 0 18px;opacity:.75;cursor:pointer;touch-action:manipulation';
if(thr&&thr.parentNode)thr.after(cb);else f.after(cb);
cb.onclick=function(e){e.stopPropagation();tog()};
var lb=document.createElement('span');
lb.style.cssText='display:inline-block;width:30px;height:30px;border:2px solid #ff4d4d;border-radius:50%;box-sizing:border-box;vertical-align:middle;margin:0;opacity:.85;cursor:pointer;touch-action:none;box-shadow:0 0 8px #ff4d4d;background:radial-gradient(#ff4d4d 3px,#0000 4px)';
var lw2=document.createElement('div');lw2.style.cssText='text-align:right;margin:0 14px 6px 0;position:relative;z-index:3';lw2.appendChild(lb);var wbx=document.getElementById('wb');if(wbx&&wbx.parentNode)wbx.after(lw2);else cb.after(lw2);
lb.addEventListener('pointerdown',function(e){e.preventDefault();e.stopPropagation();try{lb.setPointerCapture(e.pointerId)}catch(x){}if(window._fl)window._fl(1)});
['pointerup','pointercancel','pointerleave'].forEach(function(n){lb.addEventListener(n,function(e){e.stopPropagation();if(window._fl)window._fl(0)})});
var ov=null;
var tgb=0;
function sOrg(){var p=window._sp;return p&&Date.now()-p[3]<2000?(p[0]*100).toFixed(1)+'% '+(p[1]*100).toFixed(1)+'%':'50% 58%'}
function sXY(){var p=window._sp;return p&&Date.now()-p[3]<2000?[p[0],p[1]]:[.5,.58]}
function swirlOld(inn,ms){var r=gc.getBoundingClientRect(),k=document.createElement('canvas'),sc2=.5,W=k.width=Math.max(2,r.width*sc2|0),H=k.height=Math.max(2,r.height*sc2|0),x=k.getContext('2d'),xy=sXY(),ox=xy[0]*W,oy=xy[1]*H,RR=Math.hypot(W,H)*.6,N=170,P=[],i,t0=Date.now();
k.style.cssText='position:fixed;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;pointer-events:none;z-index:99998';
for(i=0;i<N;i++)P.push({a:Math.random()*6.283,r:.15+Math.random()*.85,s:.05+Math.random()*.12,g:150+Math.random()*90|0,w:5+Math.random()*9});
document.body.appendChild(k);
function st(){var t=Math.min(1,(Date.now()-t0)/ms),f=inn?t:1-t,env=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,t))),.7),j,p,an,rr,px,py,g,s;
x.clearRect(0,0,W,H);
for(j=0;j<N;j++){p=P[j];an=p.a+f*p.w*(1.4-p.r);rr=p.r*(1-f*.92)*RR;px=ox+Math.cos(an)*rr;py=oy+Math.sin(an)*rr*.8;s=(p.s+.12*(1-f))*Math.min(W,H)*.5;
g=x.createRadialGradient(px,py,0,px,py,s);g.addColorStop(0,'rgba('+p.g+','+p.g+','+(p.g+8)+','+(.5*env)+')');g.addColorStop(1,'rgba('+p.g+','+p.g+','+p.g+',0)');x.fillStyle=g;x.fillRect(px-s,py-s,s*2,s*2)}
var cg=x.createRadialGradient(ox,oy,0,ox,oy,RR*.45*(1-f*.5));cg.addColorStop(0,'rgba(20,22,30,'+(.8*env)+')');cg.addColorStop(1,'rgba(20,22,30,0)');x.fillStyle=cg;x.fillRect(0,0,W,H);
if(t<1)requestAnimationFrame(st);else if(k.parentNode)k.parentNode.removeChild(k)}
st()}
function swirl(inn,ms){var r=gc.getBoundingClientRect(),k=document.createElement('canvas'),sc2=.6,W=k.width=Math.max(2,r.width*sc2|0),H=k.height=Math.max(2,r.height*sc2|0),x=k.getContext('2d'),xy=sXY(),ox=xy[0]*W,oy=xy[1]*H,RR=Math.hypot(W,H)*.75,t0=Date.now(),CO=['#ff8a1e','#5ec8ff','#ffffff','#8a4cff'];
k.style.cssText='position:fixed;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;pointer-events:none;z-index:99998';
document.body.appendChild(k);
function pt(a,d){return[ox+Math.cos(a)*d,oy+Math.sin(a)*d*.85]}
function st(){var t=Math.min(1,(Date.now()-t0)/ms),sg=inn?-1:1,al=inn?Math.min(1,t*3)*Math.min(1,(1-t)*3.2):Math.min(1,t*6)*Math.min(1,(1-t)*2.6),rot=-sg*t*7,i,j,a,d,g,p,q,A,B;
x.clearRect(0,0,W,H);x.globalAlpha=al;
g=x.createRadialGradient(ox,oy,0,ox,oy,RR);g.addColorStop(0,'#ffffff');g.addColorStop(.1,'#ffd9a0');g.addColorStop(.32,'#2a1260');g.addColorStop(1,'#05020f');x.fillStyle=g;x.fillRect(0,0,W,H);
x.lineJoin='round';
for(j=0;j<8;j++){x.beginPath();for(i=0;i<=30;i++){d=RR*Math.pow(i/30,1.9);a=rot+j*.7854+Math.log(1+i)*.9;p=pt(a,d);if(i)x.lineTo(p[0],p[1]);else x.moveTo(p[0],p[1])}
for(i=30;i>=0;i--){d=RR*Math.pow(i/30,1.9);a=rot+j*.7854+Math.log(1+i)*.9+.33;q=pt(a,d);x.lineTo(q[0],q[1])}
x.closePath();x.globalAlpha=al*.85;x.fillStyle=CO[j%4];x.fill();x.globalAlpha=al;x.lineWidth=3;x.strokeStyle='#0a0618';x.stroke()}
for(i=0;i<9;i++){var e=(i/9+sg*t*2.2)%1;if(e<0)e+=1;d=RR*e*e;x.beginPath();x.ellipse(ox,oy,d,d*.85,rot*.5,0,6.283);x.lineWidth=2+8*e;x.strokeStyle='rgba(255,255,255,'+(.15+.6*e)+')';x.stroke()}
for(j=0;j<26;j++){a=j*.2417+rot*1.6;var e2=(j*.37+sg*t*3)%1;if(e2<0)e2+=1;var e3=Math.max(0,e2-.07);A=pt(a,RR*e2*e2);B=pt(a,RR*e3*e3);x.beginPath();x.moveTo(A[0],A[1]);x.lineTo(B[0],B[1]);x.lineWidth=2+4*e2;x.strokeStyle='#fff';x.stroke()}
var rr=RR*.1*(1+.25*Math.sin(t*30));x.beginPath();x.ellipse(ox,oy,rr,rr*.85,0,0,6.283);x.fillStyle='#000';x.fill();x.lineWidth=5;x.strokeStyle='#fff';x.stroke();
for(j=0;j<7;j++){a=j*.9+t*9*-sg;d=RR*(.15+((j*.31+t*sg*-1.5)%1+1)%1*.55);p=pt(a,d);x.save();x.translate(p[0],p[1]);x.rotate(a);x.fillStyle='#fff';x.beginPath();x.moveTo(0,-9);x.lineTo(2.5,-2.5);x.lineTo(9,0);x.lineTo(2.5,2.5);x.lineTo(0,9);x.lineTo(-2.5,2.5);x.lineTo(-9,0);x.lineTo(-2.5,-2.5);x.closePath();x.fill();x.restore()}
x.globalAlpha=1;
if(t<1)requestAnimationFrame(st);else if(k.parentNode)k.parentNode.removeChild(k)}
st()}
function tog(){
if(tgb)return;
var xy=sXY(),o=(xy[0]*100).toFixed(1)+'% '+(xy[1]*100).toFixed(1)+'%';
if(window._cv){tgb=1;window._cv=0;c.style.touchAction='';if(cv&&cv.parentNode)cv.parentNode.removeChild(cv);pf=null;
gc.style.transformOrigin=o;gc.style.filter='';gc.style.transition='none';gc.style.transform='scale(16)';void gc.offsetWidth;gc.style.transition='transform .85s cubic-bezier(.1,.7,.3,1)';gc.style.transform='scale(1)';
setTimeout(function(){gc.style.transition='';gc.style.transform='';tgb=0},880);return}
window._cv=1;lyaw=0;lpit=0;fz=1;lk=null;lk2=null;ft=null;c.style.touchAction='none';tgb=1;
loadT(function(){
if(!window._cv){tgb=0;return}
try{if(!built){build();built=1;sit()}cv.style.transition='none';cv.style.transform='';cv.style.filter='';cv.style.opacity='0.01';c.appendChild(cv);if(!run){run=1;lw=0;frame()}
gc.style.transformOrigin=o;gc.style.filter='';gc.style.transition='none';gc.style.transform='scale(1)';void cv.offsetWidth;
gc.style.transition='transform .85s cubic-bezier(.7,0,.9,.5)';gc.style.transform='scale(16)';
setTimeout(function(){cv.style.opacity='1';tgb=0},870);
setTimeout(function(){gc.style.transition='';gc.style.transform=''},1150)}
catch(e){window._cv=0;tgb=0;try{c.innerHTML=''}catch(x){}}
});
}
function togOld(){
if(tgb)return;
var xy=sXY(),o=(xy[0]*100).toFixed(1)+'% '+(xy[1]*100).toFixed(1)+'%';
if(window._cv){tgb=1;swirl(0,950);try{gc.style.transformOrigin=o;cv.style.transformOrigin=o;gc.style.transition='none';gc.style.transform='scale(10) rotate(-220deg)';gc.style.filter='blur(7px)';cv.style.transition='transform .55s ease-in,filter .55s ease-in';void gc.offsetWidth;gc.style.transition='transform .95s cubic-bezier(.2,.6,.3,1),filter .95s ease-out';gc.style.transform='scale(1) rotate(0deg)';gc.style.filter='blur(0px)';cv.style.transform='scale(.15) rotate(260deg)';cv.style.filter='blur(6px)'}catch(x){}
setTimeout(function(){window._cv=0;tgb=0;c.style.touchAction='';gc.style.transition='';gc.style.transform='';gc.style.filter='';if(cv&&cv.parentNode)cv.parentNode.removeChild(cv);if(cv){cv.style.transition='';cv.style.transform='';cv.style.filter='';cv.style.opacity=''}pf=null},980);return}
window._cv=1;lyaw=0;lpit=0;fz=1;lk=null;lk2=null;ft=null;c.style.touchAction='none';tgb=1;
loadT(function(){
if(!window._cv){tgb=0;return}
try{if(!built){build();built=1;sit()}cv.style.transformOrigin=o;cv.style.transition='none';cv.style.transform='scale(.15) rotate(260deg)';cv.style.filter='blur(6px)';cv.style.opacity='0';c.appendChild(cv);if(!run){run=1;lw=0;frame()}
gc.style.transformOrigin=o;gc.style.transition='none';gc.style.transform='scale(1) rotate(0deg)';gc.style.filter='blur(0px)';void cv.offsetWidth;swirl(1,950);
gc.style.transition='transform .95s cubic-bezier(.7,0,.9,.5),filter .95s ease-in';gc.style.transform='scale(10) rotate(-220deg)';gc.style.filter='blur(7px)';
setTimeout(function(){cv.style.transition='transform .5s ease-out,filter .5s ease-out,opacity .2s linear';cv.style.opacity='1';cv.style.transform='scale(1) rotate(0deg)';cv.style.filter='blur(0px)'},420);
setTimeout(function(){gc.style.transition='';gc.style.transform='';gc.style.filter='';cv.style.transition='';cv.style.transform='';cv.style.filter='';tgb=0},1000)}
catch(e){window._cv=0;tgb=0;try{c.innerHTML=''}catch(x){}}
});
}
setTimeout(function(){if(built||window._cv)return;loadT(function(){if(built||window._cv)return;try{build();built=1;sit();try{if(rn.compile)rn.compile(sc,cam)}catch(e){}try{rn.render(sc,cam)}catch(e){}}catch(e){}})},120);
var fgn=0,fgw=setInterval(function(){if(window._fg&&rn&&!window._fgc){window._fgc=1;clearInterval(fgw);try{rn.compile(sc,cam);rn.render(sc,cam)}catch(e){}}else if(++fgn>150)clearInterval(fgw)},700);
var cdv=document.createElement('canvas');cdv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;display:none;pointer-events:none;z-index:30';c.appendChild(cdv);
requestAnimationFrame(function cdd(n){requestAnimationFrame(cdd);try{
var on=window._cv&&window._st==='next'&&window._tm>0;
if(!on){if(cdv.style.display!=='none')cdv.style.display='none';return}
if(cdv.style.display!=='block')cdv.style.display='block';
var cw=c.clientWidth,ch=c.clientHeight;if(!cw||!ch)return;
if(cdv.width!==cw||cdv.height!==ch){cdv.width=cw;cdv.height=ch}
var x=cdv.getContext('2d'),W2=224,H2=256,tt=Date.now(),k,num=Math.max(0,Math.ceil(window._tm/60));
x.setTransform(cw/W2,0,0,ch/H2,0,0);x.clearRect(0,0,W2,H2);
x.save();x.textAlign='center';x.textBaseline='middle';x.font='bold '+Math.round(H2*.3)+'px Georgia,serif';x.fillStyle='#000';
for(k=0;k<2;k++){x.globalAlpha=k?.6:1;x.fillText(num,W2/2+Math.sin(tt/37+k*9)*1.6,H2*.45+Math.cos(tt/41+k*5)*1.6)}
x.restore();
}catch(e){}});
var _is=document.createElement('script');var _cs=(document.currentScript&&document.currentScript.src)||'';_is.src=_cs?_cs.replace(/c\.js(\?.*)?$/,'i.js?v='+Date.now()):'https://cdn.jsdelivr.net/gh/gesbc/fogy-space@main/i.js?v=151';document.head.appendChild(_is);
window._frameF=frame;window._togF=tog;window._vk=function(y,p){lyaw+=y;lpit=cl(lpit+p,1.4)};Object.defineProperty(window,'_rn',{get:function(){return rn},configurable:true});Object.defineProperty(window,'_cm',{get:function(){return cam},configurable:true});
})();
