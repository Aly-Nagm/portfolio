(()=>{const grid=document.getElementById("projectGrid"),target=document.getElementById("projects");
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
const domains=[["Embedded",/embedded|robot|iot|hardware/i],["Software",/software|data|web|bank/i],["Security",/secur|cyber/i]];
const sec=make("section","section map-section"),head=make("div","section-heading"),map=make("div","map"),svg=document.createElementNS("http://www.w3.org/2000/svg","svg"),left=make("div","map-row"),right=make("div","map-row");
sec.id="map";head.append(make("h2","","How it all connects"),make("p","section-subtitle","Pick a field to light up its projects, or pick a project to open it."));svg.setAttribute("aria-hidden","true");map.append(svg,left,right);sec.append(head,map);target.before(sec);
let links=[],pinned=null;
function light(node){const on=links.filter(l=>l.a===node||l.b===node),set=new Set(on.flatMap(l=>[l.a,l.b]));map.classList.toggle("focus",!!node);map.querySelectorAll("button").forEach(n=>n.classList.toggle("on",set.has(n)));links.forEach(l=>l.path.classList.toggle("on",on.includes(l)));}
function node(row,text){const b=make("button","map-node",text);b.type="button";b.onpointerenter=()=>light(b);b.onpointerleave=()=>light(pinned);b.onfocus=()=>light(b);row.append(b);return b;}
function draw(){const m=map.getBoundingClientRect(),tall=matchMedia("(max-width:700px)").matches;for(const {a,b,path} of links){const r=a.getBoundingClientRect(),s=b.getBoundingClientRect();
const x1=(tall?r.right:r.left+r.width/2)-m.left,y1=(tall?r.top+r.height/2:r.bottom)-m.top,x2=(tall?s.left:s.left+s.width/2)-m.left,y2=(tall?s.top+s.height/2:s.top)-m.top;
path.setAttribute("d",tall?`M${x1} ${y1}C${(x1+x2)/2} ${y1} ${(x1+x2)/2} ${y2} ${x2} ${y2}`:`M${x1} ${y1}C${x1} ${(y1+y2)/2} ${x2} ${(y1+y2)/2} ${x2} ${y2}`);}}
function build(){left.replaceChildren();right.replaceChildren();svg.replaceChildren();links=[];pinned=null;map.classList.remove("focus");
const fields=domains.map(([name,re])=>{const b=node(left,name);b.classList.add("field");b.onclick=()=>{pinned=pinned===b?null:b;light(pinned);};return{b,re};});
grid.querySelectorAll(".project-card").forEach(card=>{const b=node(right,card.querySelector("h3").textContent),type=card.querySelector(".project-type").textContent;
b.onclick=()=>{const sim=card.querySelector(".sim-open");if(sim)sim.click();else{card.hidden=false;card.scrollIntoView({block:"center"});}};
fields.filter(f=>f.re.test(type)).forEach(f=>{const path=document.createElementNS(svg.namespaceURI,"path");svg.append(path);links.push({a:f.b,b,path});});});
requestAnimationFrame(draw);}
new MutationObserver(build).observe(grid,{childList:true});new ResizeObserver(draw).observe(map);document.fonts?.ready.then(draw);build();})();
