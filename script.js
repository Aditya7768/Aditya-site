fetch('https://github-contributions-api.jogruber.de/v4/Aditya7768?y=last').then(r=>r.json()).then(j=>{const t=new Date().toISOString().slice(0,10),a=j.contributions.filter(c=>c.date<=t).sort((x,y)=>x.date<y.date?-1:1).slice(-30);ghn.textContent=a.reduce((n,c)=>n+c.count,0)+' contributions';ghc.innerHTML=a.map(c=>`<i class="l${c.level}" title="${c.date}: ${c.count}"></i>`).join('')}).catch(()=>ghn.textContent='could not load, open the profile');
const [h,t,i,l]=["h2","p","img","#g"].map(q=>d.querySelector(q));
i.onerror=()=>{i.hidden=true;t.textContent+=' Image could not load.'};
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const x=b.dataset;v.hidden=o.hidden=!x.v;v.src=x.v?x.v+'/preview':'about:blank';if(x.v)o.href=x.v+'/view';h.textContent=x.t;t.textContent=x.d||'';i.hidden=!x.i;if(x.i){i.alt=x.t;i.src=x.i}l.hidden=!x.l;if(x.l)l.href=x.l;d.showModal()});
yr.textContent=new Date().getFullYear();
const say=(x,bad)=>{msg.textContent=x;msg.className=bad?'show bad':'show';setTimeout(()=>msg.className='',3000)};
cp.onclick=()=>{const f=()=>say('Could not copy. Please select the email instead.',1);navigator.clipboard?navigator.clipboard.writeText('adityasjadhav1610@gmail.com').then(()=>say('Email copied!'),f):f()};
const menu=o=>{ml.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};
mb.onclick=()=>menu(!ml.classList.contains('open'));ml.onclick=()=>menu(false)
