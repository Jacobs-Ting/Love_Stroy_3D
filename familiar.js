function workshop({T,s,group,box,ball,mesh,cone,light,person},practice){
 const dark=0x302749,gold=0xffbd59,glow=0xffeb9a,mint=0x65f6db
 const ring=(p,r,y,c)=>{let o=mesh(p,new T.TorusGeometry(r,.034,6,56),c,0,y,0,true);o.rotation.x=Math.PI/2;return o}
 for(let i=-3;i<=3;i++){
 let x=i*1.16,h=i%2?3.1:2.33
 box(s,dark,x,h/2,-2.98,1.12,h,.42)
 box(s,gold,x,h,-2.98,1.17,.1,.51)
 if(i%2){mesh(s,new T.OctahedronGeometry(.32),mint,x,2.03,-2.69,true).scale.y=1.8}
 else if(!practice)for(let j=0;j<3;j++){box(s,0x9c5864,x,.45+j*.67,-2.59,1.12,.1,.5)
 for(let k=-1;k<=1;k++){let y=.71+j*.67;ball(s,[mint,0xff9abd,0xbda3ff][k+1],x+k*.32,y,-2.61,.13,.17,.13);cone(s,gold,x+k*.32,y+.18,-2.61,.065,.061,.12)}}
 }
 for(let i of [-1,1]){
 cone(s,dark,3.55*i,.79,-.56,.42,.6,1.58)
 cone(s,gold,3.55*i,1.59,-.56,.52,.46,.13)
 mesh(s,new T.OctahedronGeometry(.36),mint,3.55*i,2.27,-.56,true).scale.y=1.52
 light(3.55*i,2.55,-.56,mint,5)
 }
 cone(s,dark,0,.18,0,2.72,2.91,.34)
 ring(s,2.51,.38,gold);ring(s,2.24,.38,mint)
 for(let j=0;j<12;j++){let a=j*Math.PI/6;mesh(s,new T.OctahedronGeometry(.105),glow,Math.cos(a)*2.37,.41,Math.sin(a)*2.37,true)}
 let heroes=[person(-2.14,.17,true,1),person(2.04,.17,false,2)]
 heroes.forEach((p,i)=>{p.scale.setScalar(.74);p.rotation.y=i?-.42:.77})
 function fox(c){
 let p=group(s,0,0,0),cream=0xffe4bd
 ball(p,c,0,.5,0,.6,.62,.5)
 ball(p,cream,0,.48,.31,.41,.47,.25)
 ball(p,c,0,1.24,0,.87,.73,.7)
 let tail=group(p,.32,.36,-.21)
 ball(tail,c,.53,.35,-.21,.33,.7,.35).rotation.z=-.91
 ball(tail,cream,1,.71,-.22,.24,.32,.22).rotation.z=-.91
 for(let i of [-1,1]){
 let ear=group(p,i*.54,1.68,0);ear.rotation.z=-i*.39
 cone(ear,c,0,.23,0,.025,.39,1.13)
 cone(ear,0xff9981,0,.22,.16,.022,.23,.76)
 ball(p,cream,i*.33,.17,.29,.22,.16,.23)
 ball(p,dark,i*.34,1.3,.64,.085,.128,.062)
 ball(p,0xffffff,i*.32,1.35,.697,.029,.032,.017,true)
 ball(p,0xff9383,i*.49,1.13,.56,.12,.055,.06)
 ball(p,cream,i*.13,1.09,.65,.18,.139,.104)
 for(let j=0;j<3;j++)ball(p,cream,i*(.67+j*.1),.75-j*.12,-.12,.16,.44-.08*j,.15).rotation.z=-i*.91
 }
 ball(p,dark,0,1.17,.75,.076,.054,.04)
 let star=group(p,0,2.29,0)
 for(let i=0;i<2;i++)mesh(star,new T.OctahedronGeometry(.23),glow,0,0,0,true).scale.set(i?1.26:.45,i?.45:1.56,.55)
 ring(star,.39,-.11,gold)
 return {p,tail,star}
 }
 const pets=[fox(0xff9951),fox(0xffefd6),fox(0x9895bf)]
 const sparks=Array.from({length:30},(_,i)=>mesh(s,new T.OctahedronGeometry(.064),i%2?mint:glow,0,0,0,true))
 light(0,3,1,0xffaa48,6)
 return (t,mode,u)=>{
 let trio=mode==='three',magic=['star','revive','practice'].includes(mode),rise=mode==='revive'?Math.min(1,u*1.45):1
 let merge=(mode==='merge'||mode==='star')&&u<1.2
 heroes.forEach((p,i)=>{p.visible=!trio;p.position.y=.36;p.position.z=.21;p.rotation.z=i?(1-rise)*1.47:0})
 pets.forEach(({p,tail,star},i)=>{
 p.visible=!i||trio;star.visible=magic||trio
 p.rotation.y=.47+Math.sin(t*1.7+i)*.18
 p.position.set(trio?[0,-1.62,1.62][i]:practice?1.42*(1-rise):0,.56+.12*Math.sin(t*3+i)+(practice?.49*(1-rise):0),i?0:.84)
 p.scale.setScalar(trio?.72:practice?.68:merge?Math.min(1,.15+u*1.12):1)
 tail.rotation.x=.45*Math.sin(t*4);star.rotation.y=t*2
 })
 sparks.forEach((b,i)=>{let a=i*2.4+t*1.6,r=merge?Math.max(.31,2.32-u*1.9):1.21+.33*Math.sin(i)
 b.visible=magic||trio||merge;b.position.set(Math.cos(a)*r,.5+(t+i*.38)%3,.71+Math.sin(a)*r);b.scale.setScalar(.72+.42*Math.cos(i+t*3))})
 }
}
