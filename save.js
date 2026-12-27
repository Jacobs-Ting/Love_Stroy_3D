let book=0
const offsets=[0,chapter2,chapter3,chapter4,chapter5,chapter6,story.length]
const slot=()=>['resume-teammate-v1','resume-shadow-v1','resume-familiar-v2','resume-meetup-v1','resume-corner-v3','resume-forever-v2'][book],first=()=>offsets[book]
const channels=['氏族','隊伍','私訊']
let storageOK=true
function fresh(speed=1){return {version:1,id:first(),answers:{},speed,chat:[]}}
function resolve(i,state){
 let node=story[i],answer=node.choices?.[state.answers[i]]
 if(node.responseTo!==undefined){
 let msg=story[node.responseTo].choices[state.answers[node.responseTo]][2],sender=node.scene===2?1:0
 return {...node,speaker:party[sender],text:msg,chat:[1,sender,msg]}
 }
 if(i>=chapter5){
 if(i<chapter6)node=encounter(node,state)
 if(answer&&node.local)return {...node,speaker:answer[3]||narr,text:answer[1],action:answer[2],choices:null}
 }else if(i>=chapter4){node=meetingNode(node,state);if(node.ballot)return node}
 if(!answer)return node
 if(node.branch)return {...node,speaker:narr,text:answer[1],action:answer[2],chat:[node.channel??(node.scene===6?2:1),answer[4],answer[3]],choices:null}
 if(node.scene===4)return {...node,text:answer[1],speaker:narr,action:answer[2],choices:null}
 let sender=node.scene===2?0:1
 return {...node,speaker:party[sender],text:answer[1],chat:[1,sender,answer[1]],choices:null}
}
function records(state){
 let log=[],chat=[]
 for(let i=first();i<=state.id;i++){
 let node=resolve(i,state)
 log.push([node.speaker,node.text])
 if(node.work)log.push(['LinkedIn・'+node.work[0],node.work[1]])
 if(node.chat){let msg=node.chat;chat.push(msg);if(node.text!==msg[2])log.push([channels[msg[0]]+'・'+party[msg[1]],msg[2]])}
 }
 return {log,chat}
}
function load(){
 try{
 let d=JSON.parse(localStorage.getItem(slot()))
 if(book===5&&!d){
  d=JSON.parse(localStorage.getItem('resume-forever-v1'))
  const wedding=story.findIndex(n=>n.photo===2)
  if(d&&Number.isInteger(d.id)&&d.id>wedding&&d.id<=666){
   d.id=wedding+1
   for(const key of Object.keys(d.answers))if(+key>wedding)delete d.answers[key]
  }
 }
 if(book===4&&!d){
  d=JSON.parse(localStorage.getItem('resume-corner-v2'))
  if(d&&Number.isInteger(d.id)&&d.id>=520&&d.id<=550)d.id=story.findIndex(n=>n.scene===14)-2
 }
 if(book===4&&!d){
  d=JSON.parse(localStorage.getItem('resume-corner-v1'))
  const cafe=story.findIndex(n=>n.scene===11)
  if(d&&Number.isInteger(d.id)&&d.id>=chapter5&&d.id<=511){
   d.id=d.id>=478?cafe:d.id>=449?d.id-3:d.id>=443?443:d.id
   for(const k of Object.keys(d.answers))if(+k>d.id)delete d.answers[k]
  }
 }
 if(book===2&&!d){
  d=JSON.parse(localStorage.getItem('resume-familiar-v1'))
  const lastTry=story.findIndex(n=>n.go==='最後一次合成')
  if(d&&Number.isInteger(d.id)&&d.id>lastTry&&d.id<=329){
   d.id=lastTry
   for(const k of Object.keys(d.answers))if(+k>lastTry)delete d.answers[k]
   delete d.revivedAt
  }
 }
 if(!d||d.version!==1||!Number.isInteger(d.id)||!story[d.id]||d.id<first()||d.id>=offsets[book+1]||![0,1,2].includes(d.speed)||!Array.isArray(d.chat)||!d.answers||typeof d.answers!=='object'||Array.isArray(d.answers))return null
 for(let i=first();i<=d.id;i++)if(story[i].choices&&(i<d.id||i in d.answers)&&![0,1].includes(d.answers[i]))return null
 for(let k of Object.keys(d.answers))if(+k<first()||!story[k]?.choices||+k>d.id)return null
 d.chat=records(d).chat;return d
 }catch{return null}
}
function save(d){try{localStorage.setItem(slot(),JSON.stringify(d))}catch{storageOK=false}}
