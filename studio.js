const cases=[
 ['Festival discovery','Plan a Puja evening across Bengal. Visitors can compare crowd reports, explore food stops and map a route between pandals.','#712c24','#ffc676','M25 175H295M50 175V95Q98 88 108 54L127 83Q156 62 160 15Q164 62 193 83L212 54Q222 88 270 95V175M90 175V120H230V175M130 175V146Q160 99 190 146V175M45 98H275M160 15V5'],
 ['Custom cakes','A gallery for an Asansol home bakery. Customers can browse eggless cakes by occasion, check pricing and start an order on WhatsApp.','#64374a','#ffcfcc','M53 176H267M62 160H258V101H62ZM96 101V57H224V101M96 69Q112 96 128 69Q144 96 160 69Q176 96 192 69Q208 96 224 69M62 117Q86 154 111 117Q135 154 160 117Q185 154 209 117Q234 154 258 117M160 57V34M160 31Q144 24 160 7Q176 24 160 31Z'],
 ['Property search','A starting point for buyers in West Bengal. Browse plots, apartments, bungalows and commercial properties, then explore ongoing developments.','#2c4b43','#cff2bf','M24 175H296M46 175V85L103 38L160 85V175M30 96L103 26L173 96M84 175V114H122V175M158 68V20H249V175M182 44H224M182 74H224M182 104H224M182 134H224M265 175V133Q232 96 265 71Q298 96 265 133'],
 ['Company website','A corporate presence for KGB Crest Wave, with a dedicated section for visitors to review the company’s certifications.','#243b60','#b2dfff','M30 110Q90 150 147 78T290 68M30 133Q90 173 147 101T290 91M30 156Q90 196 147 124T290 114M30 87Q90 127 147 55T290 45'],
 ['In progress','An Indian dating site for adults. Send a Kulhad to show interest. A mutual match opens a private chat.','#59302b','#ffd8a8','M44 85H142L128 155Q125 172 110 172H76Q61 172 58 155ZM178 85H276L262 155Q259 172 244 172H210Q195 172 192 155ZM48 101H138M182 101H272M160 71L129 41C105 14 143 -2 160 22C177 -2 215 14 191 41Z']
]
const clientList=document.querySelector('#clients')
clients.forEach(([name,url],i)=>{
 const button=document.createElement('button')
 button.innerHTML=`<small>0${i+1}</small><span>${name}${url?'':'<b>In progress</b>'}</span><i class="outArrow" aria-hidden="true"></i>`
 clientList.append(button)
 button.onclick=()=>{
  for(const item of clientList.children)item.setAttribute('aria-pressed',item===button)
  const [category,description,bg,ink,path]=cases[i]
  spot.style.background=bg;spot.style.color=ink
  spot.innerHTML=`<small>0${i+1} / 0${clients.length} &nbsp; · &nbsp; ${category}</small><svg viewBox="0 0 320 190" aria-hidden="true"><path pathLength="1" d="${path}"/></svg><h3>${name}</h3><p>${description}</p><a href="https://${url}/" target="_blank" rel="noopener">Visit ${url.replace('www.','')} <span class="outArrow" aria-hidden="true"></span></a>`
  if(!url)spot.querySelector("a").remove()
 }
})
clientList.firstChild.click()
const letterForm=document.getElementById('letter')
brief.onclick=()=>{letterForm.elements.topic.value='Freelance project'}
const send=letterForm.querySelector('.solid')
const direct=document.getElementById('directPost')
const receipt=document.getElementById('receipt')
const draft=document.getElementById('draft')
function showStatus(state,text){
 receipt.dataset.state=state
 receipt.textContent=text
 direct.hidden=state!=='error' || location.protocol==='file:'
 draft.hidden=state!=='error' && state!=='activation'
}
function sent(){
 letterForm.reset()
 showStatus('success','Message sent successfully!')
 requestAnimationFrame(()=>receipt.scrollIntoView({block:'nearest'}))
}
const confirmation=new URL(location.href).searchParams.get('contactSent')
if(confirmation){
 history.replaceState(null,'',location.pathname+'#contact')
 try{
  if(sessionStorage.getItem('contactAttempt')===confirmation){
   sessionStorage.removeItem('contactAttempt')
   sent()
  }
 }catch{}
}
function prepareDraft(){
 const fields=Object.fromEntries(new FormData(letterForm))
 const subject='Portfolio · '+fields.topic
 draft.href='mailto:manish19464@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(fields.message+'\n\n'+fields.name+'\n'+fields.email)
}
letterForm.addEventListener('input',()=>{
 if(receipt.dataset.state==='success')showStatus('','')
 if(!draft.hidden)prepareDraft()
})
window.addEventListener('pageshow',e=>{
 if(e.persisted && send.disabled){
  send.disabled=false
  showStatus('error','Check the result on FormSubmit before retrying.')
 }
})
letterForm.onsubmit=async event=>{
 const fields=new FormData(letterForm)
 if(fields.get('_honey')||send.disabled){event.preventDefault();return}
 const subject='Portfolio · '+fields.get('topic')
 prepareDraft()
 if(event.submitter===direct){
  const addField=(name,value)=>{
   let input=letterForm.elements.namedItem(name)
   if(!input){input=document.createElement('input');input.type='hidden';input.name=name;letterForm.append(input)}
   input.value=value
  }
  addField('_subject',subject)
  try{
   const id=crypto.randomUUID()
   sessionStorage.setItem('contactAttempt',id)
   addField('_next',location.origin+location.pathname+'?contactSent='+id+'#contact')
  }catch{}
  return
 }
 event.preventDefault()
 fields.set('_subject',subject)
 fields.delete('_next')
 fields.delete('_honey')
 const endpoint=new URL(letterForm.action)
 endpoint.pathname='/ajax'+endpoint.pathname
 send.disabled=true
 showStatus('pending','Sending…')
 const inputs=Array.from(letterForm.querySelectorAll('input:not([hidden]),textarea,select'))
 inputs.forEach(el=>el.disabled=true)
 const controller=new AbortController()
 const timeout=setTimeout(()=>controller.abort(),20000)
 try{
  const result=await fetch(endpoint,{method:'POST',headers:{Accept:'application/json'},body:new URLSearchParams(fields),signal:controller.signal})
  const data=await result.json().catch(()=>null)
  if(/activat|confirm your email|verify your email/i.test(data?.message||'')){
   showStatus('activation','Email forwarding needs activation. Please email Manish directly for now.')
  }else if(result.ok && String(data?.success)==='true'){
   sent()
  }else if(result.status===429){
   showStatus('error','Too many requests. Please wait a few minutes or email Manish directly.')
  }else{
   showStatus('error','FormSubmit didn’t accept the request. Continue on FormSubmit or send your message by email.')
  }
 }catch{
  showStatus('error',navigator.onLine?'No confirmation received. If you retry, your message might arrive twice.':'You’re offline. Reconnect to send your message.')
 }finally{
  clearTimeout(timeout)
  send.disabled=false
  inputs.forEach(el=>el.disabled=false)
 }
}
const skills=['DSA','React','Node.js','JavaScript','Java','Express','MongoDB','SQL','REST','JWT','Git','HTML','CSS','Tailwind','MERN','MVC','CRUD','TypeScript','RAG','LLM','GitHub','Eclipse','VS Code','IntelliJ IDEA','Responsive design','C','AWS','Netlify','Vercel','Render','Postman','Bootstrap','Firebase','Cloudinary','Razorpay','OpenAI','ChatGPT','Claude','Cursor','Copilot','DBMS','SDLC','OOP','Vite','Socket.IO','Mongoose','MySQL','Database design','Firebase Authentication','SQL queries','React Router']
requirements.oninput=()=>{
 const words=requirements.value.toLowerCase().replace(/data structures (and|&amp;|&) algorithms/g,'dsa')
 .replace(/\b(node|react|express)[. ]?js\b/g,'$1')
 .replace(/\bjs\b/g,'javascript').replace(/\b(mysql|postgresql|sqlite|mssql)\b/g,'sql')
 .replace(/\bjson web tokens?\b/g,'jwt').replace(/tailwindcss/g,'tailwind')
 .replace(/\bts\b/g,'typescript').replace(/large language models?|\bllms\b/g,'llm')
 .replace(/retrieval[ -]augmented generation/g,'rag').replace(/visual studio code|vs code/g,'vscode')
 .replace(/intellij idea/g,'intellij').replace(/responsive (web )?design/g,'responsive').replace(/c\+\+|c#/g,' ')
 .replace(/restful/g,'rest').replace(/html5/g,'html').replace(/css3/g,'css').split(/[^a-z0-9]+/)
 const raw=requirements.value.toLowerCase()
 const phrases={'Database design':/database design|schema design/,'Firebase Authentication':/firebase auth/,'SQL queries':/sql quer/,'React Router':/react.router/,'Socket.IO':/socket[. ]?io/,'OOP':/object.oriented|\boops?\b/,'MySQL':/\bmysql\b/,'AWS':/amazon web services|\baws\b/}
 const found=skills.filter(s=>phrases[s]?phrases[s].test(raw):words.includes(s.toLowerCase().replace('vs code','vscode').split(/[. ]/)[0]))
 matches.textContent=found.length?'Portfolio matches · '+found.join(' · '):requirements.value?'No matching skill names found. Explore the skills section for context.':''
}
let nativeReady=false
const context=JSON.stringify({projects,destinations,clients,highlights,achievement:"CodeKaze rank 2294 out of over 150000 participants",work:cases.map(c=>c[1]),profile:answers.map(a=>a[1])})
const opts={initialPrompts:[{role:'system',content:'Answer about Manish Kumar using only these facts in under 70 words. If unknown, suggest contacting him. Use the stated immediate availability. Never invent compensation. Plain text. '+context}]}
if(window.LanguageModel)LanguageModel.availability(opts).then(state=>{
 if(state==='available'){nativeReady=true;document.getElementById('mode').textContent='On-device AI · Answers may contain errors'}
}).catch(()=>{})
async function generate(question,previous){
 const session=await LanguageModel.create(opts)
 try{return await session.prompt(JSON.stringify({previous,question,retrievedFacts:local(question.toLowerCase())}),{signal:AbortSignal.timeout(15000)})}finally{session.destroy()}
}
function addLinks(box,q){
 const dest=/certif|credential/.test(q)?['View certificates','#certifications']:/achieve|leetcode|hackathon|streak|extracurricular/.test(q)?['View résumé','#resume']:/aws|cloudinary|netlify|vercel|hosting|chatgpt|claude|cursor|copilot|ai tools|postman|bootstrap|firebase|openai|razorpay|dbms|sdlc|skills|tech stack|typescript|mysql|\brag\b|\bllms?\b|eclipse|tailwind|vs code|intellij/.test(q)?['See technical skills','#skills']:/book.*interview|interview.*(book|time|invite)|schedule|invite|recruit|job opportunity|join|notice|available|availability|salary|contact|hire|email|message/.test(q)?['Message Manish','#contact']:/resume|résumé|\bcv\b/.test(q)?['Open résumé','Manish_Kumar_Resume.pdf']:/hire|contact|mail|reach/.test(q)?['Message Manish','#contact']:/kulhad|dating|freelanc|bakery|client|realty|crest/.test(q)?['Explore client work','#freelance']:/experience|skills|role|fit|intern|apprentice|trainee|celebal|ltimindtree|cgpa|qualification|degree|education/.test(q)?['See experience','#resume']:['Explore projects','#projects']
 const link=document.createElement('a');link.textContent=dest[0]+' ';link.appendChild(document.createElement('span')).className='outArrow';link.href=dest[1];if(dest[1].startsWith('#'))link.onclick=()=>chat.close();else link.target='_blank';box.append(link)
}
// Local nearest-neighbour retrieval. Each training phrase belongs to a verified portfolio entry.
const examples=[
 ['work history','previous companies','where did he work','job background','what did he do at his internship','industry exposure',answers[2][1]],
 ['qualification','studies','what did he study','academic background','graduation','marks',answers[3][1]],
 ['coding languages','programming knowledge','technical expertise','frameworks','technology used','what can he code',answers[4][1]],
 ['can we schedule a call','book a meeting','send a message','recruitment','how to get in touch','phone number',answers[0][1]],
 ['show me his work','what has he made','what has he shipped','examples of his work','showcase',answers[5][1]],
 ['who is he','introduce yourself','short bio','what does he do','tell me about yourself',answers[8][1]],
 ...projects.map(([name,tag,d])=>[name,tag,d,name+' · '+d])
]
function tokens(text){
 return new Set(text.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>2&&!['the','what','how','are','can','does','his','manish','and','for','did','has','with','you','about','tell'].includes(w)))
}
const vectors=examples.flatMap(row=>row.slice(0,-1).map(text=>[tokens(text),row.at(-1)]))
function closestAnswer(question){
 const words=tokens(question)
 let best=.51, answer=''
 for(const [v,result] of vectors){
  const hits=[...v].filter(w=>words.has(w)).length
  const score=hits/Math.sqrt(v.size*words.size)
  if(score>best){best=score;answer=result}
 }
 return answer
}
