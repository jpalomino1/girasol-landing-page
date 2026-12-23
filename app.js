document.documentElement.classList.add('js');
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const menu=$('#menu'), nav=$('#nav');
const setMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
nav.onclick=e=>{if(e.target.closest('a'))setMenu(false)};
const items=$$('.grid li'), more=$('#more'), STEP=12;
let filter='', limit=STEP;
const match=()=>items.filter(li=>!filter||li.dataset.c===filter);
function render(){const m=match();items.forEach(li=>li.hidden=true);m.slice(0,limit).forEach(li=>li.hidden=false);more.hidden=m.length<=limit}
$$('.filters button').forEach(b=>b.onclick=()=>{filter=b.dataset.f;limit=STEP;$$('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));render()});
more.onclick=()=>{limit+=STEP;render()};
render();
const lb=$('#lb'), big=lb.querySelector('img');
let i=0;
function show(n){const m=match();i=(n+m.length)%m.length;const im=m[i].querySelector('img');big.src=im.getAttribute('src');big.alt=im.alt}
items.forEach(li=>li.querySelector('button').onclick=()=>{show(match().indexOf(li));lb.showModal()});
lb.onclick=e=>{const a=e.target.dataset.a;if(a==='x'||e.target===lb)lb.close();else if(a)show(i+Number(a))};
lb.onkeydown=e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)};

// WhatsApp
const MSG='¡Hola, Girasol! \u{1F33B}\u{1FA77} Estuve viendo sus cerámicas y me gustaría recibir más información. \u2728';
$$('a[href*="whatsapp.com"]').forEach(a=>a.href='https://api.whatsapp.com/send?phone=5491159589324&text='+encodeURIComponent(MSG));

const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const add=(tag,cls,parent=document.body)=>{const e=document.createElement(tag);e.className=cls;e.setAttribute('aria-hidden','true');parent.append(e);return e};
const stem=add('div','progress'), head=$('header');
const onScroll=()=>{stem.style.scale=`${scrollY/(document.documentElement.scrollHeight-innerHeight)||0} 1`;document.body.style.setProperty('--head',head.offsetHeight+'px')};
addEventListener('scroll',onScroll,{passive:true});onScroll();
// deslizar en la foto ampliada
let x0=null;
lb.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(i+(d<0?1:-1))});
// filtros y "ver más" con entrada escalonada
const pop=()=>{if(!calm)match().slice(0,limit).forEach((li,n)=>li.animate([{opacity:0,transform:'scale(.8) rotate(-3deg)'},{opacity:1,transform:'none'}],{duration:450,delay:(n%12)*45,fill:'backwards',easing:'cubic-bezier(.3,1.4,.5,1)'}))};
$$('.filters button,#more').forEach(b=>b.addEventListener('click',pop));
if(!calm){
  // apertura: florece el logo
  const intro=add('div','intro');
  intro.innerHTML='<img src="assets/logo.webp" alt="">'+Array.from({length:16},(_,n)=>`<i style="--a:${n*22.5}deg"></i>`).join('');
  setTimeout(()=>intro.remove(),1900);
  for(let n=0;n<9;n++){const s=add('i','petal',$('.hero'));s.style.cssText=`left:${n*11+3}%;animation-delay:${1.2+n*.7%4}s;animation-duration:${7+n%4}s`}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
  $$('h2,.friends img,.about p,.story li,.grid li,.process li,.contact img').forEach((el,n)=>{el.classList.add('rv');el.style.setProperty('--d',n%4*90+'ms');io.observe(el)});
}
