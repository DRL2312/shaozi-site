(function(){
const tracks=[
 {name:"SoundHelix Song 1",src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",cover:""},
 {name:"SoundHelix Song 2",src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",cover:""},
 {name:"SoundHelix Song 3",src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",cover:""}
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
