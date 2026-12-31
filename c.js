<!DOCTYPE html>
<html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no">
<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet">
<style>
html,body{margin:0;padding:0;background:#000;overflow-y:auto;-webkit-user-select:none;user-select:none;touch-action:pan-y}
#stars{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:0;overflow:hidden;background:0 0}
#scr canvas{position:relative;z-index:1}
#crt{z-index:2}
#wbt{position:relative;-webkit-tap-highlight-color:#0000;outline:0}#wbt::after{content:"";position:absolute;inset:-6px -14px;pointer-events:none;background:radial-gradient(ellipse,#bec8e14d,#bec8e100 68%);filter:blur(5px);animation:fgneon 4s ease-in-out infinite alternate}
#wbt i,#mq i{display:inline-block;font-style:normal;animation:wsh .2s steps(1) infinite}#wbt i:nth-child(2),#mq i:nth-child(2n){animation-duration:.17s;animation-direction:reverse}#wbt i:nth-child(3){animation-duration:.23s}#wbt i:nth-child(4){animation-duration:.19s;animation-direction:reverse}
@keyframes wsh{0%{transform:translate(0,0)}25%{transform:translate(.07px,-.07px)}50%{transform:translate(-.07px,0)}75%{transform:translate(0,.07px)}}#mq.k i{animation-duration:.09s}#stars span{position:absolute;line-height:1;animation:fgtw 1.6s ease-in-out infinite alternate,fgmv var(--du,60s) ease-in-out infinite alternate}
@keyframes fgtw{from{opacity:.4}to{opacity:1}}
@keyframes fgmv{from{transform:translate(0,0) scale(.9)}50%{transform:translate(calc(var(--dx,0px)*.5),calc(var(--dy,0px)*.5)) scale(1.1)}to{transform:translate(var(--dx,0px),var(--dy,0px)) scale(.9)}}
#w{width:100%;max-width:448px;margin:0 auto;position:relative;z-index:1}
canvas{display:block;width:100%;height:auto;image-rendering:pixelated;background:0 0}
#w{perspective:none;padding:0;max-width:430px;margin:8px auto;border-radius:22px 22px 6px 6px;background:0 0;box-shadow:none;padding:10px 14px 14px;box-sizing:border-box}
#mq{margin:0 0 10px;padding:12px 6px;text-align:center;border-radius:10px;background:0 0;font-family:'Press Start 2P',monospace;font-size:clamp(11px,3.4vw,17px);color:#000;text-shadow:0 0 2px #b44cff,0 0 6px #b44cff,0 0 14px #7a1fff;letter-spacing:.12em;animation:fgneon 3s ease-in-out infinite alternate}
@keyframes fgneon{from{opacity:.82}to{opacity:1}}
#scr{position:relative;overflow:hidden}
@keyframes fgbd{from{filter:brightness(.75)}to{filter:brightness(1.15)}}
@keyframes fgbs1{0%{transform:translate(0,0)}20%{transform:translate(1px,-1px)}40%{transform:translate(-1px,0)}60%{transform:translate(0,1px)}80%{transform:translate(1px,1px)}}
@keyframes fgbs2{0%{transform:translate(0,0)}25%{transform:translate(-1px,1px)}50%{transform:translate(1px,0)}75%{transform:translate(0,-1px)}}
#scr canvas{border-radius:10px;touch-action:none}canvas,#pad,#scr{outline:0;-webkit-tap-highlight-color:#0000}
#crt{position:absolute;left:0;top:0;width:100%;aspect-ratio:448/512;pointer-events:none}
#cp{margin:12px 0 0;padding:6px 4px 10px;border-radius:8px;background:0 0;box-shadow:none;transform:none}
#pad{position:relative;height:150px;border:0;border-radius:16px;background:0 0;box-shadow:none;touch-action:none;display:flex;align-items:center;justify-content:center;box-sizing:border-box}
#pdot{position:absolute;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:2px solid #ff9a2e;box-shadow:0 0 10px #ff7a1a;pointer-events:none;display:none}
#th{appearance:none;background:0 0;outline:0}#th::-webkit-slider-runnable-track{height:3px;background:linear-gradient(90deg,#5ec8ff00,#5ec8ff,#5ec8ff00);box-shadow:0 0 8px #5ec8ff}#th::-webkit-slider-thumb{appearance:none;width:30px;height:30px;margin-top:-14px;border-radius:50%;border:3px solid #5ec8ff;background:radial-gradient(#5ec8ff 3px,#0000 4px);box-shadow:0 0 18px #5ec8ff,inset 0 0 10px #5ec8ff}
#w:fullscreen{max-width:52vh}
</style></head><body>
<div id="stars"></div>
<div id="w"><div id="mq"><span><i>f</i><i>o</i><i>g</i><i>y</i><i>g</i><i>l</i><i>o</i><i>w</i></span></div><div id="scr"><canvas id="c" width="448" height="512" tabindex="0"></canvas><div id="crt"></div></div>
<div id="cp"><div id="wb" style="text-align:center;margin:0 0 8px"><span id="wbt" style="display:inline-block;padding:12px 26px;font:9px 'Press Start 2P',monospace;color:#000;text-shadow:0 0 2px #b44cff,0 0 5px #b44cff,0 0 11px #7a1fff;touch-action:none;cursor:pointer;animation:fgneon 3s ease-in-out infinite alternate"><i>W</i><i>A</i><i>R</i><i>P</i></span><input id=th type=range value=50 oninput="_th=+this.value" style="width:140px;height:12px;transform:rotate(-90deg);margin:64px 8px"></div><span id=fsb style="display:inline-block;padding:12px;font:9px 'Press Start 2P',monospace;color:#000;text-shadow:0 0 5px #b44cff;cursor:pointer">FULL SCREEN</span><div id="pad"><span id="padt"></span><i id="pdot"></i></div></div>
<i id=dbg hidden></i>
<script>var wb=wbt;wb.onpointerdown=function(e){e.preventDefault();_wp=1;mq.className='k'};wb.onpointerup=wb.onpointercancel=wb.onpointerleave=function(){_wp=0;mq.className=''};fsb.onclick=()=>document.fullscreenElement?document.exitFullscreen():w.requestFullscreen();</script>
<script src="https://unpkg.com/mqtt@4.3.7/dist/mqtt.min.js"></script>
<script>if(!window.mqtt){document.write('<script src="https://cdn.jsdelivr.net/npm/mqtt@4.3.7/dist/mqtt.min.js"><\/script>')}</script>
<script type="text/plain" id="gsrc">
(function(){
var cv=window.c,ctx=cv.getContext('2d');
var mineP=0,G='globalCompositeOperation',SO='source-over',LT='lighter';
var W=224,H=256;
ctx.imageSmoothingEnabled=false;
var ORANGE='#ff9a2e',SKY='#5ec8ff',WHITE='#fff',RED='#ff4d4d';
function shade(hex,f){var n=parseInt(hex.slice(1),16),r=n>>16&255,g=n>>8&255,b=n&255;if(f>1){r=Math.min(255,r+(255-r)*(f-1));g=Math.min(255,g+(255-g)*(f-1));b=Math.min(255,b+(255-b)*(f-1))}else{r*=f;g*=f;b*=f}return'rgb('+(r|0)+','+(g|0)+','+(b|0)+')'}
function mk(rows,col){var h=rows.length,w=rows[0].length,c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');
var s=document.createElement('canvas');s.width=w;s.height=h;var sx=s.getContext('2d');sx.fillStyle=shade(col,.28);
function on(i,y){return i>=0&&y>=0&&i<w&&y<h&&rows[y][i]==='1'}
for(var y=0;y<h;y++)for(var i=0;i<w;i++)if(rows[y][i]==='1'){var f=1;if(!on(i,y-1))f=1.55;else if(!on(i,y+1))f=.55;else if(!on(i+1,y))f=.75;else if(!on(i-1,y))f=1.2;x.fillStyle=shade(col,f);x.fillRect(i,y,1,1);sx.fillRect(i,y,1,1)}
c.sh=s;c.rows=rows;c.cl={f:shade(col,1),t:shade(col,1.7),s:shade(col,.5)};return c;}
var _di=ctx.drawImage;ctx.drawImage=function(im,x,y){if(im&&im.sh&&arguments.length===3){_di.call(ctx,im.sh,x+1.6,y+1.6);_di.call(ctx,im.sh,x+.8,y+.8)}return _di.apply(ctx,arguments)};
var A1=['10000001','10011001','10111101','11111111','11111111','10111101','10011001','10000001'];
var A2=['10000001','10011001','10100101','11111111','11111111','10100101','10011001','10000001'];
var B1=['10000000001','10001110001','10011111001','11111111111','11111111111','10011111001','10001110001','10000000001'];
var B2=['10000000001','10000100001','10011111001','11111011111','11111011111','10011111001','10000100001','10000000001'];
var C1=['110000000011','110001100011','110011110011','111111111111','111111111111','110011110011','110001100011','110000000011'];
var C2=['110000000011','110000000011','110011110011','111110011111','111110011111','110011110011','110000000011','110000000011'];
var PSH=['1000001000001','1100001000011','0110011100110','0011011101100','0001111111000','0011011101100','0110001000110','1100001000011'];
var U=['0000011111100000','0001111111111000','0011111111111100','0111110110111110','1111111111111111','0011111001111100','0000110000110000'];
var X=['00100100','10010010','01000100','00111000','00111000','01000100','10010010','00100100'];
var PX1=['0001001000010000','0010010100100000','0000100100000100','0100011110001000','0010111111100000','0111111111110010','0011111111111000','0111111111111100'];
var PX2=['0000001000000000','0100010010010000','0001001000000100','0010000100100000','0000111110010000','0010111111100000','0001111111011000','0111111111111100'];
var spr=[[mk(A1,'#868e99'),mk(A2,'#868e99')],[mk(B1,'#677079'),mk(B2,'#677079')],[mk(C1,'#4f5760'),mk(C2,'#4f5760')]];
var sPlayer=mk(PSH,'#eceff3'),sUfo=mk(U,RED),sBoom=mk(X,WHITE),sPx=[mk(PX1,SKY),mk(PX2,SKY)];
var rowType=[0,1,1,2,2],rowPts=[30,20,20,10,10];
var COLS=11,ROWS=5;
var hi=0;try{hi=parseInt(localStorage.getItem('fgInvHi'))||0}catch(e){}
var state='title',score,lives,level,inv,ox,oy,dir,stepT,frame,pbul,ebul,ufo,ufoT,pl,boom,timer,shields,marchI,alive;
var keys={l:0,r:0,f:0,u:0,d:0,q:0,e:0},fireLatch=0;
var ac=null;
function audio(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(ac&&ac.state==='suspended')ac.resume();}
function tone(f,d,type,vol,slide){if(!ac)return;var o=ac.createOscillator(),g=ac.createGain();o.type=type||'square';o.frequency.value=f;
if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,slide),ac.currentTime+d);
g.gain.value=vol||.06;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d);}
function noise(d,vol){if(!ac)return;var n=ac.sampleRate*d|0,b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);
for(var i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);var s=ac.createBufferSource(),g=ac.createGain();g.gain.value=vol||.12;s.buffer=b;s.connect(g);g.connect(ac.destination);s.start();}
function birdDie(d){}
var march=[55,49,44,41];
function newShields(){shields=[];for(var s=0;s<4;s++){var g=new Uint8Array(22*16);
for(var y=0;y<16;y++)for(var x=0;x<22;x++){var on=1;
if(y<3&&(x<3-y||x>18+y))on=0;if(y>=11&&x>=6&&x<16)on=0;g[y*22+x]=on;}
shields.push({x:17+s*56,y:196,g:g,c:document.createElement('canvas'),d:1});shields[s].c.width=22;shields[s].c.height=16;}}
function paintShield(s){var x=s.c.getContext('2d');x.clearRect(0,0,22,16);x.fillStyle=ORANGE;
for(var y=0;y<16;y++)for(var i=0;i<22;i++)if(s.g[y*22+i])x.fillRect(i,y,1,1);s.d=0;}
function shieldHit(bx,by,bw,bh,rad){
for(var k=0;k<shields.length;k++){var s=shields[k];
if(bx+bw<=s.x||bx>=s.x+22||by+bh<=s.y||by>=s.y+16)continue;
for(var y=Math.max(0,by-s.y);y<Math.min(16,by+bh-s.y);y++)for(var x=Math.max(0,bx-s.x);x<Math.min(22,bx+bw-s.x);x++){
if(s.g[y*22+x]){var cx=x,cy=y;
for(var yy=cy-rad;yy<=cy+rad;yy++)for(var xx=cx-rad;xx<=cx+rad;xx++){
if(xx>=0&&xx<22&&yy>=0&&yy<16&&Math.random()<.8)s.g[yy*22+xx]=0;}
s.d=1;return 1;}}}
return 0;}
function newWave(){
inv=[];for(var r=0;r<ROWS;r++)for(var c=0;c<COLS;c++)inv.push({r:r,c:c,a:1});
alive=inv.length;ox=24;oy=48+Math.min(level-1,6)*8;dir=1;stepT=0;frame=0;marchI=0;
pbul=null;ebul=[];ufo=null;ufoT=600+Math.random()*600;boom=[];}
function newGame(){score=0;lives=3;level=1;pl={x:105,dead:0};newShields();newWave();state='play';timer=0;}
function ix(i){return ox+i.c*16+(16-spr[rowType[i.r]][0].width)/2;}
function iy(i){return oy+i.r*14;}
function interval(){return Math.max(1,Math.round(2+alive*.55-(level-1)*1.5));}
function endGame(){state='over';timer=60;noise(.8,.2);if(hum)hum.g.gain.value=0}
function txt(s,x,y,col,al){s=''+s;if(s==='WAVE CLEAR'){var n=Math.max(0,Math.ceil(timer/60)),tt=Date.now(),k;ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold '+Math.round(H*.3)+'px Georgia,serif';ctx.fillStyle='#000';for(k=0;k<2;k++){ctx.globalAlpha=k?.6:1;ctx.fillText(n,W/2+Math.sin(tt/37+k*9)*1.6,H*.45+Math.cos(tt/41+k*5)*1.6)}ctx.restore();return}var t=Date.now()/1000,w=ctx.measureText(s).width,sx=al==='center'?x-w/2:al==='right'?x-w:x,i,cx=sx,dm=.82+.18*Math.sin(t*.9),j=window._wp?1.6:.04,f=window._wp?40:80;ctx.save();ctx.textAlign='left';ctx.globalAlpha=(ctx.globalAlpha||1)*dm;ctx.fillStyle='#000';ctx.shadowBlur=0;
for(i=0;i<s.length;i++){var ch=s[i],a=i*1.7+x*.13+y*.07;ctx.fillText(ch,cx+Math.sin(t*f+a)*j,y+Math.cos(t*f*.9+a*1.3)*j);cx+=ctx.measureText(ch).width}ctx.restore();}
function pad(n,l){n=''+n;while(n.length<l)n='0'+n;return n;}
function draw2d(){
ctx.setTransform(2,0,0,2,0,0);ctx.imageSmoothingEnabled=false;
ctx.clearRect(0,0,W,H);
ctx.font='4px "Press Start 2P",monospace';ctx.textBaseline='top';
txt('SCORE',8,6,WHITE);txt(pad(score||0,5),8,18,ORANGE);
txt('HI-SCORE',W/2,6,WHITE,'center');txt(pad(hi,5),W/2,18,ORANGE,'center');
txt('LEVEL',W-8,6,WHITE,'right');txt(pad(level||1,2),W-8,18,SKY,'right');
if(state==='title'){drawTitle();return;}
shields.forEach(function(s){if(s.d)paintShield(s);ctx.drawImage(s.c,s.x,s.y);});
inv.forEach(function(v){if(v.a){var t=rowType[v.r];ctx.drawImage(spr[t][frame],Math.round(ix(v)),iy(v));}});
if(ufo)ctx.drawImage(sUfo,Math.round(ufo.x),26);
if(state==='dying'){ctx.drawImage(sPx[(timer/6|0)%2],Math.round(pl.x)-1,224);}
else if(state!=='over')ctx.drawImage(sPlayer,Math.round(pl.x),224);
if(pbul){ctx.fillStyle=WHITE;ctx.fillRect(Math.round(pbul.x),Math.round(pbul.y),1,5);}
ebul.forEach(function(b){ctx.fillStyle=(b.t/4|0)%2?WHITE:ORANGE;var o=(b.t/4|0)%2?1:0;ctx.fillRect(Math.round(b.x)-1+o,Math.round(b.y),1,2);ctx.fillRect(Math.round(b.x)-o,Math.round(b.y)+2,1,2);ctx.fillRect(Math.round(b.x)-1+o,Math.round(b.y)+4,1,2);});
boom.forEach(function(b){if(b.txt){ctx.font='6px "Press Start 2P",monospace';txt(''+b.txt,b.x,30,RED);ctx.font='4px "Press Start 2P",monospace';}else ctx.drawImage(sBoom,Math.round(b.x),b.y);});
ctx.fillStyle=SKY;ctx.fillRect(8,240,W-16,1);
txt(''+Math.max(0,lives),10,246,WHITE);
for(var i=0;i<Math.max(0,lives-1);i++)ctx.drawImage(sPlayer,24+i*16,247-0,13,8);
txt('CREDIT 01',W-8,246,WHITE,'right');
if(state==='over'){txt('GAME OVER',W/2,120,RED,'center');txt('TAP OR FIRE',W/2,140,WHITE,'center');txt('TO PLAY AGAIN',W/2,152,WHITE,'center');}
if(state==='next')txt('WAVE CLEAR',W/2,130,SKY,'center');
}
var CX=112,CY=88,CZ=-70,bank=0,cpc=Math.cos(.3),cps=Math.sin(.3),FF=210;
var STR=[];for(var si=0;si<160;si++)STR.push([Math.random()*224,Math.random()*256,Math.random()<.5?WHITE:(Math.random()<.5?SKY:ORANGE),Math.random()*6.28]);
function Zg(y){return 250-y}
function P(x,y,z){var dx=x-CX,dy=y-CY,dz=z-CZ,yc=dy*cpc+dz*cps,zc=dz*cpc-dy*cps;if(zc<4)zc=4;var k=FF/zc;return[W/2+dx*k,H*.4-yc*k,k]}
function Q(a,b,c,d,col){ctx.fillStyle=col;ctx.strokeStyle=col;ctx.lineWidth=.35;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();ctx.fill();ctx.stroke()}
function vox(S,wx,wy,wz,s,dp,tl){tl=tl||0;var R=S.rows,h=R.length,w=R[0].length,cl=S.cl;
function on(r,c){return r>=0&&c>=0&&r<h&&c<w&&R[r][c]==='1'}
for(var r=0;r<h;r++)for(var c=0;c<w;c++){if(R[r][c]!=='1')continue;
var x0=wx+c*s,x1=x0+s,y1=wy+(h-r)*s+(w/2-c)*tl,y0=y1-s,z1=wz+dp;
if(!on(r-1,c))Q(P(x0,y1,wz),P(x1,y1,wz),P(x1,y1,z1),P(x0,y1,z1),cl.t);
if(!on(r,c-1)&&CX<x0)Q(P(x0,y0,wz),P(x0,y1,wz),P(x0,y1,z1),P(x0,y0,z1),cl.s);
if(!on(r,c+1)&&CX>x1)Q(P(x1,y0,wz),P(x1,y1,wz),P(x1,y1,z1),P(x1,y0,z1),cl.s);
Q(P(x0,y0,wz),P(x1,y0,wz),P(x1,y1,wz),P(x0,y1,wz),cl.f);}}
function ln(a,b,col,w){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()}
function earthSphere(A,R){var TW=512,TH=256,N=160,now=Date.now(),i,x,y;
if(!window.ETX){var h=function(a,b,c){var n=Math.imul(a,374761393)+Math.imul(b,668265263)+Math.imul(c,1442695041)+7771|0;n=Math.imul(n^(n>>>13),1274126177);n^=n>>>16;return(n>>>0)/4294967296},sm=function(t){return t*t*(3-2*t)},vn=function(px,py,pz){var xi=px|0,yi=py|0,zi=pz|0,xf=sm(px-xi),yf=sm(py-yi),zf=sm(pz-zi),a=h(xi,yi,zi),b=h(xi+1,yi,zi),c=h(xi,yi+1,zi),d=h(xi+1,yi+1,zi),e=h(xi,yi,zi+1),f=h(xi+1,yi,zi+1),g=h(xi,yi+1,zi+1),k=h(xi+1,yi+1,zi+1),x1=a+(b-a)*xf,x2=c+(d-c)*xf,x3=e+(f-e)*xf,x4=g+(k-g)*xf,y1=x1+(x2-x1)*yf,y2=x3+(x4-x3)*yf;return y1+(y2-y1)*zf},fbm=function(px,py,pz,o){var s=0,am=.5,fr=1,q,tot=0;for(q=0;q<o;q++){s+=vn(px*fr+q*17.3,py*fr+q*9.1,pz*fr+q*4.7)*am;tot+=am;am*=.52;fr*=2.07}return s/tot};
var tx=document.createElement('canvas');tx.width=TW;tx.height=TH;var tc2=tx.getContext('2d'),id=tc2.createImageData(TW,TH),D=id.data;
for(y=0;y<TH;y++){var lat=(.5-(y+.5)/TH)*Math.PI,cl=Math.cos(lat),sl=Math.sin(lat);for(x=0;x<TW;x++){var lon=((x+.5)/TW-.5)*6.2832,X=cl*Math.sin(lon),Y=sl,Z=cl*Math.cos(lon),v=fbm(X*1.7,Y*1.7,Z*1.7,7),m=fbm(X*2.6+40,Y*2.6+40,Z*2.6+40,4),r,g,b,e=v-.53,al=Math.abs(lat);
if(e<0){var dp=Math.min(1,-e*9);r=14+(1-dp)*20|0;g=60+(1-dp)*70|0;b=140+(1-dp)*45|0;if(e>-.018){r=30;g=125;b=185}}
else if(e<.012){r=190;g=170;b=105}
else if(e>.15){r=96;g=76;b=48}
else if(m>.5){r=128+(m-.5)*80|0;g=92+(m-.5)*50|0;b=50}
else{r=52;g=(118+(m)*40)|0;b=42}
if(al>1.12+(v-.5)*.35){r=244;g=248;b=255}
var o=(y*TW+x)*4;D[o]=r;D[o+1]=g;D[o+2]=b;D[o+3]=255}}
tc2.putImageData(id,0,0);window.ETX=D;var KK=new Uint8Array(TW*TH),ky,kx;for(ky=0;ky<TH;ky++){var kla=(.5-(ky+.5)/TH)*Math.PI,kcl=Math.cos(kla),ksl=Math.sin(kla);for(kx=0;kx<TW;kx++){var klo=((kx+.5)/TW-.5)*6.2832,kX=kcl*Math.sin(klo),kZ=kcl*Math.cos(klo),kc=fbm(kX*2.4+9,ksl*3.2+9,kZ*2.4+9,5),kd=fbm(kX*7+3,ksl*9+3,kZ*7+3,3),kv=(kc-.46)*3.4+(kd-.5)*.5;KK[ky*TW+kx]=Math.max(0,Math.min(1,kv))*255}}window.ETK=KK;try{var EU=['https://cdn.jsdelivr.net/gh/mrdoob/three.js@dev/examples/textures/planets/earth_atmos_2048.jpg','https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg'],eui=0,ldE=function(){if(eui>=EU.length)return;var ei=new Image();ei.crossOrigin='anonymous';ei.onload=function(){try{var c9=document.createElement('canvas');c9.width=TW;c9.height=TH;var x9=c9.getContext('2d');x9.drawImage(ei,0,0,TW,TH);window.ETX=x9.getImageData(0,0,TW,TH).data;window.ETT=0;window.EOK=eui+1}catch(e9){}};ei.onerror=function(){eui++;ldE()};ei.src=EU[eui]};ldE()}catch(e8){}window.ETC=document.createElement('canvas');window.ETC.width=N;window.ETC.height=N;window.ETI=window.ETC.getContext('2d').createImageData(N,N);window.ETT=0}
if(now-window.ETT>110){window.ETT=now;var E9=window.EHI;if(E9&&!window.EQ){var q9=new Uint8ClampedArray(512*256*4),yy9,xx9,lin9=E9.h*2===E9.w;for(yy9=0;yy9<256;yy9++){var la9=(.5-(yy9+.5)/256)*Math.PI,my9;if(lin9)my9=(yy9+.5)/256*E9.h|0;else{la9=Math.max(-1.4844,Math.min(1.4844,la9));my9=(1-Math.log(Math.tan(la9)+1/Math.cos(la9))/Math.PI)/2*E9.h|0}my9=Math.max(0,Math.min(E9.h-1,my9));for(xx9=0;xx9<512;xx9++){var mx9=xx9/512*E9.w|0,s9=(my9*E9.w+mx9)*4,d9=(yy9*512+xx9)*4;q9[d9]=E9.d[s9];q9[d9+1]=E9.d[s9+1];q9[d9+2]=E9.d[s9+2];q9[d9+3]=255}}window.EQ=q9}var D2=window.EQ||window.ETX,O=window.ETI.data,sp=now/22000,cs=Math.cos(sp),sn=Math.sin(sp);for(y=0;y<N;y++){var ny=(y+.5)/N*2-1;for(x=0;x<N;x++){var nx=(x+.5)/N*2-1,r2=nx*nx+ny*ny,oo=(y*N+x)*4;if(r2>1){O[oo+3]=0;continue}var nz=Math.sqrt(1-r2),px=nx*cs+nz*sn,pz=-nx*sn+nz*cs,la=Math.asin(-ny),lo=Math.atan2(px,pz),u=Math.min(TW-1,(lo/6.2832+.5)*TW|0),w=Math.min(TH-1,(.5-la/Math.PI)*TH|0),t=(w*TW+u)*4;O[oo]=D2[t];O[oo+1]=D2[t+1];O[oo+2]=D2[t+2];O[oo+3]=255;var cr0=D2[t],cg0=D2[t+1],cb0=D2[t+2],kv2=(lo+sp*1.7)/6.2832+.5;kv2%=1;var cu=window.ETK[w*TW+Math.min(TW-1,kv2*TW|0)]/255,sh0=1-cu*.5*(1-nz*.3),rm=Math.pow(1-nz,3.2),cc=cu*.9;cr0=cr0*1.08*sh0+(255-cr0*sh0)*cc*.9;cg0=cg0*1.06*sh0+(255-cg0*sh0)*cc*.9;cb0=cb0*1.04*sh0+(255-cb0*sh0)*cc*.9;cr0+=70*rm;cg0+=140*rm;cb0+=255*rm;O[oo]=cr0>255?255:cr0;O[oo+1]=cg0>255?255:cg0;O[oo+2]=cb0>255?255:cb0}}window.ETC.getContext('2d').putImageData(window.ETI,0,0)}
var sm0=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=true;ctx.drawImage(window.ETC,A[0]-R,A[1]-R,R*2,R*2);ctx.imageSmoothingEnabled=sm0}
setTimeout(function(){try{earthSphere([-900,-900],.5)}catch(ep){dbg.textContent='E: '+ep.message}},300);
window.EHI=null;(function(){var T=document.createElement('canvas');T.width=2048;T.height=2048;var tx=T.getContext('2d'),n=0,dn=0;for(var ty=0;ty<8;ty++)for(var tj=0;tj<8;tj++)(function(ty,tj){var im=new Image();im.crossOrigin='anonymous';im.onload=function(){tx.drawImage(im,tj*256,ty*256,256,256);n++;fin()};im.onerror=function(){fin()};im.src='https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/3/'+ty+'/'+tj})(ty,tj);function fin(){dn++;if(dn===64&&n>=40){try{window.EHI={d:tx.getImageData(0,0,2048,2048).data,w:2048,h:2048}}catch(e){}}}})();
(function(){var us=['https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg','https://unpkg.com/three-globe/example/img/earth-day.jpg'],ki=0;function ld(){if(ki>=us.length)return;var im=new Image();im.crossOrigin='anonymous';im.onload=function(){try{var c=document.createElement('canvas');c.width=2048;c.height=1024;var x=c.getContext('2d');x.drawImage(im,0,0,2048,1024);window.EHI=window.EHI||{d:x.getImageData(0,0,2048,1024).data,w:2048,h:1024}}catch(e){ki++;ld()}};im.onerror=function(){ki++;ld()};im.src=us[ki]}setTimeout(function(){if(!window.EHI)ld()},9000)})();
function pickPic(p){if(p.n==='earth'){if(window.EHI)return[window.EHI.d,window.EHI.w,window.EHI.h];if(window.EOK&&window.ETX)return[window.ETX,512,256];return null}return(p.PT&&p.PT.D)?[p.PT.D,512,256]:null}
function chuteView(p,D,tw,th,fa){fa=fa*fa*(3-2*fa);var sp0=p.n==='earth'?Date.now()/22000:Date.now()/(30000+(p.r%7)*3000)+p.x*1e-5,en=p.ent||(p.ent={x:ship.x,z:ship.z,u:(sp0/6.2832+.5)%1*tw|0,v:th*.5|0}),oX=en.u,oZ=en.v,hh=Math.max(3,ship.ia||1e9),Rv=2.5e9,cs=2,sx,sy,cy=hh+Rv,lo0=(oX/tw-.5)*6.2832+(ship.vx||0)/Rv,la0=Math.max(-1.4,Math.min(1.4,(ship.vz||0)/Rv)),cl0=Math.cos(la0),sl0=Math.sin(la0),co0=Math.cos(lo0),so0=Math.sin(lo0);
ctx.save();ctx.globalAlpha=fa*fa*fa;var sk=ctx.createLinearGradient(0,0,0,H);sk.addColorStop(0,p.d);sk.addColorStop(1,p.c);ctx.fillStyle=sk;ctx.fillRect(0,0,W,H);
for(sy=0;sy<H;sy+=cs){var syn=(sy+cs/2-H*CYP)/FF2;for(sx=0;sx<W;sx+=cs){var sxn=(sx+cs/2-W/2)/FF2,rx=CF[0]+sxn*CR[0]-syn*CU[0],ry=CF[1]+sxn*CR[1]-syn*CU[1],rz=CF[2]+sxn*CR[2]-syn*CU[2],rl=Math.hypot(rx,ry,rz);rx/=rl;ry/=rl;rz/=rl;var dc=Rv*Rv-cy*cy*(rx*rx+rz*rz),t=-cy*ry-Math.sqrt(dc);if(!(t>0))continue;var nE=t*rx/Rv,nU=(t*ry+cy)/Rv,nN=t*rz/Rv,gx=nE*co0+nU*cl0*so0-nN*sl0*so0,gy=nU*sl0+nN*cl0,gz=-nE*so0+nU*cl0*co0-nN*sl0*co0,u=Math.min(tw-1,(Math.atan2(gx,gz)/6.2832+.5)*tw|0),v=Math.min(th-1,(.5-Math.asin(Math.max(-1,Math.min(1,gy)))/Math.PI)*th|0),o=(v*tw+u)*4;ctx.globalAlpha=fa;ctx.fillStyle='rgb('+D[o]+','+D[o+1]+','+D[o+2]+')';ctx.fillRect(sx,sy,cs+1,cs+1)}}
var GM=window.GM||[],g9,n9=Date.now();for(g9=0;g9<GM.length;g9++){var m=GM[g9],c9=tc(m.gx-(ship.vx||0),CAM[1]-hh,m.gz-(ship.vz||0));if(c9[2]<=4)continue;var b9=sp2(c9),r9=Math.min(8,Math.max(1.5,b9[2]*m.sz)),l9=Math.max(0,1-(n9-m.t)/6e3);ctx.globalAlpha=fa;ctx.fillStyle='#210';ctx.beginPath();ctx.ellipse(b9[0],b9[1],r9,r9/2,0,0,6.3);ctx.fill();ctx.globalAlpha=fa*l9;ctx.fillStyle='#f61';ctx.beginPath();ctx.ellipse(b9[0],b9[1],r9*.6,r9*.3,0,0,6.3);ctx.fill()}
ctx.globalAlpha=fa;var vg=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.7);vg.addColorStop(0,'#0000');vg.addColorStop(1,'#0006');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);ctx.restore()}
function fbTex(p){if(!p.FB){var a=new Uint8ClampedArray(524288),P=function(c){return[parseInt(c.substr(1,2),16),parseInt(c.substr(3,2),16),parseInt(c.substr(5,2),16)]},A=P(p.spc[0]),B=P(p.spc[1]),x,y,i,n,h=function(s){return Math.abs(Math.sin(s*127.1)*43758.5)%1};for(y=0;y<256;y++)for(x=0;x<512;x++){n=h((x>>3)+(y>>3)*97)*.6+h((x>>5)+(y>>5)*57+3)*.4;i=(y*512+x)*4;a[i]=A[0]+(B[0]-A[0])*n;a[i+1]=A[1]+(B[1]-A[1])*n;a[i+2]=A[2]+(B[2]-A[2])*n;a[i+3]=255}p.FB=a}return p.FB}
function earthFlat(){if(window.EOK&&window.ETX&&window.EFK!==window.EOK){var c=document.createElement('canvas');c.width=512;c.height=256;var x=c.getContext('2d'),id=x.createImageData(512,256);id.data.set(window.ETX);x.putImageData(id,0,0);window.EFC=c;window.EFK=window.EOK}return window.EOK?window.EFC:null}
function planetSphere(p,A,R){var N=128,T=p.PT||(p.PT={});
if(!T.s){T.s=1;var bu='https://cdn.jsdelivr.net/gh/jeromeetienne/threex.planets@master/images/',ru='https://raw.githubusercontent.com/jeromeetienne/threex.planets/master/images/',fn={mercury:'mercurymap.jpg',venus:'venusmap.jpg',mars:'marsmap1k.jpg',jupiter:'jupitermap.jpg',saturn:'saturnmap.jpg',uranus:'uranusmap.jpg',neptune:'neptunemap.jpg',moon:'moonmap1k.jpg'}[p.n],us=[];

if(fn){us.push(bu+fn);us.push(ru+fn)}
var ki=0,ld=function(){if(ki>=us.length)return;var im=new Image();im.crossOrigin='anonymous';im.onload=function(){try{var c=document.createElement('canvas');c.width=512;c.height=256;var x=c.getContext('2d');x.drawImage(im,0,0,512,256);T.D=x.getImageData(0,0,512,256).data;T.C=c;T.c=document.createElement('canvas');T.c.width=N;T.c.height=N;T.I=T.c.getContext('2d').createImageData(N,N);T.t=0}catch(e){}};im.onerror=function(){ki++;ld()};im.src=us[ki]};ld()}
if(!T.D)return 0;
var now=Date.now();if(now-T.t>110){T.t=now;var D=T.D,O=T.I.data,sp=now/(30000+(p.r%7)*3000)+p.x*1e-5,cs=Math.cos(sp),sn=Math.sin(sp),x,y;for(y=0;y<N;y++){var ny=(y+.5)/N*2-1;for(x=0;x<N;x++){var nx=(x+.5)/N*2-1,r2=nx*nx+ny*ny,o=(y*N+x)*4;if(r2>1){O[o+3]=0;continue}var nz=Math.sqrt(1-r2),px=nx*cs+nz*sn,pz=-nx*sn+nz*cs,la=Math.asin(-ny),lo=Math.atan2(px,pz),u=Math.min(511,(lo/6.2832+.5)*512|0),w=Math.min(255,(.5-la/Math.PI)*256|0),t=(w*512+u)*4,sh=.6+.4*nz,rm=Math.pow(1-nz,3)*70;O[o]=Math.min(255,D[t]*sh+rm);O[o+1]=Math.min(255,D[t+1]*sh+rm);O[o+2]=Math.min(255,D[t+2]*sh+rm*1.3);O[o+3]=255}}T.c.getContext('2d').putImageData(T.I,0,0)}
var sm0=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=true;ctx.drawImage(T.c,A[0]-R,A[1]-R,R*2,R*2);ctx.imageSmoothingEnabled=sm0;return 1}
setTimeout(function(){PLN.forEach(function(p){try{planetSphere(p,[-900,-900],.5)}catch(e){}})},600);
var PXK=document.createElement('canvas'),PXC;PXK.width=112;PXK.height=128;PXC=PXK.getContext('2d');
function xplode(b){var c=tc(b.x,b.y,b.z);if(c[2]<3)return;var A=sp2(c),p=Math.max(0,Math.min(1,1-b.t/b.mt)),k=Math.max(A[2],.02),i,sd=Math.abs(b.x*12.9898+b.y*78.233+b.z*37.719)%1000,n=boom.length>6?9:24,ez=1-(1-p)*(1-p);
function rn(q){return Math.abs(Math.sin(sd+q*91.7)*43758.5453)%1}
ctx.save();ctx[G]=LT;
var oc=ctx;ctx=PXC;ctx.setTransform(.5,0,0,.5,0,0);ctx.clearRect(0,0,W,H);ctx[G]=LT;
if(p<.3){var fa=1-p/.3,fr=k*(4+p*9),g0=ctx.createRadialGradient(A[0],A[1],0,A[0],A[1],fr);g0.addColorStop(0,'rgba(255,255,255,'+fa+')');g0.addColorStop(.4,'rgba(200,230,255,'+fa*.6+')');g0.addColorStop(1,'#78b4ff00');ctx.fillStyle=g0;ctx.fillRect(A[0]-fr,A[1]-fr,fr*2,fr*2)}
for(i=0;i<4;i++){var fp=Math.max(0,Math.min(1,p*1.15-i*.06)),fr2=k*(4+ez*(7+i*14))*(1+rn(i)*.3),ox=(rn(i+7)-.5)*k*ez*i*9,oy=(rn(i+9)-.5)*k*ez*i*7,al=Math.max(0,1-fp*fp)*.75,g=ctx.createRadialGradient(A[0]+ox,A[1]+oy,0,A[0]+ox,A[1]+oy,fr2);g.addColorStop(0,'rgba(255,245,200,'+al+')');g.addColorStop(.3,'rgba(255,170,50,'+al*.85+')');g.addColorStop(.65,'rgba(220,60,10,'+al*.5+')');g.addColorStop(1,'#5a0a0000');ctx.fillStyle=g;ctx.fillRect(A[0]+ox-fr2,A[1]+oy-fr2,fr2*2,fr2*2)}
var rr=k*(3+ez*9),ra=Math.max(0,1-p)*.8;ctx.strokeStyle='rgba(190,225,255,'+ra+')';ctx.lineWidth=Math.max(.6,k*(1-p));ctx.beginPath();ctx.ellipse(A[0],A[1],rr,rr*.32,rn(3)*.6-.3,0,6.283);ctx.stroke();ctx.strokeStyle='rgba(255,200,120,'+ra*.6+')';ctx.lineWidth=Math.max(.4,k*3*(1-p));ctx.beginPath();ctx.ellipse(A[0],A[1],rr*.7,rr*.7,0,0,6.283);ctx.stroke();
for(i=0;i<n;i++){var th=rn(i*3+1)*6.283,ph=Math.acos(rn(i*3+2)*2-1),sp=50+rn(i*3+3)*130,dx=Math.sin(ph)*Math.cos(th),dy=Math.cos(ph),dz=Math.sin(ph)*Math.sin(th),r1=sp*ez,r0=sp*Math.max(0,ez-.12),c1=tc(b.x+dx*r1,b.y+dy*r1,b.z+dz*r1),c0=tc(b.x+dx*r0,b.y+dy*r0,b.z+dz*r0);if(c1[2]<3||c0[2]<3)continue;var s1=sp2(c1),s0=sp2(c0),hot=i%3===0;ctx.strokeStyle=hot?'rgba(255,255,255,'+Math.max(0,1-p)+')':'rgba(255,'+(130+rn(i)*90|0)+',40,'+Math.max(0,1-p*1.1)+')';ctx.lineWidth=Math.max(.5,s1[2]*(hot?2.2:3.2)*(1-p*.6));ctx.beginPath();ctx.moveTo(s0[0],s0[1]);ctx.lineTo(s1[0],s1[1]);ctx.stroke()}
ctx=oc;ctx.imageSmoothingEnabled=false;ctx.drawImage(PXK,0,0,W,H);ctx.restore()}
var ship={x:0,y:0,z:0,f:[0,0,1],u:[0,1,0],bank:0},EN=[],LS=[],ES=[],cd=0,invul=0,tgt=null,CAM=[0,0,0],CF=[0,0,1],CR=[1,0,0],CU=[0,1,0],FF2=190,CYP=.45,PT=[30,20,10];
var DUST=[],STAR3=[],FOG=[];
var PLN=[];
function plnTick(){var t=Date.now();PLN.forEach(function(p){if(p.orb>=0&&p!=gIn){var o=PLN[p.orb],a=t*p.ow+p.orb;p.x=o.x+Math.cos(a)*p.or;p.y=o.y+Math.sin(a*.5)*p.or*.08;p.z=o.z+Math.sin(a)*p.or}})}
var SUNP=[22000,6000,26000],SUNR=1e9,gIn=null,gLastIn=null,gFade=0,gSp=6,gLand=null,gLandN=[0,1,0],gMind=1e9,gNS=0;
(function(){PLN.length=0;var S=SUNP,D=[
['mercury',250000,14000,'#d8d0c4','#8f877b','#2a2622',0,0,0,0,0,'150,140,130',['#4c463e','#bdb5a8']],
['venus',450000,24000,'#fff0b8','#d9b45a','#4a3510',0,0,'255,220,140',1,0,'225,185,90',['#b88a38','#fff3c0']],
['earth',550000,60000,'#9fd8ff','#2f78c8','#06203d',0,0,'140,210,255',1,1,'12,70,150',['#2f8f3a','#fff']],
['mars',950000,20000,'#ffb08a','#c4492a','#3a0f06',0,0,'255,150,100',0,0,'150,60,30',['#7a2a14','#e08a5e']],
['jupiter',1300000,100000,'#ffe2b8','#d49a5e','#3d2410',1,0,0,1,0,'190,135,85',['#8a4f2a','#fff0d0']],
['saturn',1700000,85000,'#fff0c8','#d8bb78','#40341a',1,1,0,1,0,'205,180,120',['#a8844a','#fff6dc']],
['uranus',2100000,50000,'#c8fbff','#6fd0dc','#0e3a40',0,0,'170,240,255',1,0,'90,200,215',['#4aa8b8','#e0ffff']],
['neptune',2450000,48000,'#a8c0ff','#2f4fd0','#081444',0,0,'120,160,255',1,1,'25,55,200',['#1b3aa8','#9ab8ff']]];
for(var i=0;i<D.length;i++){var d=D[i],a=i*.83+.4;d[1]=2e9+i*4e8;d[2]*=20;PLN.push({n:d[0],x:S[0]+Math.cos(a)*d[1],y:S[1]+Math.sin(i*1.7)*d[1]*.05,z:S[2]+Math.sin(a)*d[1],r:d[2],l:d[3],c:d[4],d:d[5],bd:d[6],ring:d[7],atm:d[8],fl:1,wat:d[10],med:d[11],spc:d[12]})}
PLN.push({n:'moon',orb:2,ow:2e-6,or:3e7,x:0,y:0,z:0,r:2e6,l:'#eee',c:'#aaa',d:'#222',fl:1,wat:0,med:'150,150,160',spc:['#777','#ddd']});PLN.push({n:'alien',x:SUNP[0]-3e11,y:SUNP[1],z:SUNP[2],r:1e7,l:'#e0a8ff',c:'#7a2fd0',d:'#1a0630',fl:1,wat:0,med:'90,30,160',spc:['#b44cff','#ffe9a0']});


PLN.forEach(function(p){p.os=p.sp;p.sp=[];for(var j=0;j<80;j++){var th=Math.random()*6.283,u=Math.random()*2-1,rr=Math.sqrt(1-u*u);p.sp.push({d:[rr*Math.cos(th),u,rr*Math.sin(th)],s:.03+Math.random()*.1,k:Math.random()<.5?0:1})}});(function(){var c=document.createElement('canvas');c.width=512;c.height=256;var x=c.getContext('2d'),i,j,k;x.fillStyle='#0a0414';x.fillRect(0,0,512,256);for(i=0;i<256;i++)for(j=0;j<128;j++){k=Math.abs(Math.sin(i*12.9+j*78.2)*43758)%1;if(i%7==0||j%7==0){x.fillStyle=k<.3?'#ffc860':'#3a2a14';x.fillRect(i*2,j*2,2,2);continue}x.fillStyle='hsl('+((k*360|0)+i%5*20)+',55%,'+(8+k*16|0)+'%)';x.fillRect(i*2,j*2,2,2);if(k>.82){x.fillStyle='hsl('+(k*900%360|0)+',95%,72%)';x.fillRect(i*2,j*2,1,1)}}var T={D:x.getImageData(0,0,512,256).data,C:c,s:1,c:document.createElement('canvas'),t:0};T.c.width=T.c.height=128;T.I=T.c.getContext('2d').createImageData(128,128);PLN[PLN.length-1].PT=T})()})();
var hum=null;

