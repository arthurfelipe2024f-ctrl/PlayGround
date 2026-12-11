import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js';

const canvas=document.getElementById('game');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x91b4cf);scene.fog=new THREE.FogExp2(0x91b4cf,.00085);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,1800);camera.position.set(20,28,210);
const hemi=new THREE.HemisphereLight(0xd8efff,0x526b48,2.3);scene.add(hemi);const sun=new THREE.DirectionalLight(0xfff2c7,3.2);sun.position.set(-150,220,-100);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-220;sun.shadow.camera.right=220;sun.shadow.camera.top=220;sun.shadow.camera.bottom=-220;scene.add(sun);

const mats={grass:new THREE.MeshStandardMaterial({color:0x507a3b,roughness:.9}),road:new THREE.MeshStandardMaterial({color:0x30343a,roughness:.78}),concrete:new THREE.MeshStandardMaterial({color:0xbab4a5,roughness:.85}),water:new THREE.MeshPhysicalMaterial({color:0x1e82a8,roughness:.18,metalness:.05,transparent:true,opacity:.88}),glass:new THREE.MeshPhysicalMaterial({color:0x82aac1,roughness:.12,metalness:.15,transparent:true,opacity:.72}),wood:new THREE.MeshStandardMaterial({color:0x84684a,roughness:.75}),white:new THREE.MeshStandardMaterial({color:0xe8e2d4,roughness:.7})};
function mesh(geo,mat,x=0,y=0,z=0){let m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m}

// terrain and coast
mesh(new THREE.PlaneGeometry(1200,1200),mats.grass,0,-.12,0).rotation.x=-Math.PI/2;
const sea=mesh(new THREE.PlaneGeometry(500,1200),mats.water,-850,-.05,0);sea.rotation.x=-Math.PI/2;
// dunes and mountain silhouettes
for(let i=0;i<55;i++){let h=4+Math.random()*18,r=12+Math.random()*28,x=-420+Math.random()*100,z=-530+Math.random()*1060;let g=new THREE.Mesh(new THREE.SphereGeometry(r,10,7),new THREE.MeshStandardMaterial({color:i%4?0x8d8061:0xa18e67,roughness:1}));g.scale.y=h/r;g.position.set(x,h*.45,z);g.castShadow=true;scene.add(g)}

// roads, lanes and city blocks
function road(x,z,w,d,rot=0){let r=mesh(new THREE.PlaneGeometry(w,d),mats.road,x,.02,z);r.rotation.x=-Math.PI/2;if(rot)r.rotation.z=rot;}
road(-20,0,38,1100);road(-220,0,38,1100);road(260,0,38,1100);road(20,120,700,32);road(20,-220,700,32);road(20,-480,700,32);
for(let x=-360;x<500;x+=70)for(let z of [-330,-100,20,140,260,420])roadMark(x,z);
function roadMark(x,z){for(let a=-7;a<=7;a+=14){let m=mesh(new THREE.PlaneGeometry(.25,5),new THREE.MeshBasicMaterial({color:0xe5d79a}),x,.031,z+a);m.rotation.x=-Math.PI/2}}

// buildings
function building(x,z,w,d,h,color){let mat=new THREE.MeshStandardMaterial({color,roughness:.6,metalness:.08});let b=mesh(new THREE.BoxGeometry(w,h,d),mat,x,h/2,z);let roof=mesh(new THREE.BoxGeometry(w*.92,.35,d*.92),mats.concrete,x,h+.17,z);let windows=Math.max(2,Math.floor(h/8));for(let y=5;y<h;y+=8){for(let px=-w/2+3;px<w/2;px+=5){let win=mesh(new THREE.PlaneGeometry(2.2,3.2),mats.glass,x+px,y,z+d/2+.02);win.rotation.x=0}}return b}
const colors=[0x9da5a2,0xc5b49d,0x7d9297,0xb2aa97,0x8a8177];
for(let x=-390;x<420;x+=95)for(let z of [-390,-100,45,170,330])if(Math.abs(x+20)>55){let h=14+Math.random()*55;building(x+(Math.random()*20-10),z+(Math.random()*12-6),48,38,h,colors[Math.floor(Math.random()*colors.length)])}
// waterfront houses
for(let z=-430;z<430;z+=55){for(let x of [-520,-575]){let h=8+Math.random()*3;building(x,z,38,36,h,Math.random()>.5?0xddd2b8:0x9cb09a)}}

// palm trees
function palm(x,z,s=1){let trunk=mesh(new THREE.CylinderGeometry(.35,.65,8*s,7),mats.wood,x,4*s,z);trunk.rotation.z=.08;let top=new THREE.Object3D();top.position.set(x,8*s,z);scene.add(top);for(let i=0;i<9;i++){let leaf=new THREE.Mesh(new THREE.SphereGeometry(3*s,7,4),new THREE.MeshStandardMaterial({color:0x3f7a42,roughness:.8}));leaf.scale.set(1.6,.08,.5);leaf.position.set(Math.cos(i*Math.PI*2/9)*3.8*s,8.4*s,Math.sin(i*Math.PI*2/9)*3.8*s);leaf.rotation.z=1.1;leaf.castShadow=true;scene.add(leaf)}}
for(let i=0;i<90;i++)palm(-480+Math.random()*430,-520+Math.random()*1040,.7+Math.random()*.5);

