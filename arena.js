// A small battlefield. Positive x points toward the opposing crystal.
function makeArena({T,s,group,box,ball,mesh,cone,light,person}){
 const blue=0x59eaff,red=0xff597a,stone=0x393559,brass=0xd89c52
 const gems=[],units=[],bits=[],heroes=[]
 for(let x=-4;x<=4;x++)for(let z=-3;z<=3;z++)
 box(s,(x+z)%2?0x514870:0x484465,x*.92,.035,z*.9,.9,.08,.88)
 for(let side of [-1,1]){
 let c=side<0?blue:red,x=side*3.28,z=-side*1.15
 for(let i=0;i<8;i++){
 let a=i*Math.PI/4
 let b=box(s,brass,x+.85*Math.cos(a),.21,z+.85*Math.sin(a),.16,.33,.16)
 b.rotation.y=-a
 }
 cone(s,stone,x,.24,z,.76,.95,.36)
 cone(s,c,x,.46,z,.75,.76,.09,true)
 cone(s,stone,x,.64,z,.51,.71,.3)
 let gem=group(s,x,1.8,z);gems.push(gem)
 let crystal=mesh(gem,new T.OctahedronGeometry(.67),c,0,0,0)
 crystal.scale.y=1.6
 let outline=new T.LineSegments(new T.EdgesGeometry(crystal.geometry),new T.LineBasicMaterial({color:0xfff5dd}))
 outline.scale.y=1.6;gem.add(outline)
 light(x,1.65,z,c,5)
 for(let i=0;i<2;i++)mesh(gem,new T.TorusGeometry(.79,.023,5,28),c,0,i*.24-.16,0,true).rotation.x=1.18+i*.87
 for(let i=0;i<7;i++){
 box(s,stone,side*(.43+i*.57),.34,-3,.55,.66,.47)
 if(i%2===0)box(s,stone,side*(.43+i*.57),.89,-3,.43,.53,.43)
 }
 let pole=side*2.72
 cone(s,brass,pole,1.72,-2.93,.035,.035,2.65)
 box(s,c,pole-side*.37,2.47,-2.93,.74,.91,.07,true)
 mesh(s,new T.OctahedronGeometry(.23),stone,pole-side*.37,2.48,-2.85).scale.z=.23
 for(let j=0;j<(side<0?6:8);j++){
 let p=group(s,0,.09,0)
 cone(p,c,0,.27,0,.14,.24,.43)
 ball(p,stone,0,.63,0,.21,.24,.21)
 box(p,c,0,.64,.18,.33,.065,.05,true)
 cone(p,brass,.22,.47,.08,.025,.025,.76)
 cone(p,c,.22,.95,.08,0,.076,.23,true)
 units.push({p,side,j})
 }
 }
 for(let i=0;i<2;i++){
 let p=person(i,1,!i,i+1);p.scale.setScalar(.61);heroes.push(p)
 }
 for(let i=0;i<32;i++)bits.push(mesh(s,new T.OctahedronGeometry(.075),i%3?red:0xffd68e,0,0,0,true))
 let beam=mesh(s,new T.CylinderGeometry(.03,.06,1,7),blue,0,0,0,true)
 const up=new T.Vector3(0,1,0),delta=new T.Vector3()
 let previous='',began=0
 return function animate(t,phase){
 if(previous!==phase){previous=phase;began=t}
 let age=t-began,fall=phase==='break',home=phase==='back'||phase==='escort',push=['push','flank','cover'].includes(phase)
 let line=home?-1.74:push||fall?1.49:0
 gems.forEach((g,i)=>{g.rotation.y=t*.91;g.position.y=1.84+.12*Math.sin(t*2+i);g.scale.setScalar(i&&fall?Math.max(0,1-age*3):1)})
 units.forEach(({p,side,j})=>{
 let attack=j>=2
 let x=attack?line+side*(.72+j%3*.41):side*2.47
 let z=attack?-2.04+(j-2)*.78:-side*1.13+(j?1:-1)*.86
 if(side===1&&j>=6){x=-1.77;z=(j-6)*.67+.2}
 p.position.set(x+.18*Math.sin(t*3+j),.095+.035*Math.sin(t*5+j),z+.13*Math.sin(t*2+j*8))
 p.rotation.y=-side*.73;p.visible=!fall||side<0
 })
 heroes.forEach((p,i)=>{
 let cover=phase==='cover'&&i,flank=phase==='flank'&&i
 let x=line+(i?.43:-.77),z=i?1.21:1.92
 if(cover)x=-.32
 if(phase==='escort'&&i){x=-.35;z=.6}
 if(flank)z=-.55
 let goalX=x+.19*Math.sin(t*4+i),goalZ=z-.28*Math.sin(t*3+i)
 if(!p.userData.placed){p.position.set(goalX,.08,goalZ);p.userData.placed=true}
 p.position.x+=(goalX-p.position.x)*.16;p.position.z+=(goalZ-p.position.z)*.16
 p.rotation.y=cover?-.97:.95
 })
 let target=home?gems[0]:gems[1]
 bits.forEach((b,i)=>{
 let a=i*2.4+t,r=fall?Math.min(2,age*2.5):.86
 b.visible=fall?age<2.2:push||home
 b.position.set(target.position.x+r*Math.cos(a),fall?Math.max(.12,1.9+age*(i%4)-4*age*age):.54+(i*.21+t)%2,target.position.z+r*Math.sin(a))
 b.scale.setScalar(fall?Math.max(0,2-age):1)
 })
 beam.visible=push&&Math.sin(t*7)>.05
 delta.subVectors(gems[1].position,heroes[0].position);delta.y-=1.2
 beam.position.copy(gems[1].position).addScaledVector(delta,-.5);beam.scale.y=delta.length();beam.quaternion.setFromUnitVectors(up,delta.normalize())
 }
}
