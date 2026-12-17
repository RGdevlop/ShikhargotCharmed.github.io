const isReload = performance.getEntriesByType('navigation')[0]?.type === 'reload';
if (isReload) {
  history.scrollRestoration = 'manual';
  if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
}

const dialog=document.querySelector('#photo-dialog');document.querySelectorAll('[data-photo]').forEach(button=>button.addEventListener('click',()=>{const photo=document.querySelector('#full-photo');photo.src=button.dataset.photo;photo.alt=button.dataset.alt;dialog.showModal()}));
const calendar=document.querySelector('#calendar');if(calendar)calendar.onclick=()=>{const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Charu and Shikhar//Wedding//EN','BEGIN:VEVENT','UID:charu-shikhar-20270130@invitation','DTSTAMP:20261104T000000Z','DTSTART;VALUE=DATE:20270130','DTEND;VALUE=DATE:20270201','SUMMARY:Charu & Shikhar wedding celebrations','DESCRIPTION:30 and 31 January 2027. All event times are in IST.','END:VEVENT','END:VCALENDAR'].join('\r\n');const url=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='charu-shikhar-wedding.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
const share=document.querySelector('#share');if(share)share.onclick=async()=>{const url=new URL('index.html',location.href).href;try{if(navigator.share){await navigator.share({title:'Charu & Shikhar · Wedding invitation',url})}else{await navigator.clipboard.writeText(url);document.querySelector('#share-status').textContent='Invitation link copied.'}}catch(e){if(e.name!=='AbortError')document.querySelector('#share-status').textContent='Share this page’s link with your guests.'}};

const countdown = document.querySelector('.wedding-countdown');
if (countdown) {
  const start = Date.parse(countdown.querySelector('time').dateTime);
  const units = countdown.querySelector('.countdown-units');
  const days = countdown.querySelector('[data-countdown-days]');
  const hours = countdown.querySelector('[data-countdown-hours]');
  const minutes = countdown.querySelector('[data-countdown-minutes]');
  const seconds = countdown.querySelector('[data-countdown-seconds]');
  const second = 1000;

  function updateCountdown() {
    const remaining = start - Date.now();
    if (remaining <= 0) {
      countdown.querySelector('.countdown-label').textContent = 'The celebration has begun';
      units.hidden = true;
      return;
    }

    const totalSeconds = Math.ceil(remaining / second);
    const totalMinutes = Math.floor(totalSeconds / 60);
    days.textContent = Math.floor(totalMinutes / 1440);
    hours.textContent = String(Math.floor(totalMinutes / 60) % 24).padStart(2, '0');
    minutes.textContent = String(totalMinutes % 60).padStart(2, '0');
    seconds.textContent = String(totalSeconds % 60).padStart(2, '0');
    setTimeout(updateCountdown, remaining % second || second);
  }

  updateCountdown();
  countdown.hidden = false;
}

const menuToggle=document.querySelector('.menu-toggle');const sectionLinks=document.querySelector('#section-links');
if(menuToggle&&sectionLinks){
 const closeMenu=(restoreFocus=false)=>{menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open navigation');sectionLinks.classList.remove('is-open');if(restoreFocus)menuToggle.focus()};
 menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')!=='true';menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');sectionLinks.classList.toggle('is-open',open)});
 sectionLinks.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{closeMenu();const target=document.querySelector(link.hash);if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true})}}));
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuToggle.getAttribute('aria-expanded')==='true')closeMenu(true)});
 document.addEventListener('click',event=>{if(!event.target.closest('nav'))closeMenu()});
}

