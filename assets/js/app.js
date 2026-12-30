/* The invitation. All wording lives in config.js. */
{
const C=window.INVITE,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const put=(s,v)=>$$(s).forEach(e=>e.textContent=v),q=new URLSearchParams(location.search),{send,store}=SEND;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,play=v=>{const p=v.play();p&&p.catch&&p.catch(()=>{})};

/* wording */
put('[data-bride]',C.bride);put('[data-groom]',C.groom);put('[data-bride-full]',C.brideFull);put('[data-groom-full]',C.groomFull);
put('[data-venue]',C.venue);put('[data-area]',C.venueArea);put('[data-address]',C.address);put('[data-weekday]',C.weekday);put('[data-month]',C.month);put('[data-day]',C.day);put('[data-year]',C.year);put('[data-time]',C.time);
put('[data-longday]',`${C.weekday}, ${C.dateShort}`);put('[data-dateline]',`${C.dateShort} · ${C.venue}, ${C.venueArea}`);
put('[data-dress-code]',C.dress.code);put('[data-gift-lead]',C.gift.lead);put('[data-gift-text]',C.gift.text);put('[data-gift-email]',C.gift.email);
$$('[data-maps]').forEach(a=>a.href=C.mapsUrl);
const pic=(n,alt,sizes,two=1,eager)=>`<img src="assets/photos/${n}-700.jpg" ${two?`srcset="assets/photos/${n}-700.jpg 700w, assets/photos/${n}-1400.jpg 1400w" sizes="${sizes}"`:''} alt="${esc(alt)}" ${eager?'':'loading="lazy"'} data-full="assets/photos/${n}-${two?'full':700}.jpg">`;
$('[data-programme]').innerHTML=C.programme.map(([t,w,s])=>`<li><time>${esc(t)}</time><div><strong>${esc(w)}</strong><small>${esc(s)}</small></div></li>`).join('');
const D=C.dress;
$('[data-looks]').innerHTML=[D.ladies,D.gentlemen].map(l=>`<figure class="look"><div>${pic(l.photo,l.title+': '+l.text,'',0)}</div><figcaption><b>${esc(l.title)}</b>${esc(l.text)}</figcaption></figure>`).join('');
$('[data-party]').innerHTML=D.party.map(p=>`<div><i style="--c:${esc(p.color)}"></i><span><b>${esc(p.who)}</b>${esc(p.what)}</span></div>`).join('');
$('[data-avoid]').innerHTML=D.avoid.map(a=>`<li>${esc(a)}</li>`).join('');
$('[data-portrait]').innerHTML=pic(C.portrait[0],C.portrait[1],'(max-width:820px) 84vw, 440px');
$('[data-photos]').innerHTML=C.photos.map(([n,alt,k])=>`<figure class="ph ${k}">${pic(n,alt,k==='tall'?'(max-width:820px) 50vw, 310px':'(max-width:820px) 100vw, 620px')}</figure>`).join('');

/* personal link: ?to=Name&plus=Name */
const to=(q.get('to')||'').trim().slice(0,80),plusQ=(q.get('plus')||'').trim().slice(0,80),anyone=plusQ==='1',plus=anyone?'':plusQ,two=anyone||!!plus,who=two&&to?`${to} & ${plus||'guest'}`:to;
/* no plus = one seat · plus=1 = may bring one guest · plus=Name = only that person */
put('[data-dear]',to?`Dear ${who},`:'Dear family and friends,');if(to)put('[data-for]',`For ${who}`);

/* films: tall cut on phones, wide cut on computers, playing only while in view */
const root=document.documentElement,gate=$('#gate'),open=$('#open'),walk=$('#walk'),loops=$$('video[data-loop]');let live=false;
const src=(v,k)=>{if(v.dataset.k===k)return;v.dataset.k=k;v.poster=`assets/media/${k}.jpg`;v.src=`assets/media/${k}.mp4`};
const fit=()=>{const t=innerHeight>innerWidth*1.05?'tall':'wide';root.className=t;if(!gate.classList.contains('play'))src(open,'open-'+t);loops.forEach(v=>{const on=!v.paused;src(v,`${v.dataset.loop}-${t}`);if(on)play(v)})};
fit();addEventListener('resize',fit);
const vio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&live)play(e.target);else e.target.pause()}),{rootMargin:'160px 0px'});

/* music */
const song=$('#song'),mb=$('#music');let ok=!!C.music;if(ok){song.src=C.music;song.volume=.5;song.onerror=()=>{ok=false;mb.hidden=true}}
const music=on=>{if(!ok)return;mb.classList.toggle('off',!on);mb.setAttribute('aria-label',on?'Pause music':'Play music');if(on){const p=song.play();p&&p.catch&&p.catch(()=>mb.classList.add('off'))}else song.pause()};
mb.onclick=()=>music(song.paused);
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(!song.paused){song.pause();song.dataset.r=1}}else if(song.dataset.r){delete song.dataset.r;music(true)}});

