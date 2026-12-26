(()=>{const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const progress=document.createElement("div");progress.className="progress";document.body.append(progress);
addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max>0?scrollY/max:0})`;},{passive:true});
document.addEventListener("pointermove",e=>{const c=e.target.closest?.(".project-card,.skill-card");if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty("--x",e.clientX-r.left+"px");c.style.setProperty("--y",e.clientY-r.top+"px");});
// circuit board behind the hero: signals travel along right-angled traces
const hero=document.getElementById("home"),cv=document.createElement("canvas");cv.className="circuit";cv.setAttribute("aria-hidden","true");hero.prepend(cv);const g=cv.getContext("2d");let w,h,traces=[],seen=true;
function build(){w=hero.clientWidth;h=hero.clientHeight;const d=devicePixelRatio||1;cv.width=w*d;cv.height=h*d;g.setTransform(d,0,0,d,0,0);
traces=Array.from({length:Math.min(22,Math.round(w/55))},(_,i)=>{const y=Math.random()*h,x=Math.random()*w*.7,a=40+Math.random()*140,drop=(Math.random()<.5?-1:1)*(30+Math.random()*70);return{pts:[[x,y],[x+a,y],[x+a+Math.abs(drop),y+drop],[x+a+Math.abs(drop)+90,y+drop]],t:i/7};});draw(0);}
function draw(ms){const rgb=document.documentElement.dataset.theme==="light"?"15,118,130":"99,227,223";g.clearRect(0,0,w,h);
for(const {pts,t} of traces){g.strokeStyle=`rgba(${rgb},.16)`;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();
for(const [x,y] of [pts[0],pts[3]]){g.beginPath();g.arc(x,y,3,0,7);g.stroke();}
const p=((ms/3500+t)%1)*3,i=Math.floor(p),f=p-i,[x1,y1]=pts[i],[x2,y2]=pts[i+1];g.fillStyle=`rgba(${rgb},.9)`;g.beginPath();g.arc(x1+(x2-x1)*f,y1+(y2-y1)*f,2.2,0,7);g.fill();}}
new ResizeObserver(build).observe(hero);new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(hero);
new MutationObserver(()=>draw(0)).observe(document.documentElement,{attributeFilter:["data-theme"]});
if(!still)(function loop(ms){if(seen)draw(ms);requestAnimationFrame(loop);})(0);})();
