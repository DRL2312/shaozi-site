(function(){
var cv=document.createElement('canvas');cv.id='sakuraCv';document.body.appendChild(cv);
var ctx=cv.getContext('2d'),ps=[];
function size(){cv.width=innerWidth;cv.height=innerHeight}size();addEventListener('resize',size);
for(var i=0;i<34;i++)ps.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:3+Math.random()*5,s:.4+Math.random()*.9,ph:Math.random()*6.28});
(function loop(){ctx.clearRect(0,0,cv.width,cv.height);ctx.fillStyle='rgba(255,150,190,.85)';
ps.forEach(function(p){p.y+=p.s;p.x+=Math.sin(p.ph+=.02)*.7;if(p.y>cv.height+10){p.y=-10;p.x=Math.random()*cv.width}
ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.ph);ctx.beginPath();ctx.ellipse(0,0,p.r,p.r*.55,0,0,6.29);ctx.fill();ctx.restore()});
requestAnimationFrame(loop)})();
addEventListener('click',function(e){for(var i=0;i<6;i++){var s=document.createElement('div');
s.className='click-star';s.textContent='★';
s.style.left=(e.clientX-8+(Math.random()*40-20))+'px';s.style.top=(e.clientY-8)+'px';
s.style.animationDelay=(i*.05)+'s';document.body.appendChild(s);
setTimeout(function(x){x.remove()},1300,s)}});
var kb=document.createElement('div');kb.id='kanbanWalk';
kb.innerHTML='<div id="kbBubble"></div><canvas id="kbCanvas" width="280" height="320"></canvas>';
document.body.appendChild(kb);
var bubble=kb.querySelector('#kbBubble');
var lines=['哎呀，被你发现啦~','别戳啦，痒痒的！','今天也要加油哦，博士！','勺子工坊，天下第一！','走累了…陪我歇会儿？','嘿嘿，你又来啦~','要去玩小游戏吗？','戳戳戳，戳出星星啦★'];
var li=0,talking=false,state=null;
kb.style.pointerEvents='auto';kb.style.cursor='pointer';
var drag=null,moved=false;
try{var saved=JSON.parse(localStorage.getItem('kbPos')||'null');
if(saved){kb.style.left=saved.x+'px';kb.style.top=saved.y+'px';kb.style.right='auto';kb.style.bottom='auto'}}catch(err){}
kb.addEventListener('pointerdown',function(e){drag={dx:e.clientX-kb.offsetLeft,dy:e.clientY-kb.offsetTop};moved=false;kb.setPointerCapture(e.pointerId)});
kb.addEventListener('pointermove',function(e){if(!drag)return;
var nx=e.clientX-drag.dx,ny=e.clientY-drag.dy;
if(Math.abs(nx-kb.offsetLeft)+Math.abs(ny-kb.offsetTop)>4)moved=true;
kb.style.left=Math.max(0,Math.min(innerWidth-150,nx))+'px';
kb.style.top=Math.max(0,Math.min(innerHeight-170,ny))+'px';
kb.style.right='auto';kb.style.bottom='auto'});
kb.addEventListener('pointerup',function(){if(drag&&moved){try{localStorage.setItem('kbPos',JSON.stringify({x:kb.offsetLeft,y:kb.offsetTop}))}catch(err){}}drag=null});
kb.addEventListener('click',function(e){e.stopPropagation();if(moved){moved=false;return}
bubble.textContent=lines[li++%lines.length];bubble.classList.add('show');
talking=true;if(state){try{state.setAnimation(0,'Interact',false);state.addAnimation(0,'Relax',true,0)}catch(err){}}
clearTimeout(kb._t);kb._t=setTimeout(function(){bubble.classList.remove('show');talking=false},2800)});
var skeleton=null;
function loadScript(src,cb){var s=document.createElement('script');s.src=src;s.onload=cb;document.head.appendChild(s)}
loadScript('https://cdn.jsdelivr.net/npm/pixi.js@6.5.10/dist/browser/pixi.min.js',function(){
loadScript('https://cdn.jsdelivr.net/npm/pixi-spine@3.0.16/dist/pixi-spine.umd.js',function(){try{
var canvas=kb.querySelector('#kbCanvas');
var app=new PIXI.Application({view:canvas,width:280,height:320,transparent:true,antialias:true});
var base='https://torappu.prts.wiki/assets/char_spine/char_4228_closur/defaultskin/build/build_char_4228_closur';
app.loader.add('closur',base+'.skel').load(function(loader,res){
var sp=new PIXI.spine.Spine(res.closur.spineData);
var b=sp.getLocalBounds();
var sc=Math.min(250/b.width,290/b.height);
sp.scale.set(sc);
sp.x=140-b.x*sc-b.width*sc/2;
sp.y=300-b.y*sc-b.height*sc;
app.stage.addChild(sp);
sp.state.setAnimation(0,'Relax',true);
state={setAnimation:function(t,n,l){sp.state.setAnimation(t,n,l)},
addAnimation:function(t,n,l,d){sp.state.addAnimation(t,n,l,d)}};
});
}catch(err){}})});
var main=document.querySelector('main');
if(main&&location.pathname==='/'){var t=document.createElement('div');t.id='typeLine';
main.insertBefore(t,main.firstChild);
var txt='欢迎来到勺子工坊，这里有游戏、工具和文章。',i=0;
(function type(){t.textContent=txt.slice(0,++i);if(i<txt.length)setTimeout(type,90)})()}
})();
