(function(){
var seed=1985;for(var i=0;i<location.pathname.length;i++)seed=(seed*31+location.pathname.charCodeAt(i))>>>0;
function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
// faint falling glyphs, sparse and slow — background texture, not a show
var c=document.createElement('canvas');c.id='matrix';c.setAttribute('aria-hidden','true');document.body.prepend(c);
var x=c.getContext('2d'),W,H,drops=[],glyphs='01<>/|=+·';
function rs(){W=c.width=innerWidth;H=c.height=innerHeight;drops=[];var n=Math.max(6,Math.floor(W/90));for(var i=0;i<n;i++)drops.push({x:Math.floor(rnd()*W),y:rnd()*H,s:.25+rnd()*.5})}rs();addEventListener('resize',rs);
function rain(){x.clearRect(0,0,W,H);x.font='13px monospace';x.fillStyle='#7fae8b';
for(var i=0;i<drops.length;i++){var d=drops[i];x.globalAlpha=.5;x.fillText(glyphs[Math.floor(rnd()*glyphs.length)],d.x,d.y);d.y+=d.s;if(d.y>H){d.y=-10;d.x=Math.floor(rnd()*W)}}x.globalAlpha=1}
if(reduced){rain()}else{setInterval(rain,90)}
// procedural pixel sprites, seeded per page (1985 base)
var host=document.querySelector('header');
if(host){var strip=document.createElement('div');strip.className='pxstrip';strip.setAttribute('aria-hidden','true');
var pal=['#7fae8b','#c2a878','#5d7d8c','#8c6d7d','#4c5b66'];
for(var s=0;s<5;s++){var cv=document.createElement('canvas');cv.width=cv.height=12;var g=cv.getContext('2d');
for(var yy=0;yy<12;yy++)for(var xx=0;xx<6;xx++){if(rnd()>.55){g.fillStyle=pal[Math.floor(rnd()*pal.length)];g.fillRect(xx,yy,1,1);g.fillRect(11-xx,yy,1,1)}}
strip.appendChild(cv)}
var label=document.createElement('span');label.textContent='seed 1985'+location.pathname;strip.appendChild(label);
host.appendChild(strip)}
// share bar: canonical URL + page title, no trackers
var canon=document.querySelector('link[rel="canonical"]');
var url=canon?canon.href:location.href,title=document.title;
var foot=document.querySelector('footer')||document.body;
var bar=document.createElement('div');bar.className='share';bar.setAttribute('aria-label','Share this page');
var u=encodeURIComponent(url),t=encodeURIComponent(title);
bar.innerHTML='<span>share</span>'+
'<a target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text='+t+'&url='+u+'">X</a>'+
'<a target="_blank" rel="noopener" href="https://www.threads.net/intent/post?text='+t+'%20'+u+'">Threads</a>'+
'<a target="_blank" rel="noopener" href="https://wa.me/?text='+t+'%20'+u+'">WhatsApp</a>'+
'<a target="_blank" rel="noopener" href="https://t.me/share/url?url='+u+'&text='+t+'">Telegram</a>'+
'<a href="mailto:?subject='+t+'&body='+u+'">Mail</a>';
var copy=document.createElement('button');copy.type='button';copy.textContent='Copy link';
copy.onclick=function(){function done(){copy.textContent='Copied';setTimeout(function(){copy.textContent='Copy link'},1600)}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(done,function(){prompt('Copy link:',url)})}else{prompt('Copy link:',url)}};
bar.appendChild(copy);
if(navigator.share){var nat=document.createElement('button');nat.type='button';nat.textContent='Share…';
nat.onclick=function(){navigator.share({title:title,url:url}).catch(function(){})};bar.appendChild(nat)}
foot.appendChild(bar);
})();
