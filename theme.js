(()=>{const root=document.documentElement;let saved;try{saved=localStorage.getItem("theme");}catch{}
root.dataset.theme=saved||"light";
document.addEventListener("DOMContentLoaded",()=>{const btn=document.createElement("button");btn.type="button";btn.className="theme-toggle";
const label=()=>{const light=root.dataset.theme==="light";btn.textContent=light?"☾":"☀";btn.setAttribute("aria-label",light?"Switch to dark mode":"Switch to light mode");};
btn.onclick=()=>{root.dataset.theme=root.dataset.theme==="light"?"dark":"light";try{localStorage.setItem("theme",root.dataset.theme);}catch{}label();};
label();const bar=document.querySelector(".topbar");const actions=bar.querySelector(".top-actions");if(actions)actions.prepend(btn);else bar.insertBefore(btn,bar.lastElementChild);});})();
