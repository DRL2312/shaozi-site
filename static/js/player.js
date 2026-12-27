(function(){
const tracks=[
 {name:"Carefree - Kevin MacLeod",src:"/music/carefree.mp3",cover:"/music/carefree.jpg"},
 {name:"Wallpaper - Kevin MacLeod",src:"/music/wallpaper.mp3",cover:"/music/wallpaper.jpg"}
];
let i=0,timer=null;
const audio=new Audio();audio.preload="none";
const box=document.createElement("div");box.id="musicBox";
box.innerHTML='<button id="musicDisc" title="音乐"><span id="discIcon"><svg width="28" height="28" viewBox="0 0 24 24"><path d="M9 18V6l10-2v11" fill="none" stroke="#c2256b" stroke-width="2.4" stroke-linecap="round"/><circle cx="6.5" cy="18" r="2.8" fill="#c2256b"/><circle cx="16.5" cy="15" r="2.8" fill="#c2256b"/></svg></span></button><div id="musicPanel"><div id="musicName"></div><div class="mBtns"><button id="mPrev">⏮</button><button id="mPlay">▶</button><button id="mNext">⏭</button></div></div>';
document.body.appendChild(box);
const disc=box.querySelector("#musicDisc"),panel=box.querySelector("#musicPanel"),name=box.querySelector("#musicName"),playBtn=box.querySelector("#mPlay"),icon=box.querySelector("#discIcon");

function load(){audio.src=tracks[i].src;name.textContent=tracks[i].name;
  if(tracks[i].cover){disc.style.backgroundImage="none";icon.style.display="none"}
  else{disc.style.backgroundImage="none";icon.style.display=""}}
function placePanel(){
  const r=disc.getBoundingClientRect();
  const onRight=(r.left+r.right)/2>innerWidth/2;
  box.classList.toggle("panel-left",onRight);
}
function showPanel(){placePanel();panel.classList.add("open");clearTimeout(timer);
  timer=setTimeout(()=>panel.classList.remove("open"),4000)}
function togglePlay(){
  if(!audio.src)load();
  if(audio.paused){audio.play();disc.classList.add("spinning");playBtn.textContent="⏸"}
  else{audio.pause();disc.classList.remove("spinning");playBtn.textContent="▶"}
}
function step(d){i=(i+d+tracks.length)%tracks.length;load();audio.play();
  disc.classList.add("spinning");playBtn.textContent="⏸";showPanel()}

playBtn.onclick=e=>{e.stopPropagation();togglePlay();showPanel()};
box.querySelector("#mPrev").onclick=e=>{e.stopPropagation();step(-1)};
box.querySelector("#mNext").onclick=e=>{e.stopPropagation();step(1)};
audio.onended=()=>step(1);
panel.onmouseenter=()=>clearTimeout(timer);
panel.onmouseleave=()=>{timer=setTimeout(()=>panel.classList.remove("open"),1500)};

// restore position, default left side
try{const pos=JSON.parse(localStorage.getItem("musicPos4"));
  if(pos){box.style.left=Math.max(0,Math.min(innerWidth-56,pos.x))+"px";box.style.top=Math.max(4,Math.min(innerHeight-60,pos.y))+"px";box.style.bottom="auto"}}catch(e){}
function edgeCheck(){
  const r=disc.getBoundingClientRect();
  box.classList.toggle("edge-left",r.left<6);
  box.classList.toggle("edge-right",r.right>innerWidth-6);
}
box.addEventListener("mouseenter",()=>box.classList.add("edge-show"));
box.addEventListener("mouseleave",()=>box.classList.remove("edge-show"));

// drag disc: dragging does not open panel; click (no drag) toggles panel + play
let sx=0,sy=0,ox=0,oy=0,dragging=false,moved=false;
disc.addEventListener("pointerdown",e=>{
  dragging=true;moved=false;sx=e.clientX;sy=e.clientY;
  const r=box.getBoundingClientRect();ox=r.left;oy=r.top;
  box.classList.remove("edge-left","edge-right");
  disc.setPointerCapture(e.pointerId);
});
disc.addEventListener("pointermove",e=>{
  if(!dragging)return;
  const dx=e.clientX-sx,dy=e.clientY-sy;
  if(Math.abs(dx)+Math.abs(dy)>6)moved=true;
  if(moved){
    panel.classList.remove("open");
    box.style.left=Math.max(0,Math.min(innerWidth-56,ox+dx))+"px";
    box.style.top=Math.max(4,Math.min(innerHeight-60,oy+dy))+"px";
    box.style.bottom="auto";
  }
});
disc.addEventListener("pointerup",()=>{
  dragging=false;
  if(moved){
    try{localStorage.setItem("musicPos4",JSON.stringify({x:parseInt(box.style.left),y:parseInt(box.style.top)}))}catch(e){}
    placePanel();edgeCheck();
  }else{
    // plain click: open panel and toggle play
    if(panel.classList.contains("open")){togglePlay();showPanel()}
    else{showPanel();if(audio.paused)togglePlay()}
  }
});
load();placePanel();edgeCheck();
})();

// day / night theme toggle, fixed bottom-left
(function(){
  const saved=localStorage.getItem("theme");
  const initial=saved||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");
  document.documentElement.dataset.theme=initial;
  const btn=document.createElement("button");
  btn.id="themeToggle";btn.type="button";btn.title="切换白天 / 黑夜";
  btn.setAttribute("aria-label","切换白天 / 黑夜");
  const render=()=>btn.textContent=document.documentElement.dataset.theme==="light"?"🌙":"☀️";
  render();document.body.appendChild(btn);
  btn.onclick=()=>{
    const next=document.documentElement.dataset.theme==="light"?"dark":"light";
    document.documentElement.dataset.theme=next;
    localStorage.setItem("theme",next);render();
  };
})();