// A short shower on arrival and when the festivities enter view.
const confettiLayer=document.querySelector('#confetti');
function celebrate(){
 if(!confettiLayer||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const colors=['#b95b70','#d88b9d','#ecc0ca','#a6405d','#f0ccd2'];
 for(let i=0;i<24;i++){const piece=document.createElement('i');piece.className='confetti-piece rose-petal';piece.style.left=(Math.random()*100)+'%';piece.style.setProperty('--confetti-color',colors[i%colors.length]);piece.style.setProperty('--fall-duration',(6+Math.random()*2)+'s');piece.style.setProperty('--fall-delay',(Math.random()*1.5)+'s');piece.style.setProperty('--drift',((Math.random()-.5)*180)+'px');piece.style.setProperty('--spin',(Math.random()*900-450)+'deg');piece.addEventListener('animationend',()=>piece.remove(),{once:true});confettiLayer.appendChild(piece)}
}
const weddingBells = document.querySelector('#wedding-bells');
const soundButton = document.querySelector('#wedding-sound');
let weddingMuted = false;

if (weddingBells && soundButton) {
  try { weddingMuted = localStorage.getItem('wedding-bells-muted-v2') === 'true'; } catch {}
  weddingBells.volume = .55;
  const soundLabel = soundButton.lastElementChild;
  const updateSound = () => {
    const playing = !weddingBells.paused;
    soundButton.setAttribute('aria-pressed', String(playing));
    soundLabel.textContent = playing ? 'Sound on' : 'Sound off';
  };
  weddingBells.addEventListener('play', updateSound);
  weddingBells.addEventListener('pause', updateSound);
  weddingBells.addEventListener('error', updateSound);
  soundButton.hidden = false;
  soundButton.addEventListener('click', () => {
    weddingMuted = !weddingBells.paused;
    try { localStorage.setItem('wedding-bells-muted-v2', String(weddingMuted)); } catch {}
    if (weddingMuted) weddingBells.pause();
    else weddingBells.play().catch(updateSound);
  });
}

const envelopeIntro = document.querySelector('#envelope-intro');
const openEnvelope = document.querySelector('#open-envelope');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

if (envelopeIntro && openEnvelope && typeof envelopeIntro.showModal === 'function') {
  const home = document.querySelector('#home');
  let visited = false;
  try { visited = localStorage.getItem('wedding-palace-opened-v2') === 'true'; } catch {}
  function showEnvelope() {
    weddingBells?.pause();
    envelopeIntro.getAnimations({subtree:true}).forEach(animation => animation.cancel());
    envelopeIntro.classList.remove('is-opening', 'is-unsealing', 'palace-opening');
    openEnvelope.removeAttribute('aria-disabled');
    document.body.classList.remove('invitation-unfolded');
    document.body.classList.add('invitation-sealed');
    envelopeIntro.showModal();
    const coverPhoto = home.querySelector('.home-photo');
    if (coverPhoto?.decode) coverPhoto.decode().catch(() => {});
    openEnvelope.focus({preventScroll:true});
  }
  if (isReload) {
    window.scrollTo({top:0, behavior:'instant'});
    showEnvelope();
  } else if (visited) {
    document.body.classList.add('invitation-unfolded');
    const destination = document.getElementById(location.hash.slice(1));
    const goToDestination = () => {
      if (destination) destination.scrollIntoView({behavior:'instant', block:'start'});
      else window.scrollTo({top:0, behavior:'instant'});
    };
    if (document.readyState === 'complete') goToDestination();
    else window.addEventListener('load',goToDestination,{once:true});
  } else showEnvelope();
  document.querySelector('#replay-invitation')?.addEventListener('click', () => {
    history.replaceState(null,'',location.pathname + location.search + '#home');
    window.scrollTo({top:0,behavior:'instant'});
    confettiLayer?.replaceChildren();
    showEnvelope();
  });

  function revealInvitation() {
    try { localStorage.setItem('wedding-palace-opened-v2','true'); } catch {}
    envelopeIntro.close();
    document.body.classList.add('invitation-unfolded');
    document.body.classList.remove('invitation-sealed');
    const destination = document.getElementById(location.hash.slice(1)) || home;
    destination.tabIndex = -1;
    destination.focus({ preventScroll: true });
    celebrate();
  }

  openEnvelope.addEventListener('click', async () => {
    if (openEnvelope.getAttribute('aria-disabled') === 'true') return;
    openEnvelope.setAttribute('aria-disabled', 'true');
    if (!weddingMuted && weddingBells) weddingBells.play().catch(() => {});
    const homeBounds = home.getBoundingClientRect();
    if (reduceMotion.matches || !home.animate || homeBounds.top < 0) {
      revealInvitation();
      return;
    }

    document.body.classList.add('invitation-unfolded');
    envelopeIntro.classList.add('palace-opening');
    const doors = envelopeIntro.querySelectorAll('.palace-door');
    const surround = envelopeIntro.querySelector('.palace-surround');
    const duration = 2100;
    const timing = {duration, easing:'cubic-bezier(.32,.08,.28,1)', fill:'forwards'};
    try {
      // Paint the invitation behind the gate before the first moving frame.
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const doorAnimations = Array.from(doors, (door, index) => {
        const angle = index === 0 ? -88 : 88;
        return door.animate(
          [{transform:'rotateY(0deg)'}, {transform:`rotateY(${angle}deg)`}], timing
        ).finished;
      });
      const fade = [{opacity:1}, {opacity:1, offset:.76}, {opacity:0}];
      const fadeTiming = {duration, fill:'forwards'};
      await Promise.all([
        ...doorAnimations,
        ...Array.from(doors, door => door.animate(fade, fadeTiming).finished),
        surround.animate(fade, fadeTiming).finished,
      ]);
    } finally { revealInvitation(); }

  });

  envelopeIntro.addEventListener('cancel', event => {
    event.preventDefault();
    openEnvelope.click();
  });
} else {
  window.addEventListener('load', () => setTimeout(celebrate, 350), { once: true });
}
const festivities=document.querySelector('#festivities');if(festivities&&'IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)&&!document.body.classList.contains('invitation-sealed')){celebrate();observer.disconnect()}},{threshold:.2});observer.observe(festivities)}
// Reveal photos once as they enter the viewport; content stays visible without JS.
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
 const photoObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('photo-revealed');photoObserver.unobserve(entry.target)}})},{threshold:.12});
 document.querySelectorAll('#with-love .photo-button').forEach(photo=>{photo.classList.add('photo-reveal');photoObserver.observe(photo)});
}

