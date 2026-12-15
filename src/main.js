import { content as c } from "./content.js";
import "./style.css";

const app = document.querySelector("#app");
const TARGET = new Date(c.unlockTimestamp).getTime();
const DEV_PREVIEW = import.meta.env.DEV && new URLSearchParams(location.search).get("preview") === "1";
let previewMode = "real";
let timer = null;
let currentView = "locked";
let musicStarted = false;
let activePhoto = null;

const fmt = n => String(Math.max(0, n)).padStart(2, "0");
const isUnlocked = () => Date.now() >= TARGET;
const remaining = () => Math.max(0, TARGET - Date.now());

function countdownMarkup() {
  return `<main class="gate">
    <div class="gate-glow glow-a"></div><div class="gate-glow glow-b"></div>
    <div class="floating-hearts" aria-hidden="true">${Array.from({length:14},(_,i)=>`<span style="--i:${i}">♡</span>`).join("")}</div>
    <div class="gate-content">
      <div class="tiny-mark">A LITTLE SOMETHING, MADE WITH LOVE</div>
      <div class="gate-lock">♡<span class="lock-spark">✦</span></div>
      <p class="eyebrow">FOR MY FAVOURITE PERSON</p>
      <h1>Hey <em>${c.nickname}</em>! <span class="heart">♥</span></h1>
      <p class="gate-copy">Someone has created a little world<br class="desktop-only"> just for you...</p>
      <p class="gate-sub">Something magical is waiting for you.</p>
      <div class="gate-rule"><span></span>✧<span></span></div>
      <h2>Your special day<br><i>is almost here.</i></h2>
      <div class="countdown" aria-live="polite">
        ${["Days","Hours","Minutes","Seconds"].map((x,i)=>`<div class="time-unit"><strong id="time-${i}">00</strong><span>${x}</span></div>`).join("")}
      </div>
      <p class="unlock-caption">Your surprise will unlock at midnight<br><b>16 December 2026 · 12:00 AM IST</b></p>
      <div class="waiting-pill"><span class="pulse-dot"></span> Waiting for your special moment <span>♡</span></div>
      <p class="gate-signature">with love, ${c.fromName}</p>
    </div>
    ${DEV_PREVIEW ? `<aside class="dev-panel"><b>DEVELOPMENT PREVIEW</b><select id="preview-select"><option value="real">Real countdown</option><option value="soon">5 seconds to unlock</option><option value="unlock">Trigger unlock</option><option value="locked">Locked view</option><option value="experience">Birthday experience</option></select><small>Removed from production builds</small></aside>` : ""}
  </main>`;
}

function revealMarkup() {
  return `<main class="reveal-screen"><div class="reveal-orbit"></div><div class="reveal-content">
    <div class="reveal-kicker">✦ THE WAIT IS OVER ✦</div><div class="reveal-heart">♥</div>
    <p>IT'S YOUR DAY, JOYEE!</p><h1>Happy Birthday,<br><em>my love.</em></h1>
    <div class="reveal-date">16 · 12 · 2026</div>
    <button class="primary-btn" id="enter-btn">Enter your surprise <span>♡</span></button>
    <div class="reveal-from">A little universe from ${c.fromName}</div>
  </div><div class="confetti" id="confetti"></div></main>`;
}

