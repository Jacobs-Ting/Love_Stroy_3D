function makeWorld(canvas){
const T=THREE,r=new T.WebGLRenderer({canvas,alpha:true,antialias:true}),cam=new T.OrthographicCamera(-6,6,4,-4,.1,100)
r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
let liveScene,petStart,petSet,arena,s,deskPhone,cup,weapon,chair,key,actors,fx,boss,title,game,act,progress,start,meal
const ink=0x252543,wood=0xc27a59,gold=0xffb75c,leaf=0x41ad99,white=0xffe5cb
function put(p,o,x,y,z){p.add(o);o.position.set(x,y,z);return o}
function group(p,...a){return put(p,new T.Group,...a)}
function mesh(p,g,c,x,y,z,lit=false){
let m=put(p,new T.Mesh(g,lit?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,flatShading:true})),x,y,z)
m.castShadow=!lit;m.receiveShadow=!lit;return m}
const box=(p,c,x,y,z,w,h,d,l)=>mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z,l)
function ball(p,c,x,y,z,w,h=w,d=w,l){let o=mesh(p,new T.SphereGeometry(1,12,9),c,x,y,z,l);o.scale.set(w,h,d);return o}
const cone=(p,c,x,y,z,a,b,h,l)=>mesh(p,new T.CylinderGeometry(a,b,h,12),c,x,y,z,l)
function light(x,y,z,c,i){put(s,new T.PointLight(c,i,6),x,y,z)}
function plant(x,y,z,k=1){let p=group(s,x,y,z);p.scale.setScalar(k);cone(p,white,0,.24,0,.37,.25,.48);cone(p,wood,0,.5,0,.32,.32,.03)
for(let i=0;i<9;i++){let a=i*2.4;let b=ball(p,i%2?leaf:0x23877e,.32*Math.sin(a),.93+i*.035,.32*Math.cos(a),.16,.54,.17);b.rotation.z=-.72*Math.sin(a);b.rotation.x=.72*Math.cos(a)}}
function person(x,z,girl,role,outfit={}){
let p=group(s,x,0,z),body=group(p,0,role?0:.07,0),head=group(body,0,2.03,0),skin=role===2?0xd88754:0xffbb92,hair=outfit.hair??(role===1?0xe3dbff:girl?0x63303a:0x241e32),c=outfit.color??(role===1?0x593299:role?0x90412d:girl?0xff977e:0x429399)
let width=role===2?.66:.43
cone(body,c,0,1.1,0,width,width*.86,.85);cone(body,white,0,1.49,0,.21,.29,.14)
if(role===1)cone(body,c,0,.61,0,.34,.69,1.2)
for(let i of [-1,1]){
ball(body,ink,i*.23,role?.42:.76,role?0:.31,.22,role?.43:.21,role?.2:.48)
if(!role)box(body,ink,i*.23,.56,.62,.32,.53,.31)
ball(body,ink,i*.24,role?.14:.39,role?.08:.74,.24,.14,.31)
ball(head,skin,i*.573,0,0,.12,.15,.12)
ball(head,ink,i*.235,.005,.503,.048,.079,.039)
ball(head,0xf3847a,i*.34,-.115,.444,.092,.042,.03)
ball(head,hair,i*.5,.22,.14,.14,.32,.24)
if(girl&&!outfit.hat)ball(head,hair,i*.46,-.01,-.21,.23,.67,.35)
}
if(outfit.hat){
 ball(head,0xfff3d7,0,.51,-.05,.73,.55,.71)
 ball(head,0xfff3d7,0,.43,.49,.71,.065,.56)
 ball(head,hair,0,.06,-.73,.27,.55,.27)
}
ball(head,skin,0,0,0,.61,.575,.55)
ball(head,hair,0,.325,-.09,.665,.49,.62)
for(let i=-2;i<=2;i++)ball(head,hair,i*.194,.45-Math.abs(i)*.052,.406,.182,.26,.18).rotation.z=.48
if(!girl&&!role&&outfit.glasses!==false)for(let i of [-1,1])mesh(head,new T.TorusGeometry(.165,.021,6,20),ink,i*.228,.003,.55)
if(!girl&&!role&&outfit.glasses!==false)box(head,ink,0,0,.55,.15,.032,.03)
if(role===2)ball(head,hair,0,-.31,.31,.51,.33,.31)
let mouth=mesh(head,new T.TorusGeometry(.086,.016,6,12,Math.PI),0x882f37,0,-.153,.534);mouth.rotation.z=Math.PI
let arms=[]
for(let i of [-1,1]){let a=group(body,i*width,1.34,0);arms.push(a);ball(a,role===2?skin:c,0,-.27,0,role===2?.28:.177,.4,.19);ball(a,skin,0,-.65,0,.155,.17,.154);if(role)ball(a,gold,0,0,0,.27,.17,.27)}
let phone=box(arms[0],ink,0,-.79,0,.35,.1,.61);box(phone,0x9affff,0,-.059,0,.31,.02,.55,true)
if(role){let w=group(p,role===2?1.19:.86,0,role===2?.07:.55);if(role===2)weapon=w;cone(w,wood,0,1.2,0,.06,.06,2.4);if(role===1){ball(w,0x69ffdf,0,2.5,0,.21,.34,.21,true);for(let i of [-1,1])cone(head,gold,i*.44,.74,0,0,.14,.57);let sk=group(p,-.8,.48,.48);ball(sk,white,0,0,0,.31);box(sk,white,0,-.2,.1,.33,.24,.28);for(let i of [-1,1])ball(sk,ink,i*.12,0,.27,.083)}
else for(let i of [-1,1])box(w,0xadc5de,i*.25,2.15,0,.48,.7,.17).rotation.z=i*.32}
else {box(p,ink,0,.99,-.46,1.18,1.46,.23);box(p,ink,0,.5,0,1.18,.2,1);cone(p,ink,0,.25,0,.12,.36,.5)}
actors.push({p,head,arms,body,phone,x,role});return p}
function build(n){
if(s)s.traverse(o=>{if(o.geometry){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}})
liveScene=petSet=arena=null;s=new T.Scene;actors=[];fx=[];boss=meal=deskPhone=cup=weapon=null
s.add(new T.HemisphereLight(0xfff1ff,0xb2a3ff,1.56))
let sun=put(s,new T.DirectionalLight(0xffe7d0,2),4,9,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7});sun.shadow.bias=-.0006
box(s,0x36365e,0,-.34,0,8.5,.47,6.5);box(s,0x7778a4,0,-.11,0,8.54,.09,6.54)
for(let i=0;i<16;i++)box(s,game?0x515174:n===1?0xde9e88:n===2?wood:0x8985aa,0,-.05,i*.4-3,8.4,.1,.394)
const meet=()=>makeEncounter({s,T,group,box,ball,cone,mesh,light,plant,person,actors,wood,ink,white,gold},n)
if(n===10||n===11||n===13||n===14||n===15||n===16){liveScene=meet();return}
if(n===8||n===9){
 const teal=0x367878
 box(s,0xbc865d,0,.01,0,8.4,.07,6.4)
 box(s,teal,0,1.94,-3.09,8.4,3.9,.18)
 box(s,0xffd0a3,-4.1,1.94,0,.2,3.9,6.35)
 for(let i=-1;i<=1;i++){
 let x=i*2.48
 box(s,0x633f3a,x,2.24,-2.91,2.33,2.82,.19)
 box(s,0xffcd91,x,2.24,-2.79,2.13,2.61,.05,true)
 for(let k=-2;k<=2;k++)box(s,k%2?0xd28777:0xdd9e75,x+k*.41,1.37,-2.72,.4,.8+.6*Math.cos(k*8+i),.06)
 box(s,wood,x,2.24,-2.64,.09,2.74,.13)
 box(s,wood,x,2.71,-2.64,2.24,.09,.13)
 box(s,wood,x,.86,-2.61,2.37,.15,.6)
 cone(s,ink,x,n===9?4.53:3.78,-.42,.025,.025,1.07)
 cone(s,teal,x,n===9?3.92:3.17,-.42,.17,.52,.5)
 ball(s,0xffed9a,x,n===9?3.68:2.93,-.42,.19,.19,.19,true)
 light(x,2.69,-.42,0xffb354,5)
 }
 for(let i=0;i<3;i++){box(s,wood,-3.74,1.23+i*.76,-.3,.58,.1,3.74);for(let k=0;k<8;k++)box(s,[teal,gold,0xbb7256][(k+i)%3],-3.68,1.54+i*.76,k*.21-1.8,.34,.52,.19)}
 plant(-3.7,2.79,1,.6);plant(3.53,0,-2,1.19);plant(-3.44,0,2.35,1.1)
 box(s,0x8e5254,0,.09,.1,6.36,.08,4.78)
 box(s,wood,0,1.22,0,5.94,.19,1.99)
 for(let side of [-1,1]){
 for(let x of [-2.55,2.55])box(s,ink,x,.65,side*.76,.16,1.24,.16)
 for(let x of [-2.1,-.7,.7,2.1]){
 let z=side*1.56
 box(s,teal,x,.72,z,1.09,.15,.93)
 box(s,teal,x,1.13,z+side*.43,1.09,.87,.14)
 for(let dx of [-.42,.42])for(let dz of [-.32,.32])box(s,wood,x+dx,.4,z+dz,.09,.64,.09)
 cone(s,white,x,1.34,side*.55,.31,.29,.055)
 if(n===8&&side<0&&Math.abs(x)<1){
 cone(s,white,x,1.53,-.55,.178,.125,.35)
 cone(s,x<0?0x502914:0xd89662,x,1.71,-.55,.159,.159,.01)
 box(s,ink,x+.41,1.36,-.55,.26,.06,.48)
 }
 }
 }
 box(s,white,0,1.04,-2.42,.46,.29,.14)
 for(let x of [-.12,.12])box(s,ink,x,1.04,-2.33,.058,.12,.025)
 plant(0,1.32,.15,.5);if(n===9)liveScene=meet();return
}
if(n===6||n===7){petSet=workshop({T,s,group,box,ball,mesh,cone,light,person},n===7);return}
if(n===5){arena=makeArena({T,s,group,box,ball,mesh,cone,light,person});return}
if(game){
for(let i=-3;i<=3;i++){let h=i%2?6:3;for(let j=0;j<h;j++)box(s,0x494368,i*1.21,.28+j*.57,-2.7,1.17,.54,.8);if(h===6)box(s,0x726288,i*1.21,3.51,-2.7,1.39,.2,1)}
for(let x of [-3.5,3.5]){cone(s,ink,x,.55,0,.4,.25,1.1);for(let i=0;i<5;i++)cone(s,i%2?gold:0xff7235,x+.14*Math.sin(i*4),1.44,.14*Math.cos(i*4),0,.21,.6+i*.11,true);light(x,1.9,0,0xff6712,12)}
person(-1.36,1,true,1).rotation.y=.45;person(1.31,1,false,2).rotation.y=-.16
boss=group(s,0,1.65,-1.55);let color=[0xb74763,0x4e8add,0x8c4acc,0x39987a,0xd87525][progress%5]
mesh(boss,new T.DodecahedronGeometry(1.04),color,0,0,0)
for(let i of [-1,1]){cone(boss,gold,i*.69,.85,0,0,.32,1.26).rotation.z=-i*.45;ball(boss,0xffed80,i*.36,.1,.88,.19,.06,.07,true).rotation.z=i*.38}
for(let i=0;i<28;i++)fx.push(ball(s,i%2?0x73ffe5:gold,0,0,0,.069,.069,.069,true))
return}
let b=n===1||n===12,h=n===2||n===12
box(s,h?0x534253:0x41456f,-4.1,2,0,.2,4,6.4)
box(s,ink,0,2,-3.1,8.4,4,.2)
box(s,0x283268,0,2.4,-2.98,8,.01+3,.05,true)
for(let i=0;i<24;i++){let x=i*.335-3.84,H=.6+1.65*(.5+.5*Math.sin(i*79));box(s,0x171f48,x,.89+H/2,-2.91,.33,H,.05,true)
for(let j=0;j<H/.2;j++)if((i+j)%3)box(s,j%2?0xffcf89:0x7ba8ff,x,.9+j*.2,-2.86,.135,.069,.026,true)}
if(b)for(let i=0;i<9;i++)cone(s,0x44d6d9,1.42,1.12+i*.29,-2.65,.32,.22,.27,true)
for(let i=-4;i<=4;i+=2)box(s,ink,i,2.4,-2.75,.12,3.2,.18)
box(s,ink,0,3.98,-2.82,8.4,.17,.39);box(s,wood,0,.93,-2.78,8.4,.15,.49)
for(let j=0;j<2;j++){box(s,wood,-3.72,2+j,0,.62,.1,3.56);for(let i=0;i<7;i++)box(s,[leaf,gold,0xec7f89,white][(i+j)%4],-3.71,2.31+j,i*.2-1.55,.45,.52,.17)}
plant(-3.69,2.06,1,.53);plant(-3.14,0,2.36,1.24);plant(3.33,0,-1.97,1.36)
if(h){
 // Closed curtains and a quilted daybed distinguish the apartment.
 for(let i=0;i<12;i++)box(s,0x885684,-3.85+i*.37,2.46,-2.49,.4,3.12,i%2?.33:.18)
 box(s,0x34304e,-2.63,.39,-1.35,2.51,.67,1.52)
 box(s,0xf5ba96,-2.63,.81,-1.35,2.52,.28,1.54)
 box(s,0x558698,-2.17,1,-1.35,1.63,.17,1.57)
 ball(s,white,-3.47,1.13,-1.35,.32,.23,.61)
 for(let j=0;j<9;j++)ball(s,gold,-3.8+j*.48,3.66-.36*Math.sin(j*.39),-2.1,.067,.067,.067,true)
 light(-2.3,2,-1.38,0xff8249,6)
}
if(b){
 for(let x of [-3.7,3.75])box(s,0xd78291,x,2.42,-2.52,.51,3.1,.23)
 for(let j=0;j<3;j++)box(s,[0xffaa99,white,0xaa718c][j],2.03,.17+j*.26,2.38,1.09,.24,.86)
}
box(s,h?0x915267:b?0xffb999:0x476b95,0,.02,.25,5.7,.035,4.5)
person(-.65,-.6,b,0).rotation.y=.48
let desk=group(s,0,0,.93)
for(let x of [-2.4,2.4])for(let z of [-.72,.72])box(desk,ink,x,.59,z,.14,1.18,.14)
box(desk,wood,0,1.18,0,5.28,.19,1.98)
let screen=group(desk,1.32,1.37,.09);screen.rotation.y=-.32
box(screen,ink,0,.25,0,.15,.5,.15);box(screen,ink,0,.73,0,1.76,1.09,.12)
box(screen,0x112848,0,.73,.07,1.65,.97,.02,true)
for(let i=0;i<40;i++)box(screen,b?0xffbad0:0x67ffe9,i*.039-.76,b?.54+i%4*.13:.51+.56*Math.exp(-((i-21)**2)/16)+.05*Math.sin(i*3),.73/8,.038,b?.046:.064,.02,true)
box(desk,ink,-.2,1.32,-.34,1.09,.07,.46)
for(let i=0;i<10;i++)box(desk,0xb3b3ce,i*.1-.65,1.36,-.34,.078,.014,.32)
deskPhone=group(desk,-.44,1.31,.44);box(deskPhone,ink,0,0,0,.38,.06,.62);box(deskPhone,0x89cdff,0,.04,0,.32,.01,.54,true)
if(!b&&!h){box(desk,0xbbb7ce,-1.8,1.64,.24,1.24,.71,.94);box(desk,ink,-1.96,1.66,.72,.75,.49,.02)
for(let i=0;i<19;i++)box(desk,0x93ff81,-2.27+i*.035,1.65,.74,.023,.07+.25*Math.abs(Math.sin(i*.3)),.02,true)
for(let y of [1.5,1.77])ball(desk,ink,-1.39,y,.74,.1)
box(desk,leaf,.34,1.31,.63,.84,.04,.49);for(let i=0;i<4;i++)box(desk,ink,.1+i*.16,1.35,.63,.11,.05,.18)}
if(b){box(desk,white,-1.64,1.32,.27,1.2,.07,.88);for(let i=0;i<5;i++)box(desk,wood,-1.64,1.36,i*.12,.84,.01,.02);box(screen,ink,0,0,.45,1.79,.07,1)}
if(h){meal=group(desk,-1.64,1.37,.31);box(meal,white,0,0,0,1.2,.15,.85);for(let i=0;i<7;i++)ball(meal,[gold,leaf,wood][i%3],Math.sin(i*4)*.4,.13,.17*Math.cos(i),.16);mesh(desk,new T.TorusGeometry(.34,.065,8,20),ink,.18,1.39,.51).rotation.x=1.57;for(let i of [-1,1])ball(desk,ink,.18+i*.31,1.4,.51,.14)}
cup=group(desk,-1.41,1.49,-.58);cone(cup,b?0xffabaa:white,0,0,0,.18,.15,.43);cone(cup,wood,0,.22,0,.15,.15,.01)
cone(desk,ink,2.12,1.98,.2,.037,.037,1.4);cone(desk,ink,2.12,1.33,.2,.32,.34,.1);cone(desk,gold,2.12,2.76,.2,.26,.5,.59,true);ball(desk,0xfff2a1,2.12,2.48,.2,.2,.2,.2,true);light(2.1,2.36,1.13,0xff9944,6);light(-1,3,.4,0xffaf81,3)
}
function resize(){let w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;r.setSize(w,h,false);let v=Math.max(title?9.7:8.6,11*h/w);cam.top=v/2;cam.bottom=-v/2;cam.right=v*w/h/2;cam.left=-cam.right;cam.updateProjectionMatrix()}
new ResizeObserver(resize).observe(canvas)
function frame(now){requestAnimationFrame(frame);if(!s)return
let t=now*.001,u=(now-start)*.001,fight=act==='fight'||!!arena
cam.position.set(6.6+Math.sin(t*.32)*.34,7.85,12);cam.lookAt(0,1.54,0);cam.zoom=title?1:1.025+.016*Math.sin(t*.44);cam.updateProjectionMatrix()
for(let {p,head,arms,body,phone,x,role,seat,main} of actors){
body.position.y=(role?0:.07)+.023*Math.sin(t*3+x)
phone.visible=act==='phone'&&(!liveScene||main)
head.rotation.y=act==='turn'?-.49:Math.sin(t*1.4)*.13
head.rotation.x=phone.visible?.31:.12+.055*Math.sin(t*2)
arms.forEach((a,i)=>a.rotation.x=(phone.visible||act==="drink"||act==="eat")&&!i?-1.98:role?-.36:-1.38+.096*Math.sin(t*13+i*3))
p.position.z=seat??(role&&fight?1-Math.abs(Math.sin(u*4))*.91:role?1:-.6)
if(act==='return'&&role===1){
 let step=Math.min(1,u*.92)
 p.position.x=x+1.13*step;p.position.z=1+.11*Math.abs(Math.sin(step*2*Math.PI));p.rotation.y=1.31
 }else if(role===1&&!arena){p.position.x=x;p.rotation.y=.45}
 if(deskPhone)deskPhone.visible=!phone.visible
if(cup){cup.position.y=act==='drink'?1.93:1.49;cup.position.x=act==='drink'?-.85:-1.41}
if(weapon)weapon.rotation.x=fight?.65*Math.sin(u*5):0
if(meal){meal.position.y=act==='eat'?1.75:1.37;meal.position.z=act==='eat'?-.66:.31}}
if(boss){boss.visible=fight;boss.rotation.y=.46+.19*Math.sin(t*7);boss.position.y=1.63+.18*Math.cos(t*4);fx.forEach((o,i)=>{o.visible=fight;let a=t*(3+progress*.5)+i*2.4;o.position.set(Math.cos(a)*(1.32+.3*Math.sin(t*4)),.3+(i*.27+t*(progress%2?-2:2)+100000)%2.65,-.81+Math.sin(a)*1.28)})}
if(petSet){petSet(t,act,(now-petStart)*.001);cam.position.set(4.8,7.2,13);cam.lookAt(0,1.48,0)}
if(arena){arena(t,act);cam.position.set(2,10,13);cam.lookAt(0,1,0)}
if(liveScene){
 liveScene(t,u,act)
 const close=actors.length===2
 cam.position.set(close?2.24:5.1,close?6.15:9.9,13)
 cam.lookAt(0,1.53,0)
 if(close&&!title)cam.zoom=act==="date"||act==="pose"?1.03:1.31
 cam.updateProjectionMatrix()
}
r.render(s,cam)}
requestAnimationFrame(frame)
return (n,a,v,isTitle=false,revivedAt=0)=>{
 if(n>=6&&(key!==n+'-'+v||a!==act||title!==isTitle)){
 petStart=performance.now()-(revivedAt?Math.max(0,Date.now()-revivedAt):0)
 }
 title=isTitle;game=n===3||n===17||n>=5&&n<8;act=a;progress=v;start=performance.now();if(key!==n+'-'+v){key=n+'-'+v;build(n)}resize()}
}
