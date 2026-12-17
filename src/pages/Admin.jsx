import {useState,useEffect,useRef} from 'react'
import {Link} from 'react-router-dom'
import {CFG} from '../config'
import {useArticles,sorted} from '../lib/ArticlesContext'
import {hashPw,ghOn,gc,tok,gh,pull,push} from '../lib/github'
import {fd,toast,dl} from '../lib/util'
import Editor from './Editor'
export default function Admin(){const [ok,setOk]=useState(sessionStorage.getItem('nodAuth')==='1')
 return ok?<Panel out={()=>{sessionStorage.removeItem('nodAuth');setOk(false)}}/>:<Login done={()=>setOk(true)}/>}
function Login({done}){const [u,setU]=useState(''),[p,setP]=useState(''),[n,setN]=useState(0)
 const go=async e=>{e.preventDefault();if(n>=3)await new Promise(r=>setTimeout(r,n*1500))
  if(u===CFG.user&&await hashPw(u,p)===CFG.hash){sessionStorage.setItem('nodAuth','1');done()}else{setN(n+1);toast('Wrong username or password.')}}
 return <div className="art" style={{maxWidth:420}}><h1>Admin</h1><form className="panel" onSubmit={go}>
 <label htmlFor="u">Username</label><input type="text" id="u" autoComplete="username" required value={u} onChange={e=>setU(e.target.value)}/>
 <label htmlFor="p">Password</label><input type="password" id="p" autoComplete="current-password" required value={p} onChange={e=>setP(e.target.value)}/>
 <p><button className="btn" type="submit">Sign in</button></p></form></div>}
function Panel({out}){const {articles,site,set}=useArticles();const [tab,setTab]=useState('articles'),[edit,setEdit]=useState(null)
 const [msgs,setMsgs]=useState(()=>{try{return JSON.parse(localStorage.getItem('nodm')||'[]')}catch{return[]}})
 useEffect(()=>{if(ghOn())pull().then(d=>d&&set(d.articles,d.site||site)).catch(e=>toast(e.message))},[])
 const pub=async(a,m,s=site)=>{set(a,s);if(!ghOn())return toast('Saved in this browser only. Connect GitHub in the GitHub tab to go live.');try{await push(a,s,m);toast('Published to GitHub')}catch(e){toast(e.message)}}
 const del=id=>{if(confirm('Delete this article?'))pub(articles.filter(a=>a.id!==id),'Delete article')}
 const delMsg=id=>{const n=msgs.filter(m=>m.id!==id);setMsgs(n);localStorage.setItem('nodm',JSON.stringify(n))}
 return <div className="art" style={{maxWidth:860}}>
 <div className="row" style={{justifyContent:'space-between'}}><h1 style={{fontSize:36,margin:0}}>Admin</h1><button className="btn g s" onClick={out}>Sign out</button></div>
 {edit?<Editor a={edit==='new'?{}:articles.find(a=>a.id===edit)} onCancel={()=>setEdit(null)} onSave={o=>{pub(edit==='new'?[...articles,o]:articles.map(x=>x.id===o.id?o:x),edit==='new'?'Add article':'Update article');setEdit(null)}}/>:<>
 <div style={{margin:'16px 0'}}>{[['articles',`Articles (${articles.length})`],['messages',`Messages (${msgs.length})`],['settings','Site settings'],['site','GitHub']].map(([k,l])=><button key={k} className={'tab'+(tab===k?' on':'')} onClick={()=>setTab(k)}>{l}</button>)}</div>
 {tab==='articles'&&<><p><button className="btn" onClick={()=>setEdit('new')}>New article</button></p><div className="panel">{sorted(articles).map(a=><div className="item" key={a.id}><div><b className="f">{a.title}</b><div className="dt">{fd(a.date)}</div></div><div className="row"><Link className="btn g s" to={`/blogs/${a.id}`}>View</Link><button className="btn s" onClick={()=>setEdit(a.id)}>Edit</button><button className="btn d s" onClick={()=>del(a.id)}>Delete</button></div></div>)}{!articles.length&&<p>No articles yet. Write the first one.</p>}</div></>}
 {tab==='messages'&&<div className="panel">{msgs.length?[...msgs].reverse().map(m=><div className="item" key={m.id}><div><b className="f">{m.name}</b> <a href={'mailto:'+m.email}>{m.email}</a><div className="dt">{fd(m.date)}</div><div>{m.text}</div></div><button className="btn d s" onClick={()=>delMsg(m.id)}>Delete</button></div>):<p>No messages yet.</p>}</div>}
 {tab==='settings'&&<Settings site={site} articles={articles} pub={pub}/>}
 {tab==='site'&&<Gh articles={articles} site={site} set={set} pub={pub} msgs={msgs}/>}</>}</div>}
