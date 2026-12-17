import {useEffect,useState} from 'react'
import {NavLink,Outlet,Link,useLocation} from 'react-router-dom'
import {useArticles} from '../lib/ArticlesContext'
import Logo from './Logo'
const N=[['/','Home'],['/about','About'],['/blogs','Blogs'],['/contact','Contact']]
export default function Layout(){
 const {pathname}=useLocation();const {site}=useArticles();const [t,setT]=useState('')
 useEffect(()=>{scrollTo(0,0)},[pathname])
 useEffect(()=>{document.title=site.title+' | Look past the usual names'},[site.title])
 useEffect(()=>{let k;const f=e=>{setT(e.detail);clearTimeout(k);k=setTimeout(()=>setT(''),2600)};addEventListener('toast',f);return()=>removeEventListener('toast',f)},[])
 return <><div className="bg" aria-hidden="true"><i/><i/><i/></div><div className="w">
  <header><Link className="logo" to="/" aria-label={site.title+' home'}><Logo/>{site.title}</Link>
   <nav>{N.map(([to,l])=><NavLink key={to} to={to} end={to==='/'}>{l}</NavLink>)}</nav></header>
  <main key={pathname} className="page"><Outlet/></main>
  <footer><span>{site.title}. {site.tagline}</span><nav>{N.map(([to,l])=><NavLink key={to} to={to} end={to==='/'}>{l}</NavLink>)}</nav><span>{new Date().getFullYear()}</span></footer>
  <div id="toast" className={t?'on':''} role="status">{t}</div></div></>}