function mainMarkup() {
  return `<div class="site-shell">
    <header class="topbar"><a class="brand" href="#home">J<span>♡</span></a><nav><a href="#story">Our story</a><a href="#gallery">Memories</a><a href="#letter">A letter</a><a href="#future">Our future</a></nav><span class="top-date">16 DECEMBER · YOUR DAY</span></header>
    <div class="scroll-progress" id="scroll-progress"></div>
    <section class="hero section" id="home"><div class="hero-orb"></div><div class="hero-copy"><span class="eyebrow">A DAY AS BEAUTIFUL AS YOU</span><h1>Happy Birthday,<br><em>${c.nickname}.</em></h1><p class="hero-bengali">শুভ জন্মদিন, আমার ভালোবাসা।</p><p class="hero-description">${c.intro}</p><a class="primary-btn" href="#story">Let's begin <span>↓</span></a><div class="hero-from">MADE WITH ALL MY LOVE · ${c.fromName.toUpperCase()}</div></div><div class="hero-art"><div class="art-ring ring-one"></div><div class="art-ring ring-two"></div><div class="art-photo"><div class="photo-placeholder"><span>♡</span><small>YOUR FAVOURITE PHOTO GOES HERE</small></div></div><div class="art-note note-one">my favourite<br>human ✦</div><div class="art-note note-two">you + me<br>always ♡</div></div><div class="scroll-cue">SCROLL TO EXPLORE <span>↓</span></div></section>
    <section class="intro-strip"><span>একটা ছোট্ট পৃথিবী, শুধু তোমার জন্য</span><i>✦</i><span>A little world, just for you</span><i>✦</i><span>With love, Baban</span></section>
    <section class="section story-section" id="story"><div class="section-heading"><span class="eyebrow">CHAPTER ONE · WHERE IT ALL BEGAN</span><h2>Every beautiful story<br><em>has a beginning.</em></h2><p>And ours began on <b>${c.relationshipStart}</b>.</p></div><div class="timeline">${c.timeline.map((m,i)=>`<article class="timeline-item"><div class="timeline-dot">${String(i+1).padStart(2,"0")}</div><div class="timeline-card"><span>${m.tag}</span><small>${m.date}</small><h3>${m.title}</h3><p>${m.text}</p></div></article>`).join("")}</div></section>
    <section class="section gallery-section" id="gallery"><div class="section-heading"><span class="eyebrow">CHAPTER TWO · LITTLE PIECES OF FOREVER</span><h2>Our little <em>world.</em></h2><p>Some moments are too lovely to live only in our memories.</p></div><div class="gallery-grid">${c.photos.map((p,i)=>`<button class="photo-tile tile-${i%4}" data-photo="${i}" aria-label="Open memory ${i+1}"><div class="tile-art art-${i%6}"><img src="${p.src}" alt="${p.caption}" loading="lazy" onerror="this.remove()"><span>♡</span><small>PHOTO ${String(i+1).padStart(2,"0")}</small></div></button>`).join("")}</div></section>
    <section class="section reasons-section"><div class="section-heading"><span class="eyebrow">FOUR LITTLE REASONS</span><h2>Do you know how<br><em>special you are?</em></h2><p>Tap a little heart. There's something I want you to know.</p></div><div class="reason-grid">${c.reasons.map((r,i)=>`<button class="reason-card" data-reason="${i}"><span class="reason-number">0${i+1}</span><span class="reason-heart">♡</span><span class="reason-text">${r}</span><small>JUST FOR YOU</small></button>`).join("")}</div></section>
    <section class="section letter-section" id="letter"><div class="letter-wrap"><div class="letter-decoration">✦ &nbsp; A NOTE FROM MY HEART &nbsp; ✦</div><div class="letter-paper"><div class="letter-top">To my dearest Joyee,</div><div class="letter-body">${c.letter.map(p=>`<p>${p}</p>`).join("")}</div><div class="letter-sign">Forever yours,<br><span>${c.fromName} ♡</span></div></div></div></section>
    <section class="section cake-section"><div class="section-heading"><span class="eyebrow">CHAPTER FIVE · YOUR WISH, MY LOVE</span><h2>Make a wish, <em>Joyee.</em></h2><p>Close your eyes, think of something beautiful, and make it yours.</p></div><div class="cake-wrap"><div class="cake" id="cake"><div class="candle-row" aria-label="Three lit birthday candles">${[1,2,3].map(n=>`<span class="candle"><i></i></span>`).join("")}</div><div class="cake-top"></div><div class="cake-layer layer-one"></div><div class="cake-layer layer-two"></div><div class="cake-plate"></div></div><button class="primary-btn" id="blow-btn">Blow the candles <span>✦</span></button><p id="wish-message" class="wish-message">Make a wish and let the magic begin.</p></div></section>
    <section class="section gift-section"><div class="gift-copy"><span class="eyebrow">CHAPTER SIX · ONE MORE LITTLE THING</span><h2>A little <em>gift for you.</em></h2><p>There's something waiting inside. Go on, open it.</p><button class="gift-box" id="gift-box" aria-label="Open your gift"><span class="gift-lid"></span><span class="gift-ribbon"></span><span class="gift-bow">♡</span><span class="gift-body"></span></button><p class="gift-hint">TAP TO OPEN YOUR SURPRISE</p><div class="gift-reveal" id="gift-reveal">${c.giftMessage}</div></div></section>
    <section class="section future-section" id="future"><div class="section-heading"><span class="eyebrow">A FEW PROMISES FOR TOMORROW</span><h2>Our story has<br><em>only just begun.</em></h2><p>From ${c.relationshipStart} to all the tomorrows we haven't met yet.</p></div><div class="future-grid">${c.promises.map((p,i)=>`<div class="future-card"><span>✧ 0${i+1}</span><p>${p}</p></div>`).join("")}</div><p class="future-bengali">একসঙ্গে আরও অনেক পথ চলা বাকি।</p></section>
    <section class="section notes-section"><div class="section-heading"><span class="eyebrow">TWO LITTLE NOTES, JUST FOR YOU</span><h2>Little notes,<br><em>just for you.</em></h2><p>Choose one. I tucked a little love inside each.</p></div><div class="notes-grid">${c.hiddenNotes.map((n,i)=>`<button class="note-card" data-note="${i}"><span>✉</span><b>${n.title}</b><small>OPEN YOUR NOTE ↗</small></button>`).join("")}</div></section>
    <section class="final-section"><div class="final-stars">✦ &nbsp; · &nbsp; ✧ &nbsp; · &nbsp; ✦</div><p class="eyebrow">ONE LAST THING, MY LOVE</p><h2>Happy Birthday<br>once again, <em>my Joyee.</em></h2><p class="final-message">${c.finalMessage}</p><p class="final-bengali">তোমাকে অনেক ভালোবাসি, Joyee! ❤️</p><div class="final-line"></div><p class="final-sign">With all my love,<br><span>Your Baban ♥</span></p><a href="#home" class="back-top">BACK TO THE BEGINNING ↑</a></section>
    <footer>MADE WITH LOVE, FOR JOYEE <span>♡</span> 16·12·2026</footer>
    <div class="music-player"><audio id="bg-music" loop preload="none"><source src="/assets/music/darkhast.mp3" type="audio/mpeg"></audio><button id="music-toggle" aria-label="Play background music">♫</button><div><b>Our song</b><small>Darkhast · add your audio file</small></div><input id="music-volume" type="range" min="0" max="1" step=".05" value=".55" aria-label="Music volume"></div>
    <button class="to-top" id="to-top" aria-label="Back to top">↑</button>
    <div class="modal" id="modal"><button class="modal-close" id="modal-close">×</button><div class="modal-inner" id="modal-inner"></div></div>
  </div>`;
}

