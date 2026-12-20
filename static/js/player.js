(function(){
const tracks=[
 {name:"SoundHelix Song 1",src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"},
 {name:"SoundHelix Song 2",src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"},
 {name:"SoundHelix Song 3",src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"}
];
let i=0;const audio=new Audio();audio.preload="none";
const box=document.createElement("div");box.id="musicBox";
box.innerHTML='<button id="musicDisc" title="播放/暂停">🎵</button><div id="musicPanel"><div id="musicName"></div><div><button id="mPrev">⏮</button><button id="mPlay">▶</button><button id="mNext">⏭</button></div></div>';
document.body.appendChild(box);
const disc=box.querySelector("#musicDisc"),panel=box.querySelector("#musicPanel"),name=box.querySelector("#musicName"),playBtn=box.querySelector("#mPlay");
function load(){audio.src=tracks[i].src;name.textContent=tracks[i].name}
function toggle(){if(!audio.src)load();if(audio.paused){audio.play();disc.classList.add("spinning");playBtn.textContent="⏸"}else{audio.pause();disc.classList.remove("spinning");playBtn.textContent="▶"}}
disc.onclick=()=>{panel.classList.toggle("open");toggle()};
playBtn.onclick=toggle;
box.querySelector("#mPrev").onclick=()=>{i=(i-1+tracks.length)%tracks.length;load();audio.play();disc.classList.add("spinning");playBtn.textContent="⏸"};
box.querySelector("#mNext").onclick=()=>{i=(i+1)%tracks.length;load();audio.play();disc.classList.add("spinning");playBtn.textContent="⏸"};
audio.onended=()=>box.querySelector("#mNext").click();
load();
})();
