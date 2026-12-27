function makeEncounter({s,T,group,box,ball,cone,mesh,light,plant,person,actors,wood,ink,white,gold},scene){
 const crowd=scene===9,door=scene===10,teal=0x2c716c
 function guest(x,z,girl,angle,color,hair,main=false,size=.83){
 let p=person(x,z,girl,0,{color,hair,hat:main&&girl&&(crowd||door),glasses:(!main||scene===13||scene>=14)&&!girl})
 p.scale.setScalar(size);p.rotation.y=angle;p.position.y=.17
 if(crowd)p.children.slice(1).forEach(o=>o.visible=false)
 let actor=actors.at(-1)
 Object.assign(actor,{seat:z,main,girl})
 return actor
 }
 if(scene===14){
  const green=0x006345
  for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++)box(s,0xbdb7ac,i*1.2,.06,j*1.22,1.19,.12,1.21)
  box(s,green,0,2.08,-2.68,8.4,4.2,.57)
  for(let i=-2;i<=2;i++){
   let x=i*1.57
   box(s,0x273b3a,x,1.82,-2.33,1.56,3.4,.14)
   box(s,0xcb9970,x,1.86,-2.23,1.43,3.18,.06,true)
   box(s,0xffd9a1,x,2.7,-2.15,1.4,1.34,.06,true)
   box(s,0x304543,x,2.95,-2.08,1.48,.07,.08)
   if(i===0){box(s,gold,.54,1.62,-2.01,.07,.75,.1);continue}
   box(s,wood,x,1.09,-2.1,1.46,.12,.16)
   cone(s,ink,x,2.78,-2,.019,.019,.8)
   cone(s,green,x,2.39,-2,.085,.25,.28)
   ball(s,0xfff2a7,x,2.24,-2,.108,.108,.108,true)
  }
  box(s,green,0,3.82,-2.05,8.4,.91,.82)
  let canvas=document.createElement('canvas');canvas.width=1024;canvas.height=144
  let ctx=canvas.getContext('2d');ctx.font='bold 108px sans-serif';ctx.textAlign='center';ctx.fillStyle='white';ctx.fillText('S T A R B U C K S',512,111)
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
  let sign=new T.Mesh(new T.PlaneGeometry(5.2,.73),new T.MeshBasicMaterial({map,transparent:true}))
  s.add(sign);sign.position.set(0,3.83,-1.62)
  for(let i of [-1,1])plant(3.06*i,.13,-1.28,1.18)
  const pair=[guest(-1.05,.52,false,1.04,0x373d55,0x302033,true,1.02),guest(1.05,.52,true,-.86,0x253d67,0x5d2d2a,true,1.02)]
  pair.forEach(({p,body},i)=>{
   p.children.slice(1).forEach(o=>o.visible=false)
   body.children.filter(o=>o.position.y<1).forEach(o=>o.visible=false)
   for(let d of [-1,1]){box(p,ink,d*.2,.5,0,.33,.91,.39);ball(p,ink,d*.2,.12,.1,.22,.13,.3)}
   if(i)box(p,0x30549e,.51,.82,.26,.11,.7,.57)
  })
  return(t,u,a)=>pair.forEach(({p,body,arms,head,phone},i)=>{
   const laugh=a==='laugh',read=a==='check'||a==='phone',wave=Math.sin(t*13+i)
   p.position.x=(i?1:-1)*(1.05+(a==='outside'?Math.max(0,1-u)*.78:0))
   body.position.y=.07+(laugh?.055*wave:.017*Math.sin(t*2+i))
   body.rotation.x=laugh?.14+.1*wave:0
   head.rotation.x=laugh?-.22+.12*wave:read?.42:.04
   head.rotation.y=i?-.26:.22
   phone.visible=read
   arms.forEach((arm,j)=>arm.rotation.x=read&&!j?-1.91:laugh?-.91+.16*wave:-.24)
  })
 }
 if(scene===16){
  const lamps=[]
  for(let x=-4;x<=4;x++)for(let z=-3;z<=3;z++)box(s,(x+z)%2?0x494863:0x414058,x*.92,.03,z*.91,.9,.07,.89)
  for(let i=-4;i<=4;i++){
   const h=1.1+1.2*Math.abs(Math.sin(i*11))
   box(s,0x252947,i*.93,h/2,-2.93,.89,h,.45)
   for(let j=0;j<6;j++)box(s,j%2?0xffd68b:0x87bbc1,i*.93,h*(.1+j*.15),-2.69,.51,.054,.04,true)
  }
  for(let i=0;i<8;i++){
   cone(s,0x315366,0,.4+i*.48,-2.4,.5,.38,.48)
   cone(s,0x86cacc,0,.59+i*.48,-2.4,.51,.51,.045,true)
  }
  cone(s,gold,0,4.41,-2.4,.026,.18,1,true)
  for(let side of [-1,1]){
   let x=side*2.63
   for(let j=0;j<4;j++)cone(s,j%2?0x13584a:0x1e7053,x,1.08+j*.7,-.45,0,1.25-j*.18,1.96)
   for(let j=0;j<62;j++){
    let y=.45+j*.052,a=j*.51,r=1.16-y*.241
    lamps.push(ball(s,j%5?0xffda81:0xf35a52,x+r*Math.cos(a),y,-.45+r*Math.sin(a),j%5?.058:.104, j%5?.058:.104,j%5?.058:.104,true))
   }
   let star=group(s,x,4.05,-.45)
   for(let j=0;j<2;j++)mesh(star,new T.OctahedronGeometry(.29),0xffdf85,0,0,0,true).scale.set(j?1:.4,j?.4:1.32,.45)
   light(x,2,.38,0xffad46,5)
   for(let j=0;j<3;j++){
    let g=group(s,x+side*(j-1)*.72,.34,1+j%2*.37)
    box(g,[0xc24147,0xd8a053,0x16736b][j],0,0,0,.63,.55,.6)
    box(g,white,0,0,0,.11,.57,.62);box(g,gold,0,0,0,.65,.09,.62)
   }
  }
  for(let i=-12;i<=12;i++)lamps.push(ball(s,0xffdf91,i*.32,2.72+i*i*.008,-1.66,.067,.067,.067,true))
  let pair=[guest(-.78,1,false,.7,0x26334a,0x242030,true,.96),guest(.78,1,true,-.54,0xdca578,0x562829,true,.91)]
  pair.forEach(({p,body},i)=>{
   p.children.slice(1).forEach(o=>o.visible=false)
   body.children.filter(o=>o.position.y<1).forEach(o=>o.visible=false)
   for(let d of [-1,1]){box(p,ink,d*.18,.48,0,.32,.88,.36);ball(p,ink,d*.18,.12,.08,.2,.13,.28)}
   let wrap=i?white:0x535569
   cone(body,wrap,0,1.48,0,.44,.47,.21);box(body,wrap,.14,1.16,.39,.22,.62,.12)
  })
  return(t,u,a)=>{
   let pose=a==='pose'
   pair.forEach(({p,head,arms},i)=>{
    p.position.x=(i?1:-1)*(pose?.55:.81);p.rotation.y=pose?.15:i?-.56:.8
    head.rotation.z=pose?(i?.13:-.08):0
    arms.forEach((arm,j)=>arm.rotation.x=pose&&!i&&j?1.29:-.17)
   })
   lamps.forEach((b,i)=>b.scale.setScalar((i%5?.06:.087)*(1+.28*Math.sin(t*3+i))))
  }
 }
 if(scene===13||scene===15){
  box(s,0x8595ad,0,.04,0,8.4,.1,6.4)
  box(s,0xdee2df,-4.1,2,0,.2,4,6.4)
  box(s,0xafcfec,0,2,-3.1,8.4,4,.16,true)
  for(let i=0;i<16;i++){
   let h=1.66+Math.sin(i*23)*.98,x=i*.52-3.9
   box(s,0x7997ac,x,h/2,-2.95,.49,h,.12)
   for(let j=0;j<h-.2;j+=.31)box(s,0xa5c5dd,x,j,-2.87,.35,.09,.04)
  }
  for(let i=-4;i<=4;i+=2)box(s,ink,i,2,-2.74,.09,4,.11)
  box(s,ink,0,3.93,-2.74,8.25,.14,.12)
  box(s,wood,0,.88,-2.65,8.21,.16,.39)
  if(scene===15){
   box(s,ink,-3.92,2.33,-.2,.12,2.28,3.9)
   box(s,0xdce2f1,-3.83,2.33,-.2,.08,2.13,3.71)
   for(let i=-8;i<=8;i++)box(s,teal,-3.76,2.19+.36*Math.sin(i*.53),i*.19,.04,.095,.19)
  }else{
  box(s,0x006345,-3.9,2.33,-.2,.12,2.33,4.26)
  for(let j=0;j<3;j++){
   box(s,wood,-3.63,1.4+j*.72,-.18,.56,.08,3.73)
   for(let i=0;i<7;i++)cone(s,white,-3.6,1.65+j*.72,-1.73+i*.49,.15,.11,.42)
  }
  for(let x of [-2.4,2.4]){
   cone(s,ink,x,3.75,-.6,.025,.025,1.26)
   cone(s,0x006345,x,3.14,-.6,.19,.47,.44)
   ball(s,0xffe38d,x,2.91,-.6,.16,.16,.16,true)
  }
  for(let x of [-1.62,1.62]){
   cone(s,white,x,1.57,.89,.19,.14,.54)
   cone(s,0x006345,x,1.56,.89,.184,.166,.2)
   cone(s,ink,x,1.85,.89,.2,.21,.06)
  }
  }
  plant(-3.14,.08,1.98,1.26);plant(3.15,.08,-1.82,1.58)
  box(s,0xc69d7a,0,1.21,.61,4.19,.16,1.72)
  for(let x of [-1.73,1.73])for(let z of [-.06,1.28])box(s,ink,x,.65,z,.11,1.17,.11)
  box(s,0x285bab,1.02,1.33,.79,.99,.07,.95)
  box(s,white,1.02,1.37,.61,.69,.02,.46)
  let page=group(s,0,1.33,.65)
  box(page,0xf7f6f1,0,0,0,1.06,.03,1.16)
  for(let i of [-1,1])box(page,ink,0,.026,0,.87,.015,.028).rotation.y=i*.53
  mesh(page,new T.TorusGeometry(.18,.021,6,22),0xbd2a27,0,.052,0).rotation.x=Math.PI/2
  const man=guest(-1.17,-.48,false,.84,0x373d55,0x302033,true,1.05)
  const woman=guest(1.19,-.48,scene!==15,-.69,scene===15?0x557785:0x253d67,scene===15?0x676477:0x5d2d2a,true,1.05)
  return(t,u,a)=>{
   page.position.x=a==='intro'?-.79:a==='diagram'?-.79+.93*Math.min(1,u*1.65):.14
   man.head.rotation.x=woman.head.rotation.x=a==='diagram'?.42:.04
   man.head.rotation.y=.32;woman.head.rotation.y=-.34
   if(a==='diagram')man.arms[1].rotation.x=-1.77
  }
 }
 if(crowd){
 for(let i=0;i<4;i++){
 let x=-2.1+1.4*i
 guest(x,-1.63,i===1||i===2,.12,[0xe9ab31,0x252033,0xd97891,0x46728b][i],[0x2b2034,0xc6bccc,0x522541,0x382331][i],i===0)
 guest(x,1.63,i===0||i===3,Math.PI,[0x8869ab,0xb85843,0x506276,0x73bab6][i],[0x813638,0x201c2a,0x663d23,0x5d2d2a][i],i===3)
 for(let k of [-1,1])for(let j=0;j<3;j++)ball(s,j===0?0x49a368:0xe9904a,x+.124*(j-1),1.42,.55*k,.107,.083,.12)
 }
 for(let i=-4;i<=4;i++)cone(s,[gold,teal,0xff8290][(i+6)%3],i*.83,3.45+.022*i*i,-2.21,.23,0,.49,true)
 return (t,u,a)=>{
 actors.forEach(({head,p,x,main,girl})=>{
 head.rotation.y=.29*Math.sin(t*1.56+x+p.position.z)
 if(main&&a===(girl?'her':'him'))head.rotation.y=.69
 if(girl&&main)p.rotation.y=2.31+.12*Math.cos(t)
 })
 }
 }
 box(s,0xad6f50,0,.04,0,8.4,.1,6.4)
 box(s,0x486966,0,2,-3.1,8.4,4,.22)
 box(s,0x9f6043,-4.1,2,0,.2,4,6.34)
 for(let i=0;i<6;i++){
 let x=-3.48+i*1.38
 box(s,0x6f392a,x,2.16,-2.93,1.37,3.23,.17)
 box(s,0xffbf84,x,2.18,-2.8,1.21,3,.05,true)
 for(let j=0;j<3;j++)box(s,[0xdf8470,0xe9a470,0xc77567][j],x+(j-1)*.39,1.2,-2.71,.39,1+Math.sin(i*7+j)*.72,.07)
 box(s,wood,x,2.74,-2.65,1.36,.09,.13)
 }
 box(s,0x644232,0,.83,-2.6,8.2,.21,.72)
 for(let i=0;i<3;i++){
 box(s,wood,-3.69,1.15+i*.86,-.55,.73,.12,3.12)
 for(let j=0;j<7;j++)box(s,[teal,0xdd7045,0xffde93][(i+j)%3],-3.7,1.51+i*.86,-1.69+j*.29,.47,.62,.23)
 }
 for(let x of [-2.66,2.66]){
 cone(s,ink,x,3.76,-.95,.025,.025,1.12)
 cone(s,0xd77c45,x,3.26,-.95,.17,.52,.5)
 ball(s,0xffed99,x,3,-.95,.19,.19,.19,true);light(x,2.76,-.95,0xffae55,6)
 }
 plant(-3.24,.08,2.03,1.3);plant(3.45,.08,-2.13,1.27);plant(-2.35,.9,-2.57,.72)
 for(let i=0;i<13;i++)ball(s,gold,i*.58-3.5,3.88-.39*Math.sin(i*.26),-2.3,.062,.062,.062,true)
 cone(s,0x9a5459,0,.1,.2,2.66,2.72,.09)
 const table=group(s,0,0,.55)
 cone(table,ink,0,.59,0,.12,.29,1.11)
 cone(table,wood,0,1.13,0,1.29,1.26,.17)
 cone(table,0xefbd86,0,1.225,0,1.25,1.25,.036)
 for(let sign of [-1,1]){
 let x=.68*sign
 cone(table,white,x,1.26,.47,.295,.28,.03)
 cone(table,sign===1?0xc78651:0x582f26,x,1.52,.47,.184,.148,.52)
 cone(table,white,x,1.79,.47,.183,.18,.035)
 cone(table,ink,x,1.96,.47,.018,.018,.35)
 }
 const drinks=table.children.slice(3)
 let mobile=group(table,.42,1.29,-.17)
 box(mobile,ink,0,0,0,.47,.069,.78);box(mobile,0x78d4ff,0,.039,0,.42,.019,.71,true)
 const spark=group(s,0,1.94,.28)
 for(let i=0;i<2;i++)mesh(spark,new T.OctahedronGeometry(.39),0xffeb82,0,0,0,true).scale.set(i?1.04:.43,i?.39:1.36,.52)
 const bits=Array.from({length:18},(_,i)=>ball(spark,i%2?gold:white,0,0,0,.044,.044,.044,true))
 let man=guest(-1.29,-.38,false,.81,0xe9ab31,0x302033,true,1.03)
 let woman=guest(1.32,-.38,true,-.66,0x73bab6,0x5d2d2a,true,1.03)
 if(door){
 // At the entrance she is standing, so hide the seat and replace the bent legs.
 woman.p.children.slice(1).forEach(o=>o.visible=false)
 woman.body.children.slice(2,10).forEach(o=>{if(o.position.y<1)o.visible=false})
 for(let i of [-1,1]){box(woman.p,ink,i*.2,.49,0,.32,.93,.38);ball(woman.p,white,i*.2,.12,.07,.2,.13,.29)}
 }
 return (t,u,a)=>{
 const wait=a==='wait',arrival=a==='arrive',turn=a==='turnBack',facing=a==='face'||a==='buzz'
 drinks.forEach(o=>o.visible=!door&&a!=='talk')
 if(door){
 woman.p.visible=!wait;woman.p.position.x=arrival?2.24-.52*Math.min(1,u):1.72
 woman.p.rotation.y=-.97
 man.p.rotation.y=turn?-.44+1.79*Math.min(1,u*1.35):facing?1.35:-.44
 man.head.rotation.y=turn?.34:0;man.head.rotation.x=a==="buzz"?.44:.08
 mobile.position.x=-.54+(a==="buzz"?.045*Math.sin(u*59)*Math.exp(-u*4):0)
 man.phone.visible=false;woman.phone.visible=a==="phone"||a==="buzz"
 }else{
 mobile.position.x=a==='slide'?.48-.95*Math.min(1,u):['near','glow','success'].includes(a)?-.47:.48
 man.head.rotation.x=woman.head.rotation.x=['near','glow','success'].includes(a)?.45:.09
 man.arms[1].rotation.x=a==='near'?-1.42:-1.08
 }
 spark.visible=['glow','success'].includes(a)
 spark.scale.setScalar(a==='glow'?Math.min(1,u*1.55):1)
 spark.rotation.y=.44+.42*Math.cos(t*2)
 bits.forEach((b,i)=>b.position.set(.77*Math.sin(t+i*3),.8*Math.sin(t*1.7+i*5),.69*Math.cos(t+i*3)))
 }
}