function Settings({site,articles,pub}){const [t,setT]=useState(site.title),[g,setG]=useState(site.tagline)
 return <div className="panel"><h2 style={{fontSize:26}}>Site settings</h2>
 <label htmlFor="st">Site title</label><input type="text" id="st" value={t} onChange={e=>setT(e.target.value)}/>
 <label htmlFor="sg">Tagline (shown in the footer)</label><input type="text" id="sg" value={g} onChange={e=>setG(e.target.value)}/>
 <p style={{marginTop:22}}><button className="btn" onClick={()=>{if(!t.trim())return toast('Site title cannot be empty.');pub(articles,'Update site settings',{title:t.trim(),tagline:g.trim()})}}>Save settings</button></p></div>}
function Gh({articles,site,set,pub,msgs}){const g=gc();const [o,setO]=useState(g.owner||''),[r,setR]=useState(g.repo||''),[b,setB]=useState(g.branch||'main'),[k,setK]=useState(''),[m,setM]=useState(!!localStorage.getItem('nodtk')),fl=useRef()
 const go=async()=>{localStorage.setItem('nodgh',JSON.stringify({owner:o.trim(),repo:r.trim(),branch:b.trim()||'main'}))
  if(k.trim()){sessionStorage.removeItem('nodtk');localStorage.removeItem('nodtk');(m?localStorage:sessionStorage).setItem('nodtk',k.trim());setK('')}else if(!m)localStorage.removeItem('nodtk')
  if(!ghOn())return toast('Fill in username, repository and token.');toast('Connecting...')
  try{if(!await gh('data/articles.json'))await push(articles,site,'Add articles file');else{const d=await pull();d&&set(d.articles,d.site||site)}toast('Connected to GitHub')}catch(e){toast(e.message)}}
 const restore=async e=>{try{const j=JSON.parse(await e.target.files[0].text());if(!Array.isArray(j.articles))throw 0;pub(j.articles,'Restore backup',j.site||site)}catch{toast('That file is not a valid backup.')}e.target.value=''}
 return <div className="panel"><h2 style={{fontSize:26}}>Connect GitHub</h2><p>Articles, images and site settings are saved to your repository as commits, and the site reads them from there. Nothing needs to be re-uploaded.</p>
 <label htmlFor="go">GitHub username or organisation</label><input type="text" id="go" value={o} onChange={e=>setO(e.target.value)}/>
 <label htmlFor="gr">Repository name</label><input type="text" id="gr" value={r} onChange={e=>setR(e.target.value)}/>
 <label htmlFor="gb">Branch</label><input type="text" id="gb" value={b} onChange={e=>setB(e.target.value)}/>
 <label htmlFor="gt">Access token</label><input type="password" id="gt" autoComplete="off" value={k} onChange={e=>setK(e.target.value)} placeholder={tok()?'Token saved. Paste a new one to replace it.':'github_pat_...'}/>
 <label className="row"><input type="checkbox" checked={m} onChange={e=>setM(e.target.checked)}/>Remember the token on this device</label>
 <div className="row" style={{marginTop:18}}><button className="btn" onClick={go}>Save and connect</button><button className="btn g" onClick={()=>dl('netoddity-backup.json',JSON.stringify({site,articles,messages:msgs}),'application/json')}>Backup (JSON)</button><button className="btn g" onClick={()=>fl.current.click()}>Restore backup</button><input type="file" accept=".json" hidden ref={fl} onChange={restore}/></div></div>}