// airport
for(let z=-390;z<-80;z+=55){let hangar=mesh(new THREE.BoxGeometry(55,12,42),mats.white,310,z);}
function plane(x,z){let fus=mesh(new THREE.CylinderGeometry(2.5,2.5,24,10),mats.white,x,12,z);fus.rotation.z=Math.PI/2;let wing=mesh(new THREE.BoxGeometry(12,.25,22),mats.white,x,12,z);for(let s of [-1,1]){let tail=mesh(new THREE.BoxGeometry(.3,5,7),mats.white,x-9,16,z+s*3)}}
plane(360,-60);plane(410,-125);

// vehicles and pedestrians
const cars=[];const npcs=[];
function car(x,z,color=0xb72d24){let group=new THREE.Group();let body=new THREE.Mesh(new THREE.BoxGeometry(5,1.5,10),new THREE.MeshStandardMaterial({color,metalness:.25,roughness:.28}));body.position.y=1.6;body.castShadow=true;group.add(body);let cab=new THREE.Mesh(new THREE.BoxGeometry(4.3,1.4,5),mats.glass);cab.position.set(0,2.8,-.5);group.add(cab);for(let px of [-2.7,2.7])for(let pz of [-3,3]){let w=new THREE.Mesh(new THREE.CylinderGeometry(1,.1,1,10),new THREE.MeshStandardMaterial({color:0x111111,roughness:.8}));w.rotation.z=Math.PI/2;w.position.set(px,.8,pz);group.add(w)}group.position.set(x,0,z);scene.add(group);cars.push({group,dir:Math.random()>.5?1:-1,speed:6+Math.random()*8,axis:Math.random()>.5?'x':'z'});return group}
for(let i=0;i<22;i++)car(-380+Math.random()*800,-500+Math.random()*1000,[0xb72d24,0xddd7bd,0x1e5a82,0x111111,0xd49b25][i%5]);
function npc(x,z){let g=new THREE.Group();let body=new THREE.Mesh(new THREE.CapsuleGeometry(.8,2.3,3,6),new THREE.MeshStandardMaterial({color:new THREE.Color().setHSL(Math.random(),.45,.55)}));body.position.y=2.4;body.castShadow=true;g.add(body);let head=new THREE.Mesh(new THREE.SphereGeometry(.65,8,6),new THREE.MeshStandardMaterial({color:0x9a6a4a}));head.position.y=4.35;g.add(head);g.position.set(x,0,z);scene.add(g);npcs.push({g,phase:Math.random()*6.28,speed:.3+Math.random()*1});}
for(let i=0;i<28;i++)npc(-430+Math.random()*850,-480+Math.random()*960);

// animals
const animals=[];function animal(x,z){let g=new THREE.Group();let mat=new THREE.MeshStandardMaterial({color:0x9a7042,roughness:.9});let b=new THREE.Mesh(new THREE.CapsuleGeometry(1,3,3,7),mat);b.position.y=1.8;b.rotation.z=Math.PI/2;g.add(b);let head=new THREE.Mesh(new THREE.SphereGeometry(.9,7,5),mat);head.position.set(2.2,2.2,0);g.add(head);g.position.set(x,0,z);scene.add(g);animals.push({g,phase:Math.random()*6.28})}for(let i=0;i<12;i++)animal(-500+Math.random()*160,-500+Math.random()*950);

// player
const keys={},yaw=0,pitch=-.12;let player=new THREE.Vector3(20,0,180),vehicle=null,cameraMode=0,weather=0,zoom=24;
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key.toLower()=='e')toggleVehicle();if(e.key.toLower()=='c')cameraMode=(cameraMode+1)%2;if(e.key.toLower()=='f')cycleWeather()});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
let dragging=false,lastX=0,lastY=0;canvas.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;lastY=e.clientY});addEventListener('pointerup',()=>dragging=false);addEventListener('pointermove',e=>{if(dragging){yaw-= (e.clientX-lastX)*.003;pitch=Math.max(-.8,Math.min(.45,pitch-(e.clientY-lastY)*.002));lastX=e.clientX;lastY=e.clientY}});addEventListener('wheel',e=>zoom=Math.max(8,Math.min(38,zoom+e.deltaY*.02)));

