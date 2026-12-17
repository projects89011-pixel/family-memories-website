const hero=document.querySelector('.hero');
if(hero && !matchMedia('(prefers-reduced-motion: reduce)').matches){for(let i=0;i<15;i++){const heart=document.createElement('span');heart.className='heart';heart.textContent='♥';heart.style.left=(i*7)+'%';heart.style.animationDelay=(i*.6)+'s';heart.style.fontSize=(15+i%4*8)+'px';hero.append(heart);}}
const viewer=document.querySelector('dialog');
document.querySelectorAll('.photo').forEach(photo=>photo.addEventListener('click',()=>{viewer.querySelector('img').src=photo.src;viewer.querySelector('img').alt=photo.alt;viewer.showModal();}));
document.querySelectorAll('[data-filter]').forEach(button=>button.onclick=()=>{document.querySelectorAll('[data-filter]').forEach(b=>b.classList.remove('selected'));button.classList.add('selected');document.querySelectorAll('[data-category]').forEach(card=>card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter);});
const form=document.querySelector('form');if(form){let notes=[];try{notes=JSON.parse(localStorage.getItem('familyNotes')||'[]')}catch(e){}const show=()=>{const list=document.querySelector('#notes');list.replaceChildren();notes.forEach(n=>{const card=document.createElement('article');card.className='card';const title=document.createElement('h3');title.textContent=n.name;const p=document.createElement('p');p.className='note';p.textContent=n.message;card.append(title,p);list.append(card);});};show();form.onsubmit=e=>{e.preventDefault();notes.unshift({name:form.elements.name.value,message:form.elements.message.value});try{localStorage.setItem('familyNotes',JSON.stringify(notes));document.querySelector('#status').textContent='Memory saved on this device!';}catch(e){document.querySelector('#status').textContent='Memory added for this session only.';}form.reset();show();};}

let audio,timer;const music=document.querySelector('.music');music.onclick=()=>{if(timer){clearInterval(timer);timer=null;audio.close();music.textContent='♫ Play music';return;}audio=new (window.AudioContext||window.webkitAudioContext)();const tune=[261.63,329.63,392,440,392,329.63,293.66,349.23,392,329.63,293.66,261.63];let i=0;function play(){const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.value=tune[i++%tune.length];g.gain.setValueAtTime(0,audio.currentTime);g.gain.linearRampToValueAtTime(.07,audio.currentTime+.08);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.8);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+.85);}play();timer=setInterval(play,650);music.textContent='Ⅱ Pause music';};
document.querySelectorAll('.photo').forEach(photo=>photo.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();photo.click();}}));
// Native cross-page album animation where supported; quick fallback elsewhere.
if (!('CSSViewTransitionRule' in window) && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 document.querySelectorAll('a[href$=".html"]').forEach(link => link.addEventListener('click', event => {
  if(event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.defaultPrevented || link.href === location.href) return;
  event.preventDefault();
  if(document.querySelector('.album-turn')) return;
  const cover=document.createElement('div');cover.className='album-turn';cover.setAttribute('aria-hidden','true');cover.innerHTML='<div><span>♥</span>Turning another page of our memories</div>';document.body.append(cover);
  setTimeout(()=>location.assign(link.href),160);
 }));
 window.addEventListener('pageshow',()=>document.querySelector('.album-turn')?.remove());
}
