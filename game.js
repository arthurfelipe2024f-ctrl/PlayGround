

const canvas=document.getElementById('game'), ctx=canvas.getContext('2d');
const mapCanvas=document.getElementById('map'), mctx=mapCanvas.getContext('2d');
let W=0,H=0,DPR=1,started=false,phoneOpen=false;
const world={w:3000,h:3000};
const player={x:1500,y:1580,a:-Math.PI/2,r:12,speed:0,health:100,armor:62,cash:12450,inCar:false};
const camera={x:player.x,y:player.y};
let keys={},touchX=0,touchY=0,time=21*60+47,day=1;
function resize(){DPR=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;canvas.width=W*DPR;canvas.height=H*DPR;canvas.style.width=W+'px';canvas.style.height=H+'px';ctx.setTransform(DPR,0,0,DPR,0,0)}
addEventListener('resize',resize);resize();
const roads=[];for(let x=180;x<3000;x+=300)roads.push({x,y:0,w:58,h:3000,v:true});for(let y=180;y<3000;y+=300)roads.push({x:0,y,w:3000,h:58,v:false});
const buildings=[];function building(x,y,w,h,t='building',color=null){buildings.push({x,y,w,h,t,color})}
for(let bx=180;bx<1440;bx+=300)for(let by=180;by<1440;by+=300){let cx=bx+55+(bx*by%70),cy=by+58+(bx%90),ww=150+(bx%3)*18,hh=130+(by%4)*15;building(cx,cy,ww,hh,bx<900&&by<900?'tower':'building',bx%2?'#4d6771':'#5a7477')}
for(let i=0;i<12;i++)building(100+i*105,1180+(i%3)*55,75,110,'hotel','#b4a493');
for(let i=0;i<8;i++)building(250+i*145,155+i*23,110,75,'shop','#b79b79');
for(let i=0;i<14;i++)building(1650+i*80,260+(i%5)*170,42,34,'house','#bba179');
for(let i=0;i<15;i++)building(2050+(i%5)*190,1700+(Math.floor(i/5))*240,120,90,i%3?'factory':'barn','#787b6b');
for(let i=0;i<10;i++)building(700+(i%4)*145,2050+(Math.floor(i/4))*170,95,70,'house','#9b856a');
const vehicles=[];function makeVehicle(x,y,a=0,color='#dc3b55',type='car'){vehicles.push({x,y,a,color,type,speed:0,occupied:false})}
[[1510,1538,0],[1770,480,.8],[1120,880,1.6],[620,1210,0],[2340,980,1],[900,2180,2],[1920,2020,0],[1330,330,1.5],[2600,1500,1],[1500,2600,0],[460,1660,.4],[2440,2500,2]].forEach((v,i)=>makeVehicle(v[0],v[1],v[2],['#dc3b55','#e9b84b','#58a8a8','#cbd0c8','#243746'][i%5],i%4?'car':'suv'));
const npcs=[];function npc(x,y,c='#e1ad83'){npcs.push({x,y,a:Math.random()*6.28,c,tx:x+Math.random()*140-70,ty:y+Math.random()*140-70,speed:.45+Math.random()*.35,wander:Math.random()*100})}
for(let i=0;i<85;i++)npc(200+Math.random()*2600,200+Math.random()*2600,['#d99b72','#80644f','#e7c5a5','#b87355','#4b6b75'][i%5]);
const mission={x:2380,y:2110,done:false,title:'A Primeira Peça',desc:'Encontre Valeria no porto.'};
const regions=[{name:'VICE CITY',sub:['Baixa Coral','Centro de Vespra','Praia Brilho','Miamiém'],x0:0,y0:0,x1:1500,y1:1500},{name:'LEONIDA KEYS',sub:['Arquipélago Norte','Marina Azul','Ilha Marea'],x0:1500,y0:0,x1:3000,y1:1500},{name:'GRASSRIVERS',sub:['Pântano Sul','Mangue Negro','Trilha dos Jacarés'],x0:0,y0:1500,x1:1500,y1:3000},{name:'PORT GELLHORN',sub:['Zona Portuária','Rua das Ofertas','Praia Morta'],x0:1500,y0:1500,x1:3000,y1:3000}];
function regionAt(x,y){if(x<1500&&y<1500)return regions[0];if(x>=1500&&y<1500)return regions[1];if(x<1500)return regions[2];return regions[3]}
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key.toLowerCase()==='e')toggleVehicle();if(e.key.toLowerCase()==='p'||e.key==='Escape')togglePhone();if(e.key.toLowerCase()==='f')interactMission()});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
const joy=document.getElementById('joystick'),stick=document.getElementById('stick');let joyActive=false;
function joyMove(e){let r=joy.getBoundingClientRect(),p=e.touches?e.touches[0]:e,cx=r.left+r.width/2,cy=r.top+r.height/2,dx=p.clientX-cx,dy=p.clientY-cy,l=Math.hypot(dx,dy),m=r.width*.34;if(l>m){dx=dx/l*m;dy=dy/l*m}stick.style.transform=`translate(${dx}px,${dy}px)`;touchX=dx/m;touchY=dy/m}
joy.addEventListener('pointerdown',e=>{joyActive=true;joy.setPointerCapture(e.pointerId);joyMove(e)});joy.addEventListener('pointermove',e=>{if(joyActive)joyMove(e)});joy.addEventListener('pointerup',()=>{joyActive=false;touchX=touchY=0;stick.style.transform='' });
document.getElementById('touchAction').addEventListener('click',()=>{toggleVehicle();interactMission()});
function toggleVehicle(){if(!started||phoneOpen)return;let near=vehicles.find(v=>Math.hypot(v.x-player.x,v.y-player.y)<42&&!v.occupied);if(!player.inCar&&near){player.inCar=true;near.occupied=true;player.car=near;showToast('VEÍCULO ADQUIRIDO')}else if(player.inCar){let c=player.car;c.occupied=false;player.inCar=false;player.x=c.x+35;player.y=c.y+35;document.getElementById('vehiclePanel').classList.add('hidden');showToast('SAIU DO VEÍCULO')}}
function interactMission(){if(!started)return;let d=Math.hypot(player.x-mission.x,player.y-mission.y);if(d<90&&!mission.done){mission.done=true;player.cash+=2500;document.getElementById('cash').textContent='R$ '+player.cash.toLocaleString('pt-BR');mission.title='Negócios em Alta';mission.desc='Volte à avenida para ganhar mais liberdade.';mission.x=1500;mission.y=1580;showToast('MISSÃO CONCLUÍDA  •  + R$ 2.500')}}
function showToast(t){let el=document.getElementById('toast');el.textContent=t;el.classList.remove('hidden');clearTimeout(showToast.t);showToast.t=setTimeout(()=>el.classList.add('hidden'),2200)}
function togglePhone(){if(!started)return;phoneOpen=!phoneOpen;document.getElementById('phone').classList.toggle('hidden',!phoneOpen)}
document.getElementById('playBtn').addEventListener('click',()=>{started=true;document.getElementById('cinematic').style.transition='opacity .8s';document.getElementById('cinematic').style.opacity='0';setTimeout(()=>document.getElementById('cinematic').remove(),800);document.getElementById('hud').classList.remove('hidden');showToast('BEM-VINDO À VICE CITY')});
document.querySelectorAll('.app-grid button').forEach(b=>b.addEventListener('click',()=>showToast(b.dataset.app+' ABERTO')));

