import faqs from '../data/faqs'
import Reveal from './Reveal'
export default function Faqs(){return <div>{faqs.map((f,i)=><Reveal as="details" key={i} d={i*60}><summary>{f.q}</summary><p>{f.a}</p></Reveal>)}</div>}
