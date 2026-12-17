import {Link} from 'react-router-dom'
import {useArticles} from '../lib/ArticlesContext'
import HowWeWork from '../components/HowWeWork'
import Faqs from '../components/Faqs'
import Reveal from '../components/Reveal'
export default function About(){const {site}=useArticles();return <div className="art" style={{maxWidth:820}}>
 <span className="pill">Independent and discovery-driven</span>
 <h1>About {site.title}</h1>
 <p className="lead">{site.title} is an independent guide to the choices that sit beyond the first page of search results.</p>
 <Reveal className="body"><h2>What we do</h2><p>Every category has a few names that fill the screen. We look for the ones that do not: smaller brands, newer tools and services that people skip because they are not the loudest. Each article says what we found, what works, what does not, and leaves the decision to you.</p>
 <h2>What we do not do</h2><p>We do not take payment for placement, and we do not rank anything by who spends the most on ads. If that ever changes, we will say so on the page.</p></Reveal>
 <HowWeWork/>
 <Reveal as="h2">Common questions</Reveal><Faqs/>
 <p style={{marginTop:30}}><Link className="btn" to="/contact">Get in touch</Link></p></div>}