function inView(x,y,pad=100){return x>camera.x-W/2-pad&&x<camera.x+W/2+pad&&y>camera.y-H/2-pad&&y<camera.y+H/2+pad}

function update(dt){
  dt=Math.min(dt,.033); time+=(dt*8); if(time>=1440){time=0;day++}
  let inputX=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+touchX;
  let inputY=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0)+touchY;
  let len=Math.hypot(inputX,inputY);if(len>1){inputX/=len;inputY/=len}
  if(player.inCar){let c=player.car;if(Math.abs(inputY)>0)c.speed+=inputY*300*dt;else c.speed*=Math.pow(.985,dt*60);c.speed=Math.max(-180,Math.min(520,c.speed));if(Math.abs(c.speed)>8)c.a-=inputX*(c.speed>0?1:-1)*2.1*dt;c.x+=Math.cos(c.a)*c.speed*dt;c.y+=Math.sin(c.a)*c.speed*dt;c.x=Math.max(20,Math.min(world.w-20,c.x));c.y=Math.max(20,Math.min(world.h-20,c.y));player.x=c.x;player.y=c.y}else{
    let sprint=keys.shift?1.75:1;let spd=(keys.shift?230:150)*sprint;if(len){player.a=Math.atan2(inputY,inputX);player.x+=inputX*spd*dt;player.y+=inputY*spd*dt}
    player.x=Math.max(20,Math.min(world.w-20,player.x));player.y=Math.max(20,Math.min(world.h-20,player.y));
  }
  npcs.forEach(n=>{n.wander-=dt;if(n.wander<0){n.tx=n.x+(Math.random()*180-90);n.ty=n.y+(Math.random()*180-90);n.wander=2+Math.random()*4}let dx=n.tx-n.x,dy=n.ty-n.y,d=Math.hypot(dx,dy);if(d>4){n.a=Math.atan2(dy,dx);n.x+=dx/d*n.speed*dt*38;n.y+=dy/d*n.speed*dt*38}});
  vehicles.forEach(v=>{if(v!==player.car&&!v.occupied){v.a+=Math.sin(time*.02+v.x)*.0005;v.x+=Math.cos(v.a)*10*dt;v.y+=Math.sin(v.a)*10*dt;if(v.x<0||v.x>world.w||v.y<0||v.y>world.h)v.a+=Math.PI}});
  camera.x+=(player.x-camera.x)*.12;camera.y+=(player.y-camera.y)*.12;
  let near=vehicles.find(v=>Math.hypot(v.x-player.x,v.y-player.y)<42&&!v.occupied);let inter=document.getElementById('interaction');if(!player.inCar&&near){inter.classList.remove('hidden');inter.innerHTML='E <span>Entrar no veículo</span>'}else if(player.inCar){inter.classList.remove('hidden');inter.innerHTML='E <span>Sair do veículo</span>'}else inter.classList.add('hidden');
  if(player.inCar){document.getElementById('vehiclePanel').classList.remove('hidden');document.getElementById('speed').textContent=Math.round(Math.abs(player.car.speed)*.38)}
  let r=regionAt(player.x,player.y),dx=Math.floor((player.x/300)%5),dy=Math.floor((player.y/300)%5);document.getElementById('regionName').textContent=r.name;document.getElementById('districtName').textContent=r.sub[(dx+dy)%r.sub.length];
  let h=Math.floor(time/60)%24,m=Math.floor(time%60);document.getElementById('clock').textContent=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');
  let md=Math.hypot(player.x-mission.x,player.y-mission.y);document.getElementById('missionDistance').textContent=(md/1000).toFixed(1);
}

