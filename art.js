const stack=document.querySelector('#stack')
let startX=0,swiped=false
let slide=0
function flip(direction=1){
 slide=(slide+direction+3)%3
 stack.setAttribute('data-slide',slide)
 stack.setAttribute('aria-label',['Manish in navy','Manish in black','At the café'][slide]+', '+(slide+1)+' of 3. Next photo')
 if(!reduced)stack.animate([{transform:'translateX(0)'},{transform:'translateX(18px) rotate(5deg)'},{transform:'translateX(0)'}],{duration:400})
}
stack.onpointerdown=e=>{startX=e.clientX;swiped=false;stack.setPointerCapture(e.pointerId)}
stack.onpointerup=e=>{if(Math.abs(startX-e.clientX)>35){swiped=true;flip(e.clientX<startX?1:-1)}}
stack.onclick=e=>{if(!swiped||!e.detail)flip();swiped=false}
function tick(){clock.textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'})}
tick();setInterval(tick,10000)
copyEmail.onclick=async()=>{try{await navigator.clipboard.writeText('manish19464@gmail.com');const icon=copyEmail.innerHTML;copyEmail.textContent='✓';copyEmail.disabled=true;setTimeout(()=>{copyEmail.innerHTML=icon;copyEmail.disabled=false},1800)}catch{prompt('Copy email','manish19464@gmail.com')}}
