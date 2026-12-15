'use client'
import {useState,useEffect} from 'react'
import {Send,UploadCloud,FileCheck2,LoaderCircle} from 'lucide-react'

export default function RequestForm({careers=false,options}){
 const [status,setStatus]=useState('idle')
 const [field,setField]=useState('')
 const [file,setFile]=useState('')
 const busy=status==='sending'
 useEffect(()=>{
  if(!careers){
   const service=new URLSearchParams(location.search).get('service')
   if(options.some(([id])=>id===service))setField(service)
  }
 },[careers,options])
 async function submit(event){
  event.preventDefault()
  if(busy)return
  const form=event.currentTarget
  const data=new FormData(form)
  data.append('access_key','1db3a07c-8d89-4335-93f5-45aea8491c83')
  data.append('subject',careers?'APTC application | '+field:'APTC enquiry | '+(field||'General'))
  setStatus('sending')
  try{
   const response=await fetch('https://api.web3forms.com/submit',{method:'POST',body:data,signal:AbortSignal.timeout(30000)})
   if(!response.ok||!(await response.json()).success)throw new Error('Submission failed')
   form.reset()
   setField('')
   setFile('')
   setStatus('success')
  }catch{setStatus('error')}
 }
 return <form id={careers?"application":"enquiry"} className="request" onSubmit={submit} aria-busy={busy} onChange={()=>{if(!busy)setStatus('idle')}}>
 <h2>{careers?'Submit your application':'Project enquiry'}</h2>
 <fieldset disabled={busy}>
 <div className="names"><label>Full name<input type="text" name="name" id="name" autoComplete="name" placeholder="Your full name" required/></label>
 <label>Email address<input type="email" name="email" id="email" autoComplete="email" placeholder="name@example.com" required/></label></div>
 <label>{careers?'Engineering discipline':'Service of interest'}
 <select name={careers?'engineeringType':'service'} id={careers?'engineeringType':'service'} value={field} onChange={e=>setField(e.target.value)} required={careers}>
 <option value="">{careers?'Select your discipline':'General enquiry'}</option>
 {options.map(([id,title])=><option key={id} value={id}>{title}</option>)}</select></label>
 {careers?<label>Curriculum vitae
 <span className="upload"><input type="file" name="cv" id="cv" required accept=".pdf,.doc,.docx" onChange={e=>{
 const input=e.target
 const name=input.files?.[0]?.name||''
 input.setCustomValidity(name&&!/\.(pdf|docx?)$/i.test(name)?'Choose a PDF, DOC or DOCX file.':'')
 setFile(name)
 }}/>
 {file?<FileCheck2 size={26}/>:<UploadCloud size={26}/>}<strong>{file||'Choose your CV or drop it here'}</strong>
 <small>{file?'Choose a different file':'PDF, DOC or DOCX'}</small></span></label>:
 <label>Project details<textarea id="message" name="message" rows={4} placeholder="Project scope, location and expected start date" required/></label>}
 <button type="submit" className="action">{busy?<><LoaderCircle className="animate-spin" size={18}/>Sending…</>:<>{careers?'Submit application':'Send enquiry'}<Send size={17}/></>}</button>
 </fieldset>
 <div role="status">{status==='success'&&<p>{careers?'Application submitted. Thank you for your interest in APTC.':'Your enquiry was sent. Thank you for contacting APTC.'}</p>}
 {status==='error'&&<p>We couldn’t confirm delivery. Please try again or email <a href="mailto:info@aptc.sa">info@aptc.sa</a>.</p>}</div>
 </form>
}

