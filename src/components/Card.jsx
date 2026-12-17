import {Link} from 'react-router-dom'
import {fd,plain} from '../lib/util'
import Reveal from './Reveal'
export default function Card({a,i}){const c=['--mint','--orc','--odd'][i%3]
 return <Reveal as={Link} d={(i%3)*110} className="card" to={`/blogs/${a.id}`} style={{'--c':`var(${c})`}}>
  <div className="thw"><div className={'th'+(a.img?'':' p')} style={a.img?{backgroundImage:`url('${a.img}')`}:undefined}/></div>
  <div className="cb"><div className="dt">{fd(a.date)}</div><h3>{a.title}</h3><p>{plain(a.body)}</p></div></Reveal>}
