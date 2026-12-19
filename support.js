(()=>{
 const copyright=document.querySelector('#copyright')
 copyright.textContent='© '+new Date().getFullYear()+' Manish Kumar'
 const messages={name:'Enter your name.',email:'Enter your email address.',message:'Write a message for Manish.',question:'Type a message to start chatting.'}
 for(const form of document.forms){
  form.noValidate=true
  const checks=Array.from(form.querySelectorAll('[required]'),field=>{
   const key=field.name||'question'
   const error=document.createElement('span')
   error.id=key+'-feedback'
   error.className='feedback'
   error.setAttribute('aria-live','polite')
   field.setAttribute('aria-describedby',error.id)
   if(key==='question')form.before(error)
   else field.after(error)
   function validate(){
    const value=field.value.trim()
    let message=''
    if(!value)message=messages[key]
    else if(key==='email'&&(field.validity.typeMismatch||!/^\S+@[^\s@]+\.[^\s@.]+$/.test(value)||value.includes('..')))message='Use a valid email address, like name@example.com.'
    else if(key==='name'&&!/\p{L}/u.test(value))message='Include at least one letter in your name.'
    error.textContent=message
    field.setAttribute('aria-invalid',String(Boolean(message)))
    return message?field:null
   }
   field.addEventListener('input',()=>{if(error.textContent)validate()})
   if(key!=='question')field.addEventListener('blur',validate)
   form.addEventListener('reset',()=>{error.textContent='';field.removeAttribute('aria-invalid')})
   return validate
  })
  form.addEventListener('submit',event=>{
   const invalid=checks.map(check=>check()).find(Boolean)
   if(invalid){
    event.preventDefault();event.stopImmediatePropagation()
    invalid.focus()
   }
  },true)
 }
 document.getElementById('chat').addEventListener('close',()=>{
  document.querySelector('#question-feedback').textContent=''
  document.querySelector('#chat input').removeAttribute('aria-invalid')
 })
})()

function supportReply(text){
 const q=text.toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()
 const email='manish19464@gmail.com'
 if(/\b(e ?mail|mail|mailid|emailid)\b/.test(q)&&!/(send|sent|delivery|received|failed)/.test(q))return {text:email}
 if((/\b(available|availabe|avaliable|online|free|there|around|vaialai|reachable|avail|busy|live)\b/.test(q)&&!/(join|notice|hiring|hire|role|work|job|freelanc|start|immediate|project|availability)/.test(q))||/\b(chat|speak|talk|connect|call)\b.*\b(now|manish|today|you)\b/.test(q)){
  return {text:'Yes, I’m here! I’m Manish’s AI assistant. I can chat with you now. To speak with Manish directly, email '+email+' or use the contact form.',contact:true}
 }
 if(/^(hi+|hey+|hello+|hii+|helo|hlo|namaste|good (morning|afternoon|evening))( there| manish| sir| bro| ji)?$/.test(q)){
  const hour=new Date().getHours()
  const greeting=hour<5?'Hello':hour<12?'Good morning':hour<17?'Good afternoon':'Good evening'
  return {text:greeting+'! I’m Manish’s AI assistant. How can I help you today?'}
 }
 if(/^(thanks|thank you|thank u|thx)( so much| a lot)?$/.test(q))return {text:'You’re welcome! Is there anything else you’d like to know about Manish?'}
 if(/^(hi |hey |hello )?how (are you|r u|are u)( doing)?$/.test(q))return {text:'I’m here and ready to help! What would you like to know about Manish?'}
 if(/^(bye|goodbye|see you|good night)$/.test(q))return {text:'Thanks for stopping by. Take care!'}
}