/* the opening: tap → the white ribbon slips off the screen → the wax seal → the card opens in two halves → a walk into the vineyard */
let step=0;
const reveal=()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.rv,.look,.ph').forEach(e=>io.observe(e))};
const settle=()=>{gate.remove();if(ok)mb.hidden=false};
const finish=()=>{if(step===3)return;const lit=step>0&&!still;step=3;live=true;open.pause();try{walk.currentTime=1.85}catch(_){}play(walk);loops.forEach(v=>vio.observe(v));reveal();
  document.body.classList.remove('locked');if(!lit)return settle();
  document.body.classList.add('opening');gate.classList.add('open');setTimeout(()=>{gate.remove();if(ok)mb.hidden=false},3120);setTimeout(()=>document.body.classList.remove('opening'),5200)};
const seal=()=>{if(step===1){step=2;setTimeout(finish,420)}};
$('#untie').onclick=()=>{if(step)return;step=1;music(true);if(still)return finish();gate.classList.add('play');
  let safe=setTimeout(seal,5000);
  open.addEventListener('timeupdate',()=>{clearTimeout(safe);safe=setTimeout(seal,3000)});
  open.addEventListener('ended',()=>{clearTimeout(safe);seal()});open.addEventListener('error',seal);const p=open.play();p&&p.catch&&p.catch(seal)};
if(q.has('skip')||location.hash.length>1){finish();mb.classList.add('off');if(location.hash.length>1)setTimeout(()=>$(location.hash)?.scrollIntoView(),60)}

/* parallax */
let tick=0;const pxs=$$('.px');
const move=()=>{tick=0;if(still)return;for(const p of pxs){const r=p.parentElement.getBoundingClientRect();if(r.bottom<-99||r.top>innerHeight+99)continue;p.style.transform=`translate3d(0,${(-(r.top+r.height/2-innerHeight/2)/(innerHeight+r.height)*14).toFixed(2)}%,0)`}};
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(move)},{passive:true});move();

