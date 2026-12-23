import {fresh,change,advance,valid} from './model.js'
const board=document.querySelector('#board'),modal=document.querySelector('dialog')
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const key='handoff.board.v1'
let s=fresh(), filter='All', incoming
try{let cache=JSON.parse(localStorage.getItem(key));if(valid(cache))s=cache}catch{}
function save(note){
  if(note)s.activity=[new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})+' · '+note,...s.activity].slice(0,40)
  try{localStorage.setItem(key,JSON.stringify(s))}catch{alert('Browser storage unavailable. Export before closing.')}
  modal.close();render()
}
const btn=(action,label,cls='',id='')=>`<button type="button" data-act="${action}" data-id="${id}" class="${cls}">${label}</button>`
function show(title,body){
  modal.innerHTML=`<div class="row"><h2>${title}</h2>${btn('close','Close','text')}</div>${body}`
  if(!modal.open)modal.showModal()
}
function render(){
 const all=s.items,open=all.filter(t=>!t.done),urgent=open.filter(t=>t.urgent&&!t.ack)
 const groups={'All':all,'Unclaimed':open.filter(t=>!t.ack),'Urgent':open.filter(t=>t.urgent),'Done':all.filter(t=>t.done)}
 const sorted=[...groups[filter]].sort((a,b)=>Number(a.done)-Number(b.done)||Number(b.urgent)-Number(a.urgent)||Number(!!a.ack)-Number(!!b.ack))
 const accepted=all.filter(t=>t.ack).length
 board.innerHTML=`<section class="hero"><div class="over">Juniper Café · Shift handover</div>
 <h1>${s.from} to ${s.to.toLowerCase()}</h1>
 <p>${open.length} open · ${urgent.length?urgent.length+' urgent awaiting acknowledgment':'No urgent items awaiting acknowledgment'}</p>
 <div class="actions">${btn('send','Share handover')}${btn('advance','Start next shift','alt')}</div></section>
 <div class="layout"><div><div class="row"><h2>Shift tasks</h2>${btn('add','＋ Add task','primary')}</div>
 <div class="filters">${Object.keys(groups).map(k=>btn('filter',k+' '+groups[k].length,k===filter?'on':'',k)).join('')}</div>
 ${sorted.map(t=>`<article class="card ${t.done?'done':''}"><div class="row"><h3>${esc(t.title)}</h3><div>${t.urgent&&!t.done?'<span class="chip urgent">Urgent</span> ':''}<span class="chip">${t.done?'Completed':t.ack?'Acknowledged':'Awaiting owner'}</span></div></div>
 <p>${esc(t.note)}</p><div class="row"><small>${esc(t.owner)}${t.carried?' · Carried over ×'+t.carried:''}</small><div class="actions">${btn('edit','Edit','text',t.id)}${t.done?btn('reopen','Reopen','',t.id):t.ack?btn('finish','Mark done','',t.id):btn('accept','Acknowledge','primary',t.id)}</div></div></article>`).join('')||'<div class="card">No tasks in this view.</div>'}</div>
 <aside><section><h3>Handover progress</h3><p><b>${accepted} / ${all.length}</b> acknowledged</p><progress value="${accepted}" max="${all.length||1}"></progress><p>${groups.Done.length} completed · ${open.filter(t=>t.carried).length} carried over</p>
 <small>Unfinished tasks move to the next shift and need a fresh acknowledgment.</small></section>
 <section><h3>Recent activity</h3>${s.activity.slice(0,3).map(v=>`<p>${esc(v)}</p>`).join('')}${btn('log','View history')}</section>
 <section><h3>Receive a shift</h3><p>Load a handover file from another device. You’ll review it before replacing this board.</p><label>Import .json<input id="upload" type="file" accept=".json"></label></section></aside></div>`
}
function edit(t){
 show(t?'Edit task':'Add task',`<form><label>Task<input required name="title" maxlength="85" value="${esc(t?.title||'')}"></label>
 <label>Next action<textarea name="note" rows="3" maxlength="400" required>${esc(t?.note||'')}</textarea></label>
 <label>Assigned to<input required name="owner" maxlength="32" value="${esc(t?.owner||'')}"></label>
 <label><input name="urgent" type="checkbox" ${t?.urgent?'checked':''}> Urgent</label>
 <small>Changing a task requires a new acknowledgment.</small><p><button class="primary">Save task</button></p></form>`)
 modal.querySelector('form').onsubmit=e=>{
  e.preventDefault()
  let f=new FormData(e.target),v=k=>f.get(k).trim()
  if(!v('title')||!v('note')||!v('owner'))return alert('Enter a task, action and owner.')
  const item={id:t?.id??Date.now(),title:v('title'),note:v('note'),owner:v('owner'),urgent:f.has('urgent'),ack:'',done:false,carried:t?.carried||0}
  if(t)Object.assign(t,item);else s.items.unshift(item)
  filter='All';save(item.title+' assigned to '+item.owner)
 }
}
function review(obj){
 if(!valid(obj))throw Error()
 incoming=obj
 show('Review handover',`<p>${obj.from} to ${obj.to} · ${obj.items.length} tasks</p>${obj.items.slice(0,5).map(t=>`<p>${esc(t.title)} · ${esc(t.owner)}</p>`).join('')}<p>This replaces the board on this device. Export your current board first if needed.</p>${btn('load','Replace board','primary')}`)
}
document.addEventListener('change',async e=>{
 if(e.target.id!=='upload')return
 const file=e.target.files[0];if(!file)return
 try{if(file.size>400000)throw Error();review(JSON.parse(await file.text()))}catch{show('Invalid handover','<p>Use a Handoff JSON file under 400 KB.</p>')}
 e.target.value=''
})
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]');if(!b)return
 const a=b.dataset.act,id=b.dataset.id,t=s.items.find(v=>v.id===Number(id))
 switch(a){
 case 'filter':filter=id;render();break
 case 'close':modal.close();break
 case 'log':show('Activity history',s.activity.map(v=>`<p>${esc(v)}</p>`).join(''));break
 case 'add':if(s.items.length>=200)return alert('Board limit reached. Start the next shift.');edit();break
 case 'edit':edit(t);break
 case 'accept':show('Take responsibility?',`<p>Acting as <b>${esc(t.owner)}</b>, acknowledge “${esc(t.title)}”. Completing it is a separate step.</p>${btn('ack','Confirm acknowledgment','primary',id)}`);break
 case 'ack':case 'finish':case 'reopen':
 Object.assign(t,change(t,a==='ack'?'accept':a));save(t.owner+' '+({ack:'acknowledged',finish:'completed',reopen:'reopened'})[a]+' '+t.title);break
 case 'advance':show('Start next shift?',`<p>${s.items.filter(v=>v.urgent&&!v.ack).length} urgent tasks are unacknowledged. Completed tasks leave the board. Open tasks carry over for fresh review.</p>${btn('roll','Start next shift','primary')}`);break
 case 'roll':s=advance(s);filter='All';save();break
 case 'send':show('Share a snapshot',`<p>Send the file to the incoming lead. They can import it under Receive a shift. Changes stay on each device until another file is exchanged.</p><p>Use fictional data only. Anyone with the file can read the board and history.</p>${btn('export','Download handover','primary')}`);break
 case 'export':{const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));link.download='handoff-'+s.to+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000);break}
 case 'load':s=incoming;filter='All';save('Handover imported');break
 case 'reset':show('Reset board?',`<p>Replace local changes with the four sample tasks?</p>${btn('restore','Reset demo','primary')}`);break
 case 'restore':s=fresh();filter='All';save()
 }
})
render()
