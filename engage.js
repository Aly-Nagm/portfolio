(()=>{const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)];
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
const button=(text,cls)=>{const b=make("button",cls,text);b.type="button";return b;};
// 1. What are you looking for?
const needs=[["IoT & sensors",/iot|sensor/i],["Robotics",/robot/i],["Cybersecurity",/secur|wireshark|encrypt/i],["Desktop or business software",/software|system|bank|schedul/i],["Data analysis",/data|statistic|climate/i]];
const match=make("div","match"),chips=make("div","filters"),result=make("div","match-result");result.setAttribute("aria-live","polite");
match.append(make("h3","","What are you looking for?"),chips,result);
needs.forEach(([name,re])=>{const b=button(name);b.setAttribute("aria-pressed","false");chips.append(b);b.onclick=()=>{all("button",chips).forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
const found=all("#projectGrid .project-card").filter(c=>re.test($(".project-body",c).textContent));
result.replaceChildren(make("p","",found.length?"Projects of mine that fit:":"No project covers this yet."));
found.forEach(c=>{const item=button($("h3",c).textContent,"button button-outline");item.onclick=()=>{const sim=$(".sim-open",c);if(sim)sim.click();else{c.hidden=false;c.scrollIntoView({block:"center"});}};result.append(item);});};});
$("#projects .section-heading").after(match);
// 2. Message composer (opens the visitor's own email or WhatsApp)
const form=make("form","composer");form.innerHTML=`<h3>Send me a message</h3><label>Your name<input name="who" required maxlength="60"></label><label>About<select name="why"><option>Internship opportunity</option><option>Job opportunity</option><option>Project collaboration</option><option>Just saying hello</option></select></label><label>Message<textarea name="text" rows="4" required maxlength="800"></textarea></label><div class="hero-actions"><button class="button button-primary" name="via" value="mail">Open in email</button><button class="button button-outline" name="via" value="wa">Open in WhatsApp</button></div><p class="fine-print">Your app opens with the message ready. Press send there.</p>`;
$("#contact").append(form);
const phone=()=>$('.contact-details a[href^="tel:"]');
form.onsubmit=e=>{e.preventDefault();const d=new FormData(form),body=`Hi, I'm ${d.get("who")}.\n\n${d.get("text")}`;
if(e.submitter?.value==="wa"&&phone()&&!phone().hidden)window.open("https://wa.me/"+phone().getAttribute("href").replace(/\D/g,"").replace(/^0(?=1)/,"20")+"?text="+encodeURIComponent(d.get("why")+"\n"+body),"_blank","noopener");
else location.href=$('.contact-details a[href^="mailto:"]').getAttribute("href")+"?subject="+encodeURIComponent(d.get("why"))+"&body="+encodeURIComponent(body);};
// hide WhatsApp when the admin hides the phone
const sync=()=>{$('[value="wa"]',form).hidden=!!phone()?.hidden;};new MutationObserver(sync).observe($(".contact-details"),{attributes:true,subtree:true});sync();})();