function sx(x){return x-camera.x+W/2}function sy(y){return y-camera.y+H/2}

function drawGround(){
  // ocean, islands and terrain
  ctx.fillStyle='#87a9a0';ctx.fillRect(0,0,W,H);
  ctx.save();ctx.translate(sx(0),sy(0));
  ctx.fillStyle='#d8cba8';ctx.fillRect(0,0,1500,1500); // main city land
  ctx.fillStyle='#62afbd';ctx.fillRect(1500,0,1500,1500);
  ctx.fillStyle='#7c9b65';ctx.fillRect(0,1500,1500,1500);
  ctx.fillStyle='#b78e63';ctx.fillRect(1500,1500,1500,1500);
  // coast gradients / region texture
  ctx.globalAlpha=.16;ctx.fillStyle='#263c36';for(let i=0;i<40;i++){let x=(i*191)%1500,y=(i*337)%1500;ctx.fillRect(x,y,180,14)}
  ctx.globalAlpha=.12;ctx.fillStyle='#184f61';for(let i=0;i<45;i++){let x=1500+(i*173)%1500,y=(i*229)%1500;ctx.beginPath();ctx.arc(x,y,35+(i%4)*18,0,7);ctx.fill()}
  ctx.globalAlpha=.22;ctx.fillStyle='#3f6537';for(let i=0;i<100;i++){let x=(i*137)%1500,y=1500+(i*283)%1500;ctx.fillRect(x,y,35+(i%5)*12,35+(i%3)*12)}
  // Keys islands
  ctx.globalAlpha=1;ctx.fillStyle='#d9cfaa';for(let i=0;i<14;i++){ctx.beginPath();ctx.ellipse(1650+i*80,260+(i%5)*170,90,48,0,0,7);ctx.fill()}
  // Ambrosia fields
  ctx.fillStyle='#b1a44e';for(let x=1650;x<2950;x+=170)for(let y=1700;y<2900;y+=180){ctx.fillRect(x,y,140,130);ctx.fillStyle='#a08e43';ctx.fillRect(x+8,y+8,124,8);ctx.fillStyle='#b1a44e'}
  ctx.restore();
}

