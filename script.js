// ===== CHANGE THESE =====
var ADMIN_NAME="Muthalif", ADMIN_PASS="BEAST";
// ========================
var KEY="btmarket_v1";
var def={
 plans:[
  {t:"Channel 1",img:"",subs:"0",req:"1k",price:"₹100/-"},
  {t:"Channel 2",img:"",subs:"0",req:"1k",price:"₹100/-"},
  {t:"Channel 3",img:"",subs:"0",req:"1k",price:"₹100/-"}],
 proofs:[
  {n:"Karthik",l:"Tanglish",m:"Bro super service! Channel udane transfer pannitanga, full trusted seller."},
  {n:"Rahul",l:"English",m:"Smooth deal and quick delivery. Highly recommended, will buy again."},
  {n:"Amit",l:"Hindi",m:"Bahut badhiya seller hai, bharosemand aur time pe delivery. Shukriya!"},
  {n:"Priya",l:"Tanglish",m:"Price romba reasonable, support um nalla irundhuchu. 100% trusted!"},
  {n:"Vikram",l:"Tanglish",m:"Anna, genuine seller. Sonna madhiri channel kudutharu, no problem at all!"},
  {n:"Sarah",l:"English",m:"Very professional and honest. Clear communication from start to finish."},
  {n:"Rohit",l:"Hindi",m:"Ekdum sahi deal thi, koi dhokha nahi. Sabko recommend karunga!"}],
 contact:{user:"your_username",photo:"",gallery:[]}
};
var S;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){S=null}
if(!S||!S.plans)S=JSON.parse(JSON.stringify(def));
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){alert("Save failed (photo too big?)")}}
function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

function render(){
 $("plans").innerHTML=S.plans.map(function(p){return '<div class="card plan"><div class="photo">'+(p.img?'<img src="'+p.img+'" alt="">':'Photo')+'</div><h3>'+esc(p.t)+'</h3><div class="rows"><div class="row"><span>Subscribers</span><b>'+esc(p.subs)+'</b></div><div class="row"><span>Request</span><b>'+esc(p.req)+'</b></div><div class="row price"><span>Price</span><b>'+esc(p.price)+'</b></div></div></div>'}).join("");
 $("proofs").innerHTML=S.proofs.map(function(p){return '<div class="card proof"><p>“'+esc(p.m)+'”</p><div class="who"><div class="av">'+esc(p.n.charAt(0).toUpperCase())+'</div>'+esc(p.n)+'<span class="lang">'+esc(p.l)+'</span></div></div>'}).join("");
 var c=S.contact,u=c.user.replace(/^@/,"");
 $("cname").textContent="@"+u;$("cbtn").href="https://t.me/"+encodeURIComponent(u);
 $("cphoto").innerHTML=c.photo?'<img src="'+c.photo+'" alt="">':"Photo";
 $("gal").innerHTML=c.gallery.map(function(g){return '<img src="'+g+'" alt="">'}).join("");
}
function readImg(file,cb){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var m=Math.min(1,700/im.width),cv=document.createElement("canvas");cv.width=im.width*m;cv.height=im.height*m;cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);cb(cv.toDataURL("image/jpeg",.8))};im.src=r.result};r.readAsDataURL(file)}

function adminRender(){
 $("aplans").innerHTML=S.plans.map(function(p,i){return '<div class="card arow"><label>Photo<input type="file" accept="image/*" data-pimg="'+i+'"></label>'+(p.img?'<img src="'+p.img+'" alt="" style="width:120px;border-radius:8px">':'')+'<label>Title<input value="'+esc(p.t)+'" data-pf="t" data-i="'+i+'"></label><div class="two"><label>Subscribers<input value="'+esc(p.subs)+'" data-pf="subs" data-i="'+i+'"></label><label>Request<input value="'+esc(p.req)+'" data-pf="req" data-i="'+i+'"></label></div><label>Price<input value="'+esc(p.price)+'" data-pf="price" data-i="'+i+'"></label><button class="btn d" data-delp="'+i+'">Delete</button></div>'}).join("")+'<button class="btn p" id="addp">+ Add plan</button>';
 $("aproofs").innerHTML=S.proofs.map(function(p,i){return '<div class="card arow"><div class="two"><label>Name<input value="'+esc(p.n)+'" data-rf="n" data-i="'+i+'"></label><label>Language<input value="'+esc(p.l)+'" data-rf="l" data-i="'+i+'"></label></div><label>Message<input value="'+esc(p.m)+'" data-rf="m" data-i="'+i+'"></label><button class="btn d" data-delr="'+i+'">Delete</button></div>'}).join("")+'<button class="btn p" id="addr">+ Add proof</button>';
 var c=S.contact;
 $("acontact").innerHTML='<div class="card arow"><label>Telegram username<input value="'+esc(c.user)+'" id="cuser"></label><label>Profile photo<input type="file" accept="image/*" id="cph"></label><label>More photos (gallery)<input type="file" accept="image/*" multiple id="cgal"></label>'+(c.gallery.length?'<button class="btn d" id="clrgal">Clear gallery</button>':'')+'</div>';
}
document.addEventListener("input",function(e){var t=e.target,i=t.dataset.i;
 if(t.dataset.pf){S.plans[i][t.dataset.pf]=t.value;save();render()}
 else if(t.dataset.rf){S.proofs[i][t.dataset.rf]=t.value;save();render()}
 else if(t.id==="cuser"){S.contact.user=t.value;save();render()}});
