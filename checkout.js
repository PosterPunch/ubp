/* Checkout details form for tickets and PPV. HOOK: optional URL (Zapier, Make, Formspree...) that receives who the tickets or PPV link go to
   BEFORE the buyer is sent on to your payment page. Without it, details are only passed to the payment page as ubp_* URL parameters. */
(function(){const HOOK="";let m,cur;
const mk=()=>{if(m)return;m=document.createElement("div");m.className="mo";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");
m.innerHTML=`<div class="mb"><button class="x" type="button" aria-label="Close">×</button><p class="eb" id="coK"></p><h2 id="coT"></h2><div class="cos" id="coS"></div>
<form id="coF" novalidate><div class="f"><label for="coN">Full name</label><input id="coN" autocomplete="name" required><small class="er"></small></div>
<div class="f"><label for="coE">Email <i>(we send your <span id="coW"></span> here)</i></label><input id="coE" type="email" autocomplete="email" required><small class="er"></small></div>
<div class="f"><label for="coC">Confirm email</label><input id="coC" type="email" required><small class="er"></small></div>
<div class="f"><label for="coP">Phone <i>(optional)</i></label><input id="coP" type="tel" autocomplete="tel"></div>
<div class="f"><label class="ck"><input type="checkbox" id="coK2" required><span>I confirm these details are correct. I have read the <a href="privacy.html" style="color:var(--gold);text-decoration:underline">Privacy Policy</a>.</span></label><small class="er"></small></div>
<button class="btn f" type="submit" style="width:100%">Continue to payment</button><p id="coM" role="status" style="margin-top:12px;color:var(--gold);font-weight:700;font-size:14px"></p></form></div>`;
document.body.appendChild(m);m.onclick=e=>{if(e.target===m||e.target.classList.contains("x"))m.classList.remove("on")};addEventListener("keydown",e=>e.key==="Escape"&&m.classList.remove("on"));
m.querySelector("#coF").oninput=e=>{const x=e.target.closest(".f");if(x)x.querySelector(".er").textContent=""};
m.querySelector("#coF").onsubmit=async ev=>{ev.preventDefault();const g=i=>m.querySelector("#"+i),bad=[];const er=(i,t)=>{g(i).closest(".f").querySelector(".er").textContent=t;bad.push(i)};
if(!g("coN").value.trim())er("coN","Please enter your name.");if(!/^\S+@\S+\.\S+$/.test(g("coE").value.trim()))er("coE","Please enter a valid email.");
else if(g("coE").value.trim().toLowerCase()!==g("coC").value.trim().toLowerCase())er("coC","Emails do not match.");if(!g("coK2").checked)er("coK2","Please tick this box.");
if(bad.length){g(bad[0]).focus();return}
const d={kind:cur.kind,item:cur.title,event:cur.event,lines:cur.lines||[],total:cur.total||"",name:g("coN").value.trim(),email:g("coE").value.trim(),phone:g("coP").value.trim(),sent:new Date().toISOString()},msg=g("coM");
try{sessionStorage.setItem("ubp_checkout",JSON.stringify(d))}catch(e){}
if(HOOK){try{const r=await fetch(HOOK,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)});if(!r.ok)throw 0}catch(e){msg.textContent="Something went wrong. Please try again.";return}}
const u=new URL(cur.url,location.href);u.searchParams.set("ubp_name",d.name);u.searchParams.set("ubp_email",d.email);u.searchParams.set("ubp_type",d.kind);location.href=u.toString()}};
window.UBPCheckout=o=>{mk();cur=o;const g=i=>m.querySelector("#"+i);g("coK").textContent=o.kind==="ppv"?"Pay-per-view":"Tickets";g("coT").textContent=o.title;g("coW").textContent=o.kind==="ppv"?"PPV link":"tickets";
g("coS").innerHTML=(o.lines||[]).map(l=>`<div><span>${l[0]}</span><b>${l[1]}</b></div>`).join("")+(o.total?`<div><span>Total</span><b>${o.total}</b></div>`:"")+(o.note?`<div style="display:block;color:#999;font-size:13px">${o.note}</div>`:"");m.classList.add("on");setTimeout(()=>g("coN").focus(),50)};
document.addEventListener("click",e=>{const a=e.target.closest("[data-ppv]");if(!a)return;e.preventDefault();const ev=EV.find(x=>x.id==a.dataset.ppv);UBPCheckout({kind:"ppv",title:ev.title,event:ev.title,url:ev.ppv,note:"Your PPV link will be sent to the email you enter next. Price is shown at payment."})})})();
