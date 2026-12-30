/* The Wedding Post: the save-the-date newspaper. All wording that may change lives in config.js. */
{
const C=window.INVITE,paper=C.newspaper,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],put=(s,v)=>$$(s).forEach(e=>e.textContent=v);
const q=new URLSearchParams(location.search),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!q.has('still'))document.documentElement.classList.add('go');
$$('[data-mast]').forEach(e=>{const m=paper.name.match(/^(The)\s+(.+)$/i);if(m){const t=document.createElement('span');t.className='the';t.textContent=m[1]+' ';e.append(t,m[2])}else e.textContent=paper.name});
put('[data-date]',`${C.weekday}, ${C.dateShort}`);put('[data-longdate]',`${C.weekday}, ${C.dateShort}, at four o’clock in the afternoon`);put('[data-short]',C.dateShort);
put('[data-weekday]',C.weekday);put('[data-monthday]',`${C.month} ${C.day}`);put('[data-year]',C.year);
put('[data-area]',C.venueArea);put('[data-venue]',C.venue);put('[data-address]',C.address);put('[data-bride-full]',C.brideFull);put('[data-groom-full]',C.groomFull);
put('[data-caption]',paper.caption);$('[data-photo]').src='../assets/news/'+paper.photo;$('[data-photo]').alt=paper.caption;$$('[data-maps]').forEach(a=>a.href=C.mapsUrl);
const to=(q.get('to')||'').trim().slice(0,80);if(to){put('[data-to]',`Delivered to ${to}`);$('[data-to]').hidden=false}

/* days to go */
const now=new Date(),left=Math.round((Date.parse(C.dateISO.slice(0,10)+'T00:00:00Z')-Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()))/864e5);if(left>0){$('[data-days] b').textContent=left;$('[data-days] span').textContent=left===1?'day to go':'days to go';$('[data-days]').hidden=false}

/* the front page photograph: each picture slowly comes closer, then the next one appears over it */
const plates=paper.plates.map(p=>{const i=new Image();i.src='../assets/news/'+p;i.alt='';$('[data-plates]').append(i);return i});let n=0;
const turn=()=>{const was=plates[n];n=(n+1)%plates.length;plates.forEach(p=>p.classList.remove('was'));was.classList.replace('on','was');plates[n].classList.add('on')};
plates[0].classList.add('on');if(!still&&plates.length>1)setInterval(()=>document.hidden||turn(),6500);

/* calendar: a whole-day entry, so it shows on the right date in every country */
const day=new Date(C.dateISO.slice(0,10)+'T00:00:00Z'),d8=d=>d.toISOString().slice(0,10).replace(/-/g,'');
$('[data-gcal]').href='https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:`${C.bride} & ${C.groom}'s wedding`,dates:d8(day)+'/'+d8(new Date(+day+864e5)),details:'Save the date. Your invitation will follow.',location:`${C.venue}, ${C.address}`});

/* music: browsers only allow it after a tap, so it starts with the guest's first one */
const song=$('#song'),tune=$('#tune');if(paper.music){song.src='../'+paper.music;song.volume=.8;tune.hidden=false;song.onerror=()=>tune.hidden=true;
  const ui=()=>{tune.classList.toggle('off',song.paused);tune.setAttribute('aria-label',song.paused?'Play music':'Pause music')};song.onplay=song.onpause=ui;
  const first=e=>{if(e.type==='keydown'&&e.key==='Tab')return;['click','keydown'].forEach(k=>removeEventListener(k,first,true));if(!tune.contains(e.target))song.play().catch(()=>{})};['click','keydown'].forEach(k=>addEventListener(k,first,true));
  tune.onclick=()=>song.paused?song.play().catch(()=>{}):song.pause();
  document.addEventListener('visibilitychange',()=>{if(document.hidden){if(!song.paused){song.pause();song.dataset.r=1}}else if(song.dataset.r){delete song.dataset.r;song.play().catch(()=>{})}})}

/* the shortcut appears once they start reading, and leaves when the card is in view */
const jump=()=>$('.jump').classList.toggle('off',scrollY<140||$('#keep').getBoundingClientRect().top<innerHeight*.9);addEventListener('scroll',jump,{passive:true});jump();
}