// The transition follows the scroll position continuously, in either direction.
const coverTransition = document.querySelector('.portrait-cover');
const festivitiesTransition = document.querySelector('#festivities');
if (coverTransition && festivitiesTransition) {
 const gentleMotion = matchMedia('(prefers-reduced-motion: reduce)');
 let transitionFrame = 0;
 const updateTransition = () => {
  transitionFrame = 0;
  const progress = Math.max(0, Math.min(1, window.scrollY / (innerHeight * .45)));
  coverTransition.style.setProperty('--photo-fade', String(progress));
  festivitiesTransition.style.setProperty('--arrival-offset', gentleMotion.matches ? '0px' : `${12 * (1-progress)}px`);
 };
 const queueTransition = () => { if (!transitionFrame) transitionFrame = requestAnimationFrame(updateTransition); };
 addEventListener('scroll', queueTransition, {passive:true});
 addEventListener('resize', queueTransition);
 gentleMotion.addEventListener('change', queueTransition);
 updateTransition();
}

// The middle celebration becomes a full-screen photographic backdrop.
const immersive = document.querySelector('.immersive-event');
if (immersive) {
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 let queued = false;
 const render = () => {
  queued = false;
  const top = immersive.getBoundingClientRect().top;
  const progress = reduced.matches ? 1 : Math.max(0, Math.min(1, (innerHeight * .65 - top) / (innerHeight * .55)));
  immersive.style.setProperty('--backdrop-blur', `${progress * 3}px`);
  immersive.style.setProperty('--backdrop-shade', String(.12 + progress * .48));
  immersive.style.setProperty('--details-reveal', String(Math.min(1, progress / .65)));
  immersive.style.setProperty('--details-offset', `${(1-progress)*24}px`);
  immersive.style.setProperty('--viewport-width', `${document.documentElement.clientWidth}px`);
 };
 const queue = () => { if (!queued) {queued=true; requestAnimationFrame(render);} };
 addEventListener('scroll', queue, {passive:true});
 addEventListener('resize', queue);
 reduced.addEventListener('change', queue);
 render();
}

// Restore the transparent header whenever the visitor returns to the top.
const overlayHeader = document.querySelector('body > header');
if (overlayHeader) {
 const syncHeader = () => overlayHeader.classList.toggle('header-scrolled', window.scrollY > 24);
 addEventListener('scroll', syncHeader, {passive:true});
 addEventListener('pageshow', syncHeader);
 syncHeader();
}

// Clicking the backdrop, padding or controls outside the photo closes it.
if (dialog) {
 dialog.addEventListener('click', event => {
  if (event.target !== document.querySelector('#full-photo')) dialog.close();
 });
}

