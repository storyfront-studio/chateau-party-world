(()=>{const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const els=document.querySelectorAll('.pins figure,.card,.film,.head,.split>div,.split>img,.chips span');
if(!still&&'IntersectionObserver' in window){document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(()=>t.classList.remove('reveal','in'),1100)}}),{threshold:.12});
els.forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)})}
if(!still&&matchMedia('(hover: hover)').matches)document.querySelectorAll('.pins figure,.card,.film').forEach(el=>{
el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;el.classList.add('tilting');el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%');el.style.transform=`perspective(900px) rotateX(${(.5-y)*9}deg) rotateY(${(x-.5)*9}deg) translateY(-6px)`});
el.addEventListener('pointerleave',()=>{el.classList.remove('tilting');el.style.transform=''})});
const vs=document.querySelectorAll('video');if('IntersectionObserver' in window){const vo=new IntersectionObserver(es=>es.forEach(e=>{e.isIntersecting&&!still?e.target.play().catch(()=>{}):e.target.pause()}),{threshold:.2});vs.forEach(v=>vo.observe(v))}
})();