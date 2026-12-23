// مساعد المحادثة: أسئلة وردود جاهزة من chat.json، وينتهي برسالة واتساب جاهزة.
// لا يرسل ولا يحفظ أي شيء بنفسه.
{
const DATA=JSON.parse(document.getElementById('chat-data').textContent),box=document.getElementById('chat');
const log=box.querySelector('.log'),form=box.querySelector('form'),input=form.querySelector('input'),opts=box.querySelector('.opts');
let lang,D,flow,step,ans,opener,run=0;
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
const down=()=>log.scrollTo({top:log.scrollHeight});
const add=(who,...parts)=>{const m=el('div','m '+who);m.dir='auto';for(const p of parts)m.append(p);log.append(m);down();return m};
const wait=ms=>new Promise(r=>setTimeout(r,matchMedia('(prefers-reduced-motion:reduce)').matches?0:ms));
// رد المساعد بعد نقاط كتابة قصيرة، ويتوقف لو المستخدم بدأ من جديد
const say=async(...parts)=>{const id=run,t=add('bot typing',el('i'),el('i'),el('i'));await wait(650);t.remove();if(id!==run)return false;add('bot',...parts);return true};
const choices=(list,pick)=>{opts.replaceChildren(...list.map(t=>{const b=el('button','',t);b.type='button';b.onclick=()=>pick(t);return b}));down()};
const link=(text,href,cls,out)=>{const a=el('a',cls,text);a.href=href;if(out){a.target='_blank';a.rel='noopener'}return a};
const waLink=()=>link(D.whatsapp,'https://wa.me/'+DATA.wa+'?text='+encodeURIComponent([D.greeting,'',...ans.map(([k,v])=>D.labels[k]+': '+v)].join('\n')),'wago',true);
const menu=()=>{flow=null;step=0;ans=[];choices(D.flows.map(f=>f.t),t=>{add('me',t);start(D.flows.find(f=>f.t===t))})};
const again=()=>choices([D.menu],()=>{run++;menu();say(D.hello)});
const reset=()=>{run++;log.replaceChildren();menu();say(D.hello)};
const ask=async()=>{const s=flow.steps[step];opts.replaceChildren();if(await say(s.q)&&s.o)choices(s.o,answer)};
async function start(f){run++;flow=f;step=0;ans=[['topic',f.t]];opts.replaceChildren();
if(f.steps)return ask();
let ok;
if(f.address){const n=el('bdi','',D.phones);n.dir='ltr';ok=await say(el('p','',D.address),el('p'),link(D.maps,DATA.map,'',true));if(ok)log.lastChild.children[1].append(n)}
else ok=await say(el('p','',f.say),...f.links.map(([t,p])=>link(t,D.urls[p])));
if(!ok)return;add('bot',waLink());flow=null;again()}
async function finish(){flow=null;opts.replaceChildren();if(await say(D.done)){add('bot',waLink());again()}}
function answer(v){add('me',v);const s=flow.steps[step];ans.push([s.k,v]);run++;++step<flow.steps.length?ask():finish()}
form.onsubmit=e=>{e.preventDefault();const v=input.value.trim();if(!v){input.focus();return}input.value='';
if(flow)return answer(v);
// سؤال حر من القائمة: نأخذ الاسم ونحوّله لموظف
add('me',v);run++;ans=[['details',v]];flow={steps:[{k:'name',q:D.free}]};step=0;ask()};
const show=o=>{if(o){const l=document.documentElement.lang;if(l!==lang){lang=l;D=DATA[l];box.dir=l==='ar'?'rtl':'ltr';box.setAttribute('aria-label',D.title);
box.querySelector('b').textContent=D.title;box.querySelector('small').textContent=D.sub;box.querySelector('.x').setAttribute('aria-label',D.close);input.placeholder=D.placeholder;input.setAttribute('aria-label',D.placeholder);form.querySelector('button').setAttribute('aria-label',D.send);reset()}}
box.classList.toggle('on',o);box.inert=!o;document.body.classList.toggle('chatting',o);
if(o){if(matchMedia('(hover:hover)').matches)input.focus();else box.querySelector('.x').focus()}else opener?.focus()};
document.addEventListener('click',e=>{const b=e.target.closest('.chat-open');if(b){opener=b;show(true)}else if(e.target.closest('#chat .x')||e.target.closest('#chat a:not([target])'))show(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('on'))show(false)});
}
