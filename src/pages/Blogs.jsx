import {useState} from 'react'
import {useArticles,sorted} from '../lib/ArticlesContext'
import Card from '../components/Card'
export default function Blogs(){const {articles}=useArticles();const [q,setQ]=useState('')
 const L=sorted(articles).filter(a=>a.title.toLowerCase().includes(q.toLowerCase()))
 return <section className="main-section" style={{paddingBottom:50}}><h1 style={{fontSize:'clamp(34px,5vw,52px)'}}>Blogs</h1>
 <input type="text" className="srch" placeholder="Search articles" aria-label="Search articles" value={q} onChange={e=>setQ(e.target.value)}/>
 <div className="grid">{L.map((a,i)=><Card key={a.id} a={a} i={i}/>)}</div>
 {!L.length&&<p>No articles match that search.</p>}</section>}
