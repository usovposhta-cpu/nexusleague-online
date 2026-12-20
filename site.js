const story=document.querySelector('.story'),scene=document.querySelector('.scene'),buttons=[...document.querySelectorAll('button')],images=document.querySelectorAll('.gallery img'),wide=matchMedia('(min-width:851px) and (prefers-reduced-motion:no-preference)')
let active=-1
function show(n){
 if(active===n)return
 active=n
 buttons.forEach((b,i)=>{b.setAttribute('aria-pressed',i===n);images[i].classList.toggle('on',i===n)})
}
function choose(n){
 if(wide.matches)scrollTo(0,story.offsetTop+n*(story.offsetHeight-innerHeight)/2)
 else show(n)
}
buttons.forEach((b,i)=>b.onclick=()=>choose(i))
function sync(){
 if(!wide.matches){show(location.hash==='#overlay'?2:0);return}
 const y=story.getBoundingClientRect().top
 if(y>0)scene.style.setProperty('--shift',scrollY*.13+'px')
 show(Math.max(0,Math.min(2,Math.round(-2*y/(story.offsetHeight-innerHeight)))))
}
document.querySelectorAll('a[href="#overlay"],a[href="#play"]').forEach(a=>a.onclick=()=>{if(!wide.matches)show(a.hash==='#overlay'?2:0)})
addEventListener('scroll',()=>{if(wide.matches)sync()},{passive:true})
addEventListener('resize',()=>{if(wide.matches)sync()})
wide.addEventListener('change',sync)
sync()
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)e.target.animate([{opacity:0,transform:'translateY(25px)'},{opacity:1,transform:'none'}],{duration:650,easing:'ease-out'})
 observer.unobserve(e.target)
 }
}))
document.querySelectorAll('details,.end,.tabs').forEach(el=>observer.observe(el))
