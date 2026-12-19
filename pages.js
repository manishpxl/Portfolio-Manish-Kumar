(()=>{
 const pages=[...document.querySelectorAll('main > section')]
 const nav=document.getElementById('mainNav'),menu=document.getElementById('menuToggle')
 const chatButton=document.getElementById("ask"), compact=matchMedia("(max-width:950px)")
 const originalSlot=document.createComment("chat button")
 chatButton.before(originalSlot)
 function placeChat(){if(compact.matches)menu.before(chatButton);else originalSlot.after(chatButton)}
 placeChat();compact.addEventListener("change",placeChat)
 chatButton.addEventListener("click",()=>showMenu(false))
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const typed=document.getElementById('typed')
 const roles=['MERN Full-Stack Developer','Frontend Developer','Backend Developer','Forward Deployed Engineer']
 let index=0,position=roles[0].length,erasing=true,timer,pausedByUser=motion.matches
 function schedule(delay){
  clearTimeout(timer)
  if(!pausedByUser&&!document.hidden&&!pages[0].hidden)timer=setTimeout(type,delay)
 }
 function type(){
  position+=erasing?-1:1
  typed.textContent=roles[index].slice(0,position)
  if(position===0){index=(index+1)%roles.length;typed.dataset.role=index;erasing=false;schedule(190)}
  else if(position===roles[index].length){erasing=true;schedule(2200)}
  else schedule(erasing?36:74)
 }
 function syncTyping(){
  if(pausedByUser){position=roles[index].length;typed.textContent=roles[index];erasing=true}
  typed.classList.toggle('still',pausedByUser)
  schedule(1800)
 }
 motion.onchange=()=>{pausedByUser=motion.matches;syncTyping()}
 document.addEventListener('visibilitychange',()=>schedule(700))
 function showMenu(open){
  menu.setAttribute('aria-expanded',String(open))
  menu.textContent=open?'Close':'Menu'
  nav.classList.toggle('open',open)
 }
 menu.onclick=()=>showMenu(!nav.classList.contains('open'))
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){showMenu(false);menu.focus()}
 })
 document.addEventListener('click',e=>{
  if(!e.target.closest('header')||e.target.closest('header a'))showMenu(false)
  if(e.target.closest('a[href^="#"]')?.hash==='#'+pages.find(p=>!p.hidden)?.id)window.scrollTo({top:0,behavior:'instant'})
 })
 function route(initial=false){
  const page=pages.find(p=>'#'+p.id===location.hash)||pages[0]
  for(const p of pages)p.hidden=p!==page
  for(const a of nav.children){
   if(a.hash==='#'+page.id)a.setAttribute('aria-current','page')
   else a.removeAttribute('aria-current')
  }
  showMenu(false)
  const heading=page.querySelector('h1,h2')
  document.title=page===pages[0]?'Manish Kumar | Software Engineer in Kolkata':heading.textContent+' | Manish Kumar'
  if(!initial){
   document.querySelectorAll('dialog[open]').forEach(d=>d.close())
   heading.tabIndex=-1;heading.focus({preventScroll:true})
  }
  window.scrollTo({top:0,behavior:'instant'})
  schedule(2100)
 }
 history.scrollRestoration='manual'
 window.addEventListener('hashchange',()=>route())
 route(true);syncTyping()
})()