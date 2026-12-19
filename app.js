const paused=false
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){if(!reduced&&!paused)e.target.animate([{opacity:0,transform:'translateY(24px)'},{}],{duration:510});reveal.unobserve(e.target)}
}))
const demos=[
 ['Sample interview question','How would you protect an API route?','Next question','PrepNexa AI'],
 ['Sample crowd reports','Which pandal has a shorter queue?','Compare wait times','Pandal Hoppers']]
function counterDemo(index){
 const stock=index===4
 return `<div class="mock counter"><small>${stock?'Stock adjustment':'Shopping cart'} · Interactive example</small><hr><strong>${stock?'USB keyboards':'Snake plant'}</strong><div class="quantity"><button aria-label="Decrease quantity">−</button><output aria-live="polite"></output><button aria-label="Increase quantity">+</button></div></div>`
}
function changeCount(stock,count,delta){
 const next=Math.min(99,Math.max(0,count+delta))
 return [next,stock?next+' in stock':next+' × ₹350 = ₹'+(350*next).toLocaleString('en-IN')]
}
const notes=['The MERN app combines résumé analysis, voice input and feedback. Razorpay handles payments for interview credits.','Crowd reports expire after 45 minutes so an old queue doesn’t keep sending people elsewhere.','React, Vite, Tailwind CSS, Framer Motion, React Router and Axios power the frontend. The Express MVC backend uses Mongoose, indexed MongoDB queries, bcrypt and JWT-protected routes. Cloudinary stores résumés and Socket.IO delivers real-time updates.','The React storefront calls an Express API. JWT checks protect routes that update records in MongoDB.','JavaFX handles the desktop interface. MySQL stores product, customer and transaction records. The dashboard brings stock levels, sales and outstanding payments together.','I used Bootstrap’s grid to adapt the layout to different screen sizes, CSS for styling and JavaScript for interactive elements.','JavaScript tracks timing, obstacles and score as the player jumps.']
for(const i of [0,2,1,5,3,4,6]){
 const [name,tag,desc,url]=projects[i]
 const card=document.createElement('article')
 let demo=demos[i]
 const media=demo?`<div class="mock"><small>${demo[3]}</small><hr><small>${demo[0]}</small><strong>${demo[1]}</strong>${demo[2]?'<button>'+demo[2]+' →</button>':'<a href="'+url+'">Request details <span class="outArrow" aria-hidden="true"></span></a>'}</div>`:i===3||i===4?counterDemo(i):''
 const links=destinations[i].map((href,j)=>{
  const text=j?'GitHub':'Live demo'
  return href?`<a href="${href}" target="_blank" rel="noopener" aria-label="${text} for ${name}">${text}</a>`:''
 }).join('')
 const cover=[0,1,3,4].indexOf(i)
 const demoLabel=['Try an interview question','Compare sample wait times','Try the shopping cart','Adjust sample stock'][cover]
 const preview=`<button type="button" class="project-photo" aria-label="Enlarge ${name} preview"><img src="${name.replaceAll(' ','-')}.webp" width="1920" height="1080" loading="lazy" alt="${name} interface preview"></button>`
 const demoContent=cover>=0?`<details class="try"><summary>${demoLabel}</summary><div class="m${i}">${media}</div></details>`:''
 card.innerHTML=`${preview}<small>${tag}</small><h3>${name}</h3><p>${desc}</p><div class="destinations">${links}</div>${demoContent}${i===2?'<details><summary>Hiring workflow</summary><p><b>Candidates</b> can save openings, upload résumés, apply in one click and receive live updates.</p><p><b>Recruiters</b> manage company profiles, screen applicants and review job performance.</p><p><b>Admins</b> verify users, manage roles, moderate listings and check platform analytics.</p></details><details><summary>Behind the build</summary><p>'+notes[i]+'</p></details>':'<details><summary>Behind the build</summary><p>'+notes[i]+'</p></details>'}`
 card.querySelector('.project-photo').onclick=()=>{
  const panel=document.getElementById('enlarged')
  panel.querySelector('img').src=name.replaceAll(' ','-')+'.webp'
  panel.querySelector('img').alt=name+' interface preview'
  panel.querySelector('.destinations').innerHTML=links
  panel.showModal()
 }
 if(i===3||i===4){
  let quantity=i===4?12:1
  const output=card.querySelector('output')
  const controls=card.querySelectorAll('.quantity button')
  function update(delta){
   const [next,text]=changeCount(i===4,quantity,delta)
   quantity=next;output.textContent=text
   controls[0].disabled=next===0;controls[1].disabled=next===99
  }
  controls[0].onclick=()=>update(-1);controls[1].onclick=()=>update(1);update(0)
 }
 if(i<2){
 let n=0
 const samples=i?['Pandal A · 10 min  /  B · 35 min','Pandal A · 20 min  /  B · 5 min',demo[1]]:['When would you add a SQL index?','What triggers a React render?',demo[1]]
 card.querySelector('strong').setAttribute('aria-live','polite')
 card.querySelector('.mock button').onclick=()=>card.querySelector('strong').textContent=samples[n++%3]
 }
 document.getElementById(i===6?'extra':'cards').append(card);reveal.observe(card)
}
document.querySelectorAll('#resume article,.folio,.bio').forEach(a=>reveal.observe(a))
const form=document.querySelector('#chat form'),input=form.querySelector('input'),historyList=[]
document.getElementById('botFace').append(ask.querySelector('svg').cloneNode(true))
ask.onclick=()=>{chat.showModal();log.scrollTop=log.scrollHeight;if(matchMedia('(pointer:fine)').matches)input.focus()}
chat.addEventListener('click',e=>{
 const r=chat.getBoundingClientRect()
 if(e.target===chat&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))chat.close()
})
closeChat.onclick=()=>chat.close()
function say(msg,me=false){
 const bubble=document.createElement('div');bubble.textContent=msg;if(me)bubble.className='me'
 bubble.title=new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})
 log.append(bubble);log.scrollTop=log.scrollHeight;return bubble
}
say('Hi! I’m Manish’s AI assistant. Ask me about his work, skills or availability.')
function local(q){
 const results=[]
 if(/kulha[dr]|dating/.test(q))results.push('Do Kulhad is in progress. '+cases[4][1])
 if(/cgpa|cgps|gpa|marks|qualification|qu[aie]+lif|education|college|studied|academic|degree|graduat(ion|ed)|b\.?tech|pass.?out|padhai/.test(q))results.push(answers[3][1])
 if(/immediat|availab|join|notice|when.*start|open to work|kab se/.test(q))results.push(answers[0][1])
 if(/who (is|are)|kaun hai|introduc|tell me about (him|manish|yourself)$|fresher|short bio|profile summary/.test(q))results.push(answers[8][1])
 if(/\b(exp|experience|internships?)\b/.test(q)&&!/celebal|ltimindtree|sql intern/.test(q))results.push(answers[2][1])
 if(/skills?|tech stack|knows? which|programming languages/.test(q)&&!/prep|rozg|garden|inventory|pandal/.test(q))results.push(answers[4][1])
 if(/(good|best|top|strongest|main|featured|recommend).*project|^projects?$/.test(q))results.push('Start with PrepNexa AI, which turns a résumé into a voice interview with feedback. For full-stack work, TechRozgaar connects job search, applications and recruiter screening in one MERN app.')
 if(results.length)return results.join('\n\n')
 if(/salary|ctc|compensation/.test(q))return 'Manish hasn’t listed a salary range. Please email manish19464@gmail.com to discuss compensation.'
 if(/where.*(live|based|from)|location|city/.test(q))return 'Manish is based in Kolkata, India.'
 if(/phone|mobile number/.test(q))return 'Manish’s résumé lists +91 72580 19464.'
 if(/linkedin/.test(q))return 'https://www.linkedin.com/in/manish-kumar-7b0535229/'
 if(!/prep|rozg|garden|inventory|pandal/.test(q)&&/\bmern\b/.test(q))return answers[2][1].split(' As a remote')[0]+' PrepNexa AI and TechRozgaar both use the MERN stack.'

 if(/inventory|javafx/.test(q))return projects[4][2]+' '+notes[4]
 if(/rozgaar|rozagaar|job portal|job discovery/.test(q))return projects[2][2]+' '+notes[2]
 if(/tech sphere|e-learning|elearning/.test(q))return projects[5][2]+' '+notes[5]
 if(/certif|credential/.test(q))return highlights.certificates.map(c=>c.join(' · ')).join('\n')
 if(/achieve|leetcode|hackathon|streak|extracurricular/.test(q))return highlights.achievements
 if(/aws|netlify|vercel|hosting|render|cloudinary/.test(q))return highlights.skills['Cloud & hosting'].join(', ')
 if(/chatgpt|claude|cursor|copilot|ai tools/.test(q))return 'Manish uses '+highlights.skills['AI tools'].join(', ')+'.'
 if(/postman|bootstrap|firebase|openai|razorpay|dbms|sdlc|oop|mvc|crud|technical skills|tech stack/.test(q))return Object.entries(highlights.skills).map(([key,list])=>key+' — '+list.join(', ')).join('\n')
 if(/book.*interview|interview.*(book|time|invite)|schedule|invite|interview (request|opportunity|availability|slot)|recruit|job opportunity|contact|email|available|availability|notice period|salary|message|reach|hire you|hire him/.test(q)&&!q.includes('why'))return 'Use the contact form or email manish19464@gmail.com. For an interview, include the role, time zone and suggested dates.'
 if(/\brag\b|\bllms?\b|large language model|retrieval.augmented/.test(q))return 'Manish lists large language models (LLMs) and retrieval-augmented generation (RAG) among his AI skills. RAG retrieves relevant information to help a model answer a question.'
 if(/typescript|mysql|eclipse|vs code|tailwind|intellij|technical skills|tech stack/.test(q))return answers[4][1]
 if(/celebal|sql intern/.test(q))return 'Manish worked remotely as a SQL Intern at Celebal Technologies from May to July 2024. He wrote and optimised SQL queries, added indexes and helped design relational schemas.'
 if(/ltimindtree|lti mindtree|apprentice|trainee/.test(q))return answers[2][1].split(' As a remote')[0]
 if(/data structures|algorithms|\bdsa\b/.test(q))return 'Manish practises data structures and algorithms through competitive programming. He ranked 2,294th out of more than 150,000 participants in CodeKaze.'
 if(/codekaze|competitive programming|coding rank/.test(q))return 'Manish ranked 2,294th among more than 150,000 participants in CodeKaze.'
 if(/^(hello|hi|namaste)[!. ]*$/.test(q))return 'Hi! Ask about a project, freelance work, training or a role you’re hiring for.'
 if(/why.*hire|good fit|looking for/.test(q)&&!/contact/.test(q))return 'Manish combines React and Node.js development with SQL experience. Explore his voice interview platform, JWT-protected store and four freelance websites. The résumé section includes a role comparison tool.'
 const clientIndex=clients.findIndex(([name])=>q.includes(name.toLowerCase()))
 if(clientIndex>=0)return clients[clientIndex][0]+' — '+cases[clientIndex][1]
 if(/freelanc|client|bakery|realty|crest/.test(q))return cases.map((c,i)=>clients[i][0]+' — '+c[0]).join(' · ')
 if(/resume|résumé|cv\b/.test(q))return 'Read or download Manish’s résumé below. It covers MERN training, SQL experience, education and projects.'
 
 const index=[/prep|interview|\bai\b/,/pandal|festival/,/roz|tech job/,/green|garden|commerce/,/inventory|\bjava\b/,/learning|sphere/,/dino|game/].findIndex(r=>r.test(q))
 if(index>=0){let [name,tag,d]=projects[index];return name+' ('+tag+'). '+d+' '+notes[index]}
 return answers.find(([r])=>r.test(q))?.[1]||closestAnswer(q)||'I don’t have that detail. Ask about skills, projects or experience, or email manish19464@gmail.com.'
}
let ai=false,busy=false
mode.textContent='Portfolio guide · On this device'
if(document.body.hasAttribute('data-server'))fetch('/api/status').then(r=>r.json()).then(d=>{if(d.enabled){ai=true;mode.textContent='AI replies via OpenAI · Avoid sensitive details'}}).catch(()=>{})
for(const q of ['Top projects','Skills','Experience','Availability','Contact']){
 const b=document.createElement('button');b.textContent=q;quick.append(b);b.onclick=()=>{input.value=q;form.requestSubmit()}
}
form.onsubmit=async e=>{
 e.preventDefault();const q=input.value.trim();if(!q||busy)return
 busy=true;form.querySelector('button').disabled=true;input.value='';say(q,true);const box=say('…')
 const query=q.toLowerCase()
 const related=/^(tell me more|more|what about it|how does it|its |which stack|what stack|what is its|its tech|how was it|what tech.*it use)/.test(query)?(historyList.at(-1)||'').toLowerCase()+' '+query:query
 const direct=supportReply(query)
 let reply=direct?.text||local(related)
 if(!direct&&!ai&&nativeReady)try{reply=await generate(related,historyList.slice(-2))}catch{reply='Local guide · '+reply}
 if(!direct&&ai)try{
 const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({questions:[...historyList.slice(-2),q]}),signal:AbortSignal.timeout(16000)})
 const data=await response.json();if(!data.reply)throw Error();reply=data.reply
 }catch{reply='Local answer · '+reply}
 historyList.push(q);box.textContent=reply;if(!direct||direct.contact)addLinks(box,direct?.contact?"contact":related);log.scrollTop=log.scrollHeight;busy=false;form.querySelector("button").disabled=false
}
