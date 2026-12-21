(function(){
var seed=1985;for(var i=0;i<location.pathname.length;i++)seed=(seed*31+location.pathname.charCodeAt(i))>>>0;
function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
// matrix rain
var c=document.createElement('canvas');c.id='matrix';c.setAttribute('aria-hidden','true');document.body.prepend(c);
var x=c.getContext('2d'),W,H,cols,drops,glyphs='アイウエオカキクケコサシスセソ01<>/\\|=+*▓▒░';
function rs(){W=c.width=innerWidth;H=c.height=innerHeight;cols=Math.floor(W/16);drops=[];for(var i=0;i<cols;i++)drops.push(Math.floor(rnd()*40))}rs();addEventListener('resize',rs);
function rain(){x.fillStyle='rgba(2,6,4,0.14)';x.fillRect(0,0,W,H);x.font='15px monospace';
for(var i=0;i<cols;i++){var ch=glyphs[Math.floor(rnd()*glyphs.length)];x.fillStyle=rnd()>.97?'#d8ffe2':'#1fa84a';x.fillText(ch,i*16,drops[i]*16);if(drops[i]*16>H&&rnd()>.976)drops[i]=0;drops[i]++}}
if(reduced){rain()}else{setInterval(rain,66)}
// procedural pixel art strip: symmetric invader/sprite, seeded per page
var host=document.querySelector('header');if(!host)return;
var strip=document.createElement('div');strip.className='pxstrip';strip.setAttribute('aria-hidden','true');
var pal=['#33ff66','#ffb000','#5cff8a','#ff5cae','#2aa198'];
for(var s=0;s<5;s++){var cv=document.createElement('canvas');cv.width=cv.height=12;var g=cv.getContext('2d');
for(var yy=0;yy<12;yy++)for(var xx=0;xx<6;xx++){if(rnd()>.52){g.fillStyle=pal[Math.floor(rnd()*pal.length)];g.fillRect(xx,yy,1,1);g.fillRect(11-xx,yy,1,1)}}
strip.appendChild(cv)}
var label=document.createElement('span');label.textContent='procgen sprites · seed '+location.pathname;strip.appendChild(label);
host.appendChild(strip);
})();