function toggleVehicle(){if(vehicle){scene.add(playerDummy);vehicle=null;document.getElementById('mode').textContent='EXPLORANDO';toast('A pé')}else{let found=cars.reduce((a,c)=>c.group.position.distanceTo(player)<a.dist?{v:c,dist:c.group.position.distanceTo(player)}:a,{v:null,dist:12}).v;if(found){vehicle=found;document.getElementById('mode').textContent='VEÍCULO';toast('Veículo')}}}
let playerDummy=new THREE.Group();let playerMesh=new THREE.Mesh(new THREE.CapsuleGeometry(.7,2.2,4,7),new THREE.MeshStandardMaterial({color:0x3bb0d5}));playerMesh.position.y=2;playerDummy.add(playerMesh);scene.add(playerDummy);playerDummy.position.copy(player);
function toast(t){let el=document.getElementById('toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),900)}
function cycleWeather(){weather=(weather+1)%3;if(weather===0){scene.background.set(0x91b4cf);scene.fog.color.set(0x91b4cf);document.getElementById('weather').textContent='SOL • 26°';sun.intensity=3.2}else if(weather===1){scene.background.set(0x78868d);scene.fog.color.set(0x78868d);document.getElementById('weather').textContent='TEMPESTADE • 19°';sun.intensity=1.1}else{scene.background.set(0xd9e7ea);scene.fog.color.set(0xd9e7ea);document.getElementById('weather').textContent='NEVE • 1°';sun.intensity=2.1}}

// touch
let touchX=0,touchY=0;const stick=document.getElementById('stick');stick.addEventListener('pointerdown',e=>{stick.setPointerCapture(e.pointerId)});stick.addEventListener('pointermove',e=>{if(!e.buttons)return;let r=stick.getBoundingClientRect();touchX=(e.clientX-(r.left+r.width/2))/45;touchY=(e.clientY-(r.top+r.height/2))/45});stick.addEventListener('pointerup',()=>{touchX=touchY=0});document.getElementById('act').onclick=toggleVehicle;document.getElementById('cam').onclick=()=>cameraMode=(cameraMode+1)%2;

const clock=new THREE.Clock();let frames=0,fpstime=0,min=42,sec=0;
// A broad initial framing makes the world readable before the first input.
camera.lookAt(player.x,3,player.z);

function animate(){requestAnimationFrame(animate);let dt=Math.min(clock.getDelta(),.05);frames++;fpstime+=dt;if(fpstime>.5){document.getElementById('fps').textContent=Math.round(frames/fpstime)+' FPS';frames=0;fpstime=0}sec+=dt*8;if(sec>59){sec=0;min=(min+1)%24}document.getElementById('clock').textContent=String(min).padStart(2,'0')+':'+String(Math.floor(sec)).padStart(2,'0');
  let forward=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));let right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));let move=new THREE.Vector3();let ax=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+touchX;let az=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)-touchY;if(Math.abs(ax)+Math.abs(az)>0){move.addScaledVector(right,ax).addScaledVector(forward,-az);move.normalize()}
  if(vehicle){let speed=(keys.w||keys.arrowup||touchY<-.2?18:0)-(keys.s||keys.arrowdown||touchY>.2?12:0);vehicle.speed=Math.max(-12,Math.min(25,speed));vehicle.group.position.x+=-Math.sin(vehicle.group.rotation.y)*vehicle.speed*dt;vehicle.group.position.z+=-Math.cos(vehicle.group.rotation.y)*vehicle.speed*dt;if(keys.a||keys.arrowleft||touchX<-.3)vehicle.group.rotation.y+=dt*.9;if(keys.d||keys.arrowright||touchX>.3)vehicle.group.rotation.y-=dt*.9;player.copy(vehicle.group.position)}else{let sp=(keys.shift?23:11)*dt;player.addScaledVector(move,sp);player.y=0;playerDummy.position.copy(player);if(move.lengthSq()){yaw=Math.atan2(move.x,move.z)+Math.PI}}
  cars.forEach(c=>{if(c!==vehicle){if(c.axis==='x'){c.group.position.x+=c.dir*c.speed*dt;if(Math.abs(c.group.position.x)>500)c.dir*=-1}else{c.group.position.z+=c.dir*c.speed*dt;if(Math.abs(c.group.position.z)>500)c.dir*=-1}}});
  npcs.forEach(n=>{n.phase+=dt*n.speed;n.g.position.x+=Math.sin(n.phase)*dt*.25;n.g.position.z+=Math.cos(n.phase*.7)*dt*.25});animals.forEach(a=>{a.phase+=dt*.15;a.g.position.x+=Math.sin(a.phase)*dt*.35});
  if(cameraMode===0){let dist=vehicle?zoom+7:zoom;let desired=player.clone().add(new THREE.Vector3(Math.sin(yaw)*dist,dist*.62,Math.cos(yaw)*dist));camera.position.lerp(desired,1-Math.pow(.001,dt));camera.lookAt(player.x,player.y+(vehicle?2:3),player.z)}else{camera.position.copy(player).add(new THREE.Vector3(Math.sin(yaw)*-2,4,Math.cos(yaw)*-2));camera.lookAt(player.clone().add(new THREE.Vector3(Math.sin(yaw)*10,2,Math.cos(yaw)*10)))}
  renderer.render(scene,camera);
}animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))});
