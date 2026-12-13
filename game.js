(() => {
'use strict';
const canvas=document.getElementById('game'),ctx=canvas.getContext('2d'),mini=document.getElementById('minimap'),mctx=mini.getContext('2d');
const W=3600,H=2700,TAU=Math.PI*2;let vw=innerWidth,vh=innerHeight,dpr=1,camera={x:1700,y:1320},last=0,play=false,gameTime=0,toastTimer=0,showMap=true;
const ui={region:document.getElementById('region-label'),clock:document.getElementById('clock'),title:document.getElementById('mission-title'),copy:document.getElementById('mission-copy'),count:document.getElementById('delivery-count'),fill:document.getElementById('progress-fill'),dist:document.getElementById('distance-label'),vehicle:document.getElementById('vehicle-label'),cash:document.getElementById('cash-label'),wanted:document.getElementById('wanted-label'),toast:document.getElementById('toast'),interact:document.getElementById('interaction'),map:document.getElementById('map-panel')};
function resize(){vw=innerWidth;vh=innerHeight;dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.floor(vw*dpr);canvas.height=Math.floor(vh*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}addEventListener('resize',resize);resize();
function rng(seed){return()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}}const rand=rng(92834),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const player={x:1710,y:1340,angle:0,speed:0,walk:0,inCar:null,health:100,cash:1250,wanted:0};const cars=[],buildings=[],trees=[],rocks=[],people=[],animals=[],collectibles=[];
const mission={stage:0,targets:[{x:2365,y:1250,label:'Farol de Coral'},{x:1180,y:1970,label:'Mercado da Marina'},{x:730,y:780,label:'Mirante da Mata'}]};
const regions=[{name:'PALM CITY · CENTRO',x:1100,y:600,w:1400,h:1200},{name:'ILHA DAS PALMEIRAS',x:250,y:150,w:900,h:1000},{name:'PÂNTANO AZUL',x:0,y:1700,w:1100,h:900},{name:'COSTA DOS CORAIS',x:2400,y:1200,w:1000,h:1200},{name:'COLINAS DO SOL',x:1600,y:150,w:1300,h:600}];
const roads=[{pts:[[380,390],[910,430],[1450,380],[2050,420],[2640,370],[3160,480]],w:42},{pts:[[270,910],[820,960],[1340,900],[1910,960],[2460,890],[3010,960]],w:38},{pts:[[300,1500],[900,1480],[1450,1540],[2050,1480],[2660,1530],[3200,1460]],w:43},{pts:[[600,2100],[1150,2010],[1710,2100],[2300,2020],[2900,2090],[3240,2010]],w:40},{pts:[[780,180],[820,650],[770,1080],[850,1500],[790,1950],[900,2440]],w:34},{pts:[[1430,180],[1400,600],[1450,1040],[1390,1480],[1480,1930],[1510,2440]],w:38},{pts:[[2120,170],[2070,620],[2150,1020],[2080,1490],[2160,1950],[2110,2450]],w:40},{pts:[[2750,220],[2690,660],[2780,1090],[2690,1510],[2790,1960],[2700,2440]],w:35},{pts:[[1080,1120],[1270,1070],[1510,1080],[1690,1150],[1880,1110],[2040,1060],[2240,1100],[2410,1200]],w:24},{pts:[[1050,1740],[1250,1700],[1480,1740],[1710,1690],[1940,1760],[2170,1700],[2410,1750]],w:22}];
function land(x,y){return x>120&&x<W-160&&y>95&&y<H-100&&!(x<570&&y>1850)&&!(x>3000&&y<420)}
function makeCar(x,y,a,moving=false,type='car'){return{x,y,angle:a,speed:0,moving,type,color:['#d86f55','#d8c99a','#56a4a0','#324d66','#d3e2d2','#bc8bce'][Math.floor(rand()*6)],parked:!moving,occupied:false}}
function createWorld(){for(let y=490;y<1860;y+=112)for(let x=970;x<2570;x+=118){let bx=x+(rand()-.5)*24,by=y+(rand()-.5)*22;if(roads.some(r=>r.pts.some(p=>Math.hypot(p[0]-bx,p[1]-by)<r.w+42))||rand()<.15)continue;buildings.push({x:bx,y:by,w:48+rand()*30,h:48+rand()*27,hue:rand(),height:.65+rand()*1.4,roof:rand()})}
for(let i=0;i<1450;i++){let x=160+rand()*(W-330),y=130+rand()*(H-270);if(!land(x,y))continue;let city=x>960&&x<2600&&y>470&&y<1880,roadNear=roads.some(r=>r.pts.some(p=>Math.hypot(p[0]-x,p[1]-y)<r.w+28));if(city||roadNear)continue;let kind=y>1840&&x<1150?'swamp':x>2400&&y>1150?'beach':y<740?'hill':'forest';if(rand()<(kind==='beach'?.32:.84))trees.push({x,y,r:kind==='swamp'?9+rand()*8:8+rand()*12,kind,variant:rand()});else rocks.push({x,y,r:5+rand()*11,kind})}
for(let i=0;i<135;i++){let x=280+rand()*2950,y=220+rand()*2230;if(land(x,y))trees.push({x,y,r:13+rand()*8,kind:'palm',variant:rand()})}
for(let i=0;i<37;i++){let r=roads[Math.floor(rand()*roads.length)],p=r.pts[Math.floor(rand()*(r.pts.length-1))],x=p[0]+(rand()-.5)*90,y=p[1]+(rand()-.5)*90;if(land(x,y))cars.push(makeCar(x,y,rand()*TAU))}cars.push(makeCar(1760,1390,-.08,false,'cabrio'),makeCar(2350,1900,0,false,'boat'),makeCar(3260,700,Math.PI/2,false,'plane'));
for(let i=0;i<55;i++){let x=400+rand()*2400,y=400+rand()*1800;if(land(x,y))people.push({x,y,angle:rand()*TAU,speed:12+rand()*9,color:['#e9a47f','#d3c8a4','#b0d7c1','#cf8c72','#d0d5da'][i%5],phase:rand()*TAU})}const types=['deer','flamingo','gator','dog','boar'];for(let i=0;i<42;i++){let type=types[i%types.length],x=rand()*W,y=rand()*H;if(land(x,y)&&(type!=='gator'||y>1650))animals.push({x,y,type,angle:rand()*TAU,speed:7+rand()*12,phase:rand()*TAU})}for(let i=0;i<14;i++){let x=420+rand()*2450,y=320+rand()*1980;if(land(x,y))collectibles.push({x,y,taken:false,phase:rand()*TAU})}}
createWorld();const keys=new Set();addEventListener('keydown',e=>{let k=e.key.toLowerCase();if(['w','a','s','d',' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();keys.add(k);if(k==='e'&&play)interact();if(k==='m')toggleMap()});addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
function toggleMap(){showMap=!showMap;ui.map.classList.toggle('collapsed',!showMap)}document.getElementById('map-toggle').onclick=toggleMap;document.getElementById('play-button').onclick=()=>{play=true;document.getElementById('start-screen').classList.add('hidden');notify('Sua aventura começa agora. Encontre um veículo ou siga o marcador.')};
function notify(text){ui.toast.querySelector('p').textContent=text;ui.toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>ui.toast.classList.remove('show'),2800)}
function interact(){if(player.inCar){player.inCar.occupied=false;player.inCar=null;player.speed=0;notify('Você saiu para explorar.');return}let nearest=null,nd=66;for(const c of cars){let d=dist(player,c);if(d<nd){nearest=c;nd=d}}if(nearest){player.inCar=nearest;nearest.occupied=true;nearest.moving=false;player.x=nearest.x;player.y=nearest.y;notify(nearest.type==='boat'?'Barco pronto — navegue pela costa!':nearest.type==='plane'?'Avião leve pronto para decolar!':'Boa viagem. Explore a ilha!');return}let a=animals.find(a=>dist(a,player)<48);if(a)notify(({deer:'Veado',flamingo:'Flamingo',gator:'Jacaré',dog:'Cão da praia',boar:'Queixada'})[a.type]+' selvagem — observe sem assustar.');else notify('Explore a ilha, procure veículos e siga o losango laranja.')}
function bindTouch(){document.querySelectorAll('[data-dir]').forEach(b=>{let k={up:'w',down:'s',left:'a',right:'d'}[b.dataset.dir],d=e=>{e.preventDefault();keys.add(k)},u=e=>{e.preventDefault();keys.delete(k)};b.addEventListener('pointerdown',d);b.addEventListener('pointerup',u);b.addEventListener('pointerleave',u);b.addEventListener('pointercancel',u)});let r=document.getElementById('mobile-run');r.onpointerdown=()=>keys.add('shift');r.onpointerup=()=>keys.delete('shift');document.getElementById('mobile-enter').onclick=interact}bindTouch();

function update(dt){
  if(!play)return;
  gameTime+=dt*0.018;
  let aimX=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0);
  let aimY=(keys.has('s')||keys.has('arrowdown')?1:0)-(keys.has('w')||keys.has('arrowup')?1:0);
  let moving=aimX!==0||aimY!==0;
  if(player.inCar){
    const car=player.inCar;
    let throttle=(keys.has('w')||keys.has('arrowup')?1:0)-(keys.has('s')||keys.has('arrowdown')?1:0);
    let turn=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0);
    let max=car.type==='boat'?185:car.type==='plane'?210:220;
    car.speed+=throttle*210*dt;car.speed*=Math.pow(.86,dt);
    car.speed=clamp(car.speed,-55,max);
    if(Math.abs(car.speed)>8&&turn)car.angle+=turn*Math.sign(car.speed)*1.65*dt;
    car.x+=Math.cos(car.angle)*car.speed*dt;car.y+=Math.sin(car.angle)*car.speed*dt;
    car.x=clamp(car.x,60,W-60);car.y=clamp(car.y,60,H-60);
    player.x=car.x;player.y=car.y;player.angle=car.angle;player.speed=car.speed;
  }else{
    if(moving){
      let len=Math.hypot(aimX,aimY);aimX/=len;aimY/=len;
      let running=keys.has('shift')?1.55:1;
      let speed=112*running;
      let nx=player.x+aimX*speed*dt,ny=player.y+aimY*speed*dt;
      if(land(nx,player.y))player.x=nx;if(land(player.x,ny))player.y=ny;
      player.angle=Math.atan2(aimY,aimX);player.walk+=dt*speed*.055;
    }
    player.speed=moving?(keys.has('shift')?174:112):0;
  }

  for(const c of cars){
    if(c.moving&&!c.occupied){
      c.speed+=(rand()-.5)*dt*10;c.speed=clamp(c.speed,35,78);c.x+=Math.cos(c.angle)*c.speed*dt;c.y+=Math.sin(c.angle)*c.speed*dt;
      if(!land(c.x,c.y)){c.angle+=Math.PI*.5+(rand()-.5)}
      c.x=clamp(c.x,80,W-80);c.y=clamp(c.y,80,H-80);
    }
  }
  for(const p of people){
    p.phase+=dt*p.speed*.018;p.angle+=Math.sin(p.phase)*dt*.25;p.x+=Math.cos(p.angle)*p.speed*dt;p.y+=Math.sin(p.angle)*p.speed*dt;
    if(!land(p.x,p.y)||rand()<.001)p.angle+=Math.PI*(.7+rand()*.6);
  }
  for(const a of animals){
    a.phase+=dt*a.speed*.015;a.angle+=Math.sin(a.phase)*dt*.32;a.x+=Math.cos(a.angle)*a.speed*dt;a.y+=Math.sin(a.angle)*a.speed*dt;
    if(!land(a.x,a.y)||rand()<.0015)a.angle+=Math.PI*(.65+rand()*.7);
  }
  for(const item of collectibles)if(!item.taken&&dist(item,player)<34){item.taken=true;player.cash+=75;notify('Pacote localizado · +$75')}

  const target=mission.targets[mission.stage];
  if(target&&dist(player,target)<82){
    mission.stage++;player.cash+=500;
    if(mission.stage>=mission.targets.length){mission.stage=0;notify('Rota concluída! Nova entrega disponível · +$500')}else notify(mission.targets[mission.stage].label+' · próximo destino')
  }

  let nearest=99999,nearc=null;for(const c of cars){let d=dist(player,c);if(d<nearest){nearest=d;nearc=c}}
  ui.interact.classList.toggle('show',player.inCar||(!player.inCar&&nearest<66));
  ui.interact.querySelector('span').textContent=player.inCar?'SAIR DO VEÍCULO':'ENTRAR NO VEÍCULO';

  camera.x+=(player.x-vw*.5*.0-camera.x)*Math.min(1,dt*4);
  camera.y+=(player.y-vh*.5*.0-camera.y)*Math.min(1,dt*4);
  let lookAhead=player.inCar?Math.sign(player.speed)*95:0;
  let tx=clamp(player.x+Math.cos(player.angle)*lookAhead-vw*.5,0,Math.max(0,W-vw));
  let ty=clamp(player.y+Math.sin(player.angle)*lookAhead-vh*.5,0,Math.max(0,H-vh));
  camera.x+=(tx-camera.x)*Math.min(1,dt*5);camera.y+=(ty-camera.y)*Math.min(1,dt*5);

  updateUI();
}

function updateUI(){
  const target=mission.targets[mission.stage];let d=target?Math.hypot(player.x-target.x,player.y-target.y):0;
  ui.dist.textContent=(d/1000).toFixed(1).replace('.',',')+' km';ui.cash.textContent='$ '+player.cash.toLocaleString('pt-BR');
  ui.count.textContent=mission.stage+' / '+mission.targets.length;ui.fill.style.width=(mission.stage/mission.targets.length*100)+'%';
  ui.title.textContent=mission.stage===0?'Entrega na orla':['Entrega no mercado','Rota do mirante'][mission.stage-1]||'Entrega na orla';
  ui.copy.textContent='Leve o pacote até '+(target?.label||'a costa')+' antes do pôr do sol.';
  ui.vehicle.textContent=player.inCar?(player.inCar.type==='boat'?'Lancha':player.inCar.type==='plane'?'Avião':'Veículo'): 'A pé';
  let region=regions.find(r=>player.x>=r.x&&player.x<r.x+r.w&&player.y>=r.y&&player.y<r.y+r.h);ui.region.textContent=region?.name||'COSTA ABERTA';
  let hour=16+(gameTime/360)%8|0,min=String(Math.floor((gameTime*7)%60)).padStart(2,'0');ui.clock.textContent=hour+':'+min;
  ui.wanted.textContent='☆'.repeat(player.wanted)+'★'.repeat(5-player.wanted);
}

function roadLine(){
  ctx.lineCap='round';ctx.lineJoin='round';
  for(const r of roads){ctx.beginPath();ctx.moveTo(r.pts[0][0],r.pts[0][1]);for(let i=1;i<r.pts.length;i++)ctx.lineTo(r.pts[i][0],r.pts[i][1]);ctx.strokeStyle='#bda985';ctx.lineWidth=r.w+8;ctx.stroke();ctx.strokeStyle='#c8b995';ctx.lineWidth=r.w;ctx.stroke();ctx.strokeStyle='#9c967d';ctx.lineWidth=2;ctx.setLineDash([18,22]);ctx.stroke();ctx.setLineDash([])}
}

function drawTree(t){ctx.save();ctx.translate(t.x,t.y);if(t.kind==='palm'||t.kind==='hill'&&t.variant>.7){ctx.fillStyle='#4f7f58';ctx.beginPath();ctx.arc(-t.r*.45,-t.r*.3,t.r*.9,0,TAU);ctx.arc(t.r*.45,-t.r*.25,t.r*.9,0,TAU);ctx.fill();ctx.fillStyle='#315b43';ctx.beginPath();ctx.arc(0,t.r*.1,t.r*.55,0,TAU);ctx.fill()}else{ctx.fillStyle=t.kind==='swamp'?'#4e6743':'#42694e';ctx.beginPath();ctx.arc(0,0,t.r,0,TAU);ctx.fill();ctx.fillStyle='rgba(194,213,157,.16)';ctx.beginPath();ctx.arc(-t.r*.25,-t.r*.35,t.r*.35,0,TAU);ctx.fill()}ctx.restore()}

function drawBuilding(b){ctx.save();ctx.translate(b.x,b.y);ctx.fillStyle='rgba(10,30,31,.18)';ctx.fillRect(5,7,b.w+8,b.h+8);ctx.fillStyle=['#d6c9a3','#aebdaf','#c9a98e','#d6d7c5','#9caeaa'][Math.floor(b.hue*5)];ctx.fillRect(0,0,b.w,b.h);ctx.fillStyle='rgba(255,245,205,.65)';ctx.fillRect(5,5,b.w*.25,b.h*.18);ctx.fillRect(b.w*.58,5,b.w*.25,b.h*.18);ctx.fillStyle='#5d5f50';ctx.fillRect(b.w*.38,b.h*.62,b.w*.24,b.h*.38);ctx.strokeStyle='#718078';ctx.strokeRect(.5,.5,b.w-1,b.h-1);ctx.restore()}

function drawCar(c){ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.angle);if(c.type==='boat'){ctx.fillStyle='#dbe6de';ctx.beginPath();ctx.moveTo(-24,0);ctx.quadraticCurveTo(-14,-13,18,-11);ctx.quadraticCurveTo(28,-5,27,0);ctx.quadraticCurveTo(28,5,18,11);ctx.quadraticCurveTo(-14,13,-24,0);ctx.fill();ctx.fillStyle='#6d8f96';ctx.fillRect(-4,-9,18,18)}else if(c.type==='plane'){ctx.fillStyle='#ebe5ce';ctx.fillRect(-28,-7,56,14);ctx.beginPath();ctx.moveTo(-3,-7);ctx.lineTo(12,-34);ctx.lineTo(18,-34);ctx.lineTo(12,-7);ctx.moveTo(-3,7);ctx.lineTo(12,34);ctx.lineTo(18,34);ctx.lineTo(12,7);ctx.fill()}else{ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(-15,-12,32,24);ctx.fillStyle=c.color;ctx.beginPath();ctx.roundRect(-20,-11,40,22,7);ctx.fill();ctx.fillStyle='#263d42';ctx.fillRect(-6,-8,16,16);ctx.fillStyle='#172326';ctx.fillRect(-17,-14,8,4);ctx.fillRect(9,-14,8,4);ctx.fillRect(-17,10,8,4);ctx.fillRect(9,10,8,4)}ctx.restore()}

function drawPerson(p){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.angle);ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(0,4,5,3,0,0,TAU);ctx.fill();ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(0,-2,5,0,TAU);ctx.fill();ctx.fillStyle='#31443e';ctx.fillRect(-3,3,6,7);ctx.restore()}

function drawAnimal(a){ctx.save();ctx.translate(a.x,a.y);ctx.rotate(a.angle);let size=a.type==='gator'?12:a.type==='flamingo'?7:9;ctx.fillStyle=a.type==='flamingo'?'#ef9ba2':a.type==='gator'?'#6b7e4f':a.type==='boar'?'#5c4d3d':a.type==='dog'?'#b78d62':'#a68d62';ctx.beginPath();ctx.ellipse(0,0,size*1.25,size*.55,0,0,TAU);ctx.fill();ctx.fillStyle='#d8c2a2';ctx.beginPath();ctx.arc(size*.95,-size*.18,size*.42,0,TAU);ctx.fill();ctx.restore()}

function visible(x,y,margin=120){return x>camera.x-margin&&x<camera.x+vw+margin&&y>camera.y-margin&&y<camera.y+vh+margin}

function render(){
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,vw,vh);ctx.save();ctx.translate(-camera.x,-camera.y);
  ctx.fillStyle='#74a7a1';ctx.fillRect(-500,-500,W+1000,H+1000);
  ctx.fillStyle='#6f9a72';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(W,0);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();
  ctx.fillStyle='#82b67d';ctx.beginPath();ctx.moveTo(100,100);ctx.bezierCurveTo(760,40,2050,130,3260,80);ctx.lineTo(3300,930);ctx.bezierCurveTo(2900,1120,1900,1020,1100,950);ctx.lineTo(80,760);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(45,82,57,.12)';for(let y=110;y<H;y+=70)for(let x=110;x<W;x+=82){let n=Math.sin(x*12.989+y*78.233)*43758.5453;n=n-Math.floor(n);ctx.fillRect(x+n*20,y+n*12,55,2)}
  roadLine();

  for(const b of buildings)if(visible(b.x,b.y,b.w))drawBuilding(b);
  for(const t of trees)if(visible(t.x,t.y,t.r))drawTree(t);
  for(const r of rocks)if(visible(r.x,r.y,r.r)){ctx.fillStyle='#747c70';ctx.beginPath();ctx.ellipse(r.x,r.y,r.r,r.r*.72,r.kind==='hill'?-.3:.2,0,TAU);ctx.fill()}

  for(const item of collectibles)if(!item.taken&&visible(item.x,item.y)){ctx.save();ctx.translate(item.x,item.y);ctx.rotate(gameTime*.4+item.phase);ctx.fillStyle='#ffb56e';ctx.strokeStyle='#fff1b7';ctx.lineWidth=2;ctx.beginPath();ctx.rect(-8,-8,16,16);ctx.stroke();ctx.fill();ctx.restore()}

  const target=mission.targets[mission.stage];if(target&&visible(target.x,target.y,200)){ctx.save();ctx.translate(target.x,target.y);ctx.rotate(gameTime*.8);ctx.fillStyle='rgba(255,147,94,.18)';ctx.beginPath();ctx.arc(0,0,38+Math.sin(gameTime*3)*5,0,TAU);ctx.fill();ctx.rotate(-gameTime*.8);ctx.fillStyle='#ff9a64';ctx.beginPath();ctx.moveTo(0,-27);ctx.lineTo(20,0);ctx.lineTo(0,27);ctx.lineTo(-20,0);ctx.closePath();ctx.fill();ctx.fillStyle='#fff0cc';ctx.beginPath();ctx.arc(0,0,5,0,TAU);ctx.fill();ctx.restore()}

  for(const c of cars)if(visible(c.x,c.y,80))drawCar(c);
  for(const p of people)if(visible(p.x,p.y,40))drawPerson(p);
  for(const a of animals)if(visible(a.x,a.y,50))drawAnimal(a);

  ctx.save();ctx.translate(player.x,player.y);ctx.rotate(player.angle);if(!player.inCar){ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(0,8,8,4,0,0,TAU);ctx.fill();ctx.fillStyle='#1f574c';ctx.beginPath();ctx.arc(0,-4,7,0,TAU);ctx.fill();ctx.fillStyle='#c39a79';ctx.beginPath();ctx.arc(0,-11,5,0,TAU);ctx.fill()}ctx.restore();
  ctx.restore();
  drawMinimap();
}

