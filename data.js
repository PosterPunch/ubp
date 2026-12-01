const P={1:"1.jpg",2:"2.jpg",3:"3.jpg"};
const TICKET_URL="https://undergroundboxingorganization.com/products/asset-pack-86385131522-example-product-4";
const PPV_URL="https://undergroundboxingorganization.com/products/asset-pack-86385131522-example-product-2?variant=47729872666755&_pos=1&_sid=bdc1cd2ac&_ss=r";

const EV=[
{id:1,news:"news1.html",title:"Thakidd vs Oso",chip:"UBA Super Welterweight Championship",date:"2026-12-05T17:00:00-07:00",timed:1,doors:"4:00 PM",first:"5:00 PM",venue:"Copperstate Riding Club",city:"",tix:TICKET_URL,ppv:PPV_URL,
bouts:[["Main event","Thakidd","Oso","UBA Super Welterweight Championship"],["Co-main","Tatakai","Conor Raney","UBA Super Middleweight Championship"],["Bout 3","JDP","Moore"],["Bout 4","Julian Allison","Davian “KT” Neal"],["Bout 5","Kevin Villarreal","Carlos Diaz"],["Bout 6","Niko “Hitman”","Lee “Reaper”"],["Bout 7","Kellz","Felipe “El Matador”"],["Bout 8","PJ","Darrus"]]},
{id:2,news:"news2.html",title:"Back in Blood",chip:"Garza GDT vs Robbie Boy",date:"2027-02-20T00:00:00-07:00",timed:0,venue:"Copper State Riding Club",city:"Gilbert, AZ",tix:TICKET_URL,ppv:PPV_URL,
bouts:[["Main event","Garza GDT","Robbie Boy"],["Bout 2","Ziggy Johnson","Odd Danny"],["Bout 3","Gucci Bear","Cruz"]]},
{id:3,news:"news3.html",title:"Tatakai vs JDP",chip:"UBO Middleweight Title",date:"2027-05-08T18:00:00-07:00",timed:1,doors:"5:00 PM",first:"6:00 PM",venue:"Venue to be announced",city:"Tucson, AZ",stream:"Live on Flash Media Sports",tix:TICKET_URL,ppv:PPV_URL,
bouts:[["Main event","Kawakami Tatakai","JDP","UBO Middleweight Title"],["Co-main","Thakidd","Saiyan USA","UBO Welterweight Title"],["Bout 3","Ziggy Johnson","Cameraman Kev"],["Bout 4","Idris Virgo","Garza GTD"],["Bout 5","IWRI","Gucci Bear"]]}];
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fd=(e,o)=>new Date(e.date).toLocaleDateString("en-CA",Object.assign({timeZone:"America/Phoenix"},o));
const loc=e=>[e.venue,e.city].filter(Boolean).join(", ");
const parts=ms=>{const p=n=>String(n).padStart(2,"0");return[p(Math.floor(ms/864e5)),p(Math.floor(ms/36e5%24)),p(Math.floor(ms/6e4%60)),p(Math.floor(ms/1e3%60))]};
function runCountdowns(){const t=()=>document.querySelectorAll("[data-cd]").forEach(el=>{const ms=new Date(el.dataset.cd)-Date.now();
 if(ms<=0){el.outerHTML='<p class="eb">Fight night is here or has passed</p>';return}const v=parts(ms);el.querySelectorAll("b").forEach((b,i)=>b.textContent=v[i])});t();setInterval(t,1000)}
const CD=e=>`<div class="cd" data-cd="${e.date}" role="timer" aria-label="Time until ${E(e.title)}">${["Days","Hours","Min","Sec"].map(l=>`<div><b>00</b><small>${l}</small></div>`).join("")}</div>`;
