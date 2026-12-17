import {useEffect,useRef,useState} from 'react'
export default function Reveal({as:T='div',d=0,className='',style,children,...p}){const r=useRef(),[v,setV]=useState(false)
 useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){setV(true);o.disconnect()}},{threshold:.1});o.observe(r.current);return()=>o.disconnect()},[])
 return <T ref={r} className={'rv'+(v?' in ':' ')+className} style={{'--d':d+'ms',...style}} {...p}>{children}</T>}