function renderGate() {
  currentView = "locked";
  app.innerHTML = countdownMarkup();
  updateCountdown();
  clearInterval(timer);
  timer = setInterval(() => {
    if (previewMode === "soon") return;
    if (previewMode === "unlock" || (previewMode === "real" && isUnlocked())) { renderReveal(); return; }
    updateCountdown();
  }, 1000);
  const sel = document.querySelector("#preview-select");
  if (sel) sel.addEventListener("change", e => {
    previewMode = e.target.value;
    if (previewMode === "experience") renderExperience();
    else if (previewMode === "unlock") renderReveal();
    else if (previewMode === "soon") { renderGate(); previewMode = "soon"; startSoonCountdown(); }
    else renderGate();
  });
}
function updateCountdown() {
  let ms = previewMode === "soon" ? Math.max(0, (window.__soonEnd || (window.__soonEnd = Date.now()+5000)) - Date.now()) : remaining();
  const vals = [Math.floor(ms/86400000),Math.floor(ms/3600000)%24,Math.floor(ms/60000)%60,Math.floor(ms/1000)%60];
  vals.forEach((v,i)=>{const el=document.querySelector(`#time-${i}`);if(el)el.textContent=fmt(v);});
  if (ms<=0 && previewMode!=="soon") renderReveal();
  if (ms<=0 && previewMode==="soon") renderReveal();
}
function startSoonCountdown(){window.__soonEnd=Date.now()+5000;clearInterval(timer);timer=setInterval(()=>{updateCountdown();if(Date.now()>=window.__soonEnd)clearInterval(timer);},250);}
function renderReveal() {
  if (currentView==="reveal" || currentView==="experience") return;
  currentView="reveal";clearInterval(timer);app.innerHTML=revealMarkup();
  launchConfetti();
  document.querySelector("#enter-btn").addEventListener("click",renderExperience);
}
function renderExperience() {
  currentView="experience";clearInterval(timer);app.innerHTML=mainMarkup();bindExperience();
}
function launchConfetti(){
 const el=document.querySelector("#confetti");if(!el)return;
 for(let i=0;i<90;i++){const p=document.createElement("i");p.style.left=Math.random()*100+"%";p.style.animationDelay=Math.random()*2+"s";p.style.setProperty("--drift",(Math.random()-.5)*180+"px");el.appendChild(p);}
}
function bindExperience(){
 document.querySelectorAll(".photo-tile").forEach(b=>b.addEventListener("click",()=>openPhoto(+b.dataset.photo)));
 document.querySelectorAll(".reason-card").forEach(b=>b.addEventListener("click",()=>b.classList.toggle("revealed")));
 document.querySelectorAll(".note-card").forEach(b=>b.addEventListener("click",()=>showModal(`<div class="note-modal"><span>♡ A NOTE FROM BABAN</span><h3>${c.hiddenNotes[+b.dataset.note].title}</h3><p>${c.hiddenNotes[+b.dataset.note].text}</p></div>`)));
 document.querySelector("#blow-btn").addEventListener("click",e=>{
   const button=e.currentTarget;
   if(button.dataset.blown==="true") return;
   document.querySelectorAll(".candle").forEach(candle=>candle.classList.add("out"));
   button.dataset.blown="true";
   button.disabled=true;
   button.innerHTML="Candles blown out <span>♡</span>";
   document.querySelector("#wish-message").textContent="Your wish is in the stars. ❤️";
   launchInlineConfetti();
 });
 document.querySelector("#gift-box").addEventListener("click",e=>{e.currentTarget.classList.toggle("opened");document.querySelector("#gift-reveal").classList.toggle("visible");});
 document.querySelector("#modal-close").addEventListener("click",closeModal);
 document.querySelector("#modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal();});
 const audio=document.querySelector("#bg-music"), musicBtn=document.querySelector("#music-toggle");
 musicBtn.addEventListener("click",async()=>{if(audio.paused){try{await audio.play();musicStarted=true;musicBtn.classList.add("playing");musicBtn.setAttribute("aria-label","Pause background music");}catch{musicBtn.title="Add /assets/music/darkhast.mp3 to enable music";}}else{audio.pause();musicBtn.classList.remove("playing");musicBtn.setAttribute("aria-label","Play background music");}});
 document.querySelector("#music-volume").addEventListener("input",e=>audio.volume=+e.target.value);
 document.querySelector("#to-top").addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
 const onScroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;document.querySelector("#scroll-progress").style.width=(scrollY/max*100)+"%";document.querySelector("#to-top").classList.toggle("show",scrollY>600);};
 addEventListener("scroll",onScroll,{passive:true});onScroll();
 // Keep absent media graceful: hide native player if source file isn't present.
 document.querySelectorAll(".video-frame video").forEach(v=>v.addEventListener("error",()=>v.parentElement.classList.add("missing")));
 document.querySelectorAll(".video-frame video").forEach(v=>v.addEventListener("loadeddata",()=>v.parentElement.classList.add("loaded")));
 // Start music only after a deliberate user action (the player button).
}
function openPhoto(i){
 const p=c.photos[i];
 showModal(`<div class="photo-modal"><div class="modal-photo-art"><span>♡</span><small>YOUR PHOTO ${String(i+1).padStart(2,"0")}</small></div><h3>${p.caption}</h3><p>${p.date}</p><small>Replace /assets/photos/photo-${String(i+1).padStart(2,"0")}.jpg with your photograph.</small></div>`);
}
function showModal(html){const m=document.querySelector("#modal");document.querySelector("#modal-inner").innerHTML=html;m.classList.add("open");}
function closeModal(){document.querySelector("#modal")?.classList.remove("open");}
function launchInlineConfetti(){const box=document.querySelector(".cake-wrap");for(let i=0;i<30;i++){const p=document.createElement("i");p.className="mini-confetti";p.style.left=Math.random()*100+"%";p.style.animationDelay=Math.random()+"s";box.appendChild(p);setTimeout(()=>p.remove(),2500);}}
if (DEV_PREVIEW) {
  // preview=1 is a local-development-only switch; Vite replaces import.meta.env.DEV with false in production.
  renderGate();
} else if (isUnlocked()) renderReveal();
else renderGate();