function drawRoads(){ctx.save();ctx.translate(sx(0),sy(0));roads.forEach(r=>{if(!inView(r.x+r.w/2,r.y+r.h/2,500))return;ctx.fillStyle='#2d393c';ctx.fillRect(r.x,r.y,r.w,r.h);ctx.fillStyle='#7d8580';ctx.globalAlpha=.22;ctx.fillRect(r.x+r.w/2-1,r.y,2,r.h);ctx.fillRect(r.x,r.y+r.h/2-1,r.w,2);ctx.globalAlpha=1});ctx.restore()}

function drawBuildings(){
  ctx.save();ctx.translate(sx(0),sy(0));
  buildings.forEach(b=>{if(!inView(b.x+b.w/2,b.y+b.h/2,180))return;
    ctx.fillStyle='#111b20';ctx.fillRect(b.x+10,b.y+12,b.w,b.h); // shadow
    ctx.fillStyle=b.color||'#667783';ctx.fillRect(b.x,b.y,b.w,b.h);
    ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(b.x,b.y,b.w,7);ctx.fillRect(b.x,b.y,7,b.h);
    if(b.t==='tower'){
      ctx.fillStyle='#263843';ctx.fillRect(b.x+14,b.y+14,b.w-28,b.h-28);
      ctx.fillStyle='#77909a';for(let yy=b.y+24;yy<b.y+b.h-15;yy+=25)for(let xx=b.x+24;xx<b.x+b.w-15;xx+=23)ctx.fillRect(xx,yy,12,10);
      ctx.fillStyle='#c1b07e';ctx.fillRect(b.x+b.w*.42,b.y-8,b.w*.16,8);
    }else{
      ctx.fillStyle='#1f3338';for(let yy=b.y+16;yy<b.y+b.h-10;yy+=28)for(let xx=b.x+14;xx<b.x+b.w-10;xx+=26)ctx.fillRect(xx,yy,13,14);
    }
  });ctx.restore();
}

function drawDetails(){ctx.save();ctx.translate(sx(0),sy(0));
  for(let i=0;i<70;i++){let x=120+(i*163)%1380,y=100+(i*247)%1380;if(inView(x,y,30)){ctx.fillStyle='#315b3d';ctx.beginPath();ctx.arc(x,y,9+(i%3)*3,0,7);ctx.fill();ctx.fillStyle='#183729';ctx.fillRect(x-2,y+5,4,12)}}
  // animals in grass rivers
  for(let i=0;i<14;i++){let x=200+(i*281)%1300,y=1600+(i*173)%1250;if(inView(x,y,30)){ctx.fillStyle=i%4?'#4c6b35':'#78613e';ctx.beginPath();ctx.ellipse(x,y,18,7,i*.3,0,7);ctx.fill()}}
  // water ripples keys
  ctx.strokeStyle='#a7d3d5';ctx.globalAlpha=.35;for(let i=0;i<25;i++){let x=1500+(i*117)%1450,y=(i*211)%1400;if(inView(x,y,30)){ctx.beginPath();ctx.arc(x,y,10+(i%4)*7,0,7);ctx.stroke()}}ctx.globalAlpha=1;
  ctx.restore();
}

function drawVehicle(v){if(!inView(v.x,v.y,80)||v===player.car&&player.inCar)return;let X=sx(v.x),Y=sy(v.y);ctx.save();ctx.translate(X,Y);ctx.rotate(v.a);ctx.fillStyle='#10191ccc';ctx.fillRect(-14,-11,29,27);ctx.fillStyle=v.color;ctx.fillRect(-16,-10,32,20);ctx.fillStyle='#182d35';ctx.fillRect(-10,-8,12,16);ctx.fillStyle='#eddfbd';ctx.fillRect(12,-8,3,5);ctx.fillRect(12,3,3,5);ctx.restore()}