function drawMinimap(){
  const sx=mini.width/W,sy=mini.height/H;mctx.clearRect(0,0,mini.width,mini.height);mctx.fillStyle='#6f9a72';mctx.fillRect(0,0,mini.width,mini.height);mctx.fillStyle='#74a7a1';mctx.fillRect(0,0,mini.width,mini.height*.06);mctx.fillRect(mini.width*.94,0,mini.width*.06,mini.height);
  mctx.strokeStyle='#c4b78f';mctx.lineWidth=1.5;for(const r of roads){mctx.beginPath();mctx.moveTo(r.pts[0][0]*sx,r.pts[0][1]*sy);for(let i=1;i<r.pts.length;i++)mctx.lineTo(r.pts[i][0]*sx,r.pts[i][1]*sy);mctx.stroke()}
  const target=mission.targets[mission.stage];if(target){mctx.fillStyle='#ff9367';mctx.beginPath();mctx.moveTo(target.x*sx,target.y*sy-4);mctx.lineTo(target.x*sx+4,target.y*sy);mctx.lineTo(target.x*sx,target.y*sy+4);mctx.lineTo(target.x*sx-4,target.y*sy);mctx.closePath();mctx.fill()}
  mctx.fillStyle='#ddffc8';mctx.beginPath();mctx.arc(player.x*sx,player.y*sy,3.2,0,TAU);mctx.fill();mctx.strokeStyle='rgba(221,255,200,.4)';mctx.beginPath();mctx.arc(player.x*sx,player.y*sy,7,0,TAU);mctx.stroke();
}

function frame(now){let dt=Math.min(.033,(now-last)/1000||0);last=now;update(dt);render();requestAnimationFrame(frame)}requestAnimationFrame(frame);
})();
