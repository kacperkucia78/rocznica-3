// ===== USTAWIENIA STRONY — zmień te wartości na swoje =====
const CONFIG = {
  imie1: "Twoje imię",
  imie2: "Jej imię",
  pin: "2007", // tutaj wpisz swój 4-cyfrowy kod
  dataPoczatku: "2023-06-12" // format RRRR-MM-DD
};

document.title = `${CONFIG.imie1} & ${CONFIG.imie2} — nasza historia`;
["nameOne","heroOne"].forEach(id => document.getElementById(id).textContent = CONFIG.imie1);
["nameTwo","heroTwo"].forEach(id => document.getElementById(id).textContent = CONFIG.imie2);

const pin = [];
const dots = [...document.querySelectorAll("#pinDots span")];
const hint = document.getElementById("pinHint");
function renderPin(){ dots.forEach((dot,i)=>dot.classList.toggle("filled",i<pin.length)); }
function enterDigit(d){
  if(pin.length>=4)return;
  pin.push(d); renderPin();
  if(pin.length===4){
    if(pin.join("")===CONFIG.pin){
      hint.textContent="OTWIERAM NASZĄ HISTORIĘ…";
      setTimeout(()=>{
        document.getElementById("lockScreen").classList.add("hidden");
        document.getElementById("story").classList.remove("hidden");
        window.scrollTo(0,0); startHearts();
        const start=new Date(CONFIG.dataPoczatku), now=new Date();
        const days=Math.max(0,Math.floor((now-start)/86400000));
        document.getElementById("daysTogether").textContent=days.toLocaleString("pl-PL");
      },450);
    }else{
      hint.textContent="TO NIE TEN KOD — SPRÓBUJ JESZCZE RAZ";
      hint.style.color="#ff75b5";
      setTimeout(()=>{pin.length=0;renderPin();hint.textContent="KOD DO ODKRYCIA NASZEJ HISTORII";hint.style.color="";},900);
    }
  }
}
document.querySelectorAll("[data-digit]").forEach(b=>b.addEventListener("click",()=>enterDigit(b.dataset.digit)));
document.getElementById("backspace").addEventListener("click",()=>{pin.pop();renderPin();hint.textContent="KOD DO ODKRYCIA NASZEJ HISTORII";});
document.addEventListener("keydown",e=>{
  if(document.getElementById("lockScreen").classList.contains("hidden"))return;
  if(/^[0-9]$/.test(e.key))enterDigit(e.key);
  if(e.key==="Backspace"){pin.pop();renderPin();}
});

function startHearts(){
  const holder=document.querySelector(".hearts");
  setInterval(()=>{
    const heart=document.createElement("span");heart.className="float-heart";heart.textContent=Math.random()>.5?"♥":"♡";
    heart.style.left=Math.random()*100+"%";heart.style.fontSize=(10+Math.random()*18)+"px";
    heart.style.animationDuration=(7+Math.random()*7)+"s";holder.appendChild(heart);
    setTimeout(()=>heart.remove(),15000);
  },850);
}

const audio=document.getElementById("backgroundMusic");
const musicButton=document.getElementById("musicToggle");
const muteButton=document.getElementById("muteToggle");
musicButton.addEventListener("click",async()=>{
  if(audio.paused){try{await audio.play();musicButton.innerHTML="♫ <span>Muzyka gra</span>";}catch(e){musicButton.innerHTML="♫ <span>Dodaj muzyka.mp3</span>";}}
  else{audio.pause();musicButton.innerHTML="♫ <span>Włącz muzykę</span>";}
});
muteButton.addEventListener("click",()=>{audio.muted=!audio.muted;muteButton.textContent=audio.muted?"×":"♪";});
document.getElementById("yesButton").addEventListener("click",()=>{
  document.getElementById("yesMessage").classList.remove("hidden");
  document.getElementById("yesButton").textContent="♥ Kocham Cię ♥";
  for(let i=0;i<24;i++)setTimeout(()=>{
    const h=document.createElement("span");h.className="float-heart";h.textContent="♥";
    h.style.left=(35+Math.random()*30)+"%";h.style.fontSize=(14+Math.random()*22)+"px";h.style.animationDuration="5s";
    document.querySelector(".hearts").appendChild(h);setTimeout(()=>h.remove(),5500);
  },i*90);
});