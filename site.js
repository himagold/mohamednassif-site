{
const root=document.documentElement,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
// المظهر الغامق والفاتح
for(const b of $$('.look'))b.onclick=()=>{const v=root.dataset.look==='light'?'dark':'light';root.dataset.look=v;try{localStorage.setItem('look',v)}catch{}};
// قائمة الجوال
const setMenu=o=>{document.body.classList.toggle('open',o);for(const b of $$('.burger'))b.setAttribute('aria-expanded',o)};
for(const b of $$('.burger'))b.onclick=()=>setMenu(!document.body.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('.top')||e.target.closest('.menu a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
// تصفية الموديلات
for(const f of $$('.filter')){const box=f.parentElement;f.onclick=e=>{const b=e.target.closest('button');if(!b)return;
for(const x of $$('button',f))x.setAttribute('aria-pressed',x===b);let n=0;
for(const g of $$('.goods button',box)){g.hidden=b.dataset.k&&g.dataset.k!==b.dataset.k;if(!g.hidden)n++}
$('.count',box).textContent=n}}
// عرض الصورة بملء الشاشة
const dlg=$('dialog');
if(dlg){let list=[],i=0;const show=k=>{i=(k+list.length)%list.length;$('img',dlg).src=$('img',list[i]).src;$('img',dlg).alt=$('img',list[i]).alt;$('output',dlg).textContent=(i+1)+' / '+list.length};
document.addEventListener('click',e=>{const g=e.target.closest('.goods button');if(!g)return;list=$$('button',g.parentElement).filter(x=>!x.hidden);show(list.indexOf(g));dlg.showModal()});
$('.x',dlg).onclick=()=>dlg.close();$('.n',dlg).onclick=()=>show(i+1);$('.p',dlg).onclick=()=>show(i-1);
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)});
let x0=null;dlg.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
dlg.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(i+(d<0?1:-1))});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()})}
// اختيار الدولة ومفتاحها
const digits=v=>v.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
const plain=v=>digits(v).toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064b-\u065f]/g,'').trim();
for(const box of $$('.tel')){const btn=$('.cc',box),pop=$('.pop',box),find=$('.find',box),rows=$$('li',box),num=$('[name=phone]',box);
const shown=()=>rows.filter(r=>!r.hidden);
const filter=()=>{const q=plain(find.value).replace(/^(\+|00)/,'');for(const r of rows)r.hidden=!(plain(r.dataset.s).includes(q)||r.dataset.c.startsWith(q)||r.dataset.iso.toLowerCase()===q);$('.none',box).hidden=shown().length>0};
const toggle=o=>{pop.hidden=!o;btn.setAttribute('aria-expanded',o);if(o){find.value='';filter();find.focus();const s=$('[aria-selected=true]',box);s.parentElement.scrollTop=s.offsetTop-s.parentElement.offsetTop-60}};
box.pick=(r,focus=true)=>{for(const x of rows)x.setAttribute('aria-selected',x===r);$('span',btn).textContent=$('span',r).textContent;$('bdi',btn).textContent='+'+r.dataset.c;toggle(false);if(focus)num.focus()};
btn.onclick=()=>toggle(pop.hidden);find.oninput=filter;
for(const r of rows)r.onclick=()=>box.pick(r);
box.addEventListener('keydown',e=>{if(pop.hidden)return;const v=shown(),i=v.indexOf(document.activeElement);
if(e.key==='Escape'){e.stopPropagation();toggle(false);btn.focus()}
else if(e.key==='ArrowDown'){e.preventDefault();v[Math.min(i+1,v.length-1)]?.focus()}
else if(e.key==='ArrowUp'){e.preventDefault();i>0?v[i-1].focus():find.focus()}
else if(e.key==='Enter'&&e.target!==btn){e.preventDefault();const r=v[Math.max(i,0)];if(r)box.pick(r)}});
box.addEventListener('focusout',e=>{if(!pop.hidden&&e.relatedTarget&&!box.contains(e.relatedTarget))toggle(false)});
document.addEventListener('pointerdown',e=>{if(!pop.hidden&&!box.contains(e.target))toggle(false)});
// لو كتب الرقم بالمفتاح الدولي نختار دولته تلقائيًا
num.addEventListener('change',()=>{const v=digits(num.value).replace(/[^0-9+]/g,'').replace(/^00/,'+');if(!v.startsWith('+'))return;
const r=rows.filter(r=>v.startsWith('+'+r.dataset.c)).sort((a,b)=>b.dataset.c.length-a.dataset.c.length||(b.getAttribute('aria-selected')==='true')-(a.getAttribute('aria-selected')==='true')||(b.dataset.iso==='US')-(a.dataset.iso==='US'))[0];if(r){box.pick(r,false);num.value=v.slice(r.dataset.c.length+1)}});
// الرقم النهائي بالمفتاح، أو فاضي لو غير صحيح
box.full=()=>{let v=digits(num.value).replace(/[^0-9+]/g,'').replace(/^00/,'+');if(v.startsWith('+'))return /^\+\d{8,15}$/.test(v)?v:'';
const d=$('[aria-selected=true]',box).dataset;if(d.iso!=='IT')v=v.replace(/^0/,'');return v.length>=+d.min&&v.length<=+d.max?'+'+d.c+' '+v:''}}
// نموذج التواصل: يجهز الرسالة ويفتح الواتساب أو الإيميل
for(const f of $$('form.msg')){const el=f.elements,tel=$('.tel',f);
const val=k=>k==='phone'?tel.full():el[k].value.trim();
const text=()=>['name','email','phone'].filter(val).map(k=>el[k].dataset.l+': '+val(k)).join('\n')+'\n\n'+val('message');
f.addEventListener('submit',e=>e.preventDefault());
for(const a of $$('.send a',f))a.addEventListener('click',e=>{let bad=null;
for(const k of ['name','email','phone','message']){const v=el[k].value.trim(),d=el[k].dataset;let m='';
if(!v)m=d.req||'';else if(k==='email'&&!/^\S+@\S+\.\S+$/.test(v)||k==='phone'&&!tel.full())m=d.bad;
$('.err',el[k].closest('label,.field')).textContent=m;if(m&&!bad)bad=el[k]}
if(bad){e.preventDefault();bad.focus();return}
a.href=a.dataset.to==='wa'?'https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(text()):'mailto:'+f.dataset.mail+'?body='+encodeURIComponent(text())})}
// ظهور العناصر مع النزول في الصفحة
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!calm&&'IntersectionObserver' in window){
const seen=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');seen.unobserve(e.target)}},{rootMargin:'0px 0px -8% 0px'});
for(const e of $$('main .center,.about>div:not(.duo),.why>div>b,.why h1,.why h2,.why .btn,.more,.contact>*,.map,.soon,.filter,.cta .wrap>div'))e.classList.add('rv');
for(const e of $$('.about>img,.duo img,.why>img'))e.classList.add('rv','pic');
for(const g of $$('.services,.types,.partners,.why ul,.goods,.duo'))[...g.children].forEach((e,i)=>{e.classList.add('rv');e.style.setProperty('--d',(g.matches('.goods')?i%5*.06:i*.11)+'s')});
for(const e of $$('.rv'))seen.observe(e);
}
// توهج خفيف يتبع الماوس على كروت الخدمات
for(const c of $$('.services li'))c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')});
// الهيدر والزر العائم مع النزول
const tops=$$('.top').map(t=>[t,t.classList.contains('over')]),was=$$('.wa');
const onScroll=()=>{const y=scrollY;for(const [t,o] of tops){t.classList.toggle('slim',y>60);if(o)t.classList.toggle('over',y<60)}for(const w of was)w.classList.toggle('on',y>400)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
}
