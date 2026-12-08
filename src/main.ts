import "./style.css";
import { ArcRotateCamera, Color3, Color4, Engine, HemisphericLight, MeshBuilder, PBRMaterial, PointLight, Scene, StandardMaterial, TransformNode, Vector3 } from "@babylonjs/core";
const $=<T extends HTMLElement>(id:string)=>document.getElementById(id) as T;
const canvas=$<HTMLCanvasElement>("game");
const engine=new Engine(canvas,true,{antialias:true,adaptToDeviceRatio:true,powerPreference:"high-performance"});
const scene=new Scene(engine);scene.clearColor=new Color4(.018,.042,.052,1);scene.fogMode=Scene.FOGMODE_EXP2;scene.fogDensity=.006;scene.fogColor=new Color3(.025,.065,.078);scene.imageProcessingConfiguration.toneMappingEnabled=true;scene.imageProcessingConfiguration.exposure=1.12;scene.imageProcessingConfiguration.contrast=1.15;
const fill=new HemisphericLight("ambient",new Vector3(0,1,0),scene);fill.intensity=.72;fill.groundColor=new Color3(.07,.09,.11);
const key=new PointLight("sky glow",new Vector3(-25,28,-25),scene);key.diffuse=new Color3(.22,.58,.64);key.intensity=1100;key.range=125;
const pbr=(n:string,c:Color3,m=0,r=.7)=>{const x=new PBRMaterial(n,scene);x.albedoColor=c;x.metallic=m;x.roughness=r;return x};
const asphalt=pbr("wet asphalt",new Color3(.028,.045,.052),.35,.24),glass=pbr("smoked architectural glass",new Color3(.018,.072,.084),.8,.19),concrete=pbr("architectural concrete",new Color3(.16,.2,.2),.08,.88),metal=pbr("brushed titanium",new Color3(.22,.3,.31),.82,.32);
const glow=new StandardMaterial("teal emissive",scene);glow.emissiveColor=new Color3(.04,.92,.77);glow.diffuseColor=new Color3(.02,.14,.12);
const amber=new StandardMaterial("amber emissive",scene);amber.emissiveColor=new Color3(.9,.39,.12);
function block(n:string,x:number,y:number,z:number,w:number,h:number,d:number,material:PBRMaterial|StandardMaterial){const m=MeshBuilder.CreateBox(n,{width:w,height:h,depth:d},scene);m.position.set(x,y+h/2,z);m.material=material;m.receiveShadows=true;return m}
const floor=MeshBuilder.CreateGround("city ground",{width:180,height:180},scene);floor.material=asphalt;
function road(x:number,z:number,w:number,d:number){block("road",x,-.045,z,w,.08,d,asphalt);const paint=new StandardMaterial("lane marking",scene);paint.emissiveColor=new Color3(.18,.28,.27);if(w>d){for(let p=x-w/2+4;p<x+w/2;p+=8)block("lane dash",p,.003,z,.9,.012,.07,paint)}else{for(let p=z-d/2+4;p<z+d/2;p+=8)block("lane dash",x,.003,p,.07,.012,.9,paint)}}
road(0,0,14,150);road(0,0,150,14);road(-48,-48,8,85);road(48,48,8,85);
function tower(x:number,z:number,w:number,d:number,h:number,i:number){block("tower body",x,0,z,w,h,d,glass);block("crown",x,h,z,w+.35,.3,d+.35,metal);block("podium",x,0,z,w+.55,.42,d+.55,concrete);for(let y=2;y<h-1;y+=3){for(const s of [-1,1])block("vertical light strip",x+s*(w/2+.025),y,z,.055,.8,d*.76,(i+y)%7===0?amber:glow)}for(const s of [-1,1])block("metal spine",x+s*(w/2+.07),h*.47,z,.13,h*.94,.17,metal)}
const skyline=[[-32,-30,18,18,28],[-56,-29,14,18,36],[-31,-55,18,14,42],[-7,-33,17,18,32],[30,-30,18,18,48],[55,-28,14,18,26],[30,-55,18,14,37],[55,-54,14,15,23],[-32,31,18,19,35],[-55,31,14,19,24],[-6,32,19,17,30],[31,31,18,19,40],[55,55,14,14,26],[-54,55,15,15,31],[0,58,19,14,44]];skyline.forEach((b,i)=>tower(b[0],b[1],b[2],b[3],b[4],i));
function lamp(x:number,z:number){const pole=MeshBuilder.CreateCylinder("street light",{height:5.5,diameter:.1},scene);pole.position.set(x,2.75,z);pole.material=metal;const orb=MeshBuilder.CreateSphere("lamp emitter",{diameter:.2},scene);orb.position.set(x,5.5,z);orb.material=glow;const l=new PointLight("street light pool",new Vector3(x,5.1,z),scene);l.diffuse=new Color3(.12,.82,.72);l.intensity=75;l.range=13}
for(let p=-68;p<=68;p+=17){lamp(p,-8);lamp(p,8);lamp(-8,p);lamp(8,p)}
// HQ landmark and playable incident terminal.
block("Cyber Defence HQ",0,0,-24,19,12,15,concrete);block("HQ glass facade",0,3,-16.3,14,5,.15,glass);block("HQ luminous sign",0,9.4,-16.1,10,.48,.16,glow);
for(let x=-6;x<=6;x+=2)block("HQ mullion",x,3,-16.15,.12,5,.2,metal);
const lobby=new PointLight("HQ entrance light",new Vector3(0,5,-14),scene);lobby.diffuse=new Color3(.04,.9,.75);lobby.intensity=450;lobby.range=24;
const player=new TransformNode("player",scene);player.position.set(0,0,8);

