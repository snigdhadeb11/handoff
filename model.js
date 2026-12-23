// Built from model.ts with Node 24
                                                                                                                                 
                                                                             
export function fresh()       {
  return {from:'Morning',to:'Evening',activity:['Morning shift prepared the handover'],items:[
    {id:1,title:'Check the espresso machine leak',note:'The technician is due at 4 pm. Keep the second machine available.',owner:'Asha',urgent:true,ack:'',done:false,carried:1},
    {id:2,title:'Confirm the pastry delivery',note:'The supplier changed the delivery window to 5–6 pm.',owner:'Kabir',urgent:false,ack:'',done:false,carried:0},
    {id:3,title:'Restock oat milk',note:'Move two cartons from the storeroom before the evening rush.',owner:'Maya',urgent:false,ack:'Maya',done:false,carried:0},
    {id:4,title:'Count takeaway cups',note:'Add the count to the stock sheet.',owner:'Kabir',urgent:false,ack:'Kabir',done:true,carried:0}
  ]}
}
export function change(t     , action       )     {
  if(action==='accept')return {...t,ack:t.owner}
  if(action==='finish' && t.ack)return {...t,done:true}
  if(action==='reopen')return {...t,done:false}
  return t
}
export function advance(s      )      {
  const items=s.items.filter(t=>!t.done).map(t=>({...t,ack:'',carried:t.carried+1}))
  return {from:s.to,to:s.to==='Morning'?'Evening':'Morning',items,activity:[s.to+' shift started with '+items.length+' open items',...s.activity].slice(0,40)}
}
export function valid(s      )        {
  return !!s && [s.to,s.from].every(v=>['Morning','Evening'].includes(v)) &&
    Array.isArray(s.items)&&s.items.length<=200 && new Set(s.items.map(t=>t.id)).size===s.items.length &&
    s.items.every(t=>Number.isSafeInteger(t.id)&&Number.isSafeInteger(t.carried)&&
      [t.title,t.note,t.owner,t.ack].every(x=>typeof x==='string')&&
      typeof t.urgent==='boolean'&&typeof t.done==='boolean'&&(!t.done||!!t.ack))&&
    Array.isArray(s.activity)&&s.activity.every(v=>typeof v==='string')
}