document.addEventListener("change",function(e){var t=e.target;
 if(t.dataset.pimg!=null&&t.files[0])readImg(t.files[0],function(d){S.plans[t.dataset.pimg].img=d;save();render();adminRender()});
 if(t.id==="cph"&&t.files[0])readImg(t.files[0],function(d){S.contact.photo=d;save();render()});
 if(t.id==="cgal")Array.prototype.forEach.call(t.files,function(f){readImg(f,function(d){S.contact.gallery.push(d);save();render();adminRender()})});});
document.addEventListener("click",function(e){var t=e.target.closest("button");if(!t)return;var d=t.dataset;
 if(d.go){var el=$(d.go);if(el)el.scrollIntoView({behavior:"smooth"});$("side").classList.remove("open");document.querySelectorAll(".nav[data-go]").forEach(function(n){n.classList.toggle("on",n.dataset.go===d.go)})}
 if(d.delp!=null){S.plans.splice(d.delp,1);save();render();adminRender()}
 if(d.delr!=null){S.proofs.splice(d.delr,1);save();render();adminRender()}
 if(t.id==="addp"){S.plans.push({t:"New channel",img:"",subs:"0",req:"1k",price:"₹100/-"});save();render();adminRender()}
 if(t.id==="addr"){S.proofs.push({n:"Name",l:"English",m:"Message"});save();render();adminRender()}
 if(t.id==="clrgal"){S.contact.gallery=[];save();render();adminRender()}
 if(d.tab){["aplans","aproofs","acontact"].forEach(function(x){$(x).hidden=x!==d.tab});document.querySelectorAll(".tabs .btn").forEach(function(b){b.classList.toggle("on",b===t)})}});
$("menu").onclick=function(){$("side").classList.toggle("open")};
$("adminBtn").onclick=function(){$("err").textContent="";$("login").classList.add("on");$("u").focus()};
$("cancel").onclick=function(){$("login").classList.remove("on")};
$("doLogin").onclick=function(){
 if($("u").value.trim()===ADMIN_NAME&&$("p").value===ADMIN_PASS){$("login").classList.remove("on");$("u").value=$("p").value="";adminRender();$("admin").classList.add("on")}
 else $("err").textContent="Wrong admin name or password";};
$("p").addEventListener("keydown",function(e){if(e.key==="Enter")$("doLogin").click()});
$("logout").onclick=function(){$("admin").classList.remove("on")};
render();
(function(){
 var pr=$("proofs"),pos=0,paused=false,t;
 if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 function hold(){paused=true;clearTimeout(t)}
 function go(){clearTimeout(t);t=setTimeout(function(){pos=pr.scrollLeft;paused=false},1500)}
 ["mouseenter","touchstart","pointerdown","wheel"].forEach(function(e){pr.addEventListener(e,hold,{passive:true})});
 ["mouseleave","touchend","pointerup","touchcancel"].forEach(function(e){pr.addEventListener(e,go,{passive:true})});
 pr.addEventListener("wheel",go,{passive:true});
 function tick(){
  if(!paused){var max=pr.scrollWidth-pr.clientWidth;if(max>0){pos+=.6;if(pos>=max)pos=0;pr.scrollLeft=pos}}
  requestAnimationFrame(tick)}
 requestAnimationFrame(tick);
})();