const suit=pbr("tailored midnight suit",new Color3(.055,.075,.095),.18,.62),shirt=pbr("white shirt",new Color3(.82,.86,.84),.02,.72),tie=pbr("deep teal tie",new Color3(.025,.22,.2),.12,.4),skin=pbr("natural skin",new Color3(.58,.36,.25),0,.78),hair=pbr("dark brown hair",new Color3(.055,.038,.03),0,.82),shoe=pbr("polished leather shoes",new Color3(.045,.038,.032),.18,.32),detail=pbr("suit details",new Color3(.28,.34,.34),.5,.38);
const torso=MeshBuilder.CreateCapsule("tailored suit jacket",{height:1.12,radius:.3},scene);torso.parent=player;torso.position.y=1.12;torso.material=suit;
const shirtFront=MeshBuilder.CreateBox("shirt front",{width:.31,height:.72,depth:.035},scene);shirtFront.parent=player;shirtFront.position.set(0,1.2,.285);shirtFront.material=shirt;
const tieMesh=MeshBuilder.CreateBox("teal necktie",{width:.075,height:.42,depth:.045},scene);tieMesh.parent=player;tieMesh.position.set(0,1.22,.312);tieMesh.material=tie;
const neck=MeshBuilder.CreateCylinder("neck",{height:.2,diameter:.19},scene);neck.parent=player;neck.position.y=1.73;neck.material=skin;
const head=MeshBuilder.CreateSphere("face",{diameter:.43,segments:24},scene);head.parent=player;head.position.set(0,1.99,.015);head.scaling.set(.82,1.12,.86);head.material=skin;
const hairCap=MeshBuilder.CreateSphere("styled hair",{diameter:.445,segments:20},scene);hairCap.parent=player;hairCap.position.set(0,2.13,-.025);hairCap.scaling.set(.84,.55,.9);hairCap.material=hair;
const nose=MeshBuilder.CreateSphere("nose",{diameter:.07,segments:10},scene);nose.parent=player;nose.position.set(0,1.99,.205);nose.scaling.set(.7,.75,.65);nose.material=skin;
const belt=MeshBuilder.CreateBox("leather belt",{width:.58,height:.09,depth:.34},scene);belt.parent=player;belt.position.y=.62;belt.material=shoe;
const buckle=MeshBuilder.CreateBox("belt buckle",{width:.1,height:.08,depth:.025},scene);buckle.parent=player;buckle.position.set(0,.62,.18);buckle.material=detail;
const arms=[] as import("@babylonjs/core").Mesh[],legs=[] as import("@babylonjs/core").Mesh[];
for(const side of [-1,1]){
 const shoulder=MeshBuilder.CreateSphere("suit shoulder",{diameter:.29,segments:16},scene);shoulder.parent=player;shoulder.position.set(side*.37,1.42,0);shoulder.material=suit;
 const upper=MeshBuilder.CreateCapsule("suit sleeve",{height:.57,radius:.125},scene);upper.parent=player;upper.position.set(side*.41,1.13,0);upper.material=suit;arms.push(upper);
 const forearm=MeshBuilder.CreateCapsule("shirt cuff and sleeve",{height:.48,radius:.115},scene);forearm.parent=player;forearm.position.set(side*.43,.82,.015);forearm.material=suit;
 const hand=MeshBuilder.CreateSphere("hand",{diameter:.17,segments:12},scene);hand.parent=player;hand.position.set(side*.43,.55,.045);hand.material=skin;
 const thigh=MeshBuilder.CreateCapsule("tailored trousers",{height:.72,radius:.145},scene);thigh.parent=player;thigh.position.set(side*.17,.35,0);thigh.material=suit;legs.push(thigh);
 const shoeMesh=MeshBuilder.CreateBox("formal leather shoe",{width:.27,height:.15,depth:.4},scene);shoeMesh.parent=player;shoeMesh.position.set(side*.17,.085,.09);shoeMesh.material=shoe;
}
const lapelL=MeshBuilder.CreateBox("left lapel",{width:.12,height:.52,depth:.045},scene);lapelL.parent=player;lapelL.position.set(-.12,1.35,.29);lapelL.rotation.z=-.22;lapelL.material=detail;
const lapelR=MeshBuilder.CreateBox("right lapel",{width:.12,height:.52,depth:.045},scene);lapelR.parent=player;lapelR.position.set(.12,1.35,.29);lapelR.rotation.z=.22;lapelR.material=detail;
const third=new ArcRotateCamera("third person",0,1.12,7,player.position.add(new Vector3(0,1.35,0)),scene);third.lowerRadiusLimit=4;third.upperRadiusLimit=10;third.lowerBetaLimit=.68;third.upperBetaLimit=1.42;third.inputs.removeByType("ArcRotateCameraMouseWheelInput");
const first=new ArcRotateCamera("first person",0,Math.PI/2,.1,player.position.add(new Vector3(0,1.68,-10)),scene);first.inputs.removeByType("ArcRotateCameraMouseWheelInput");third.attachControl(canvas,true);scene.activeCamera=third;
const terminal=block("signal terminal",0,0,-13.5,1.35,1.35,.7,glass);const screen=MeshBuilder.CreatePlane("terminal screen",{width:1.05,height:.72},scene);screen.position.set(0,1,-13.12);screen.material=glow;const terminalGlow=new PointLight("terminal glow",new Vector3(0,1.4,-13),scene);terminalGlow.diffuse=new Color3(.04,1,.8);terminalGlow.intensity=135;terminalGlow.range=8;
let view:"third"|"first"="third",quality="medium",done=false,paused=false,near=false,speed=0,step=0;const keys=new Set<string>();let notification=0;
function toast(t:string){$("toast").textContent=t;$("toast").classList.add("show");clearTimeout(notification);notification=window.setTimeout(()=>$("toast").classList.remove("show"),2400)}
function camera(v:"first"|"third"){if(view===v)return;(scene.activeCamera as ArcRotateCamera).detachControl();view=v;scene.activeCamera=v==="first"?first:third;(scene.activeCamera as ArcRotateCamera).attachControl(canvas,true);player.getChildMeshes().forEach(m=>m.isVisible=v!=="first");($("view") as HTMLSelectElement).value=v;toast(v==="first"?"FIRST-PERSON VIEW":"THIRD-PERSON VIEW")}
function setQuality(q:string){quality=q;engine.setHardwareScalingLevel(q==="low"?1.8:q==="high"?1:1.3);scene.fogDensity=q==="low"?.0045:q==="high"?.007:.006}
const forward=()=>{const active=scene.activeCamera as ArcRotateCamera;return new Vector3(-Math.sin(active.alpha),0,-Math.cos(active.alpha)).normalize()};
scene.onBeforeRenderObservable.add(()=>{const dt=Math.min(engine.getDeltaTime()/1000,.04);if(!paused){let move=Vector3.Zero(),f=forward(),r=new Vector3(f.z,0,-f.x);if(keys.has("KeyW")||keys.has("ArrowUp"))move.addInPlace(f);if(keys.has("KeyS")||keys.has("ArrowDown"))move.subtractInPlace(f);if(keys.has("KeyD")||keys.has("ArrowRight"))move.addInPlace(r);if(keys.has("KeyA")||keys.has("ArrowLeft"))move.subtractInPlace(r);if(move.lengthSquared()){move.normalize();const sprint=keys.has("ShiftLeft")||keys.has("ShiftRight");speed+=( (sprint?7.3:4.2)-speed)*Math.min(1,dt*10);player.position.addInPlace(move.scale(speed*dt));player.rotation.y=Math.atan2(move.x,move.z);step+=dt*(sprint?13:8);legs[0].rotation.x=Math.sin(step)*.55;legs[1].rotation.x=-Math.sin(step)*.55;arms[0].rotation.x=-Math.sin(step)*.38;arms[1].rotation.x=Math.sin(step)*.38}else{speed*=Math.max(0,1-dt*9);legs.forEach(m=>m.rotation.x*=.8);arms.forEach(m=>m.rotation.x*=.8)}player.position.x=Math.max(-78,Math.min(78,player.position.x));player.position.z=Math.max(-78,Math.min(78,player.position.z));third.setTarget(player.position.add(new Vector3(0,1.35,0)));const eye=player.position.add(new Vector3(0,1.68,0));first.position.copyFrom(eye);near=Vector3.Distance(player.position,new Vector3(0,0,-13.5))<3.1&&!done;$("interact").classList.toggle("show",near)}$("fps").textContent=Math.round(engine.getFps())+" FPS"});
window.addEventListener("keydown",e=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code))e.preventDefault();keys.add(e.code);if(e.repeat)return;if(e.code==="KeyV")camera(view==="third"?"first":"third");if(e.code==="KeyE"&&near){openLesson(0)}if(e.code==="Escape"){paused=!paused;if(paused){toast("SESSION PAUSED")}else toast("SESSION RESUMED")}});
window.addEventListener("keyup",e=>keys.delete(e.code));window.addEventListener("blur",()=>keys.clear());$("settings").onclick=()=>{$("prefs").classList.toggle("hidden");paused=!$("prefs").classList.contains("hidden")};$("close").onclick=()=>{$("prefs").classList.add("hidden");paused=false};$("quality").onchange=()=>setQuality(($("quality") as HTMLSelectElement).value);$("view").onchange=()=>camera(($("view") as HTMLSelectElement).value as "first"|"third");
const modules=[
{title:"Digital Safety",kicker:"FOUNDATIONS · MODULE 01",copy:"Your first day at the Cyber Defence Academy. Learn how to recognise common online threats before they reach you.",lesson:"A phishing message tries to trick you into revealing information or opening a malicious link. Check the sender, inspect links carefully, and never share passwords or one-time codes.",question:"A message says your account will be closed unless you sign in through its link. What should you do?",choices:["Click quickly to save the account","Open the official website or app yourself and verify","Reply with your password"],answer:1,explain:"Verify through a trusted, official channel. Do not use the message link."},
{title:"Network Detective",kicker:"NETWORKING · MODULE 02",copy:"Explore how devices communicate and learn to identify suspicious network activity.",lesson:"An IP address identifies a device interface on a network. DNS translates human-readable domain names into IP addresses. HTTPS encrypts data in transit between your browser and a website.",question:"What is the main job of DNS?",choices:["Encrypt files","Translate domain names into IP addresses","Block every cyberattack"],answer:1,explain:"DNS helps your device find the server for a domain name."},
{title:"Defend the Endpoint",kicker:"BLUE TEAM · MODULE 03",copy:"Investigate a workstation alert and practise a safe incident-response workflow.",lesson:"A good first response is to preserve evidence, record what you observed, and follow the organisation's incident process. Isolate a suspected compromised device only according to authorised procedures.",question:"You find an unfamiliar process on a company laptop. What is the best first step?",choices:["Delete random system files","Document the alert and follow the authorised response process","Download an unknown cleanup tool"],answer:1,explain:"Preserve evidence and use the approved incident-response process."},
{title:"Web Security Lab",kicker:"APPLICATION SECURITY · MODULE 04",copy:"Move into application security and learn how developers prevent common vulnerabilities.",lesson:"Input validation, parameterised database queries, output encoding, secure session handling and least-privilege access are core defensive practices. Test only systems you own or have explicit permission to assess.",question:"Which practice best helps prevent SQL injection?",choices:["Build SQL by concatenating raw user input","Use parameterised queries","Hide the login button"],answer:1,explain:"Parameterised queries keep user input separate from SQL instructions."}
];
let activeModule=0,lessonStarted=false;
function openLesson(index:number){activeModule=index;lessonStarted=false;$("lesson-next").dataset.completed="false";const m=modules[index];$("lesson-kicker").textContent=m.kicker;$("lesson-title").textContent=m.title;$("lesson-copy").textContent=m.copy;$("lesson-body").innerHTML='<div class="lesson-note">'+m.lesson+'</div>';$("lesson-next").textContent="BEGIN MODULE";$("lesson").classList.remove("hidden");paused=true}
function closeLesson(){$("lesson").classList.add("hidden");paused=false}
$("lesson-close").onclick=closeLesson;$("lesson-back").onclick=closeLesson;
$("lesson-next").onclick=()=>{const m=modules[activeModule];if($("lesson-next").dataset.completed==="true"){closeLesson();return}if(!lessonStarted){lessonStarted=true;$("lesson-body").innerHTML='<div class="lesson-note">'+m.lesson+'</div><h3 class="quiz-question">'+m.question+'</h3><div class="quiz-options">'+m.choices.map((choice,i)=>'<button class="quiz-option" data-choice="'+i+'">'+choice+'</button>').join("")+'</div><p id="quiz-feedback" class="quiz-feedback"></p>';$("lesson-next").textContent="CHECK ANSWER";document.querySelectorAll<HTMLButtonElement>(".quiz-option").forEach(b=>b.onclick=()=>{document.querySelectorAll(".quiz-option").forEach(x=>x.classList.remove("selected"));b.classList.add("selected")});return}const selected=document.querySelector<HTMLButtonElement>(".quiz-option.selected");if(!selected){$("quiz-feedback").textContent="Choose an answer to continue.";return}const correct=Number(selected.dataset.choice)===m.answer;$("quiz-feedback").textContent=(correct?"✓ Correct. ":"Not quite. ")+m.explain;$("quiz-feedback").classList.toggle("good",correct);if(correct){localStorage.setItem("cyberverse-module-"+activeModule,"complete");$("lesson-next").textContent="MODULE COMPLETE";$("lesson-next").onclick=()=>{closeLesson();$("objective").textContent="✓  "+m.title+" completed";const completed=modules.filter((_,i)=>localStorage.getItem("cyberverse-module-"+i)==="complete").length;$("progress").style.width=(completed/modules.length*100)+"%";$("status").innerHTML="LEARNING PROGRESS <b>"+Math.round(completed/modules.length*100)+"%</b>";toast("MODULE COMPLETED · KNOWLEDGE VERIFIED")}}else{$("lesson-next").textContent="TRY AGAIN";$("lesson-next").onclick=()=>openLesson(activeModule)}};
document.querySelectorAll<HTMLButtonElement>("#academy-nav button").forEach((b,i)=>b.onclick=()=>{document.querySelectorAll("#academy-nav button").forEach(x=>x.classList.remove("active"));b.classList.add("active");openLesson(i)});
window.addEventListener("resize",()=>engine.resize());setQuality("medium");engine.runRenderLoop(()=>scene.render());setTimeout(()=>{$("loading").style.opacity="0";setTimeout(()=>$("loading").remove(),700);toast("NOVA CITY ONLINE · LOCATE THE SIGNAL AT CYBER DEFENCE HQ")},850);


