import {useState} from 'react'
import {CFG} from '../config'
import {toast} from '../lib/util'
export default function Contact(){const [f,setF]=useState({name:'',email:'',text:''});const s=k=>e=>setF({...f,[k]:e.target.value})
 const submit=async e=>{e.preventDefault();const m={id:Date.now(),date:new Date().toISOString(),...f}
  try{const a=JSON.parse(localStorage.getItem('nodm')||'[]');a.push(m);localStorage.setItem('nodm',JSON.stringify(a))}catch{}
  if(CFG.endpoint){try{await fetch(CFG.endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(m)})}catch{}}
  else location.href='mailto:'+CFG.email+'?subject='+encodeURIComponent('NetOddity message from '+f.name)+'&body='+encodeURIComponent(f.text+'\n\n'+f.email)
  toast('Message sent. Thank you.');setF({name:'',email:'',text:''})}
 return <div className="art"><h1>Contact us</h1><p className="lead">Know a brand we should look at? Send it over.</p>
 <form className="panel" onSubmit={submit}><label htmlFor="n">Name</label><input type="text" id="n" required value={f.name} onChange={s('name')}/>
 <label htmlFor="e">Email</label><input type="email" id="e" required value={f.email} onChange={s('email')}/>
 <label htmlFor="m">Message</label><textarea id="m" rows="5" required value={f.text} onChange={s('text')}/>
 <p><button className="btn" type="submit">Send message</button></p></form></div>}