function tieHum(nd,cn){if(!ac||!CR)return;var P=window.__ep||(window.__ep=[]),L=[],j,t=ac.currentTime,q,dx,dy,dz;for(j=0;j<EN.length;j++){q=EN[j];if(!q.a)continue;dx=q.x-ship.x;dy=q.y-ship.y;dz=q.z-ship.z;if(dx>6e3||dx<-6e3||dy>6e3||dy<-6e3||dz>6e3||dz<-6e3)continue;L.push([Math.hypot(dx,dy,dz),dx,dy,dz])}L.sort(function(a,b){return a[0]-b[0]});for(j=0;j<6;j++){var h=P[j],e=L[j];if(!h){var o=ac.createOscillator(),o2=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain(),pn=ac.createStereoPanner?ac.createStereoPanner():null;o.type=o2.type='sine';f.type='lowpass';f.frequency.value=1400;f.Q.value=.5;l.frequency.value=.15+j*.03;lg.gain.value=0;l.connect(lg);lg.connect(o.frequency);lg.connect(o2.frequency);g.gain.value=0;o.connect(f);o2.connect(f);f.connect(g);if(pn){g.connect(pn);pn.connect(ac.destination)}else g.connect(ac.destination);o.start();o2.start();l.start();h=P[j]={g:g,p:pn,o:o,o2:o2,d:0}}var d=e?e[0]:6000,ap=h.d?Math.max(-1,Math.min(1,(h.d-d)/80)):0,dp=1;h.d=d;h.g.gain.setTargetAtTime(d<6000?.1*Math.pow(1-d/6000,1.6):0,t,.7);h.o.frequency.setTargetAtTime((820+j*45)*dp,t,.6);h.o2.frequency.setTargetAtTime((823+j*45)*dp,t,.6);if(h.p&&e)h.p.pan.setTargetAtTime(Math.max(-1,Math.min(1,(e[1]*CR[0]+e[2]*CR[1]+e[3]*CR[2])/(e[0]+1))),t,.1)}}
function startShip(){_wi=_pw=_u2=_ub=0;return{x:SUNP[0]+1e11,y:SUNP[1],z:SUNP[2]-3.1e9,f:[0,0,1],u:[0,1,0],bank:0}}
plnTick();
(function(){var cols=['70,90,150','110,70,140','60,110,130','90,80,110','150,90,70'],f,s,q;for(f=0;f<700;f++)FOG.push([22000+(Math.random()-.5)*160000,6000+(Math.random()-.5)*110000,26000+(Math.random()-.5)*160000,2500+Math.random()*7000,cols[f%4],.09+Math.random()*.11]);for(f=0;f<220;f++){q=Math.random()*6.283;s=Math.random()*1.3e11;FOG.push([22000+Math.cos(q)*s,6000+(Math.random()-.5)*s*.15,26000+Math.sin(q)*s,s*.02+3e7+Math.random()*s*.06,cols[f%5],.07+Math.random()*.1])}})();
(function(){var i;for(i=0;i<240;i++)DUST.push([Math.random()*240,Math.random()*240,Math.random()*240]);
for(i=0;i<1500;i++){var a=Math.random()*6.283,b=Math.acos(Math.random()*2-1),bn=Math.random();STAR3.push([Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a),['#fff','#cfe3ff','#fff1d6','#ffd9a0','#a9c8ff'][i%5],Math.random()*6.28,bn>.97?3:bn>.88?2:1])}})();
function spawnE(n){var _mr=Math.random,_sd=987654321;Math.random=function(){_sd=(_sd*1664525+1013904223)%4294967296;return _sd/4294967296};try{spawnE2(n)}finally{Math.random=_mr}}
function spawnE2(n){EN=[];var made=0;while(made<n){var k=Math.random(),sz=k<.2?1:k<.4?2:k<.6?3:5+(Math.random()*10|0);sz=Math.min(sz,n-made);
var vx0=(Math.random()-.5)*1.6,vy0=(Math.random()-.5)*.6,vz0=(Math.random()-.5)*1.6;
for(var j=0;j<sz;j++){var nn=Math.random()*261|0,wx=nn%29-14,wy=(nn/29|0)-4;wx-=(wx+wy)%3;EN.push({x:SUNP[0]+1e11+wx*4.8e8,y:SUNP[1]+(4-wy)*3e8+2e8,z:SUNP[2]-1e9,vx:vx0,vy:vy0,vz:vz0,t:made%3,a:1,go:1,ph:Math.random()*6.28,tm:Math.random()*200|0});made++}}}
var DB=[];
function mkDeb(x,y,z,sx,sy,sz){var i,a,u,r,s,L,t,Q=Math.random;for(i=0;i<44;i++){a=Q()*6.28;u=Q()*2-1;r=Math.sqrt(1-u*u);s=.3+Q()*(i<8?1.1:4);t=i==0?1:i<3?2:i<36?0:3;L=t==3?200+Q()*150|0:520+Q()*200|0;DB.push({x:x,y:y,z:z,vx:sx+r*Math.cos(a)*s,vy:sy+u*s*.7+.15,vz:sz+r*Math.sin(a)*s,l:L,m:L,k:t,s:t==1?1:t==2?1.2:t==3?.3:.5+Q()*.6,r:Q()*6.28,w:(Q()-.5)*(t==3?.4:.12),q:Q()*9})}while(DB.length>280)DB.shift()}
function stepDeb(){var K=[],i,j,d,e;for(i=DB.length-1;i>=0;i--){d=DB[i];d.x+=d.vx;d.y+=d.vy+(d.k<3?.12:0);d.z+=d.vz;d.r+=d.w;if(d.k<3&&d.l>30)for(j=0;j<EN.length;j++){e=EN[j];if(e.a&&Math.abs(e.x-d.x)<12&&Math.abs(e.y-d.y)<12&&Math.abs(e.z-d.z)<12){e.a=0;alive--;score+=PT[e.t];boom.push({x:e.x,y:e.y,z:e.z,t:48,mt:48});K.push(e);d.l=0;break}}if(--d.l<=0)DB.splice(i,1)}K.forEach(function(e){mkDeb(e.x,e.y,e.z,0,0,0)})}
function drawDeb(){ctx.save();var T=Date.now()/90;DB.forEach(function(d){var c=tc(d.x,d.y,d.z);if(c[2]<3)return;var A=sp2(c),f=d.l/d.m,R=Math.min(6,Math.max(d.k==3?.8:1.2,d.s*A[2]*2)),F,g,j;ctx.save();ctx.globalAlpha=1;ctx[G]=SO;
if(d.k<3){for(j=0;j<2;j++){var p=((T*.05+d.q+j/5)%1),sr=Math.min(R,4)*(.5+p*1.6),sy=A[1]-Math.min(R,4)*(.5+p*3.2);ctx.globalAlpha=.07*(1-p)*Math.min(1,f*4);ctx.fillStyle='#17181c';ctx.beginPath();ctx.arc(A[0]+Math.sin(T*.2+j+d.q)*R*.5*p,sy,sr,0,6.28);ctx.fill()}}
ctx[G]=LT;
if(d.k<3){for(j=0;j<7;j++){var p2=((T*.09+d.q*1.7+j/7)%1),fr=R*(1-p2*.75)*(d.k==1?1.1:.9),fy=A[1]-R*(.2+p2*2.1),fx=A[0]+Math.sin(T*.3+j*2+d.q)*R*.45*p2;g=ctx.createRadialGradient(fx,fy,0,fx,fy,fr);g.addColorStop(0,'rgba(255,240,170,'+.85*(1-p2)*Math.min(1,f*4)+')');g.addColorStop(.45,'rgba(255,120,25,'+.6*(1-p2)*Math.min(1,f*4)+')');g.addColorStop(1,'#96190000');ctx.fillStyle=g;ctx.fillRect(fx-fr,fy-fr,fr*2,fr*2)}}
else{F=R*3;g=ctx.createRadialGradient(A[0],A[1],0,A[0],A[1],F);ctx.globalAlpha=Math.min(1,f*3);g.addColorStop(0,'#fff5c8');g.addColorStop(.4,'#ff821eb3');g.addColorStop(1,'#78140000');ctx.fillStyle=g;ctx.fillRect(A[0]-F,A[1]-F,F*2,F*2);ctx.restore();return}
ctx[G]=SO;ctx.globalAlpha=Math.min(1,f*3);ctx.translate(A[0],A[1]);ctx.rotate(d.r);var hl=ctx.createLinearGradient(-R,-R,R,R);hl.addColorStop(0,'#6a707c');hl.addColorStop(.5,'#2b2f38');hl.addColorStop(1,'#0c0d11');ctx.fillStyle=hl;ctx.strokeStyle='#8a909c';ctx.beginPath();
if(d.k==1){ctx.arc(0,0,R*.6,0,6.28);ctx.fill();ctx.stroke();ctx.fillStyle='rgba(255,150,50,'+(.5+.4*Math.sin(T+d.q))+')';ctx.beginPath();ctx.arc(R*.15,-R*.1,R*.28,0,6.28);ctx.fill()}
else if(d.k==2){for(j=0;j<6;j++)ctx.lineTo(Math.cos(j*1.047)*R*.8,Math.sin(j*1.047)*R*.8);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='rgba(255,110,20,'+(.35+.3*Math.sin(T*1.3+d.q))+')';ctx.beginPath();ctx.arc(R*.3,R*.2,R*.22,0,6.28);ctx.fill()}
else{ctx.moveTo(-R*1.3,0);ctx.lineTo(R*.2,-R*.07);ctx.lineTo(R*1.3,0);ctx.lineTo(R*.2,R*.07);ctx.closePath();ctx.fill();ctx.stroke()}
ctx.restore()});ctx.restore()}
function newWave(){DB=[];spawnE(700);LS=[];ES=[];boom=[];pbul=null;ebul=[];ufo=null;alive=100}
function newGame(){mineP=1;score=0;lives=3;level=1;lives=5;shield=100;ship=startShip();pl={x:105,dead:0};newShields();newWave();state='play';timer=0;invul=240}
function nrm(v){var l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]}
function crs(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function ortho(s){s.f=nrm(s.f);var d=s.u[0]*s.f[0]+s.u[1]*s.f[1]+s.u[2]*s.f[2];s.u=nrm([s.u[0]-s.f[0]*d,s.u[1]-s.f[1]*d,s.u[2]-s.f[2]*d])}
function stepOri(pt,yw,ro){var s=ship,c=Math.cos(pt),n=Math.sin(pt),F=s.f,U=s.u;
s.f=[F[0]*c+U[0]*n,F[1]*c+U[1]*n,F[2]*c+U[2]*n];s.u=[U[0]*c-F[0]*n,U[1]*c-F[1]*n,U[2]*c-F[2]*n];
var R=crs(s.u,s.f);c=Math.cos(yw);n=Math.sin(yw);s.f=[s.f[0]*c+R[0]*n,s.f[1]*c+R[1]*n,s.f[2]*c+R[2]*n];
R=crs(s.u,s.f);c=Math.cos(ro);n=Math.sin(ro);s.u=[s.u[0]*c+R[0]*n,s.u[1]*c+R[1]*n,s.u[2]*c+R[2]*n];ortho(s)}
var shield=100;
function dmg(n){if(invul>0)return 0;shield-=n;invul=90;noise(.12,.05);tone(300,.1,'square',.025,120);if(shield<=0){hurt();return 1}return 0}
function hurt(){if(state==='dying')return;shield=100;state='dying';timer=90;if(window._bk){ES=[];return}var F=ship.f,X=ship.x+F[0]*14,Y=ship.y+F[1]*14,Z=ship.z+F[2]*14;boom.push({x:X,y:Y,z:Z,t:90,mt:90});[0,1.5,-1.5].forEach(function(v){mkDeb(X,Y,Z,v,v&&.5,0)});ES=[];noise(.6,.2);tone(200,.6,'sawtooth',.08,30)}
function stepE(e){e.tm++;var oq=Math.min(3e3,Math.hypot(ship.x-e.x,ship.z-e.z)),dx=ship.x-e.x+Math.sin(e.ph*91)*oq,dy=ship.y-e.y+Math.sin(e.ph*57)*oq*.5,dz=ship.z-e.z+Math.cos(e.ph*91)*oq,d=Math.hypot(dx,dy,dz)||1,ux=dx/d,uy=dy/d,uz=dz/d,tx,ty,tz;
if(d<85){tx=-ux*.9;ty=-uy*.9;tz=-uz*.9}
else if(d<340){var sw=Math.sin(e.tm*.025+e.ph);tx=ux*.6+(-uz)*sw*.9;ty=uy*.5+Math.sin(e.tm*.03+e.ph)*.4;tz=uz*.6+ux*sw*.9}
else{var wv=Math.sin(e.tm*.02+e.ph),mg=Math.min(90,2.7+Math.max(0,d-1500)/450);if(d<4e4)mg=Math.max(mg,Math.min(gSp*.95,(d-400)*.2));mg*=(.5+e.ph*7%1)*(Math.sin(e.tm*.004+e.ph*9)>-.4?1:.2);tx=ux*mg+(-uz)*wv*.35;ty=uy*mg+Math.sin(e.tm*.017+e.ph*1.7)*.3;tz=uz*mg+ux*wv*.35}
var sm=d<2500?.12:.04;e.vx+=(tx*1.15-e.vx)*sm;e.vy+=(ty*1.15-e.vy)*sm;e.vz+=(tz*1.15-e.vz)*sm;e.x+=e.vx;e.y+=e.vy;e.z+=e.vz;
for(var pi2=0;pi2<PLN.length;pi2++){var pp=PLN[pi2],pr=pp.fl?pp.r*.12:pp.r+8,px=e.x-pp.x,py=e.y-pp.y,pz=e.z-pp.z;if(Math.abs(px)<pr&&Math.abs(py)<pr&&Math.abs(pz)<pr){var pa=Math.hypot(px,py,pz)||1;if(pa<pr){e.x=pp.x+px/pa*pr;e.y=pp.y+py/pa*pr;e.z=pp.z+pz/pa*pr}}}
if(d<6e5&&d>40&&ES.length<150&&Math.random()<.06+.004*level){var sp=110,tl=d/sp,lx=ship.x+ship.f[0]*gSp*tl-e.x,ly=ship.y+ship.f[1]*gSp*tl-e.y,lz=ship.z+ship.f[2]*gSp*tl-e.z,ll=Math.hypot(lx,ly,lz)||1,tl2;for(var it=0;it<2;it++){tl2=ll/sp;lx=ship.x+ship.f[0]*gSp*tl2-e.x;ly=ship.y+ship.f[1]*gSp*tl2-e.y;lz=ship.z+ship.f[2]*gSp*tl2-e.z;ll=Math.hypot(lx,ly,lz)||1}for(var vb2=0;vb2<2;vb2++)ES.push({x:e.x+ux*vb2*-12,y:e.y+uy*vb2*-12,z:e.z+uz*vb2*-12,vx:lx/ll*sp,vy:ly/ll*sp,vz:lz/ll*sp,life:Math.ceil(ll/sp)+30,t:0});if(!window.__et||Date.now()-window.__et>400){window.__et=Date.now();tone(220,.12,'sine',.012,90)}}
return d}
function update(){
if(state==='title'||state==='over'){if(fireLatch){fireLatch=0;if(timer<=0){audio();newGame();}}if(timer>0)timer--;return;}
if(state==='dying'){timer%12||window._bk||boom.push({x:ship.x+ship.f[0]*14+Math.random()*16-8,y:ship.y+ship.f[1]*14+Math.random()*16-8,z:ship.z+ship.f[2]*14+Math.random()*16-8,t:40,mt:40});boom.forEach(b=>b.t--);boom=boom.filter(b=>b.t>0);timer--;if(timer<=0){if(!--lives||gIn&&gIn.or){endGame();return}ES=[];ship=startShip();EN.forEach(function(q){var ax=q.x-ship.x,ay=q.y-ship.y,az=q.z-ship.z,al=Math.hypot(ax,ay,az)||1;if(al<900){q.x=ship.x+ax/al*1400;q.y=ship.y+ay/al*1400;q.z=ship.z+az/al*1400;q.vx=0;q.vy=0;q.vz=0}});state='play';invul=300}return}
if(state==='next'){timer--;if(timer<=0){if(_u2){if(!fireLatch)return;ship=startShip()}level++;newWave();state='play'}return}
var i,j,yw=(keys.r-keys.l),pt=(keys.u-keys.d);
ship.ap=Math.max(-.02,Math.min(.02,((ship.ap||0)+pt*.0008)*.997));ship.ay=Math.max(-.02,Math.min(.02,((ship.ay||0)+yw*.0009)*.997));ship.ar=Math.max(-.05,Math.min(.05,((ship.ar||0)+(keys.e-keys.q)*.0025)*.997));
stepOri(ship.ap,ship.ay,ship.ar);ship.bank+=(Math.max(-.6,Math.min(.6,ship.ay*18))-ship.bank)*.1;
var fx=ship.f[0],fy=ship.f[1],fz=ship.f[2],Rv=crs(ship.u,ship.f),rx=Rv[0],ry=Rv[1],rz=Rv[2];
var spd=Math.max(2.5,Math.min(3200,6+gMind/120));if(gMind>3e5)spd=Math.max(spd,Math.min(2e6,gMind/60));if(gNS>0)spd=Math.max(spd,gNS);if(window._nd<4e4)spd=Math.min(spd,3200);var nbh=Math.hypot(ship.x-SUNP[0]-1e11,ship.y-SUNP[1],ship.z-SUNP[2]);window.TS=t=>t<=50?t*t*40:t<=60?1e5*250**(t/10-5):t<=75?25e6*8**(t/15-4):2e8*40**(t/25-3);gSp=(window._w2?9e9:window._wp?TS(window._th??50):0)/60;spd=gSp;nbh<3.3e9&&(spd=gSp=Math.min(gSp,nbh*.02+1e4));if(window._w2||gSp>3e6)PLN.forEach(function(p){var qx=p.x-ship.x,qy=p.y-ship.y,qz=p.z-ship.z,dd=Math.hypot(qx,qy,qz)||1;if(dd>p.r&&(qx*fx+qy*fy+qz*fz)>0)spd=Math.min(spd,Math.max(13.3,dd-p.r+14))});var wk=0;if(gLand&&(fx*gLandN[0]+fy*gLandN[1]+fz*gLandN[2])<.25){spd=0;wk=1}ship.x+=fx*spd;ship.y+=fy*spd;ship.z+=fz*spd;if(window._u2){var q9=Math.hypot(ship.x-SUNP[0]-1e11,ship.y-SUNP[1],ship.z-SUNP[2]),k9=Math.min(5e10,Math.max(2e10,q9))/q9;if(k9!=1){ship.x=SUNP[0]+1e11+(ship.x-SUNP[0]-1e11)*k9;ship.y=SUNP[1]+(ship.y-SUNP[1])*k9;ship.z=SUNP[2]+(ship.z-SUNP[2])*k9}}
if(wk){var dn=fx*gLandN[0]+fy*gLandN[1]+fz*gLandN[2],wx1=fx-gLandN[0]*dn,wy1=fy-gLandN[1]*dn,wz1=fz-gLandN[2]*dn,wl=Math.hypot(wx1,wy1,wz1),wf=Math.min(1,wl*2.5)*1.8/(wl||1);ship.x+=wx1*wf;ship.y+=wy1*wf;ship.z+=wz1*wf}plnTick();var mx=ship.x-SUNP[0]-1e11,mz=ship.z-SUNP[2],my=ship.y-SUNP[1],hm=Math.hypot(mx,mz)<3e9,gg=((mz/1e6|0)%8+8)%8<2;var wi=0;if(hm&&my<60&&my>-1.2e9&&!(window._bh>0||ship.ab||mz<0)){var fl=gg?-3e5:0;if(my<fl+10){invul=0;shield=0;hurt();return}if(my<fl+60)ship.y+=(SUNP[1]+fl+60-ship.y)*.5}if(hm&&!window._inF&&!window._wi&&ship.y-SUNP[1]<-30&&ship.y-SUNP[1]>-1.2e9&&window._px!==undefined){ship.x=window._px;ship.z=window._pz}window._inF=hm;window._px=ship.x;window._pz=ship.z;
gLand=null;gMind=1e9;gNS=0;PLN.forEach(function(p){var dx=ship.x-p.x,dy=ship.y-p.y,dz=ship.z-p.z,dd=Math.hypot(dx,dy,dz)||1,sf=dd-p.r;if(sf<gMind)gMind=sf;if(sf<p.r*.3)gNS=Math.max(gNS,sf<0?p.r/100:p.r/400);var lim=p.fl?0:p.r+10;if(dd<lim){ship.x=p.x+dx/dd*lim;ship.y=p.y+dy/dd*lim;ship.z=p.z+dz/dd*lim}});
var sdx=ship.x-SUNP[0],sdy=ship.y-SUNP[1],sdz=ship.z-SUNP[2],rs=Math.hypot(sdx,sdy,sdz);if(gIn){if(ship.ig!==gIn){ship.ig=gIn;ship.ia=gIn.n=='alien'?9e5:9.9e8;ship.vx=0;ship.vz=0;window.GM=[];if(gIn.n!='alien'){ship.f=[0,-.98,.199];ship.u=[0,.199,.98]}}ship.y+=(gIn.y-ship.y)*(gIn.n=='alien'?.02:1);if(gIn.n==='alien'){var f2=ship.f,ux=-f2[1]*f2[0],uy=1-f2[1]*f2[1],uz=-f2[1]*f2[2],ul=Math.hypot(ux,uy,uz)||1,nu;if(ul>.2){nu=[ux/ul,uy/ul,uz/ul].map((v,i)=>ship.u[i]+(v-ship.u[i])*.05);ul=Math.hypot(nu[0],nu[1],nu[2])||1;ship.u=nu.map(v=>v/ul)}}var qx0=ship.x-gIn.x,qz0=ship.z-gIn.z,ql=Math.hypot(qx0,qz0);if(ql>gIn.r*.995){var wr=gIn.n=='alien'?-1:1;ship.x=gIn.x+wr*qx0/ql*gIn.r*.99;ship.z=gIn.z+wr*qz0/ql*gIn.r*.99}if(gIn){var dl=fy>.05||gIn.n==='alien'?-spd*40*(Math.abs(fy)<.5?0:fy):spd*40*Math.max(-fy,.02),rawd=dl;if(dl>0)dl=Math.min(dl,Math.max(ship.ia*.012,6));if(dl>0||gIn.n=='alien'){var gk=gIn.n=='alien'?spd*40:dl/Math.max(-fy,.05);ship.vx+=fx*gk;ship.vz+=fz*gk}if(gIn.n=='alien'){ship.ia=Math.max(0,Math.min(9.9e8,ship.ia-dl));var kk=Math.abs(Math.sin(Math.floor(ship.x/400)*12.9+Math.floor(ship.z/400)*78.2)*43758)%1;if(kk>.6&&Math.abs((ship.x%400+400)%400-200)<70&&Math.abs((ship.z%400+400)%400-200)<70&&ship.ia<150+(kk-.6)*3e3)ship.ia=0}else{ship.ia=Math.max(0,Math.min(1.01e9,ship.ia-dl))}if(ship.ia>=1e9){ship.ig=null;ship.ia=1e9;if(gIn.n==='alien'){var E=window._en||[SUNP[0]+1e11,SUNP[1]+1.4e9,SUNP[2]-1.04e9,[0,0,-1],[0,1,0]];[ship.x,ship.y,ship.z,ship.f,ship.u]=E;window._pf=1;gIn=null;return}ship.y=gIn.y+gIn.r*1.05}if(ship.ia<=60){ship.ia=gIn.or?60:1e9;invul=shield=0;hurt();return}}}else ship.ig=null;if(rs-SUNR<gMind)gMind=rs-SUNR;for(var fi=0;fi<(window.FARS||[]).length;fi++){var ff=window.FARS[fi];if(ff&&ff.big){var fd=Math.hypot(ship.x-ff.x,ship.y-ff.y,ship.z-ff.z),fq=fd-(ff.ms?3e9:4e4);if(!ff.ms&&fd<500){shield=invul=0;hurt();return}if(ff.ms){for(var qa=-14;qa<15;qa++)for(var qb=-4;qb<5;qb++)if(!((qa+qb+30)%2)&&(qa>3||qa<-3||qb<4)&&Math.hypot(ship.x-SUNP[0]-1e11-qa*9e8,ship.y-SUNP[1]-(4-qb)*6e8-2e8,ship.z-SUNP[2]+1e9)<5e8){_en=[ship.x,ship.y,ship.z,ship.f.slice(),ship.u.slice()];ship.x=SUNP[0]-3e11+9e7;ship.y=SUNP[1];ship.z=SUNP[2];ship.f=[-1,0,0];ship.u=[0,1,0];return}var bk=Math.max(0,1-fd/3e9),bs=bk*.05+1e-3;window._bh=(bk**4+(bk>0&&fd<3e9)*.3)*Math.min(1,Math.max(0,3-(ship.ab|0)/200));_bk=0;if(bk){keys.l=keys.r=keys.u=keys.d=0;if(fd<1e5){ship.x=ship.hx??=ship.x;ship.y=ship.hy??=ship.y;ship.z=ship.hz??=ship.z;ship.ab=(ship.ab||0)+1;if(ship.ab>300){ship.x=SUNP[0]+1e11;ship.y=SUNP[1];ship.z=SUNP[2]+4e10;ship.f=[0,0,1];ship.u=[0,1,0];ship.ab=0;ship.hx=null;_u2=1}return}ship.x+=(ff.x-ship.x)*bs;ship.y+=(ff.y-ship.y)*bs;ship.z+=(ff.z-ship.z)*bs}}if(fq<gMind)gMind=fq}}
if(rs<SUNR*1.6){shield-=Math.max(.25,(SUNR*1.6-rs)/(SUNR*.6)*3);if(rs<SUNR*1.05||shield<=0){shield=0;invul=0;hurt();return}}
if(cd>0)cd--;
if((keys.f||fireLatch)&&cd<=0){window.__bm=Date.now();cd=8;[-1,1].forEach(function(sd){LS.push({x:ship.x+fx*8+rx*sd*5-ship.u[0]*4,y:ship.y+fy*8+ry*sd*5-ship.u[1]*4,z:ship.z+fz*8+rz*sd*5-ship.u[2]*4,vx:(fx*1e4+ship.u[0]*13-rx*sd*5)*1670,vy:(fy*1e4+ship.u[1]*13-ry*sd*5)*1670,vz:(fz*1e4+ship.u[2]*13-rz*sd*5)*1670,life:900})});tone(1900,.13,'square',.022,260);tone(950,.1,'sine',.02,160)}
fireLatch=0;
for(i=LS.length-1;i>=0;i--){var s=LS[i];s.x+=s.vx;s.y+=s.vy;s.z+=s.vz;s.life--;var hit=0;if(gIn&&gIn.n!=='alien'&&s.vy<0&&ship.ia<9e8){var gy=ship.y-ship.ia,py1=s.y-s.vy;if(py1>gy&&s.y<=gy){var ht1=(py1-gy)/(py1-s.y),hx1=s.x-s.vx*(1-ht1),hz1=s.z-s.vz*(1-ht1);window.GM=window.GM||[];window.GM.push({gx:hx1+(ship.vx||0),gz:hz1+(ship.vz||0),t:Date.now(),sz:3e4*(.6+Math.random()*.8)});if(window.GM.length>150)window.GM.shift();noise(.05,.04);hit=1}}
for(let k2 in OT){let o=OT[k2],a=o[0]-s.x,b=o[1]-s.y,c=o[2]-s.z,t=Math.max(0,Math.min(1,1+(a*s.vx+b*s.vy+c*s.vz)/(s.vx*s.vx+s.vy*s.vy+s.vz*s.vz||1)));if(Math.hypot(a-s.vx*(t-1),b-s.vy*(t-1),c-s.vz*(t-1))<20+Math.hypot(o[0]-ship.x,o[1]-ship.y,o[2]-ship.z)*.004&&cc&&cc.open)cc.send({t:'k',id:me.id,to:k2})}for(j=0;j<EN.length;j++){var e=EN[j];if(!e.a||window._u2)continue;var ex=e.x-s.x,ey=e.y-s.y,ez=e.z-s.z,vv=s.vx*s.vx+s.vy*s.vy+s.vz*s.vz||1,tq=Math.max(0,Math.min(1,1+(ex*s.vx+ey*s.vy+ez*s.vz)/vv));ex-=s.vx*(tq-1);ey-=s.vy*(tq-1);ez-=s.vz*(tq-1);var hr=20+Math.hypot(e.x-ship.x,e.y-ship.y,e.z-ship.z)*.004;if(ex*ex+ey*ey+ez*ez<hr*hr){e.a=0;alive--;score+=PT[e.t];boom.push({x:e.x,y:e.y,z:e.z,t:48,mt:48});mkDeb(e.x,e.y,e.z,ship.f[0]*gSp*.6,ship.f[1]*gSp*.6,ship.f[2]*gSp*.6);mkDeb(e.x,e.y,e.z,-ship.f[0]*2,.8,-ship.f[2]*2);noise(.15,.1);tone(140,.2,'sawtooth',.06,40);hit=1;break}}
if(!hit){var hX=SUNP[0]+1e11,hY=SUNP[1],hZ=SUNP[2],py0=s.y-s.vy;if(py0>hY&&s.y<=hY){var ht=(py0-hY)/(py0-s.y),hx=s.x-s.vx*(1-ht),hz=s.z-s.vz*(1-ht);if(Math.hypot(hx-hX,hz-hZ)<3e9){boom.push({x:hx,y:hY+5,z:hz,t:22,mt:22});mkDeb(hx,hY+5,hz,0,.6,0);noise(.1,.06);hit=1}}}
if(hit||s.life<=0)LS.splice(i,1)}
if(window._u2)ES=[];for(i=ES.length-1;i>=0;i--){var b=ES[i];b.x+=b.vx;b.y+=b.vy;b.z+=b.vz;b.life--;b.t++;if(b.life<=0){ES.splice(i,1);continue}
var qx=b.x-ship.x,qy=b.y-ship.y,qz=b.z-ship.z;if(invul<=0&&qx*qx+qy*qy+qz*qz<1600){ES.splice(i,1);if(dmg(15))return;continue}}
var act0=0,rj;for(rj=0;rj<EN.length;rj++)if(EN[rj].a)act0++;var pool0=alive-act0;
var hz=Math.hypot(ship.x-SUNP[0]-1e11,ship.z-SUNP[2]),inM=Math.hypot(ship.x-SUNP[0]-1e11,ship.y-SUNP[1],ship.z-SUNP[2])<3e10&&hz>3.3e9;for(rj=0;rj<EN.length&&pool0>0&&gSp<60&&!window._u2;rj++){var rq=EN[rj];if(rq.a)continue;rq.go=1;{var nn=Math.random()*261|0,wx=nn%29-14,wy=(nn/29|0)-4;wx-=(wx+wy)%3;rq.x=SUNP[0]+1e11+wx*4.8e8;rq.y=SUNP[1]+(4-wy)*3e8+2e8;rq.z=SUNP[2]-1e9}rq.vx=0;rq.vy=0;rq.vz=0;if(!rq.a){rq.a=1;pool0--}}
for(j=0;j<EN.length;j++){var en=EN[j];if(!en.a||window._u2)continue;var ddx0=en.x-ship.x,ddy0=en.y-ship.y,ddz0=en.z-ship.z;if(ddx0>6e5||ddx0<-6e5||ddy0>6e5||ddy0<-6e5||ddz0>6e5||ddz0<-6e5){if(gSp>=60)continue;{var SN=hz<3e10;if(!en.go&&SN){var nn=en.ph*997|0,wx=(nn%29)-14,wy=(nn/29|0)%9-4;wx-=(wx+wy)%3;en.x=SUNP[0]+1e11+wx*4.8e8;en.y=SUNP[1]+(4-wy)*3e8+2e8;en.z=SUNP[2]-1e9;en.go=1}var gx=ship.x-en.x,gy=ship.y-en.y,gz=ship.z-en.z,gd=Math.hypot(gx,gy,gz)||1,gs=Math.max(0,Math.min(gd-5e5,TS(window._th??50)/60));en.x+=gx/gd*gs;en.y+=gy/gd*gs;en.z+=gz/gd*gs;continue}var rv=EN[j^1];if(rv&&rv!==en&&rv.a){var rx=rv.x-en.x,ry=rv.y-en.y,rz=rv.z-en.z,rd=Math.hypot(rx,ry,rz)||1,mv=rd>500?7:-3;en.x+=rx/rd*mv+(Math.random()-.5)*3;en.y+=ry/rd*mv+(Math.random()-.5)*3;en.z+=rz/rd*mv+(Math.random()-.5)*3;if(Math.random()<.004&&ES.length<30)ES.push({x:en.x,y:en.y,z:en.z,vx:rx/rd*14,vy:ry/rd*14,vz:rz/rd*14,life:50,t:0});if(Math.random()<.00003){rv.a=0;alive--}}else{en.x+=(Math.random()-.5)*8;en.y+=(Math.random()-.5)*4;en.z+=(Math.random()-.5)*8}continue}var dd=stepE(en);if(en.y<SUNP[1]-20&&en.y>SUNP[1]-1.2e9&&Math.hypot(en.x-SUNP[0]-1e11,en.z-SUNP[2])<3e9){en.a=0;alive--;boom.push({x:en.x,y:en.y,z:en.z,t:20});mkDeb(en.x,en.y,en.z,0,0,0);continue}}
if(invul>0)invul--;shield=Math.min(100,shield+.04);
var nd=1e9,cn=0;for(j=0;j<EN.length;j++){var q2=EN[j];if(!q2.a||window._u2)continue;if(Math.abs(q2.x-ship.x)>30000||Math.abs(q2.y-ship.y)>30000||Math.abs(q2.z-ship.z)>30000)continue;var d2=Math.hypot(q2.x-ship.x,q2.y-ship.y,q2.z-ship.z);if(d2<nd)nd=d2;if(d2<1500)cn++;if(q2.sc>0)q2.sc--;else if(d2<500){q2.sc=240+Math.random()*200;birdDie(d2)}}
tieHum(nd,cn);window._nd=nd;stepDeb();
boom.forEach(b=>b.t--);boom=boom.filter(b=>b.t>0);
if(score>hi){hi=score;try{localStorage.setItem('fgInvHi',hi)}catch(e){}}
if(_u2&&++_ub>1800){state='next';timer=600}
}
function camSet(){window._wz=(window._wz||0)+((window._wp?1:0)-(window._wz||0))*.08;var wz=window._wz,bk=30-wz*17,up=9-wz*5;CF=ship.f;CU=ship.u;CR=crs(CU,CF);CAM=[ship.x-CF[0]*bk+CU[0]*up,ship.y-CF[1]*bk+CU[1]*up,ship.z-CF[2]*bk+CU[2]*up]}
function warpFx(){var wz=window._wz||0;if(wz<.05)return;var t=Date.now()/1e3,i,k,x,y,r,z,p;ctx.save();ctx.fillStyle='#cfe8ff';for(i=0;i<24;i++){p=(t*1.3+i*.17)%1;z=.8+i%4*.5;x=W/2+(i%2?1:-1)*(3+i*7%10)*(1+p*3);y=H*CYP+FF2*.3+p*p*80;r=t*3+i;ctx.globalAlpha=wz*(1-p);ctx.beginPath();for(k=0;k<5;k++)ctx.lineTo(x+Math.cos(r+k*1.26)*z*(.6+i*k%3*.3),y+Math.sin(r+k*1.26)*z*.8);ctx.fill()}ctx.restore()}
function tc(x,y,z){var dx=x-CAM[0],dy=y-CAM[1],dz=z-CAM[2];return[dx*CR[0]+dy*CR[1]+dz*CR[2],dx*CU[0]+dy*CU[1]+dz*CU[2],dx*CF[0]+dy*CF[1]+dz*CF[2]]}
function sp2(c){return[W/2+c[0]/c[2]*FF2,H*CYP-c[1]/c[2]*FF2,FF2/c[2]]}
function vb(S,c,s,dp,roll){if(c[2]<2)return;var R=S.rows,h=R.length,w=R[0].length,cl=S.cl,co=Math.cos(roll),si=Math.sin(roll),z0=c[2],z1=z0+dp;
function on(r,q){return r>=0&&q>=0&&r<h&&q<w&&R[r][q]==='1'}
function pt(x,y,z){var xr=x*co-y*si+c[0],yr=x*si+y*co+c[1];return[W/2+xr/z*FF2,H*CYP-yr/z*FF2]}
for(var r=0;r<h;r++)for(var q=0;q<w;q++){if(R[r][q]!=='1')continue;var x0=(q-w/2)*s,x1=x0+s,y1=(h/2-r)*s,y0=y1-s;
if(!on(r-1,q)&&y1+c[1]<0)Q(pt(x0,y1,z0),pt(x1,y1,z0),pt(x1,y1,z1),pt(x0,y1,z1),cl.t);
if(!on(r+1,q)&&y0+c[1]>0)Q(pt(x0,y0,z0),pt(x1,y0,z0),pt(x1,y0,z1),pt(x0,y0,z1),cl.s);
if(!on(r,q-1)&&x0+c[0]>0)Q(pt(x0,y0,z0),pt(x0,y1,z0),pt(x0,y1,z1),pt(x0,y0,z1),cl.s);
if(!on(r,q+1)&&x1+c[0]<0)Q(pt(x1,y0,z0),pt(x1,y1,z0),pt(x1,y1,z1),pt(x1,y0,z1),cl.s);
Q(pt(x0,y0,z0),pt(x1,y0,z0),pt(x1,y1,z0),pt(x0,y1,z0),cl.f)}}
function num(v){return typeof v==='number'&&isFinite(v)?v:0}
function applyW(d){score=num(d.s);hi=num(d.h);level=num(d.lv)||1;lives=num(d.lf);state=(d.st==='dying'||d.st==='next'||d.st==='over')?d.st:'play';timer=num(d.tm);
var o=Array.isArray(d.o)&&d.o.length>=6?d.o.map(num):[0,0,1,0,1,0];if(!(o[0]||o[1]||o[2]))o=[0,0,1,0,1,0];if(!(o[3]||o[4]||o[5]))o[4]=1;
tgt={x:num(d.p[0]),y:num(d.p[1]),z:num(d.p[2]),f:[o[0],o[1],o[2]],u:[o[3],o[4],o[5]],bank:num(d.p[3])};
if(Math.abs(ship.x-tgt.x)+Math.abs(ship.z-tgt.z)>150){ship={x:tgt.x,y:tgt.y,z:tgt.z,f:tgt.f.slice(),u:tgt.u.slice(),bank:tgt.bank};ortho(ship)}
EN=d.e.slice(0,200).map(function(a){return{x:num(a[0]),y:num(a[1]),z:num(a[2]),t:Math.abs(num(a[3]))%3,ph:num(a[4])/10,vx:num(a[5])/10,vy:num(a[6])/10,vz:num(a[7])/10,a:1}});alive=num(d.al)||EN.length;shield=num(d.sd);invul=num(d.iv);gLand=null;if(d.gl){for(var gi=0;gi<PLN.length;gi++)if(PLN[gi].n===d.gl){gLand=PLN[gi];break}}
boom=(d.bm||[]).slice(0,8).map(function(a){return{x:num(a[0]),y:num(a[1]),z:num(a[2]),t:num(a[3])||1,mt:20}});
function sh(a){return{x:num(a[0]),y:num(a[1]),z:num(a[2]),vx:num(a[3])/10,vy:num(a[4])/10,vz:num(a[5])/10,t:0}}
LS=(d.ls||[]).slice(0,30).map(sh);ES=(d.es||[]).slice(0,20).map(sh)}
setInterval(function(){
if(isPlaying())sendUntil=Date.now()+3000;
if(Date.now()>sendUntil||!cc||!cc.open)return;
var R=Math.round;function cp3(s){return[R(s.x),R(s.y),R(s.z),R(s.vx*10),R(s.vy*10),R(s.vz*10)]}
var ne=[],qi;for(qi=0;qi<EN.length&&ne.length<150;qi++){var qe=EN[qi];if(!qe.a)continue;if(Math.abs(qe.x-ship.x)>22000||Math.abs(qe.y-ship.y)>22000||Math.abs(qe.z-ship.z)>22000)continue;ne.push([R(qe.x),R(qe.y),R(qe.z),qe.t,R(qe.ph*10),R((qe.vx||0)*10),R((qe.vy||0)*10),R((qe.vz||0)*10)])}
cc.send({t:'w',id:me.id,s:score,h:hi,lv:level,lf:lives,st:state,tm:timer,p:[R(ship.x*10)/10,R(ship.y*10)/10,R(ship.z*10)/10,R(ship.bank*100)/100,0,0],o:ship.f.concat(ship.u).map(function(v){return R(v*1000)/1000}),e:ne,ls:LS.slice(0,40).map(cp3),es:ES.slice(0,30).map(cp3),sd:R(shield),iv:invul,al:alive,gl:gLand?gLand.n:'',bm:boom.slice(0,8).map(function(b){return[R(b.x),R(b.y),R(b.z),b.t]})})},100);
function cityLife(){var h=ship.ia;if(!gIn||gIn.n!='alien'||h>6e3)return;ctx.globalAlpha=Math.min(1,(6e3-h)/3e3);var g=CAM[1]-Math.max(3,h),S=400,X=Math.floor(ship.x/S),Z=Math.floor(ship.z/S),t=Date.now()/1e3,a,b,k,x,z,y,c,A,B,s,w,q,f,L=[];function P(x,z,ty,k,v){y=g;if(ty==3)y=g+(t*80+k*1e3)%1500;c=tc(x,y,z);if(c[2]>5)L.push([c,ty,k,v,x,z])}for(a=-8;a<=8;a++)for(b=-8;b<=8;b++){k=Math.abs(Math.sin((X+a)*12.9+(Z+b)*78.2)*43758)%1;x=(X+a+.5)*S;z=(Z+b+.5)*S;if(k>.6)P(x,z,0,k,150+(k-.6)*3e3);else if(k<.2)P(x,z,3,k,0);else{P(x-S/2+(t*60+k*S*9)%S,z-S/2,1,k,0);if(k>.4)P(x-S/2,z-S/2+S*.5+Math.sin(t+k*40)*30,2,k,0)}}L.sort(function(p,q){return q[0][2]-p[0][2]});L.forEach(function(l){c=l[0];k=l[2];A=sp2(c);if(A[0]<-80||A[0]>W+80)return;if(l[1]==0){B=sp2(tc(l[4],g+l[3],l[5]));w=A[2]*70;s=A[1]-B[1];f=Math.min(1,c[2]/3e3);ctx.fillStyle='hsl(215,12%,'+((5+k*9)*(1-f)+3|0)+'%)';ctx.fillRect(A[0]-w,B[1],w*2,s);for(q=1;q<9;q++){ctx.fillStyle=(q*7+k*99|0)%4?'#1a0d0a':'#ff5a1f';ctx.fillRect(A[0]-w*.6,B[1]+s*q/9,w*1.2,Math.max(.5,w*.07))}if(Math.sin(t*3+k*50)>0){ctx.fillStyle='#f22';ctx.fillRect(B[0]-w*.12,B[1]-w*.5,w*.24,w*.3)}}else if(l[1]==1){s=A[2]*14;ctx.fillStyle='#ffb040';ctx.fillRect(A[0]-s,A[1]-s*.3,s*2,s*.25);ctx.fillStyle='#f22';ctx.fillRect(A[0]+s,A[1]-s*.3,s*.6,s*.25)}else if(l[1]==2){s=A[2]*9;w=Math.sin(t*6+k*40)*s*.3;ctx.fillStyle='#5dff7a';ctx.fillRect(A[0]-s*.3,A[1]-s*2,s*.6,s*1.5);ctx.fillRect(A[0]-s*.3+w,A[1]-s*.5,s*.25,s*.5);ctx.fillRect(A[0]+s*.05-w,A[1]-s*.5,s*.25,s*.5);ctx.fillStyle='#fff';ctx.fillRect(A[0]-s*.2,A[1]-s*1.8,s*.1,s*.1);ctx.fillRect(A[0]+s*.1,A[1]-s*1.8,s*.1,s*.1)}else{s=A[2]*12;ctx.fillStyle='#5b6372';ctx.fillRect(A[0]-s*.4,A[1]-s*3,s*.8,s*3);ctx.fillStyle='#f42';ctx.fillRect(A[0]-s*.3,A[1],s*.6,s*(1+Math.sin(t*30)*.4))}})}
function pFog(){return;var i,q=0,t=Date.now()/1e3;if(gIn&&gIn.n!=='alien')q=1-gFade;else if(!gIn&&gFade>0&&gLastIn&&gLastIn.n!=='alien')q=Math.sin(gFade*3.1416);else if(!gIn&&!window._pf)PLN.forEach(function(p){if(p.n==='alien')return;var d=Math.hypot(ship.x-p.x,ship.y-p.y,ship.z-p.z),s=1-(d-p.r)/(p.r*.15);if(s>q)q=s});q=Math.max(0,Math.min(1,q));q=q*q*(3-2*q);if(q<.01)return;ctx.save();ctx.globalAlpha=q*.92;ctx.fillStyle='#07030f';ctx.fillRect(0,0,W,H);ctx[G]='lighter';for(i=0;i<9;i++){var x=W/2+Math.sin(t*.4+i*1.7)*W*.4,y=H*.4+Math.cos(t*.3+i*2.3)*H*.3,r=60+i%3*30,g=ctx.createRadialGradient(x,y,0,x,y,r),h=(i*40+t*30)%360;g.addColorStop(0,'hsla('+h+',100%,55%,.5)');g.addColorStop(1,'hsla('+h+',100%,50%,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}ctx.restore()}
function portalFx(){var a=Math.round((ship.x-SUNP[0]-1e11)/4.8e8),b=4-Math.round((ship.y-SUNP[1]-2e8)/3e8),i,j,d,m=1e18,t=Date.now()/1e3,q=window._pf||0;if(!gIn)for(i=a-2;i<=a+2;i++)for(j=b-2;j<=b+2;j++){if(i<-14||i>14||j<-4||j>4||(i+j+30)%3)continue;d=Math.hypot(ship.x-SUNP[0]-1e11-i*4.8e8,ship.y-SUNP[1]-(4-j)*3e8-2e8,ship.z-SUNP[2]+1e9);if(d<m)m=d}var f=Math.max(0,Math.min(1,1.2-m/3e7));f=f*f*(3-2*f);q=f>q?f:Math.max(0,q-.02);if(f>.97&&!gIn){var P=PLN[PLN.length-1];_en=[ship.x,ship.y,ship.z,ship.f.slice(),ship.u.slice()];ship.x=P.x;ship.y=P.y;ship.z=P.z-4e7;ship.f=[0,0,1];ship.u=[0,1,0];ship.ig=null;q=1}window._pf=q;if(q<.01)return;ctx.save();ctx.globalAlpha=q*.92;ctx.fillStyle='#07030f';ctx.fillRect(0,0,W,H);ctx[G]='lighter';for(i=0;i<9;i++){var x=W/2+Math.sin(t*.4+i*1.7)*W*.4,y=H*.4+Math.cos(t*.3+i*2.3)*H*.3,r=60+i%3*30,g=ctx.createRadialGradient(x,y,0,x,y,r),h=(i*40+t*30)%360;g.addColorStop(0,'hsla('+h+',90%,60%,.5)');g.addColorStop(1,'hsla('+h+',90%,40%,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}ctx.restore()}
function draw(){
if(state==='title'){draw2d();return}
if(watching()&&tgt){ship.x+=(tgt.x-ship.x)*.4;ship.y+=(tgt.y-ship.y)*.4;ship.z+=(tgt.z-ship.z)*.4;ship.f=ship.f.map(function(v,i){return v+(tgt.f[i]-v)*.4});ship.u=ship.u.map(function(v,i){return v+(tgt.u[i]-v)*.4});ortho(ship);ship.bank+=(tgt.bank-ship.bank)*.4}
ctx.setTransform(2,0,0,2,0,0);ctx.imageSmoothingEnabled=false;ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);
camSet();var tn=Date.now()/400,i;
if(!window.FARS){window.FARS=[];var _s2=424242;var sr=function(){_s2=(_s2*1664525+1013904223)%4294967296;return _s2/4294967296};var fc=['#fff','#9fd0ff','#ffd9a0','#ff9a7a','#c9a8ff','#8affc8','#fff1a0','#ff8ad8'];for(var fi=0;fi<3000;fi++){FARS.push({x:SUNP[0]+(sr()-.5)*1600000,y:SUNP[1]+(sr()-.5)*1600000,z:SUNP[2]+(sr()-.5)*1600000,c:fc[fi%8],R:40+sr()*160,ph:sr()*6.28})}for(var gi=0;gi<20;gi++){var gy=1-(gi+.5)/10,gr=Math.sqrt(1-gy*gy),gt=gi*2.39996,gd=1.5e11+(gi*7%20)*526000;var so={x:SUNP[0]+Math.cos(gt)*gr*gd,y:SUNP[1]+gy*gd,z:SUNP[2]+Math.sin(gt)*gr*gd,c:['#fff4c0','#ffe9a0','#ffd2a0','#fff8e0','#ffc890','#e8f0ff'][gi%6],R:2e8+(gi%3)*8e7,ph:gi*1.7,big:1,pl:[]},pk,pc=['150,170,200','200,150,110','110,160,120','210,190,140','130,120,180','190,110,100'];for(pk=0;pk<4+gi%4;pk++){var pod=16000+pk*11000+((gi*13+pk*7)%5)*2000;so.pl.push({od:pod,r:500+((gi+pk*3)%5)*450,ph:pk*1.9+gi,sp:.5/Math.sqrt(pod/1000)*.1,c:pc[(gi+pk)%6]})}FARS.push(so)}FARS.push({x:SUNP[0]+1e11,y:SUNP[1],z:SUNP[2],c:'#ff3df0',R:3e9,ph:0,big:1,ms:1,pl:[]})}
FARS.forEach(function(f0){var LL=1600000,f=f0.big?{x:f0.x,y:f0.y,z:f0.z,c:f0.c,R:f0.R,ph:f0.ph,big:1,ms:f0.ms}:{x:ship.x+((f0.x-ship.x+LL*1.5)%LL)-LL/2,y:ship.y+((f0.y-ship.y+LL*1.5)%LL)-LL/2,z:ship.z+((f0.z-ship.z+LL*1.5)%LL)-LL/2,c:f0.c,R:f0.R,ph:f0.ph,big:f0.big};var c=tc(f.x,f.y,f.z);if(c[2]<6||f.big&&gIn&&gIn.n=='alien')return;var A=sp2(c);if(!f.big||!f.ms&&(A[0]<-40||A[0]>W+40||A[1]<-40||A[1]>H+40))return;var r=Math.min(f.big?420:2.4,Math.max(.7,f.R*FF2/c[2])),tw=.65+.35*Math.sin(tn+f.ph);ctx.globalAlpha=tw*Math.min(1,c[2]/80);if(f.ms){window._bz=c[2];window._bd=[A[0],A[1],Math.max(4,Math.min(f.R*A[2],3000))];return}if(f.big){var DR=function(){var R=Math.max(.8,Math.min(f.R*A[2]*2.2,4000)),g,gl;ctx.globalAlpha=1;ctx[G]='lighter';
g=ctx.createRadialGradient(A[0],A[1],R*.5,A[0],A[1],R*9);g.addColorStop(0,'#fffceb');g.addColorStop(.15,'#ffebaacc');g.addColorStop(.4,'#ffb45059');g.addColorStop(1,'#ff781e00');ctx.fillStyle=g;ctx.fillRect(A[0]-R*9,A[1]-R*9,R*18,R*18);
gl=ctx.createLinearGradient(A[0]-R*8,A[1],A[0]+R*8,A[1]);gl.addColorStop(0,'#fff0c800');gl.addColorStop(.5,'#fffff5b3');gl.addColorStop(1,'#fff0c800');ctx.fillStyle=gl;ctx.fillRect(A[0]-R*8,A[1]-Math.max(.6,R*.03),R*16,Math.max(1.2,R*.06));
gl=ctx.createLinearGradient(A[0],A[1]-R*6,A[0],A[1]+R*6);gl.addColorStop(0,'#fff0c800');gl.addColorStop(.5,'#fffff573');gl.addColorStop(1,'#fff0c800');ctx.fillStyle=gl;ctx.fillRect(A[0]-Math.max(.5,R*.02),A[1]-R*6,Math.max(1,R*.04),R*12);
g=ctx.createRadialGradient(A[0],A[1],0,A[0],A[1],R*1.25);g.addColorStop(0,'#fff');g.addColorStop(.5,'#fffffa');g.addColorStop(.72,'#fff8c8f7');g.addColorStop(.88,'#ffd778b3');g.addColorStop(1,'#ffaa3c00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(A[0],A[1],R*1.25,0,6.283);ctx.fill();
ctx[G]=SO;ctx.globalAlpha=1};c[2]<window._bz?(window._ds=window._ds||[]).push(DR):DR();return}
});ctx.globalAlpha=1;
function bhH(){var w=window,b=w._bd,z=w._bz,o=(p,R)=>{var c=tc(p.x,p.y,p.z);if(c[2]<6||c[2]>=z)return;c=sp2(c);return Math.hypot(c[0]-b[0],c[1]-b[1])<R*c[2]+b[2]*4};return b&&(PLN.some(p=>o(p,p.r))||o({x:SUNP[0],y:SUNP[1],z:SUNP[2]},SUNR*6)||FARS.some(f=>f.big&&!f.ms&&o(f,f.R*9)))}
window.gasF=function(){var a,b,c,w,k,u;for(a=-14;a<15;a++)for(b=-4;b<5;b++){if((a+b+30)%2)continue;c=tc(SUNP[0]+1e11+a*9e8,SUNP[1]+(4-b)*6e8+2e8,SUNP[2]-1e9);if(c[2]<20)continue;c=sp2(c);w=Math.max(4,Math.min(160,c[2]*5e8));u=w*2;ctx.save();ctx[G]=LT;for(k=0;k<3;k++){var tm=Date.now()/900,px=c[0]+Math.sin(tm+a+k*2)*u*.35,py=c[1]+Math.cos(tm*.8+b+k*3)*u*.3,gr=ctx.createRadialGradient(px,py,0,px,py,u);gr.addColorStop(0,'hsla('+(a*25+k*90+tm*40)%360+',90%,62%,.5)');gr.addColorStop(.5,'hsla('+(a*25+k*90+60+tm*40)%360+',90%,55%,.25)');gr.addColorStop(1,'#0000');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(px,py,u,0,6.283);ctx.fill()}ctx.restore();}};
(function(){var X=SUNP[0]+1e11,Y=SUNP[1],Z=SUNP[2],dx=ship.x-X,dz=ship.z-Z,i,j,k,P,T=1e6,D=3e5,tt,TT=[1e9,1e8,1e6],RR=[4e9,6e8,6e6];if(Math.hypot(dx,dz)>7e9||Math.abs(ship.y-Y)>3e9||bhH())return;function G(j){return tt==2&&((j%8)+8)%8<2}function q(a,b,c,d,o){P=[a,b,c,d].map(function(p){return tc(p[0],p[1],p[2])});var o2=[],m,u,v,t;for(m=0;m<4;m++){u=P[m];v=P[(m+1)%4];if(u[2]>=6)o2.push(u);if((u[2]>=6)!=(v[2]>=6)){t=(6-u[2])/(v[2]-u[2]);o2.push([u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t,6])}}if(o2.length<3)return;P=o2.map(sp2);ctx.fillStyle=o;ctx.beginPath();ctx.moveTo(P[0][0],P[0][1]);for(k=1;k<P.length;k++)ctx.lineTo(P[k][0],P[k][1]);ctx.fill();ctx.strokeStyle=o=='#1d2d5a'?'#82aaffb3':'#323a468c';ctx.lineWidth=1;ctx.stroke();var sh=Math.sin(Date.now()/600+(a[0]+a[2])/(T*2.5)),sg=Math.sin((a[0]*.7-a[2])/(T*1.7));if(sh>.55||sg>.8){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=sh>.55?(sh-.55)*.9:.25;ctx.fillStyle='#dff0ff';ctx.fill();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}}for(tt=0;tt<3;tt++){T=TT[tt];for(i=Math.floor((dx-RR[tt])/T);i<(dx+RR[tt])/T;i++)for(j=Math.floor((dz-RR[tt])/T);j<(dz+RR[tt])/T;j++){if(Math.hypot(i,j)*T>3e9)continue;var a=X+i*T,b=Z+j*T,e=a+T,f=b+T,y=G(j)?Y-D:Y;q([a,y,b],[e,y,b],[e,y,f],[a,y,f],G(j)?'#20242b':(i*7+j*13+tt)%11<1?'#b8913a':(i*5+j*3)%11<2?'#1d2d5a':(i+j*3)%7<1?'#8b9098':(i+j)%2?'#e2e4e8':'#cfd2d7');if(G(j)){if(!G(j-1))q([a,Y,b],[e,Y,b],[e,y,b],[a,y,b],'#2d323a');if(!G(j+1))q([a,Y,f],[e,Y,f],[e,y,f],[a,y,f],'#2d323a')}}}var sd,ci,cj,x0,y0,zz=Z+3e8;for(sd=-1;sd<2;sd+=2){for(ci=0;ci<4;ci++)for(cj=0;cj<3;cj++){x0=X+sd*(6e8+ci*3.5e8);y0=Y+2e8+cj*7e8;q([x0,y0,zz],[x0+sd*3.5e8,y0,zz],[x0+sd*3.5e8,y0+7e8,zz],[x0,y0+7e8,zz],'#1d2d5a')}q([X+sd*2e8,Y+5e8,zz],[X+sd*6e8,Y+5e8,zz],[X+sd*6e8,Y+6e8,zz],[X+sd*2e8,Y+6e8,zz],'#b8913a')}})();
(function(){if(gIn||gFade>.02)return;var t=Date.now()/1000;FARS.forEach(function(s){if(!s.pl)return;var dx=s.x-ship.x,dy=s.y-ship.y,dz=s.z-ship.z;if(dx*dx+dy*dy+dz*dz>9e10)return;var sc=tc(s.x,s.y,s.z);s.pl.forEach(function(p){var a=p.ph+t*p.sp,px=s.x+Math.cos(a)*p.od,pz=s.z+Math.sin(a)*p.od,py=s.y+Math.sin(a)*p.od*.12,c=tc(px,py,pz);if(c[2]<6)return;var A=sp2(c),R=Math.min(p.r*A[2],3000);if(R<.6||A[0]<-R||A[0]>W+R||A[1]<-R||A[1]>H+R)return;var lx=sc[0]-c[0],ly=-(sc[1]-c[1]),ll=Math.hypot(lx,ly)||1;lx/=ll;ly/=ll;ctx.globalAlpha=1;if(R<1.5){ctx.fillStyle='rgb('+p.c+')';ctx.fillRect(A[0]-.7,A[1]-.7,1.4,1.4);return}var g=ctx.createRadialGradient(A[0]+lx*R*.45,A[1]+ly*R*.45,R*.05,A[0],A[1],R*1.05);g.addColorStop(0,'rgb('+p.c+')');g.addColorStop(.55,'rgba('+p.c+',.85)');g.addColorStop(1,'#0a0a0f');ctx.fillStyle=g;ctx.beginPath();ctx.arc(A[0],A[1],R,0,6.283);ctx.fill()})});ctx.globalAlpha=1})();
(function(){if(gIn||gFade>.02)return;var ls=[];FARS.forEach(function(f0){if(!f0.big||f0.ms)return;var dx=f0.x-ship.x,dy=f0.y-ship.y,dz=f0.z-ship.z;ls.push([dx*dx+dy*dy+dz*dz,f0])});ls.sort((a,b)=>a[0]-b[0]);ls=ls.slice(0,3);ls.forEach(z=>{z[1].k='#ffd400'});var dS=function(p){return Math.hypot(p.x-ship.x,p.y-ship.y,p.z-ship.z)},be=null,bm=1e30;PLN.slice().sort((a,b)=>dS(a)-dS(b)).slice(0,3).forEach(function(p){p.k='#5ec8ff';ls.push([0,p])});ls.push([0,{x:SUNP[0]+1e11,y:SUNP[1],z:SUNP[2],k:'#000'}]);ls.push([0,{x:SUNP[0],y:SUNP[1],z:SUNP[2],k:'#ff9a2e'}]);EN.forEach(function(e){if(e.a&&dS(e)<bm){bm=dS(e);be=e}});if(be){be.k='#ff4d4d';ls.push([0,be])}ctx.save();ctx.globalAlpha=.85;ctx.fillStyle='#ffd400';for(var q=0;q<ls.length;q++){var f1=ls[q][1];ctx.fillStyle=f1.k;var c=tc(f1.x,f1.y,f1.z),an=Math.atan2(-c[1],c[0]),on=false;if(c[2]>4){var B=sp2(c);if(B[0]>10&&B[0]<W-10&&B[1]>10&&B[1]<H-10)on=true}if(on)continue;var ax=Math.max(8,Math.min(W-8,W/2+Math.cos(an)*100)),ay=Math.max(30,Math.min(H-26,H*CYP+Math.sin(an)*104));ctx.beginPath();ctx.moveTo(ax+Math.cos(an)*4,ay+Math.sin(an)*4);ctx.lineTo(ax+Math.cos(an+2.5)*3,ay+Math.sin(an+2.5)*3);ctx.lineTo(ax+Math.cos(an-2.5)*3,ay+Math.sin(an-2.5)*3);ctx.closePath();ctx.fill();if(f1.k==='#000'){ctx.strokeStyle='#8a909c';ctx.lineWidth=.7;ctx.stroke()}}ctx.restore()})();
STAR3.forEach(function(s,si9){if(si9>200)return;var zc=s[0]*CF[0]+s[1]*CF[1]+s[2]*CF[2];if(zc<.15)return;var xc=s[0]*CR[0]+s[1]*CR[1]+s[2]*CR[2],yc=s[0]*CU[0]+s[1]*CU[1]+s[2]*CU[2],X=W/2+xc/zc*FF2,Y=H*CYP-yc/zc*FF2;if(X<0||X>W||Y<0||Y>H)return;ctx.globalAlpha=.8;ctx.fillStyle=s[3];var sz=s[5];if(sz>1){ctx.shadowColor=s[3];ctx.shadowBlur=sz*3}ctx.fillRect(X-sz/2+.5,Y-sz/2+.5,sz,sz);ctx.shadowBlur=0;if(sz>2){ctx.globalAlpha=.5;ctx.fillRect(X-4,Y+.2,9,.6);ctx.fillRect(X+.2,Y-4,.6,9)}});ctx.globalAlpha=1;
ctx[G]=LT;FOG.forEach(function(f){var c=tc(f[0],f[1],f[2]);if(c[2]<30)return;var A=sp2(c),R=Math.min(f[3]*A[2]*1.7,420);if(R<6||A[0]<-R||A[0]>W+R||A[1]<-R||A[1]>H+R)return;var q='rgba('+f[4]+',',g=ctx.createRadialGradient(A[0],A[1],0,A[0],A[1],R);g.addColorStop(0,q+Math.min(1,f[5]*1.5)+')');g.addColorStop(.5,q+f[5]*.7+')');g.addColorStop(1,q+'0)');ctx.fillStyle=g;ctx.fillRect(A[0]-R,A[1]-R,R*2,R*2)});ctx[G]=SO;FOG.forEach(function(f,fi){var c=tc(f[0],f[1],f[2]);if(c[2]<30||c[2]>f[3]*1.2||fi<700)return;for(var k=0;k<7;k++){var u=Math.abs(Math.sin(fi*12.9+k*78.2)*43758.5)%1,v=Math.abs(Math.sin(fi*5.1+k*31.7)*9371.3)%1,w=Math.abs(Math.sin(fi*2.7+k*9.9)*5731.1)%1,r=tc(f[0]+(u-.5)*f[3],f[1]+(v-.5)*f[3]*.6,f[2]+(w-.5)*f[3]);if(r[2]<20)continue;var B=sp2(r),S=Math.max(1,Math.min(60,(f[3]*.02+30)*B[2]));if(B[0]<-S||B[0]>W+S||B[1]<-S||B[1]>H+S)continue;var Z=S*3,d=ctx.createRadialGradient(B[0],B[1],0,B[0],B[1],Z);var e=k%2?'6,4,3':'255,215,150';ctx[G]=k%2?SO:LT;d.addColorStop(0,'rgba('+e+',.55)');d.addColorStop(.6,'rgba('+e+',.2)');d.addColorStop(1,'rgba('+e+',0)');ctx.fillStyle=d;ctx.fillRect(B[0]-Z,B[1]-Z,Z*2,Z*2)}});ctx[G]='source-over';
(function(){var c=tc(SUNP[0],SUNP[1],SUNP[2]);if(c[2]>25&&!gIn&&gFade<.02){var A=sp2(c),R=Math.max(5,Math.min(SUNR*A[2],4000)),tt=0,fl=1,k,g;ctx[G]=LT;ctx.globalAlpha=Math.min(1,c[2]/90000);
g=ctx.createRadialGradient(A[0],A[1],R*.5,A[0],A[1],R*6);g.addColorStop(0,'#fffceb');g.addColorStop(.12,'#fff5c8');g.addColorStop(.35,'#ffcd6ecc');g.addColorStop(1,'#ff781e00');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
var gl=ctx.createLinearGradient(A[0]-R*10,A[1],A[0]+R*10,A[1]);gl.addColorStop(0,'#fff0c800');gl.addColorStop(.5,'#fffff5cc');gl.addColorStop(1,'#fff0c800');ctx.fillStyle=gl;ctx.fillRect(A[0]-R*10,A[1]-Math.max(.6,R*.03),R*20,Math.max(1.2,R*.06));
gl=ctx.createLinearGradient(A[0],A[1]-R*7,A[0],A[1]+R*7);gl.addColorStop(0,'#fff0c800');gl.addColorStop(.5,'#fffff58c');gl.addColorStop(1,'#fff0c800');ctx.fillStyle=gl;ctx.fillRect(A[0]-Math.max(.5,R*.02),A[1]-R*7,Math.max(1,R*.04),R*14);
ctx.lineCap='round';
g=ctx.createRadialGradient(A[0],A[1],0,A[0],A[1],R*1.25*fl);g.addColorStop(0,'#fff');g.addColorStop(.5,'#fffffa');g.addColorStop(.72,'#fff8c8f7');g.addColorStop(.88,'#ffd778b3');g.addColorStop(1,'#ffaa3c00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(A[0],A[1],R*1.25*fl,0,6.283);ctx.fill();ctx.globalAlpha=1;
ctx[G]=SO}})();
(function(){var sc=tc(SUNP[0],SUNP[1],SUNP[2]),tt=Date.now()/500;var ins9=gFade>.02&&gLastIn;gIn=null;
PLN.forEach(function(p){var c=tc(p.x,p.y,p.z),d=Math.hypot(c[0],c[1],c[2]);
if(d<p.r){gIn=p;return}if(ins9&&p!==gLastIn)return;if(d>p.r*6)return;
var ang=Math.asin(p.r/d),vx=c[0]/d,vy=c[1]/d,vz=c[2]/d;if(vz<Math.cos(Math.min(3.14,ang+.9)))return;
var e1=[vz,0,-vx],l1=Math.hypot(e1[0],e1[2]);if(l1<.01){e1=[0,-vz,vy];l1=Math.hypot(e1[1],e1[2])||1}e1=[e1[0]/l1,e1[1]/l1,e1[2]/l1];
var e2=[vy*e1[2]-vz*e1[1],vz*e1[0]-vx*e1[2],vx*e1[1]-vy*e1[0]],ca2=Math.cos(ang),sa2=Math.sin(ang);
function pj(x,y,z){var zz=Math.max(z,.02);return[Math.max(-6000,Math.min(6000,W/2+x/zz*FF2)),Math.max(-6000,Math.min(6000,H*CYP-y/zz*FF2))]}
var ap=pj(vx,vy,vz);ctx.beginPath();ctx.moveTo(ap[0],ap[1]);
for(var i2=0;i2<=56;i2++){var ph=i2/56*6.2832,cp2=Math.cos(ph),sp3=Math.sin(ph),q=pj(vx*ca2+(e1[0]*cp2+e2[0]*sp3)*sa2,vy*ca2+(e1[1]*cp2+e2[1]*sp3)*sa2,vz*ca2+(e1[2]*cp2+e2[2]*sp3)*sa2);ctx.lineTo(q[0],q[1])}
ctx.closePath();
var ls=[sc[0]-c[0],sc[1]-c[1],sc[2]-c[2]],ll=Math.hypot(ls[0],ls[1],ls[2])||1;ls=[ls[0]/ll,ls[1]/ll,ls[2]/ll];var lit=-(vx*ls[0]+vy*ls[1]+vz*ls[2]);
ctx.save();
if(ang<1.3){var Rr=FF2*Math.tan(ang),cx=vz>.05?W/2+vx/vz*FF2:W/2,cy=vz>.05?H*CYP-vy/vz*FF2:H/2,sl=Math.hypot(ls[0],ls[1])||1,gx=ls[0]/sl,gy=-ls[1]/sl,g=ctx.createLinearGradient(cx+gx*Rr,cy+gy*Rr,cx-gx*Rr,cy-gy*Rr);g.addColorStop(0,p.l);g.addColorStop(.45,p.c);g.addColorStop(1,p.d);ctx.fillStyle=g}else ctx.fillStyle=p.c;
if(ang>=1.3){ctx.beginPath();ctx.rect(-6e3,-6e3,12e3,12e3)}ctx.fill();ctx.clip();
if(p.bd){var bs=ang<1.0?Math.max(3,FF2*Math.tan(ang)*.16):26;for(var k=0;k<24;k++){ctx.fillStyle=k%2?'#6e3c1947':'#fff0d233';ctx.fillRect(0,H*CYP+(k-12)*bs+Math.sin(tt+k)*2,W,bs*.55)}}
if(ang<1.3){p.ent=null;p.hs=0}if(p.n==='earth'){if(ang<1.3&&gIn!=p)earthSphere([cx,cy],Rr)}else if(!(ang<1.3&&planetSphere(p,[cx,cy],Rr)))p.sp.forEach(function(s){var wx=p.x+s.d[0]*p.r,wy=p.y+s.d[1]*p.r,wz=p.z+s.d[2]*p.r;if((ship.x-wx)*s.d[0]+(ship.y-wy)*s.d[1]+(ship.z-wz)*s.d[2]<=0)return;var c2=tc(wx,wy,wz);if(c2[2]<3)return;var rr=FF2*s.s*p.r/c2[2];if(rr<.7)return;rr=Math.min(rr,2500);var A2=sp2(c2);ctx.globalAlpha=s.k?.5:.6;ctx.fillStyle=p.spc[s.k];ctx.beginPath();ctx.arc(A2[0],A2[1],rr,0,6.283);ctx.fill()});ctx.globalAlpha=1;
if(ang>=1.3&&gIn!==p){var PQ=pickPic(p);if(PQ)chuteView(p,PQ[0],PQ[1],PQ[2],Math.max(0,Math.min(1,(p.r*1.04-d)/(p.r*.04))));var PC2=PQ?1:(p.n==='earth'?earthFlat():(p.PT&&p.PT.C));if(!PC2){ctx.fillStyle='rgba(0,0,0,'+Math.max(0,Math.min(.88,.88-lit*1.2))+')';ctx.fillRect(-6000,-6000,12000,12000)}}
ctx.restore()})})();
(function(){var sc=tc(SUNP[0],SUNP[1],SUNP[2]),pv=[];PLN.forEach(function(p){var c=tc(p.x,p.y,p.z),m=Math.hypot(c[0],c[1],c[2]);if(!gIn&&gFade<.02&&c[2]>20&&m>p.r*6&&!PLN.some(function(q){var e=tc(q.x,q.y,q.z),f=Math.hypot(e[0],e[1],e[2]);return q!=p&&f<q.r*6&&f<m&&Math.hypot(c[0]/m-e[0]/f,c[1]/m-e[1]/f,c[2]/m-e[2]/f)<q.r/f}))pv.push([c,p])});pv.sort(function(a,b){return b[0][2]-a[0][2]});
pv.forEach(function(v){var c=v[0],p=v[1],A=sp2(c),R=Math.min(p.r*A[2],5000);if(R<.5||A[0]<-R*2.4||A[0]>W+R*2.4||A[1]<-R*2.4||A[1]>H+R*2.4)return;
var lx=sc[0]-c[0],ly=-(sc[1]-c[1]),ll=Math.hypot(lx,ly)||1;lx/=ll;ly/=ll;ctx.globalAlpha=1;
if(R<1.4){ctx.fillStyle=p.l;ctx.fillRect(A[0]-.7,A[1]-.7,1.4,1.4);return}
if(p.ring){ctx.strokeStyle='#e1c896b3';ctx.lineWidth=Math.max(1,R*.22);ctx.beginPath();ctx.ellipse(A[0],A[1],R*1.9,R*.5,-.28,0,6.283);ctx.stroke();ctx.strokeStyle='#96785080';ctx.lineWidth=Math.max(.6,R*.07);ctx.beginPath();ctx.ellipse(A[0],A[1],R*2.25,R*.6,-.28,0,6.283);ctx.stroke()}
var g=ctx.createRadialGradient(A[0]+lx*R*.4,A[1]+ly*R*.4,R*.05,A[0],A[1],R*1.05);g.addColorStop(0,p.l);g.addColorStop(.5,p.c);g.addColorStop(1,p.d);ctx.fillStyle=g;ctx.beginPath();ctx.arc(A[0],A[1],R,0,6.283);ctx.fill();
ctx.save();ctx.beginPath();ctx.arc(A[0],A[1],R,0,6.283);ctx.clip();
if(p.bd){for(var k=0;k<11;k++){ctx.fillStyle=k%2?'#783c1447':'#ffebc82e';ctx.fillRect(A[0]-R,A[1]-R+(k/10.5)*R*2,R*2,R*.13)}}
else if(p.n==='earth'&&R>2){earthSphere(A,R)}
else if(R>2&&p.n!=='earth'&&planetSphere(p,A,R)){}
else if(R>4){for(var k2=0;k2<14;k2++){var cx2=A[0]+Math.cos(k2*2.3+p.x)*R*.55,cy2=A[1]+Math.sin(k2*1.7+p.z)*R*.55,cr=R*(.1+.1*(k2%4)),c3=p.n==='ear'?(k2%2?'70,150,80':'255,255,255'):p.wat?'255,255,255':'50,38,30',a3=p.wat?.3:.35,g2=ctx.createRadialGradient(cx2,cy2,0,cx2,cy2,cr);g2.addColorStop(0,'rgba('+c3+','+a3+')');g2.addColorStop(1,'rgba('+c3+',0)');ctx.fillStyle=g2;ctx.fillRect(cx2-cr,cy2-cr,cr*2,cr*2)}}
var sh=ctx.createRadialGradient(A[0]+lx*R*.5,A[1]+ly*R*.5,R*.4,A[0]-lx*R*.2,A[1]-ly*R*.2,R*1.15);sh.addColorStop(0,'#0000');sh.addColorStop(.5,'#0002');sh.addColorStop(.8,'#000b');sh.addColorStop(1,'#000f');ctx.fillStyle=sh;ctx.fillRect(A[0]-R,A[1]-R,R*2,R*2);ctx.restore();
if(p.atm&&R>3){ctx[G]=LT;ctx.strokeStyle='rgba('+p.atm+',.7)';ctx.lineWidth=Math.max(.8,R*.12);ctx.beginPath();ctx.arc(A[0],A[1],R*1.02,Math.atan2(ly,lx)-1.3,Math.atan2(ly,lx)+1.3);ctx.stroke();ctx[G]=SO}
if(p.ring){ctx.strokeStyle='#e1c896bf';ctx.lineWidth=Math.max(1,R*.22);ctx.beginPath();ctx.ellipse(A[0],A[1],R*1.9,R*.5,-.28,.05,3.09);ctx.stroke()}
if(R>10&&p.r>=60){ctx.fillStyle='#c8e1ffb3';ctx.font='5px "Press Start 2P",monospace';ctx.textAlign='center';ctx.fillText(p.n.toUpperCase(),A[0],Math.min(H-28,A[1]+R*(p.ring?1.2:1.15)+5))}})})();
(function(){return;var p=null,pi;for(pi=0;pi<PLN.length;pi++)if(PLN[pi].n==='earth'){p=PLN[pi];break}if(!p)return;var e1x=p.x-ship.x,e1y=p.y-ship.y,e1z=p.z-ship.z,dl=Math.hypot(e1x,e1y,e1z)||1,kk=(p.r-dl)/p.r,ea=Math.max(0,Math.min(1,(kk+.19)/.29));ea=ea*ea*(3-2*ea);if(ea<.004)return;
var tE=Date.now()/1000,e2x=e1x/dl,e2y=e1y/dl,e2z=e1z/dl,dxc=e2x*CR[0]+e2y*CR[1]+e2z*CR[2],dyc=e2x*CU[0]+e2y*CU[1]+e2z*CU[2],dzc=e2x*CF[0]+e2y*CF[1]+e2z*CF[2],lnE=Math.hypot(dxc,dyc)||.0001,y0=Math.max(-4000,Math.min(4000,-dzc*FF2/lnE)),thE=Math.atan2(-dxc/lnE,-dyc/lnE),sxE=(ship.x*CR[0]+ship.y*CR[1]+ship.z*CR[2])*.05+tE*6,ci,cj,wv,xx,ii,skE,seaE;
ctx.save();ctx.translate(W/2,H*CYP);ctx.rotate(thE);ctx.globalAlpha=ea;skE=ctx.createLinearGradient(0,y0-700,0,y0);skE.addColorStop(0,'#04245f');skE.addColorStop(.55,'#2a72c8');skE.addColorStop(.88,'#8cc4ef');skE.addColorStop(1,'#e2f1ff');ctx.fillStyle=skE;ctx.fillRect(-900,y0-700,1800,701);ctx.restore();
var scE=tc(SUNP[0],SUNP[1],SUNP[2]);if(scE[2]>5){var sA=sp2(scE),sgE=ctx.createRadialGradient(sA[0],sA[1],0,sA[0],sA[1],110);sgE.addColorStop(0,'rgba(255,255,255,'+ea+')');sgE.addColorStop(.12,'rgba(255,252,225,'+ea*.8+')');sgE.addColorStop(.4,'rgba(255,240,190,'+ea*.25+')');sgE.addColorStop(1,'#ffe6aa00');ctx.globalAlpha=1;ctx.fillStyle=sgE;ctx.fillRect(sA[0]-110,sA[1]-110,220,220)}
ctx.save();ctx.translate(W/2,H*CYP);ctx.rotate(thE);
for(ci=0;ci<14;ci++){var dpt=.35+(ci%4)*.2,cxE=((ci*97-sxE*dpt*2)%(W+260)+(W+260))%(W+260)-(W+260)/2,cyE=y0-14-((ci*53)%100)*(.4+dpt*.5),cs2=(9+(ci%5)*4)*(.6+dpt*.8);for(cj=0;cj<5;cj++){var ox=(cj-2)*cs2*.7,oy=Math.sin(cj*1.9+ci)*cs2*.2,rr=cs2*(.55+((cj*7+ci)%5)/10);ctx.globalAlpha=ea*.55*dpt;ctx.fillStyle='#8aa3c4';ctx.beginPath();ctx.arc(cxE+ox+1.5,cyE+oy+rr*.35,rr,0,6.283);ctx.fill();ctx.globalAlpha=ea*(.5+dpt*.4);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(cxE+ox,cyE+oy,rr,0,6.283);ctx.fill()}}
ctx.globalAlpha=ea*.85;ctx.fillStyle='#55806a';ctx.beginPath();ctx.moveTo(-300,y0);for(xx=-300;xx<=300;xx+=8){var hh=Math.max(0,Math.sin((xx+sxE*.3)*.02)*.5+Math.sin((xx+sxE*.3)*.07)*.3+Math.sin((xx+sxE*.3)*.19)*.2-.05)*26;ctx.lineTo(xx,y0-hh)}ctx.lineTo(300,y0);ctx.closePath();ctx.fill();
seaE=ctx.createLinearGradient(0,y0,0,y0+420);seaE.addColorStop(0,'#7fb4d8');seaE.addColorStop(.12,'#2a79b8');seaE.addColorStop(1,'#0a3470');ctx.globalAlpha=ea;ctx.fillStyle=seaE;ctx.fillRect(-900,y0,1800,900);
for(wv=0;wv<50;wv++){var pyE=y0+3+Math.pow(((wv*37)%100)/100,1.8)*220,wxE=(((wv*83+sxE*(1+(pyE-y0)*.01))%520)+520)%520-260,wlE=3+(pyE-y0)*.16;ctx.globalAlpha=ea*.3;ctx.fillStyle='#e8f6ff';ctx.fillRect(wxE,pyE,wlE,.9)}
var sb=Math.min(1,Math.max(0,(kk-.05)*2.2));if(sb>0){var gtop=y0+25+(1-sb)*520,sp9=[];for(xx=-300;xx<=300;xx+=6){var jn=Math.sin((xx+sxE)*.05)*10+Math.sin((xx+sxE)*.13)*6+Math.sin((xx+sxE)*.37)*3+((((xx*7919)%13)+13)%13-6)*.8;sp9.push([xx,gtop-jn*sb])}
ctx.globalAlpha=ea;ctx.fillStyle='#4a3a26';ctx.beginPath();ctx.moveTo(-300,y0+900);for(ii=0;ii<sp9.length;ii++)ctx.lineTo(sp9[ii][0],sp9[ii][1]);ctx.lineTo(300,y0+900);ctx.closePath();ctx.fill();
ctx.fillStyle='#3a7a2e';ctx.beginPath();ctx.moveTo(sp9[0][0],sp9[0][1]);for(ii=1;ii<sp9.length;ii++)ctx.lineTo(sp9[ii][0],sp9[ii][1]);for(ii=sp9.length-1;ii>=0;ii--)ctx.lineTo(sp9[ii][0],sp9[ii][1]+7+((ii*5)%7)*sb);ctx.closePath();ctx.fill();
ctx.fillStyle='#2a1f14';for(ii=2;ii<sp9.length-2;ii+=3){var rx=sp9[ii][0],ry=sp9[ii][1]+18+((ii*11)%23);ctx.beginPath();ctx.moveTo(rx-9,ry+10);ctx.lineTo(rx-2,ry-4);ctx.lineTo(rx+4,ry+1);ctx.lineTo(rx+10,ry+11);ctx.closePath();ctx.fill()}}
ctx.restore();ctx.globalAlpha=1})();
(function(){if(gIn){gLastIn=gIn;gFade=Math.min(1,gFade+.004)}else gFade=Math.max(0,gFade-.004);if(gFade<=0||!gLastIn){if(gLastIn)gLastIn.ent=null;return}var p=gLastIn,ddx=ship.x-p.x,ddy=ship.y-p.y,ddz=ship.z-p.z,k=Math.max(0,Math.min(1,(p.r-Math.hypot(ddx,ddy,ddz))/p.r)),dk=Math.max(.08,1-k*1.6),m=p.med.split(','),r0=m[0]*dk,g0=m[1]*dk,b0=m[2]*dk,gr=ctx.createLinearGradient(0,0,0,H);
gr.addColorStop(0,'rgb('+Math.min(255,r0*1.5|0)+','+Math.min(255,g0*1.5|0)+','+Math.min(255,b0*1.5|0)+')');gr.addColorStop(1,'rgb('+(r0*.55|0)+','+(g0*.55|0)+','+(b0*.55|0)+')');{var PD=p.n==='earth'?(window.EHI?window.EHI.d:window.ETX):((p.PT&&p.PT.D)||fbTex(p));if(PD){if(p.n==='earth'){if(window.EHI)chuteView(p,window.EHI.d,window.EHI.w,window.EHI.h,gFade);else chuteView(p,window.ETX,512,256,gFade)}else chuteView(p,PD,512,256,gFade)}else{ctx.globalAlpha=.97*gFade;ctx.fillStyle=gr;ctx.fillRect(0,0,W,H)}}ctx.globalAlpha=gFade;
if(false)(function(){var tt=Date.now()/1000,q,sx=ship.x*.0004+ship.y*.0003+ship.z*.0005;ctx.save();
for(q=0;q<10;q++){var cx=W/2+Math.sin(tt*.13+q*1.9+sx)*W*.55,cy=H*.5+Math.cos(tt*.11+q*2.3-sx)*H*.5,r=50+((q*37)%40)+Math.sin(tt*.3+q)*14,g=ctx.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,'#05050cbf');g.addColorStop(1,'#05050c00');ctx.globalAlpha=gFade*.8;ctx.fillStyle=g;ctx.fillRect(cx-r,cy-r,r*2,r*2)}
ctx.globalCompositeOperation='lighter';
for(q=0;q<16;q++){var cx2=W/2+Math.sin(tt*.21+q*1.3+sx*2)*W*.6,cy2=H*.5+Math.cos(tt*.17+q*1.7-sx)*H*.55,r2=26+((q*53)%34)+Math.sin(tt*.5+q*2)*9,hue=(q*23+tt*28+sx*90)%360,g2=ctx.createRadialGradient(cx2,cy2,0,cx2,cy2,r2);g2.addColorStop(0,'hsla('+hue+',100%,58%,.5)');g2.addColorStop(1,'hsla('+hue+',100%,50%,0)');ctx.globalAlpha=gFade*.55;ctx.fillStyle=g2;ctx.fillRect(cx2-r2,cy2-r2,r2*2,r2*2)}
ctx.restore()})();ctx.globalAlpha=gFade;
if(false){var tE=Date.now()/1000,sxE=ship.x*.03+ship.z*.02+tE*6,hz=H*.6,sk=ctx.createLinearGradient(0,0,0,hz);sk.addColorStop(0,'#06307a');sk.addColorStop(.45,'#2f78cf');sk.addColorStop(.85,'#8ec6f2');sk.addColorStop(1,'#d6ecfb');ctx.globalAlpha=gFade;ctx.fillStyle=sk;ctx.fillRect(0,0,W,hz+2);var hg=ctx.createLinearGradient(0,hz-26,0,hz+4);hg.addColorStop(0,'#fff0');hg.addColorStop(1,'#fff8');ctx.fillStyle=hg;ctx.fillRect(0,hz-26,W,30);
var scE=tc(SUNP[0],SUNP[1],SUNP[2]),sdx=Math.max(-1,Math.min(1,scE[0]/(Math.abs(scE[2])+1))),sunx=W*(.5+sdx*.4),sg=ctx.createRadialGradient(sunx,hz*.35,0,sunx,hz*.35,90);sg.addColorStop(0,'#fffff0d9');sg.addColorStop(.2,'#fffad259');sg.addColorStop(1,'#fff0c800');ctx.fillStyle=sg;ctx.fillRect(0,0,W,hz);
var ci,cj;for(ci=0;ci<18;ci++){var dpt=.35+(ci%4)*.22,cxE=((ci*97-sxE*dpt*2)%(W+160)+(W+160))%(W+160)-80,cyE=hz*(.1+((ci*53)%60)/100)+(ci%4)*6,cs2=(10+(ci%5)*5)*(.6+dpt*.8);for(cj=0;cj<6;cj++){var ox=(cj-2.5)*cs2*.7,oy=Math.sin(cj*1.9+ci)*cs2*.22,rr=cs2*(.55+((cj*7+ci)%5)/10);ctx.globalAlpha=gFade*.5*dpt;ctx.fillStyle='#8aa3c4';ctx.beginPath();ctx.arc(cxE+ox+1.5,cyE+oy+rr*.35,rr,0,6.283);ctx.fill();ctx.globalAlpha=gFade*(.55+dpt*.4);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(cxE+ox,cyE+oy,rr,0,6.283);ctx.fill()}}
ctx.globalAlpha=gFade;ctx.fillStyle='#1b5c9c';ctx.fillRect(0,hz,W,H-hz);var wv;for(wv=0;wv<40;wv++){var wy2=hz+4+((wv*29)%(H-hz-4)),wx2=((wv*71+sxE*2)%(W+40))-20,wl=6+(wy2-hz)*.12;ctx.globalAlpha=gFade*.25;ctx.fillStyle='#bfe6ff';ctx.fillRect(wx2,wy2,wl,.8)}ctx.globalAlpha=gFade}
if(p.n!=='alien'&&ship.ia<4e3){var du=(4e3-ship.ia)/4e3,dq;ctx.save();ctx.globalAlpha=du*.35;ctx.fillStyle='#b9a98a';for(dq=0;dq<14;dq++){ctx.beginPath();ctx.arc((dq*61+tn*30)%W,H-((dq*37+tn*20)%(H*.5)),10+dq%5*7+du*15,0,6.283);ctx.fill()}ctx.restore()}
if(p.wat&&(p.n!=='earth'||k>.6)){for(var q=0;q<26;q++){var bx=(q*83.7+Math.sin(tn*.6+q)*8)%W,by=H-((tn*14*(1+q%3)+q*47)%H);ctx.strokeStyle='#dcf5ff59';ctx.lineWidth=.6;ctx.beginPath();ctx.arc(bx,by,1+q%3,0,6.283);ctx.stroke()}ctx.fillStyle='#c8f0ff12';for(var q2=0;q2<5;q2++){ctx.fillRect((q2*53+tn*6)%W-20,0,10,H*(.5-k*.4))}}
else{for(var q3=0;q3<10;q3++){ctx.fillStyle=q3%2?'#fff1':'#0001';ctx.fillRect(0,((q3*29+tn*9*(1+q3%2))%H),W,6+q3%4*4)}}ctx.globalAlpha=1})();
ctx.globalAlpha=1;
var bhd=window._bd,bhx=bhH();window._bd=0;if(bhd&&!window._u2&&!bhx){ctx.globalAlpha=1;ctx[G]=SO;ctx.fillStyle='#000';ctx.beginPath();ctx.arc(bhd[0],bhd[1],bhd[2]*4,0,6.283);ctx.fill()}
var vis=[];EN.forEach(function(e,ix2){if(!e.a||window._u2)return;if(Math.abs(e.x-ship.x)>6e5||Math.abs(e.y-ship.y)>6e5||Math.abs(e.z-ship.z)>6e5)return;var c=tc(e.x,e.y,e.z);if(c[2]>4&&c[2]<6e5)vis.push([c,e,ix2])});vis.sort(function(a,b){return b[0][2]-a[0][2]});
vis.forEach(function(v){var e=v[1],c=v[0],Ad=sp2(c);var hs=Math.max(1.5,Math.min(14,Ad[2]*9)),hr=(Math.max(3,Math.min(60,Ad[2]*40+4)))*(1+.08*Math.sin(tn*.3+e.ph*9)),sd,gg,lx;ctx.save();ctx[G]='lighter';for(sd=-1;sd<2;sd+=2){lx=Ad[0]+sd*hs;gg=ctx.createRadialGradient(lx,Ad[1],0,lx,Ad[1],hr);gg.addColorStop(0,'#8fc0ff');gg.addColorStop(.12,'#7db3ff');gg.addColorStop(.35,'#9cc8ff66');gg.addColorStop(1,'#6aa0ff00');ctx.fillStyle=gg;ctx.fillRect(lx-hr,Ad[1]-hr,hr*2,hr*2)}ctx.restore();if(c[2]>1500)return;ctx.globalAlpha=Math.max(.25,Math.min(1,1.3-c[2]/4200))*Math.max(0,Math.min(1,(c[2]-4)/90));var tvx=e.vx||0,tvy=e.vy||0,tvz=e.vz||0;if(c[2]<650&&tvx*tvx+tvy*tvy+tvz*tvz>.04){var tb=tc(e.x-tvx*220,e.y-tvy*220,e.z-tvz*220);if(tb[2]>8){var ta=sp2(c),tb2=sp2(tb),sn,tw0=Math.max(.8,Math.min(3,ta[2]*2.4)),px0=-(tb2[1]-ta[1]),py0=tb2[0]-ta[0],pl0=Math.hypot(px0,py0)||1;px0/=pl0;py0/=pl0;ctx.save();ctx[G]='lighter';for(sn=0;sn<3;sn++){var f2=(sn+((Date.now()/800)%1))/3,wv=Math.sin(sn*1.7+Date.now()/450)*tw0*4*f2,qx=ta[0]+(tb2[0]-ta[0])*f2+px0*wv,qy=ta[1]+(tb2[1]-ta[1])*f2+py0*wv,rr=(1.5+f2*9)*Math.max(.8,tw0*1.3);ctx.globalAlpha=.22*(1-f2);ctx.fillStyle='#dcefff';ctx.beginPath();ctx.arc(qx,qy,rr,0,6.283);ctx.fill()}ctx.restore()}}drawTie(c,Math.sin(tn*.075+e.ph)*.5)});ctx.globalAlpha=1;for(var ok in OT){var o2=OT[ok],c2=tc(o2[0],o2[1],o2[2]);if(Date.now()-o2.t>1500)delete OT[ok];else{if(c2[2]>4&&!o2.s)drawTie(c2,o2[3]);(o2.l||[]).forEach(function(l){var u=tc(l[0],l[1],l[2]),v=tc(l[0]-l[3],l[1]-l[4],l[2]-l[5]);if(u[2]>4&&v[2]>4){u=sp2(u);v=sp2(v);ctx.strokeStyle='#f44';ctx.beginPath();ctx.moveTo(u[0],u[1]);ctx.lineTo(v[0],v[1]);ctx.stroke()}})}}
function drawTie(c,rl){var A=sp2(c),R=A[2]*3.5,s,k,g;if(R<.5)return;ctx.save();ctx.translate(A[0],A[1]);ctx.rotate(-rl);ctx.lineJoin='round';ctx.lineWidth=Math.max(.4,R*.06);for(s=-1;s<2;s+=2){ctx.fillStyle='#2e343d';ctx.strokeStyle='#a7b1bf';ctx.beginPath();for(k=0;k<6;k++){var a=k*1.0472+1.5708;ctx.lineTo(s*R*.9+Math.cos(a)*R*.42,Math.sin(a)*R*.8)}ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(s*R*.9,R*.8);ctx.lineTo(s*R*.9,-R*.8);ctx.moveTo(s*R*.55,R*.4);ctx.lineTo(s*R*1.25,-R*.4);ctx.stroke()}ctx.strokeStyle='#7d8795';ctx.lineWidth=Math.max(.6,R*.14);ctx.beginPath();ctx.moveTo(-R*.5,0);ctx.lineTo(R*.5,0);ctx.stroke();g=ctx.createRadialGradient(-R*.12,-R*.12,0,0,0,R*.4);g.addColorStop(0,'#c9d0da');g.addColorStop(1,'#59616d');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,R*.4,0,6.283);ctx.fill();ctx.fillStyle='#10161e';ctx.beginPath();ctx.arc(0,0,R*.2,0,6.283);ctx.fill();ctx.restore()}
function drawDart(c,rl){var A=sp2(c),R=A[2]*4.6,g;ctx.save();ctx.translate(A[0],A[1]);ctx.rotate(-rl);ctx.lineJoin='round';ctx.lineWidth=Math.max(.4,R*.035);g=ctx.createLinearGradient(-R*1.3,0,R*1.3,0);g.addColorStop(0,'#7d8794');g.addColorStop(.5,'#fafbfd');g.addColorStop(1,'#7d8794');ctx.fillStyle=g;ctx.strokeStyle='#4b535e';ctx.beginPath();ctx.moveTo(-R*1.3,R*.3);ctx.lineTo(-R*.25,R*.14);ctx.lineTo(R*.25,R*.14);ctx.lineTo(R*1.3,R*.3);ctx.lineTo(R*.5,R*.4);ctx.lineTo(-R*.5,R*.4);ctx.closePath();ctx.fill();ctx.stroke();g=ctx.createLinearGradient(0,R*.05,0,R*.32);g.addColorStop(0,'#bfe6ff');g.addColorStop(1,'#0b2038');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,R*.24,R*.18,R*.1,0,0,6.283);ctx.fill();ctx.stroke();ctx.fillStyle='#ff3030';ctx.fillRect(-R*1.27,R*.27,R*.06,R*.06);ctx.fillStyle='#30ff60';ctx.fillRect(R*1.21,R*.27,R*.06,R*.06);ctx[G]=LT;ctx.fillStyle='#ff9632d9';[-1,1].forEach(function(s){ctx.beginPath();ctx.arc(s*R*.35,R*.42,R*.16,0,6.283);ctx.fill()});ctx.restore()}
function shot(b,col,len,w){var a=tc(b.x,b.y,b.z),c2=tc(b.x-b.vx*len,b.y-b.vy*len,b.z-b.vz*len);if(a[2]<2)return;for(var hh=0;hh<9&&c2[2]<2;hh++){len/=2;c2=tc(b.x-b.vx*len,b.y-b.vy*len,b.z-b.vz*len)}if(c2[2]<2)return;var A=sp2(a),B=sp2(c2);if(len>100){var qx=B[0]-A[0],qy=B[1]-A[1],ql=Math.hypot(qx,qy);if(ql<4){if(ql<.01){qx=0;qy=1;ql=1}B=[A[0]+qx/ql*4,A[1]+qy/ql*4,B[2]]}}ctx.lineCap='round';ctx[G]=LT;ctx.shadowColor=col;ctx.shadowBlur=6;ln(A,B,col,Math.max(.8,w*1.6*A[2]));ctx.shadowBlur=0;ln(A,B,'#fff',Math.max(.3,w*.55*A[2]));ctx[G]=SO}
window._ds&&window._ds.forEach(q=>q());window._ds=0;
if(window._u2){ctx.globalAlpha=1;ctx.fillStyle='#000';ctx.beginPath();ctx.rect(0,0,W,H);bhd&&ctx.arc(bhd[0],bhd[1],Math.min(bhd[2]*4,26),0,6.283);ctx.fill('evenodd')}
ES.forEach(function(b){shot(b,'#4dff4d',9,1.1)});

LS.forEach(function(b){shot(b,'#ff3a30',3,2.4)});
(function(){var ag=Date.now()-(window.__bm||0);if(ag>260||state!=='play')return;var fa=Math.min(1,1.3-ag/260),rr=ship.f,rg=CR;ctx[G]=LT;ctx.lineCap='round';
[-1,1].forEach(function(sd){var bx=ship.x+rr[0]*8+rg[0]*sd*5-ship.u[0]*4,by=ship.y+rr[1]*8+rg[1]*sd*5-ship.u[1]*4,bz=ship.z+rr[2]*8+rg[2]*sd*5-ship.u[2]*4,pv=null,pd=0,dd=6,k;
for(k=0;k<40;k++){var c=tc(bx+rr[0]*dd,by+rr[1]*dd,bz+rr[2]*dd);if(c[2]<1){dd*=1.35;continue}var A=sp2(c);
if(pv){var near=Math.pow(Math.max(0,1-pd/22000),.6),al=fa*(.28+.72*near),wd=Math.max(.5,A[2]*2.6);ctx.globalAlpha=al;ctx.shadowColor='#ff2a1a';ctx.shadowBlur=12;ln(pv,A,'#ff281e99',wd*2.6);ctx.shadowBlur=0;ln(pv,A,'#ff3a30',wd*1.2);ln(pv,A,'#ffe0da',Math.max(.4,wd*.45))}
pv=A;pd=dd;dd*=1.35;if(dd>150000)break}
if(pv){var g=ctx.createRadialGradient(pv[0],pv[1],0,pv[0],pv[1],7);g.addColorStop(0,'rgba(255,255,255,'+fa+')');g.addColorStop(.3,'rgba(255,70,50,'+fa*.8+')');g.addColorStop(1,'#f000');ctx.globalAlpha=1;ctx.fillStyle=g;ctx.fillRect(pv[0]-7,pv[1]-7,14,14)}});
ctx.globalAlpha=1;ctx[G]=SO})();
try{drawDeb()}catch(de){ctx.restore()}
boom.forEach(function(b){var c=tc(b.x,b.y,b.z);if(c[2]<3)return;if(!b.mt)b.mt=b.t;try{xplode(b)}catch(xe){ctx.restore();dbg.textContent='B: '+xe.message;b.t=0}});
if(window._u2&&bhd&&window.gasF){ctx.save();ctx.beginPath();ctx.arc(bhd[0],bhd[1],Math.min(bhd[2]*4,26),0,6.283);ctx.clip();window.gasF();ctx.restore()}window.gasF&&!window._u2&&!(gIn&&gIn.n=='alien')&&gasF();
if(window._bh>0&&!window._u2){ctx.globalAlpha=window._u2?1:Math.min(1,window._bh*1.3);ctx.fillStyle='#000';ctx.beginPath();ctx.rect(0,0,W,H);window._u2&&bhd&&ctx.arc(bhd[0],bhd[1],bhd[2]*4,0,6.283);ctx.fill('evenodd');ctx.globalAlpha=1}
if(state==='play'||state==='next'){if(!(invul>0&&(invul/12|0)%2)){var sc=[0,-9+Math.sin(tn*1.6)*.3,30+(ship.ab|0)/3],rl=-ship.bank,co=Math.cos(rl),si=Math.sin(rl);ctx.globalAlpha=Math.max(0,1-(ship.ab|0)/300);drawDart(sc,rl);ctx.globalAlpha=1;
(gLand?[]:[[-3,2.2],[3,2.2],[-3,-2.2],[3,-2.2]]).forEach(function(e,ei){var x=e[0]*co-e[1]*si+sc[0],y=e[0]*si+e[1]*co+sc[1],X=W/2+x/29*FF2,Y=H*CYP-y/29*FF2,tm2=Date.now()/1000,k3;ctx.save();ctx[G]='lighter';for(k3=0;k3<6;k3++){var ph=((tm2*.9+k3/6+ei*.23)%1),px=X+(X-W/2)*.5*ph+Math.sin(tm2*3+k3*1.3+ei)*4*ph,py=Y+ph*140,r=2+ph*16,a=.15*(1-ph)*(1-ph*.3),g=ctx.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,'rgba(225,242,255,'+a+')');g.addColorStop(1,'#c8e6ff00');ctx.fillStyle=g;ctx.fillRect(px-r,py-r,r*2,r*2)}ctx.restore()})}}
cityLife();portalFx();warpFx();

var best=null,bd=1e12;EN.forEach(function(e){if(!e.a)return;var dx=e.x-ship.x,dy=e.y-ship.y,dz=e.z-ship.z,q=dx*dx+dy*dy+dz*dz;if(q<bd){bd=q;best=e}});
if(0){var c=tc(best.x,best.y,best.z),onS=false;if(c[2]>4){var B=sp2(c);if(B[0]>14&&B[0]<W-14&&B[1]>34&&B[1]<H-30){onS=true;ctx.strokeStyle=ORANGE;ctx.lineWidth=1;var rr=Math.max(9,B[2]*14);ctx.strokeRect(B[0]-rr,B[1]-rr,rr*2,rr*2)}}
if(!onS){var an=Math.atan2(-c[1],c[0]),ax=Math.max(10,Math.min(W-10,W/2+Math.cos(an)*92)),ay=Math.max(36,Math.min(H-32,H*CYP+Math.sin(an)*100));ctx.fillStyle=ORANGE;ctx.beginPath();ctx.moveTo(ax+Math.cos(an)*7,ay+Math.sin(an)*7);ctx.lineTo(ax+Math.cos(an+2.5)*6,ay+Math.sin(an+2.5)*6);ctx.lineTo(ax+Math.cos(an-2.5)*6,ay+Math.sin(an-2.5)*6);ctx.closePath();ctx.fill()}}
ctx.font='4px "Press Start 2P",monospace';ctx.textBaseline='top';
txt('SCORE',8,6,WHITE);txt(pad(score||0,5),8,18,ORANGE);
txt('HI-SCORE',W/2,6,WHITE,'center');txt(pad(hi,5),W/2,18,ORANGE,'center');
txt('LEVEL',W-8,6,WHITE,'right');txt(pad(level||1,2),W-8,18,SKY,'right');
txt(''+Math.max(0,lives),10,246,WHITE);
for(i=0;i<Math.max(0,lives-1);i++)ctx.drawImage(sPlayer,24+i*16,247,13,8);
txt('ENEMIES '+Math.max(0,alive),W-8,246,WHITE,'right');
var q=window._q||[0,0,0],m=Math.hypot(ship.x-q[0],ship.y-q[1],ship.z-q[2]);window._q=[ship.x,ship.y,ship.z];txt(m<.5?'BLOCKED':'MOVING FORWARD',W/2,H-14,m<.5?RED:SKY,'center');if(gIn){txt('INSIDE '+gIn.n.toUpperCase(),W/2,30,SKY,'center');txt('TO LAND '+Math.max(0,Math.round(ship.ia||1e9)).toString().replace(/\B(?=(\d{3})+(?!\d))/g,','),W/2,42,ORANGE,'center')}else if(gLand)txt('LANDED ON '+gLand.n.toUpperCase(),W/2,30,ORANGE,'center');
ctx.fillStyle='#fff3';ctx.fillRect(W/2-30,238,60,5);ctx.fillStyle=shield>50?'#4dff4d':shield>25?ORANGE:RED;ctx.fillRect(W/2-30,238,Math.max(0,shield)*.6,5);
if(state==='over'){txt('GAME OVER',W/2,120,RED,'center');txt('TAP OR FIRE',W/2,140,WHITE,'center');txt('TO PLAY AGAIN',W/2,152,WHITE,'center');}
if(state==='next')txt('WAVE CLEAR',W/2,130,SKY,'center');
}
var T0=0;
var CRAWL=['EPISODE 200','THE FOGYGLOW WARS','','A SOLAR SYSTEM,','WIDE OPEN.','200 FIGHTERS HUNT','YOU ACROSS THE STARS.','','LAND ON THE PLANETS.','DIVE THE OCEANS.','RIDE THE GAS GIANTS.','','FLY. FIGHT.','SURVIVE.'];
function drawTitle(){
var t=(Date.now()-T0)%46000,i;
STR.forEach(function(s){ctx.globalAlpha=.4+.6*Math.abs(Math.sin(t/400+s[3]));ctx.fillStyle=s[2];ctx.fillRect(s[0],s[1],1,1)});ctx.globalAlpha=1;
ctx.textBaseline='middle';
if(t<5000){var a=t<1000?t/1000:(t>4000?(5000-t)/1000:1);ctx.globalAlpha=Math.max(0,Math.min(1,a));txt('A LONG TIME AGO',W/2,110,'#4b9bff','center');txt('IN A GALAXY',W/2,128,'#4b9bff','center');txt('FAR, FAR AWAY...',W/2,146,'#4b9bff','center');ctx.globalAlpha=1}
else if(t<11000){var p=(t-5000)/6000,sc=1.6-p*1.5,al=p>.8?(1-p)/.2:1;ctx.save();ctx.globalAlpha=Math.max(0,al);ctx.translate(W/2,H*.45);ctx.scale(sc,sc);ctx.font='16px "Press Start 2P",monospace';ctx.fillStyle='#ffd400';ctx.textAlign='center';ctx.fillText('FOGYGLOW',0,0);ctx.restore();ctx.globalAlpha=1}
else{for(i=0;i<CRAWL.length;i++){var yy=270+i*20-(t-11000)*.016,s2=(yy-40)/230;if(s2<=.03||s2>1.15||!CRAWL[i])continue;var fs=9*s2;if(fs<2)continue;ctx.globalAlpha=Math.min(1,s2*2.5);ctx.font=fs+'px "Press Start 2P",monospace';ctx.fillStyle='#ffd400';ctx.textAlign='center';ctx.fillText(CRAWL[i],W/2,40+230*s2*s2)}ctx.globalAlpha=1}
ctx.font='4px "Press Start 2P",monospace';ctx.textBaseline='top';
txt('TAP OR PRESS FIRE',W/2,236,ORANGE,'center');
}
function kd(e,v){var k=e.key,used=1;
if(k==='ArrowLeft'||k==='a'||k==='A')keys.l=v;else if(k==='ArrowRight'||k==='d'||k==='D')keys.r=v;
else if(k==='q'||k==='Q')keys.q=v;else if(k==='e'||k==='E')keys.e=v;else if(k==='ArrowUp'||k==='w'||k==='W')keys.u=v;else if(k==='ArrowDown'||k==='s'||k==='S')keys.d=v;else if(k===' '||k==='f'||k==='F'){if(v&&!keys.f)fireLatch=1;keys.f=v;}else if(k==='Shift')_wp=v;else if(v&&/^[zx]$/i.test(k)){th.value=+th.value+(/z/i.test(k)?5:-5);_th=+th.value}else used=0;
if(used){audio();e.preventDefault();}}
onkeydown=function(e){kd(e,1)};onkeyup=function(e){kd(e,0)};
(function(){var pd=pdot.parentNode,dot=pdot,sx=0,sy=0,t0=0,mv=0,act=0,tm=null;
function clr(){keys.l=keys.r=keys.u=keys.d=0}
function rel(e){var r=pd.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
pd.addEventListener('pointerdown',function(e){e.preventDefault();audio();try{pd.setPointerCapture(e.pointerId)}catch(x){}act=1;mv=0;t0=Date.now();var p=rel(e);sx=p[0];sy=p[1];dot.style.display='none';dot.style.left=sx+'px';dot.style.top=sy+'px';clearTimeout(tm);tm=setTimeout(function(){if(act&&!mv)keys.f=1},300)});
pd.addEventListener('pointermove',function(e){if(!act)return;e.preventDefault();var p=rel(e),dx=p[0]-sx,dy=p[1]-sy,d=Math.hypot(dx,dy);dot.style.left=p[0]+'px';dot.style.top=p[1]+'px';
if(d>10){mv=1;keys.f=0;clearTimeout(tm)}
keys.l=dx<-10&&Math.abs(dx)>=Math.abs(dy)*.5?1:0;keys.r=dx>10&&Math.abs(dx)>=Math.abs(dy)*.5?1:0;keys.u=dy<-10&&Math.abs(dy)>=Math.abs(dx)*.5?1:0;keys.d=dy>10&&Math.abs(dy)>=Math.abs(dx)*.5?1:0});
function end(e){if(!act)return;act=0;clearTimeout(tm);dot.style.display='none';clr();if(!mv&&Date.now()-t0<300)fireLatch=1;keys.f=0}
pd.addEventListener('pointerup',end);pd.addEventListener('pointercancel',end);pd.addEventListener('contextmenu',function(e){e.preventDefault()});
})();
cv.addEventListener('pointerdown',function(e){audio();cv.focus();if(state==='title'||state==='over')fireLatch=1;});
['pointerdown','pointermove','pointerup','pointercancel'].forEach(function(n){document.addEventListener(n,function(e){if(!e.isTrusted||e.target.closest('#wbt')||e.target.closest('#wbt2')||e.target.closest('#pad'))return;e.preventDefault();pdot.parentNode.dispatchEvent(new PointerEvent(n,{clientX:e.clientX,clientY:e.clientY,pointerId:e.pointerId,bubbles:true,cancelable:true}))})});
var COLS2=["#ff7a1a","#87ceeb","#fff","#ff4da6","#ffd400","#7CFC00","#b266ff","#ff4d4d"];
var me={id:Math.random().toString(36).slice(2,8),c:COLS2[Math.random()*COLS2.length|0]};
var OT={},ppl={},cc=null,rxAt=0,fid=null,fidT=0,was=false,sendUntil=0,msgN=0,stBox=stars;
function isPlaying(){return mineP&&(state==='play'||state==='dying'||state==='next')}
function watching(){return !isPlaying()&&rxAt&&Date.now()-rxAt<2500}
function hs(s,m){var a=m;for(var i=0;i<s.length;i++)a=(a*31+s.charCodeAt(i))%100003;return a}
function okc(c){return typeof c==='string'&&/^#[0-9a-fA-F]{3,6}$/.test(c)?c:'#fff'}
var stSig='';function drawStars(){var sg=Object.keys(ppl).sort().map(function(k){return k+ppl[k].c}).join(',')+'|'+window.innerWidth+'x'+window.innerHeight;if(sg===stSig)return;stSig=sg;drawStars0()}
function drawStars0(){var ids=Object.keys(ppl),h='',vw=window.innerWidth,vh=window.innerHeight;
ids.slice(0,80).forEach(function(k,i){var s=14+hs(k,5)%12,x=(hs(k,3)%1000)/1000*(vw-s),y=(hs(k,7)%1000)/1000*(vh-s);
h+='<span style="color:'+okc(ppl[k].c)+';font-size:'+s+'px;left:'+Math.round(x)+'px;top:'+Math.round(y)+'px;--dx:'+Math.round(((hs(k,11)%1000)/1000-.5)*vw*.9)+'px;--dy:'+Math.round(((hs(k,13)%1000)/1000-.5)*vh*.9)+'px;--du:'+(45+hs(k,17)%50)+'s;animation-delay:'+((i%10)/6)+'s,-'+(hs(k,19)%40)+'s">&#9733;</span>'});
stBox.innerHTML=h}
ppl[me.id]={c:me.c,s:Date.now()};drawStars();window.addEventListener('resize',drawStars);
function resetLocal(){mineP=0;state='title';T0=0;shields=[];inv=[];ebul=[];boom=[];pbul=null;ufo=null;score=0;level=1;lives=3;alive=0;pl={x:105,dead:0};timer=0}
function enc(a){var s='',i;for(i=0;i<a.length;i++)s+=a[i]?'1':'0';return s}
function onMsg(d){
if(d.t==='h'){ppl[d.id.slice(0,8)]={c:okc(d.c),s:Date.now()};drawStars();return}
if(d.t=='k'){if(d.to==me.id&&isPlaying())dmg(12);return}
if(d.t==='w'&&Array.isArray(d.e)&&Array.isArray(d.p)&&d.p.length>=6){var id2=String(d.id).slice(0,8);if(id2==me.id)return;if(isPlaying()){d.st=='dying'&&!(OT[id2]||0).s&&(boom.push({x:d.p[0],y:d.p[1],z:d.p[2],t:48,mt:48}),mkDeb(d.p[0],d.p[1],d.p[2],0,0,0));OT[id2]=d.p;d.p.t=Date.now();d.p.l=d.ls;d.p.s=d.st=='dying';return}if(fid&&fid!==id2&&Date.now()-fidT<3000)return;fid=id2;fidT=Date.now();rxAt=Date.now();was=true;applyW(d);return}
}
var BR=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081'],bi=0,TOP='fogyglow/invaders9/live',mc=null;
function mqttStart(){var c;try{c=mqtt.connect(BR[bi%BR.length],{reconnectPeriod:0,connectTimeout:6000,clientId:'fi'+me.id+Math.random().toString(16).slice(2,6)})}catch(x){bi++;setTimeout(mqttStart,1500);return}
mc=c;
c.on('connect',function(){c.subscribe(TOP,function(){cc={open:true,send:function(m){try{c.publish(TOP,JSON.stringify(m))}catch(x){}}}})});
c.on('message',function(t,b){var d;try{d=JSON.parse(b.toString())}catch(x){return}if(!d||typeof d.id!=='string'||d.id===me.id)return;onMsg(d)});
var dead=function(){if(mc!==c)return;mc=null;cc=null;try{c.end(true)}catch(x){}bi++;setTimeout(mqttStart,1500)};
c.on('close',dead);c.on('error',dead);c.on('offline',dead)}
if(window.mqtt){mqttStart()}
setInterval(function(){var n=Date.now(),ch=0;Object.keys(ppl).forEach(function(k){if(k!==me.id&&n-ppl[k].s>8000){delete ppl[k];ch=1}});ppl[me.id].s=n;if(ch)drawStars();if(cc&&cc.open)cc.send({t:'h',id:me.id,c:me.c})},2500);
setInterval(function(){
if(isPlaying())sendUntil=Date.now()+3000;
},66);
var last=0,acc=0;
function loop(t){requestAnimationFrame(loop);if(!last)last=t;acc+=Math.min(100,t-last);last=t;
var w=watching();if(w&&fireLatch){rxAt=was=fireLatch=0;newGame();w=0}
if(w){fireLatch=0}else if(was&&!isPlaying()){was=false;rxAt=0;resetLocal()}
while(acc>=16.667){if(w){plnTick();EN.forEach(function(e){e.x+=e.vx||0;e.y+=e.vy||0;e.z+=e.vz||0});LS.forEach(function(b){b.x+=b.vx;b.y+=b.vy;b.z+=b.vz});ES.forEach(function(b){b.x+=b.vx;b.y+=b.vy;b.z+=b.vz})}if(!w){try{update()}catch(er){try{dbg.textContent=er.stack;ES=[];LS=[];boom=[];if(!isFinite(ship.x+ship.y+ship.z)){ship={x:0,y:0,z:0,f:[0,0,1],u:[0,1,0],bank:0}}invul=120}catch(e3){}}}acc-=16.667;}try{draw()}catch(er2){ctx.globalAlpha=1;dbg.textContent=er2.stack}}
shields=[];inv=[];ebul=[];boom=[];score=0;level=1;lives=3;alive=0;pl={x:105,dead:0};timer=0;
requestAnimationFrame(loop);
})();
</script><script src=https://cdn.jsdelivr.net/gh/gesbc/fogy-space@72b566800bbfe756b7872381778148e679cb43e9/c.js></script>
<script>
(function(){var d=dbg,src=gsrc.textContent;
try{(0,eval)(src)}catch(e){var msg=String(e&&e.message),ls=src.split('\n'),n,at=0;

d.textContent=e.stack}})();
</script></body></html>
