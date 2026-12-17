import {useState} from 'react'
import {Link} from 'react-router-dom'
import {useArticles,sorted} from '../lib/ArticlesContext'
import Card from '../components/Card'
import HowWeWork from '../components/HowWeWork'
import Faqs from '../components/Faqs'
import Reveal from '../components/Reveal'
import Logo from '../components/Logo'
const words=['Small brands','New tools','Hidden gems','Second opinions','Local makers','Honest comparisons','Open source','Fresh alternatives']
function DotField(){const [o,setO]=useState(()=>Math.floor(Math.random()*60))
 return <div><div className="field" aria-label="A field of dots with one odd one">{Array.from({length:60},(_,k)=><i key={k} className={k===o?'o':''} onClick={()=>setO(k)}/>)}</div><p className="hint">One of these is not like the others. Tap a dot to move it.</p></div>}
export default function Home(){const {articles,site}=useArticles();const L=sorted(articles).slice(0,3)
 return <>
 <section className="hero"><div className="stag"><span className="pill">Independent and discovery-driven</span>
  <h1>The market is bigger than <span className="hl">page one.</span></h1>
  <p className="lead">{site.title} looks past the usual names to find the products, services and small brands that deserve a second look.</p>
  <div className="row"><Link className="btn" to="/blogs">Read the blogs</Link><Link className="btn g" to="/about">About us</Link></div>
  <div className="stats"><span><b>{articles.length}</b> articles</span><span><b>0</b> paid placements</span><span><b>100%</b> independent</span></div></div>
  <DotField/></section>
 <div className="mq" aria-hidden="true"><div>{[...words,...words].map((w,i)=><span key={i} className={i%3===1?'a':''}>{w}</span>)}</div></div>
 <section className="sec"><div className="sh"><Reveal as="h2">Latest articles</Reveal><Link className="btn g s" to="/blogs">See all articles</Link></div>
  <div className="grid">{L.length?L.map((a,i)=><Card key={a.id} a={a} i={i}/>):<p>No articles yet.</p>}</div></section>
 <section className="sec"><Reveal className="abt"><div><h2>A guide for the road less listed.</h2>
  <p>Every category has a few names that fill the screen. We look for the ones that do not, and tell you plainly what we found.</p>
  <ul className="tick"><li>Small brands and new tools, compared side by side</li><li>Clear notes on what to check before you switch</li><li>No sponsors and no paid rankings</li></ul>
  <Link className="btn" to="/about">Read our story</Link></div><div className="orb"><Logo/></div></Reveal></section>
 <HowWeWork/>
 <section className="sec"><Reveal as="h2">Questions, answered</Reveal><Faqs/></section>
 <Reveal className="cta"><h2>Know a brand nobody talks about?</h2><p>Tell us about it. The best finds usually come from readers.</p><Link className="btn" to="/contact">Send a suggestion</Link></Reveal></>}
