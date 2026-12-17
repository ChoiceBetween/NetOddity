import {useEffect,useRef,useState} from 'react'
import {clean,slug,toast} from '../lib/util'
import {img2url,upImg} from '../lib/github'
export default function Editor({a,onSave,onCancel}){
 const [t,setT]=useState(a.title),[img,setImg]=useState(a.img||''),[nt,setNt]=useState(a.note||''),[faqs,setFaqs]=useState((a.faqs||[]).map(f=>({...f}))),[rl,setRl]=useState(a.related!==false),[d,setD]=useState(()=>new Date(a.date||Date.now()).toLocaleDateString('en-CA'))
 const ed=useRef(),fl=useRef(),rng=useRef(null),cb=useRef(null)
 useEffect(()=>{ed.current.innerHTML=clean(a.body)},[])
 useEffect(()=>{const f=()=>{const s=getSelection();if(s.rangeCount&&ed.current?.contains(s.anchorNode))rng.current=s.getRangeAt(0).cloneRange()};document.addEventListener('selectionchange',f);return()=>document.removeEventListener('selectionchange',f)},[])
 const rest=()=>{ed.current.focus();if(rng.current){const s=getSelection();s.removeAllRanges();s.addRange(rng.current)}}
 const pick=fn=>{cb.current=fn;fl.current.click()}
 const onFile=async e=>{const f=e.target.files[0];e.target.value='';if(f){toast('Uploading image...');cb.current(await upImg(await img2url(f)))}}
 const cmd=c=>{rest()
  if(c==='h2'||c==='blockquote')document.execCommand('formatBlock',false,c)
  else if(c==='link'){const u=prompt('Link address (https://...)');if(u){rest();document.execCommand('createLink',false,u);ed.current.querySelectorAll('a').forEach(x=>{x.target='_blank';x.rel='noopener'})}}
  else if(c==='image'){const u=prompt('Image link. Leave empty to upload a file from your device.');if(u){rest();document.execCommand('insertImage',false,u)}else pick(d=>{rest();document.execCommand('insertImage',false,d)})}
  else document.execCommand(c)}
 const paste=e=>{const f=[...e.clipboardData.files].find(x=>x.type.startsWith('image/'));if(f){e.preventDefault();img2url(f).then(upImg).then(d=>document.execCommand('insertImage',false,d))}}
 const save=()=>{if(!t.trim())return toast('Add a title first.');onSave({id:a.id||slug(t)+'-'+Date.now().toString(36).slice(-4),title:t.trim(),date:d?(a.date&&new Date(a.date).toLocaleDateString('en-CA')===d?a.date:new Date(d+'T09:00:00').toISOString()):(a.date||new Date().toISOString()),img,body:clean(ed.current.innerHTML),note:nt.trim(),faqs:faqs.filter(f=>f.q.trim()&&f.a.trim()),related:rl})}
 const up=(i,k)=>e=>setFaqs(faqs.map((f,j)=>j===i?{...f,[k]:e.target.value}:f))
 const B=[['bold',<b>B</b>],['italic',<i>I</i>],['h2','Heading'],['insertUnorderedList','List'],['blockquote','Quote'],['link','Add link'],['image','Add image'],['removeFormat','Clear']]
 return <div><h1 style={{fontSize:36}}>{a.id?'Edit article':'New article'}</h1><div className="panel">
 <input type="file" accept="image/*" hidden ref={fl} onChange={onFile}/>
 <label htmlFor="t">Title</label><input type="text" id="t" value={t} onChange={e=>setT(e.target.value)}/>
 <label htmlFor="dd">Publish date</label><input type="date" id="dd" value={d} onChange={e=>setD(e.target.value)} style={{maxWidth:220}}/>
 <label>Feature image</label><div className="row"><button className="btn g s" onClick={()=>pick(setImg)}>Upload image</button><input type="text" placeholder="or paste an image link" value={img.startsWith('data:')?'':img} onChange={e=>setImg(e.target.value.trim())} style={{flex:1,minWidth:200}}/><button className="btn g s" onClick={()=>setImg('')}>Remove</button></div>
 {img&&<img className="pv" src={img} alt=""/>}
 <label>Article</label><div className="tb" onMouseDown={e=>e.preventDefault()}>{B.map(([c,l])=><button key={c} onClick={()=>cmd(c)}>{l}</button>)}</div>
 <div className="ed body" ref={ed} contentEditable suppressContentEditableWarning onPaste={paste}/>
 <label htmlFor="nt">Note (shown as a highlighted box)</label><textarea id="nt" rows="2" value={nt} onChange={e=>setNt(e.target.value)}/>
 <label>FAQs</label>{faqs.map((f,i)=><div className="faq" key={i}><input type="text" placeholder="Question" value={f.q} onChange={up(i,'q')}/><textarea rows="2" placeholder="Answer" value={f.a} onChange={up(i,'a')} style={{marginTop:8}}/><button className="btn d s" style={{marginTop:8}} onClick={()=>setFaqs(faqs.filter((_,j)=>j!==i))}>Remove</button></div>)}
 <button className="btn g s" onClick={()=>setFaqs([...faqs,{q:'',a:''}])}>Add FAQ</button>
 <label className="row" style={{marginTop:22}}><span className="sw"><input type="checkbox" checked={rl} onChange={e=>setRl(e.target.checked)}/><span/></span>Show related articles</label>
 <div className="row" style={{marginTop:26}}><button className="btn" onClick={save}>{a.id?'Save changes':'Publish article'}</button><button className="btn g" onClick={onCancel}>Cancel</button></div></div></div>}