function drawNPC(n){if(!inView(n.x,n.y,30))return;let X=sx(n.x),Y=sy(n.y);ctx.fillStyle='#1118';ctx.beginPath();ctx.ellipse(X,Y+8,8,4,0,0,7);ctx.fill();ctx.fillStyle=n.c;ctx.beginPath();ctx.arc(X,Y-5,7,0,7);ctx.fill();ctx.fillStyle='#26343b';ctx.fillRect(X-5,Y+1,10,13)}

function drawPlayer(){let X=sx(player.x),Y=sy(player.y);if(player.inCar)return;ctx.save();ctx.translate(X,Y);ctx.rotate(player.a);ctx.fillStyle='#1119';ctx.beginPath();ctx.ellipse(0,10,13,6,0,0,7);ctx.fill();ctx.fillStyle='#d7b48d';ctx.beginPath();ctx.arc(0,-8,7,0,7);ctx.fill();ctx.fillStyle='#d8e6df';ctx.beginPath();ctx.moveTo(-9,-1);ctx.lineTo(9,-1);ctx.lineTo(11,11);ctx.lineTo(-11,11);ctx.closePath();ctx.fill();ctx.fillStyle='#1a2930';ctx.fillRect(-10,10,7,13);ctx.fillRect(3,10,7,13);ctx.restore()}

function drawMission(){if(mission.done&&mission.title==='Negócios em Alta'){}let X=sx(mission.x),Y=sy(mission.y);if(X<-100||X>W+100||Y<-100||Y>W+100)return;let pulse=12+Math.sin(performance.now*.005)*5;ctx.strokeStyle='#ffcc5a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(X,Y,pulse,0,7);ctx.stroke();ctx.fillStyle='#ff315e';ctx.beginPath();ctx.moveTo(X,Y-32);ctx.lineTo(X-10,Y-48);ctx.lineTo(X+10,Y-48);ctx.closePath();ctx.fill();ctx.fillStyle='#fff';ctx.font='800 14px Montserrat';ctx.textAlign='center';ctx.fillText('◆',X,Y-40)}

function drawMinimap(){let mw=mapCanvas.width,mh=mapCanvas.height,m=mscale=0.075;mctx.clearRect(0,0,mw,mh);mctx.save();mctx.translate(mw/2-camera.x*mscale,mh/2-camera.y*mscale);mctx.fillStyle='#71a7a0';mctx.fillRect(0,0,world.w*mscale,world.h*mscale);mctx.fillStyle='#b5c09a';mctx.fillRect(0,1500*mscale,1500*mscale,1500*mscale);mctx.fillStyle='#a6a06b';mctx.fillRect(1500*mscale,1500*mscale,1500*mscale,1500*mscale);mctx.fillStyle='#2e393d';roads.forEach(r=>mctx.fillRect(r.x*mscale,r.y*mscale,r.w*mscale,r.h*mscale));mctx.fillStyle='#ffd458';mctx.beginPath();mctx.arc(mission.x*mscale,mission.y*mscale,5,0,7);mctx.fill();mctx.fillStyle='#fff';mctx.beginPath();mctx.arc(player.x*mscale,player.y*mscale,4,0,7);mctx.fill();mctx.restore();}

function draw(){drawGround();drawRoads();drawDetails();drawBuildings();vehicles.forEach(drawVehicle);npcs.forEach(drawNPC);drawMission();drawPlayer();drawMinimap();
  // cinematic world tint
  let hr=(time/60)%24,night=hr<6||hr>18;if(night){ctx.fillStyle='rgba(22,40,66,'+(0.18+Math.abs(hr-12)/24*.18)+')';ctx.fillRect(0,0,W,H)}
}
let last=performance.now();function loop(now){let dt=(now-last)/1000;last=now;if(started&&!phoneOpen)update(dt);if(started)draw();else{drawGround();drawRoads();drawDetails();drawBuildings();drawMinimap()}requestAnimationFrame(loop)}requestAnimationFrame(loop);
