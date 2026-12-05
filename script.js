const d=document.querySelector('dialog'),figs=[...document.querySelectorAll('figure')];let i=0,list=figs;
function show(k){i=(k+list.length)%list.length;const m=list[i].querySelector('img');d.querySelector('img').src=m.getAttribute('src');d.querySelector('img').alt=m.alt;t.textContent=m.alt}
figs.forEach(g=>g.querySelector('button').onclick=()=>{list=figs.filter(x=>!x.hidden);show(list.indexOf(g));d.showModal()});
p.onclick=()=>show(i-1);n.onclick=()=>show(i+1);x.onclick=()=>d.close();
d.onkeydown=e=>{if(e.key=='ArrowLeft')show(i-1);if(e.key=='ArrowRight')show(i+1)};
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-f]').forEach(o=>o.setAttribute('aria-pressed',o==b));figs.forEach(g=>g.hidden=b.dataset.f!='all'&&g.dataset.c!=b.dataset.f)});


const st=document.querySelector('.stage'),r=st.querySelector('.ring'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let a=0,v=0,lx=null;
st.onpointerdown=e=>{lx=e.clientX;st.setPointerCapture(e.pointerId)};
st.onpointermove=e=>{if(lx===null)return;v=(e.clientX-lx)*.35;a+=v;lx=e.clientX};
st.onpointerup=st.onpointercancel=()=>lx=null;
(function spin(){if(lx===null){a+=v+(calm?0:.18);v*=.93}r.style.transform=`translateZ(calc(var(--w) * -1.35)) rotateY(${a}deg)`;requestAnimationFrame(spin)})();
if(!calm)figs.forEach(g=>{const b=g.querySelector('button'),off=()=>{b.style.transform='';b.style.boxShadow=''};
b.onpointermove=b.onpointerdown=e=>{const q=g.getBoundingClientRect(),px=(e.clientX-q.left)/q.width-.5,py=(e.clientY-q.top)/b.offsetHeight-.5;b.style.transform=`rotateX(${-py*14}deg) rotateY(${px*14}deg) scale(1.03)`;b.style.boxShadow=`${-px*24}px 18px 30px #ffc61a33`};
b.onpointerleave=b.onpointerup=b.onpointercancel=off});
