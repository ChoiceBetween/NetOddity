import Reveal from './Reveal'
const H=[['01','Independent','No sponsor decides what we cover.','--mint'],['02','Curious','We start where search results stop.','--orc'],['03','Plain','Short, clear write-ups you can act on.','--odd']]
export default function HowWeWork(){return <section className="how">{H.map(([n,t,p,c],i)=><Reveal className="hc" key={n} d={i*120} style={{'--c':`var(${c})`}}><b>{n}</b><h3>{t}</h3><p>{p}</p></Reveal>)}</section>}