// NOVA CITY FINAL PASS — landmark skyline, moving city life and persistent progress.
tower(-7,-49,9,10,72,22);
tower(7,-49,10,11,88,23);
block("tower skybridge west", -3.4, 28, -49, 2.4, 1.2, 2.2, metal);
block("tower skybridge east", 3.4, 28, -49, 2.4, 1.2, 2.2, metal);
for (const z of [-39,-59]) {
  block("tower plaza",0,0,z,34,.16,12,concrete);
  for(let x=-14;x<=14;x+=4){const marker=MeshBuilder.CreateCylinder("plaza light",{height:.08,diameter:.28},scene);marker.position.set(x,.16,z);marker.material=glow;}
}
function makeCar(x:number,z:number,rotation:number,color:Color3,offset:number){
 const root=new TransformNode("city vehicle",scene);root.position.set(x,.1,z);root.rotation.y=rotation;
 const bodyMat=pbr("vehicle paint "+offset,color,.72,.25);
 const body=MeshBuilder.CreateBox("vehicle body",{width:1.75,height:.55,depth:3.25},scene);body.parent=root;body.position.y=.48;body.material=bodyMat;
 const cabin=MeshBuilder.CreateBox("vehicle cabin",{width:1.42,height:.56,depth:1.55},scene);cabin.parent=root;cabin.position.set(0,.99,-.18);cabin.material=glass;
 for(const side of [-1,1])for(const end of [-1,1]){const wheel=MeshBuilder.CreateCylinder("rubber wheel",{height:.18,diameter:.54},scene);wheel.parent=root;wheel.rotation.z=Math.PI/2;wheel.position.set(side*.88,.28,end*1.02);wheel.material=shoe;}
 const headMat=new StandardMaterial("head lamps "+offset,scene);headMat.emissiveColor=new Color3(.95,.8,.52);
 for(const side of [-1,1]){const lampMesh=MeshBuilder.CreateBox("headlamp",{width:.28,height:.12,depth:.06},scene);lampMesh.parent=root;lampMesh.position.set(side*.55,.48,1.65);lampMesh.material=headMat;}
 return {root,x,z,rotation,offset};
}
const traffic=[
 makeCar(-5,-65,0,new Color3(.09,.23,.25),0),makeCar(5,65,Math.PI,new Color3(.23,.27,.29),1),
 makeCar(-65,5,Math.PI/2,new Color3(.18,.2,.23),2),makeCar(65,-5,-Math.PI/2,new Color3(.12,.28,.25),3),
 makeCar(-5,30,0,new Color3(.28,.2,.13),4),makeCar(5,-30,Math.PI,new Color3(.16,.18,.2),5)
];
traffic.forEach((car,i)=>{car.root.position.set(car.x,.1,car.z);});
const walkers: {root:TransformNode;origin:Vector3;phase:number;radius:number;speed:number}[]=[];
for(let i=0;i<16;i++){
 const root=new TransformNode("city pedestrian",scene);
 const x=((i*17)%58)-29,z=((i*23)%58)-29;
 root.position.set(x,0,z);
 const coat=pbr("pedestrian outfit "+i,new Color3(.08+(i%4)*.035,.12+(i%3)*.04,.14+(i%5)*.025),.08,.8);
 const body=MeshBuilder.CreateCapsule("pedestrian body",{height:1.1,radius:.23},scene);body.parent=root;body.position.y=.85;body.material=coat;
 const head=MeshBuilder.CreateSphere("pedestrian head",{diameter:.34,segments:12},scene);head.parent=root;head.position.y=1.58;head.material=skin;
 walkers.push({root,origin:root.position.clone(),phase:i*.7,radius:1.6+(i%3),speed:.22+(i%4)*.035});
}
let trafficClock=0;
scene.onBeforeRenderObservable.add(()=>{
 if(paused)return;
 const dt=Math.min(engine.getDeltaTime()/1000,.04);trafficClock+=dt;
 traffic.forEach((car,i)=>{
  const dir=i%2===0?1:-1;
  if(i<2){car.root.position.z+=dir*dt*5.2;if(car.root.position.z>76)car.root.position.z=-76;if(car.root.position.z< -76)car.root.position.z=76;}
  else if(i<4){car.root.position.x+=dir*dt*4.6;if(car.root.position.x>76)car.root.position.x=-76;if(car.root.position.x< -76)car.root.position.x=76;}
  else {car.root.position.z+=dir*dt*3.2;if(car.root.position.z>76)car.root.position.z=-76;if(car.root.position.z< -76)car.root.position.z=76;}
 });
 walkers.forEach(w=>{const t=trafficClock*w.speed+w.phase;w.root.position.x=w.origin.x+Math.sin(t)*w.radius;w.root.position.z=w.origin.z+Math.cos(t*.7)*w.radius;w.root.rotation.y=Math.atan2(Math.cos(t),-Math.sin(t));});
});
// Restore completed learning modules and show accurate progress.
const completedModules=modules.filter((_,i)=>localStorage.getItem("cyberverse-module-"+i)==="complete").length;
if(completedModules){$("progress").style.width=(completedModules/modules.length*100)+"%";$("status").innerHTML="LEARNING PROGRESS <b>"+Math.round(completedModules/modules.length*100)+"%</b>";$("objective").textContent=completedModules+" / "+modules.length+" academy modules completed";}
window.addEventListener("keydown",e=>{if(e.code==="KeyM"&&!e.repeat){$("academy-nav").classList.toggle("nav-hidden");}});
toast("NOVA CITY EXPANDED · LIVE TRAFFIC AND CITIZENS ONLINE");
// NOVA CITY TITLE SEQUENCE — clear entry point and control briefing.
paused=true;
const intro=document.createElement("section");
intro.id="intro-screen";
intro.innerHTML='<div class="intro-kicker">TERVA TECHNOLOGIES PRESENTS</div><div class="intro-mark">C<span>YBER</span>VERSE</div><h1>NOVA CITY</h1><p class="intro-copy">A city-wide signal anomaly has been detected. Enter the district, trace the source and learn to defend the digital world.</p><div class="intro-rule"></div><div class="intro-controls"><span><b>W A S D</b> MOVE</span><span><b>MOUSE</b> LOOK</span><span><b>SHIFT</b> SPRINT</span><span><b>V</b> CAMERA</span></div><button id="enter-city">ENTER NOVA CITY <span>↗</span></button><div class="intro-foot">CHAPTER 01 · FIRST SIGNAL · SINGLE PLAYER</div>';
$("app").appendChild(intro);
$("enter-city").addEventListener("click",()=>{paused=false;intro.classList.add("intro-exit");window.setTimeout(()=>intro.remove(),500);toast("MISSION STARTED · TRACE THE SIGNAL AT CYBER DEFENCE HQ")});