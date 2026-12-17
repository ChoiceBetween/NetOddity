import {useEffect,useState} from 'react'
import {useParams,Link} from 'react-router-dom'
import {useArticles,sorted} from '../lib/ArticlesContext'
import {clean,fd} from '../lib/util'
import Card from '../components/Card'
export default function BlogPost(){const {id}=useParams();const {articles,site}=useArticles();const a=articles.find(x=>x.id===id);const [p,setP]=useState(0)
 useEffect(()=>{if(a)document.title=a.title+' | '+site.title;return()=>{document.title=site.title+' | Look past the usual names'}},[a,site.title])
 useEffect(()=>{const f=()=>{const h=document.documentElement;setP(Math.min(100,scrollY/Math.max(1,h.scrollHeight-innerHeight)*100))};addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[])
 if(!a)return <div className="art"><h1>Article not found</h1><Link className="btn" to="/blogs">See all articles</Link></div>
 const rel=a.related?sorted(articles).filter(x=>x.id!==a.id).slice(0,3):[]
 return <article className="art"><div className="prog" style={{width:p+'%'}}/><div className="dt f">{fd(a.date)}</div><h1>{a.title}</h1>
 {a.img&&<img className="fi" src={a.img} alt=""/>}
 <div className="body" dangerouslySetInnerHTML={{__html:clean(a.body)}}/>
 {a.note&&<div className="note"><b>Note:</b> {a.note}</div>}
 {a.faqs?.length>0&&<><h2>Questions and answers</h2>{a.faqs.map((f,i)=><details key={i}><summary>{f.q}</summary><p>{f.a}</p></details>)}</>}
 {rel.length>0&&<><h2 style={{marginTop:44}}>Keep reading</h2><div className="grid">{rel.map((r,i)=><Card key={r.id} a={r} i={i}/>)}</div></>}</article>}