/* countdown + calendar */
const end=+new Date(C.dateISO),cell=(k,v)=>{const e=$(`[data-cd=${k}]`);v=String(v);if(e.textContent!==v){e.textContent=v;e.classList.remove('t');void e.offsetWidth;e.classList.add('t')}};
(function run(){let ms=end-Date.now();if(!(ms>0)){$('.count').hidden=true;$('.after').hidden=false;return}cell('d',Math.floor(ms/864e5));cell('h',Math.floor(ms/36e5)%24);cell('m',Math.floor(ms/6e4)%60);cell('s',Math.floor(ms/1e3)%60);setTimeout(run,1000-Date.now()%1000)})();
const st=i=>new Date(i).toISOString().replace(/[-:]|\.\d{3}/g,'');
$$('[data-gcal]').forEach(a=>a.href='https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:`${C.bride} & ${C.groom}'s wedding`,dates:st(C.dateISO)+'/'+st(C.endISO),location:`${C.venue}, ${C.address}`}));

/* copy email */
const toast=$('.toast');let tt;const say=m=>{toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),2200)};
$('[data-copy]').onclick=async()=>{try{await navigator.clipboard.writeText(C.gift.email);say('Email copied')}catch(_){getSelection().selectAllChildren($('[data-gift-email]'));say('Press and hold to copy')}};

/* photo viewer */
const lb=$('.lightbox'),li=$('img',lb),all=[...$$('.arch img'),...$$('.ph img'),...$$('.look img')];let n=0;const show=i=>{n=(i+all.length)%all.length;li.src=all[n].dataset.full;li.alt=all[n].alt};
all.forEach((m,i)=>m.onclick=()=>{show(i);lb.classList.add('open')});const shut=()=>lb.classList.remove('open');
$('.lb.x').onclick=shut;$('.lb.p').onclick=()=>show(n-1);$('.lb.n').onclick=()=>show(n+1);lb.onclick=e=>{if(e.target===lb)shut()};
let sx=0;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>45)show(n+(d<0?1:-1))});
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')shut();if(e.key==='ArrowLeft')show(n-1);if(e.key==='ArrowRight')show(n+1)});

/* RSVP */
const f=$('#f'),err=$('.err',f),done=$('#done'),rel=$('#relationship'),KEY='trx-rsvp',pick={},by=C.rsvpDeadline;
put('[data-by]',by?`Kindly reply by ${by}.`:'Kindly reply at your earliest convenience.');
put('[data-notice]',`If we have not received your reply by ${by||'the RSVP deadline'}, it will automatically count as a “no” and we will take it that you are not coming.`);
C.relationships.forEach(r=>rel.add(new Option(r,r)));
$$('.meals').forEach(g=>g.innerHTML=C.meals.map(([m,s])=>`<button type="button" data-v="${esc(m)}"><b>${esc(m)}</b><span>${esc(s)}</span></button>`).join(''));
const sync=()=>{const y=pick.attending==='yes';$('.yes').hidden=!y;$('.plus').hidden=!(y&&pick.plusOne==='yes');$('.other').hidden=rel.value!=='Other'};
const set=(k,v)=>{pick[k]=v;$$(`[data-group=${k}] button`).forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===v));sync()};
$$('[data-group]').forEach(g=>{set(g.dataset.group,'');g.onclick=e=>{const b=e.target.closest('button');if(b){set(g.dataset.group,b.dataset.v);err.hidden=true}}});
f.addEventListener('change',sync);f.addEventListener('input',()=>err.hidden=true);   // never on blur: the page must not move under a tap on Send
put('[data-seats]',!two?`This invitation is for one guest${to?', '+to:''}.`:plus?`This invitation is for two, ${to||'you'} and ${plus}.`:`This invitation is for ${to||'you'} and one guest.`);
const seats=()=>{$('#qPlus').hidden=!two;if(!two)set('plusOne','no');if(plus){$('#plusName').value=plus;$('#plusName').readOnly=true}};
$('#name').value=to;if(plus){put('#q3',`Will ${plus} come with you?`);$('[data-group=plusOne] [data-v=yes]').textContent='Yes, both of us';set('plusOne','yes')}seats();if(!SEND.live())$('.pre').hidden=false;
const val=k=>$('#'+k).value.trim(),fail=(m,el)=>{const at=typeof el==='string'?$(`[data-group=${el}]`):el;err.textContent=m;err.hidden=false;if(at)at.closest('.fld,.ask').append(err);else $('.btn.solid',f).before(err);err.scrollIntoView({behavior:'smooth',block:'center'});if(at&&at===el)at.focus({preventScroll:true})};
const thank=d=>{const y=d.attending==='yes';put('[data-done-h]',y?`We will see you among the vines, ${d.name.split(' ')[0]}.`:'You will be dearly missed.');
  put('[data-done-p]',y?`${d.name}: ${d.meal}.`+(d.plusName?` ${d.plusName}: ${d.plusMeal}.`:''):'Thank you for letting us know. We will raise a glass to you.');f.hidden=$('.notice').hidden=$('#rsvp .c').hidden=true;done.hidden=false};
if(to)$$('[data-guide]').forEach(a=>{const p=new URLSearchParams({to});if(plusQ)p.set('plus',plusQ);a.href='guide/?'+p});
const old=store.get(KEY);if(old&&old.d)thank(old.d);
$('#again').onclick=()=>{const o=(store.get(KEY)||{}).d;if(o){['name','email','dietary','plusName','plusDietary','message'].forEach(k=>$('#'+k).value=o[k]||'');const r=o.relationship||'',x=r.startsWith('Other: ');rel.value=x?'Other':r;$('#relOther').value=x?r.slice(7):'';['attending','meal','plusOne','plusMeal'].forEach(k=>set(k,o[k]||''))}
  seats();done.hidden=true;f.hidden=$('.notice').hidden=$('#rsvp .c').hidden=false;$('#rsvp').scrollIntoView()};
f.onsubmit=async e=>{e.preventDefault();err.hidden=true;const y=pick.attending==='yes',p=y&&pick.plusOne==='yes',r=rel.value;
  if(!val('name'))return fail('Please write your full name.',$('#name'));
  if(!/^\S+@\S+\.\S+$/.test(val('email')))return fail('Please check your email address.',$('#email'));
  if(!pick.attending)return fail('Please choose whether you will be there.','attending');
  if(y&&!pick.meal)return fail('Please choose your main course.','meal');
  if(y&&!pick.plusOne)return fail('Please choose whether you are bringing a plus one.','plusOne');
  if(p&&!val('plusName'))return fail('Please write your plus one’s full name.',$('#plusName'));
  if(p&&!r)return fail('Please choose how your plus one is related to you.',rel);
  if(p&&!pick.plusMeal)return fail('Please choose a main course for your plus one.','plusMeal');
  const d={kind:'rsvp',id:SEND.id(KEY),name:val('name'),email:val('email'),attending:pick.attending,meal:y?pick.meal:'',dietary:y?val('dietary'):'',plusOne:y?pick.plusOne:'',plusName:p?val('plusName'):'',
    relationship:p?(r==='Other'&&val('relOther')?'Other: '+val('relOther'):r):'',plusMeal:p?pick.plusMeal:'',plusDietary:p?val('plusDietary'):'',message:val('message')};
  if(f.website.value)return thank(d);const b=$('.btn.solid',f),l=b.textContent;b.disabled=true;b.textContent='Sending…';
  try{await send(d);store.set(KEY,{id:d.id,d});thank(d);done.scrollIntoView({behavior:'smooth',block:'center'});done.focus({preventScroll:true})}
  catch(_){fail('Your reply did not go through. Please check your connection and try again.')}finally{b.disabled=false;b.textContent=l}};
}
