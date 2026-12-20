(function(){
const tracks=[
 {name:"Carefree - Kevin MacLeod",src:"/music/carefree.mp3",cover:"/music/carefree.jpg"},
 {name:"Wallpaper - Kevin MacLeod",src:"/music/wallpaper.mp3",cover:"/music/wallpaper.jpg"}
];
let i=0,timer;const audio=new Audio();audio.preload="none";
const box=document.createElement("div");box.id="musicBox";
box.innerHTML='<div id="musicPanel"><div id="musicName"></div><div class="mBtns"><button id="mPrev">⏮</button><button id="mPlay">▶</button><button id="mNext">⏭</button></div></div><button id="musicDisc" title="音乐"><span id="discIcon">🎵</span></button>';
document.body.appendChild(box);
const disc=box.querySelector("#musicDisc"),panel=box.querySelector("#musicPanel"),name=box.querySelector("#musicName"),playBtn=box.querySelector("#mPlay"),icon=box.querySelector("#discIcon");
function load(){audio.src=tracks[i].src;name.textContent=tracks[i].name;
 if(tracks[i].cover){disc.style.backgroundImage=`url(${tracks[i].cover})`;icon.style.display="none"}else{disc.style.backgroundImage="";icon.style.display=""}}
function show(){panel.classList.add("open");clearTimeout(timer);timer=setTimeout(()=>panel.classList.remove("open"),3500)}
function toggle(){if(!audio.src)load();if(audio.paused){audio.play();disc.classList.add("spinning");playBtn.textContent="⏸"}else{audio.pause();disc.classList.remove("spinning");playBtn.textContent="▶"}show()}
disc.onclick=()=>{if(panel.classList.contains("open"))toggle();else{show();if(audio.paused)toggle()}};
playBtn.onclick=toggle;
function step(d){i=(i+d+tracks.length)%tracks.length;load();audio.play();disc.classList.add("spinning");playBtn.textContent="⏸";show()}
box.querySelector("#mPrev").onclick=()=>step(-1);
box.querySelector("#mNext").onclick=()=>step(1);
audio.onended=()=>step(1);
panel.onmouseenter=()=>clearTimeout(timer);
panel.onmouseleave=show;
load();
})();

// drag to move, stays on left side area, position remembered
(function(){const box=document.getElementById("musicBox"),disc=document.getElementById("musicDisc");let sx,sy,ox,oy,drag=false,moved=false;
try{const pos=JSON.parse(localStorage.getItem("musicPos"));if(pos){box.style.left=pos.x+"px";box.style.top=pos.y+"px";box.style.bottom="auto"}}catch(e){}
disc.addEventListener("pointerdown",e=>{drag=true;moved=false;sx=e.clientX;sy=e.clientY;const r=box.getBoundingClientRect();ox=r.left;oy=r.top;disc.setPointerCapture(e.pointerId)});
disc.addEventListener("pointermove",e=>{if(!drag)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>6)moved=true;if(moved){box.style.left=Math.max(-28,Math.min(innerWidth-70,ox+dx))+"px";box.style.top=Math.max(4,Math.min(innerHeight-70,oy+dy))+"px";box.style.bottom="auto"}});
disc.addEventListener("pointerup",()=>{drag=false;if(moved){try{localStorage.setItem("musicPos",JSON.stringify({x:parseInt(box.style.left),y:parseInt(box.style.top)}))}catch(e){} }});
disc.addEventListener("click",e=>{if(moved){e.stopImmediatePropagation();moved=false}},true);
})();

// half-hide when docked at left edge
(function(){const box=document.getElementById("musicBox");
function check(){const x=parseInt(box.style.left||"18");box.classList.toggle("edge-hide",x<10)}
box.addEventListener("pointerup",()=>setTimeout(check,50));
box.addEventListener("mouseenter",()=>box.classList.add("edge-show"));
box.addEventListener("mouseleave",()=>box.classList.remove("edge-show"));
check();
})();