// Observe actual visible elements, so desktop and mobile variants reveal independently.
(() => {
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 if(!('IntersectionObserver' in window))return;
 let revealObserver,artObserver,curtainObserver;
 let curtainOpened=false;
 const setup=()=>{
  revealObserver?.disconnect();artObserver?.disconnect();curtainObserver?.disconnect();
  document.querySelectorAll('.motion-ready').forEach(el=>el.classList.remove('motion-ready'));
  document.querySelector('.event-petal-layer')?.remove();
  document.querySelector('.marigold-curtain')?.remove();
  if(preference.matches)return;
  revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('motion-seen');revealObserver.unobserve(entry.target);}
  }),{threshold:.12});
  document.querySelectorAll('.mobile-event-intro,.photo-reveal-story:not(.immersive-event) .photo-reveal-image,.ceremony-copy h2,.ceremony-copy .event-one-liner,.ceremony-copy .event-date,.ceremony-copy .time,.ceremony-copy .event-venue,.ceremony-copy .dress,.ceremony-copy .event-actions').forEach(el=>{
   if(!el.classList.contains('motion-seen')){el.classList.add('motion-ready');revealObserver.observe(el);}
  });
  artObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
   entry.target.classList.toggle('art-in-view',entry.isIntersecting);
   if(entry.isIntersecting && entry.intersectionRatio >= .7)entry.target.classList.add('art-seen');
   else if(!entry.isIntersecting)entry.target.classList.remove('art-seen');
  }),{threshold:[0,.7,1],rootMargin:'0px 0px -15% 0px'});
  document.querySelectorAll('.event-art').forEach(el=>artObserver.observe(el));
  const scene=document.querySelector('.immersive-event');
  if(scene && !curtainOpened){
   const curtain=document.createElement('div');curtain.className='marigold-curtain carnival-curtain';curtain.setAttribute('aria-hidden','true');
   ['left','right'].forEach(side=>{
    const panel=document.createElement('div');panel.className='curtain-panel curtain-'+side;
    const tassel=document.createElement('span');tassel.className='silk-tassel';panel.appendChild(tassel);curtain.appendChild(panel);
   });
   const canopy=document.createElement('div');canopy.className='carnival-canopy';curtain.appendChild(canopy);
   scene.querySelector('.photo-reveal-pin').appendChild(curtain);
   curtainObserver=new IntersectionObserver(entries=>{
    if(document.body.classList.contains('invitation-sealed'))return;
    if(entries.some(entry=>entry.isIntersecting && entry.intersectionRatio>=.6)){
     curtainOpened=true;
     curtain.classList.add('curtain-open');
     curtainObserver.disconnect();
    }
   },{threshold:.6,rootMargin:'0px 0px -20% 0px'});
   curtainObserver.observe(scene.querySelector('.art-kesar'));
  }
 };
 preference.addEventListener('change',setup);
 document.querySelector('#replay-invitation')?.addEventListener('click',()=>{
  curtainOpened=false;
  document.querySelectorAll('.art-seen,.motion-seen').forEach(el=>el.classList.remove('art-seen','motion-seen'));setup();
 });
 setup();
})();


// Large transparent champagne bubbles move behind the first celebration.
(() => {
 const scene=document.querySelector('.photo-reveal-story:has(#day1)');
 if(!scene)return;
 const layer=document.createElement('div');layer.className='champagne-bubbles';layer.setAttribute('aria-hidden','true');
 const bubbles=[[-4,150,23,-7],[15,95,28,-18],[35,190,32,-11],[58,125,26,-22],[78,210,35,-29],[96,145,30,-4]];
 bubbles.forEach(([x,size,duration,delay],i)=>{
  const bubble=document.createElement('i');
  bubble.style.cssText=`--bubble-x:${x}%;--bubble-y:${[12,62,33,76,16,56][i]}%;--bubble-size:${size}px;--bubble-duration:${duration}s;--bubble-delay:${delay}s;--bubble-drift:${i%2?45:-45}px`;
  layer.appendChild(bubble);
 });
 scene.prepend(layer);
 if('IntersectionObserver' in window){new IntersectionObserver(entries=>entries.forEach(entry=>scene.classList.toggle('bubbles-visible',entry.isIntersecting)),{threshold:0}).observe(scene);}
 else scene.classList.add('bubbles-visible');
})();
