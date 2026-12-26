(()=>{const $=(s,r=document)=>r.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
const open=make("button","term-open",">_ Terminal");open.type="button";
const box=make("dialog","term");box.setAttribute("aria-label","Portfolio terminal");
const head=make("div","term-head",""),close=make("button","", "Close");close.type="button";head.append(make("span","","visitor@portfolio"),close);
const out=make("div","term-out");out.setAttribute("aria-live","polite");
const chips=make("div","term-chips"),form=make("form","term-form"),input=make("input");input.setAttribute("aria-label","Command");input.placeholder="Type a command, or tap one above";input.autocomplete="off";input.spellcheck=false;
form.append(make("span","","$"),input);box.append(head,out,chips,form);document.body.append(open,box);
const print=(t,cls)=>{out.append(make("p",cls,t));out.scrollTop=out.scrollHeight;};
const cards=()=>all(".project-card");
const commands={
help:()=>print("about, skills, projects, open <number>, contact, theme, hire, clear"),
about:()=>print($("h1").innerText.replace(/\n/g," ")+"\n"+$(".hero-role").textContent+"\n"+$(".hero-description").textContent),
skills:()=>all(".skill-card").forEach(c=>print($("h3",c).textContent+": "+[...c.querySelectorAll(".skill-tags span")].map(s=>s.textContent).join(", "))),
projects:()=>{cards().forEach((c,i)=>print((i+1)+". "+$("h3",c).textContent));print("Type: open 1");},
open:n=>{const c=cards()[n-1];if(!c)return print("No project with that number. Type: projects");print($("h3",c).textContent+"\n"+$("p",c).textContent);const sim=$(".sim-open",c);if(sim){box.close();sim.click();}},
contact:()=>all(".contact-details a:not([hidden])").forEach(a=>print($("span",a).textContent)),
theme:()=>{$(".theme-toggle")?.click();print("Theme switched.");},
hire:()=>{print("Good choice. Taking you to the contact section.");setTimeout(()=>{box.close();$("#contact").scrollIntoView();},900);},
clear:()=>out.replaceChildren()};
function run(line){const [name,arg]=line.trim().toLowerCase().split(/\s+/);if(!name)return;print("$ "+line,"term-cmd");Object.hasOwn(commands,name)?commands[name](Number(arg)):print("Unknown command. Type: help");}
["about","skills","projects","contact","hire"].forEach(c=>{const b=make("button","",c);b.type="button";b.onclick=()=>run(c);chips.append(b);});
form.onsubmit=e=>{e.preventDefault();run(input.value);input.value="";};
open.onclick=()=>{box.showModal();if(!out.children.length)print("Welcome. Tap a command below or type help.");input.focus();};
close.onclick=()=>box.close();})();
