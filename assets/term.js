(function(){
"use strict";
// theme toggle: default follows system (CSS), choice persists
var root=document.documentElement;
function current(){return root.dataset.theme||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark")}
var nav=document.querySelector("nav")||document.querySelector("header");
if(nav){
var b=document.createElement("button");
b.id="theme-toggle";b.type="button";
function label(){var next=current()==="dark"?"light":"dark";b.textContent="["+next+"]";b.setAttribute("aria-label","Switch to "+next+" theme")}
label();
b.onclick=function(){var t=current()==="dark"?"light":"dark";root.dataset.theme=t;try{localStorage.setItem("gelwave-theme",t)}catch(e){}label()};
nav.appendChild(b);
}
// share bar: plain text links, canonical URL + title, no trackers
var canon=document.querySelector('link[rel="canonical"]');
var url=canon?canon.href:location.href,title=document.title;
var foot=document.querySelector("footer")||document.body;
var bar=document.createElement("div");
bar.className="share";bar.setAttribute("aria-label","Share this page");
var u=encodeURIComponent(url),t=encodeURIComponent(title);
bar.innerHTML="<span>share</span>"+
'<a target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text='+t+"&url="+u+'">X</a>'+
'<a target="_blank" rel="noopener" href="https://www.threads.net/intent/post?text='+t+"%20"+u+'">Threads</a>'+
'<a target="_blank" rel="noopener" href="https://wa.me/?text='+t+"%20"+u+'">WhatsApp</a>'+
'<a target="_blank" rel="noopener" href="https://t.me/share/url?url='+u+"&text="+t+'">Telegram</a>'+
'<a href="mailto:?subject='+t+"&body="+u+'">Mail</a>';
var copy=document.createElement("button");
copy.type="button";copy.textContent="Copy link";
copy.onclick=function(){function done(){copy.textContent="Copied";setTimeout(function(){copy.textContent="Copy link"},1600)}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(done,function(){prompt("Copy link:",url)})}else{prompt("Copy link:",url)}};
bar.appendChild(copy);
if(navigator.share){var nat=document.createElement("button");nat.type="button";nat.textContent="Share\u2026";
nat.onclick=function(){navigator.share({title:title,url:url}).catch(function(){})};bar.appendChild(nat)}
foot.appendChild(bar);
// AI acknowledgement: one plain line in the footer, injected once
if(!document.querySelector(".ai-ack")){
var ack=document.createElement("p");
ack.className="ai-ack";
ack.textContent="Written with AI assistance. Edited and owned by gelwave.";
foot.appendChild(ack);
}
})();
