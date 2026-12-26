/* Moving guidance tabs and preparation checklist. No pricing or route calculation. */
(() => {
  "use strict";
  const tabs=[...document.querySelectorAll(".guide-tab")];
  const panels=tabs.map(tab=>document.getElementById(tab.getAttribute("aria-controls")));
  function selectTab(index,focus=false) {
    tabs.forEach((tab,i)=>{
      const selected=i===index;
      tab.classList.toggle("active",selected);
      tab.setAttribute("aria-selected",String(selected));
      tab.tabIndex=selected?0:-1;
      if (panels[i]) {
        panels[i].hidden=!selected;
        if(selected){
          panels[i].classList.remove("is-changing");
          void panels[i].offsetWidth;
          panels[i].classList.add("is-changing");
        }
      }
    });
    if (focus) tabs[index]?.focus();
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener("click",()=>selectTab(i));
    tab.addEventListener("keydown",event=>{
      let next=i;
      if(event.key==="ArrowRight")next=(i+1)%tabs.length;
      else if(event.key==="ArrowLeft")next=(i+tabs.length-1)%tabs.length;
      else if(event.key==="Home")next=0;
      else if(event.key==="End")next=tabs.length-1;
      else return;
      event.preventDefault();
      selectTab(next,true);
    });
  });
  const checks=[...document.querySelectorAll('[name="preparation"]')];
  const status=document.getElementById("prepStatus");
  const track=document.querySelector(".prep-track");
  function updateChecklist(){
    if(!status||!track||!checks.length)return;
    const checked=checks.filter(check=>check.checked).length;
    status.textContent=checked+" of "+checks.length+" completed";
    track.setAttribute("aria-valuenow",String(checked));
    track.querySelector("span").style.width=(checked/checks.length*100)+"%";
  }
  checks.forEach(check=>check.addEventListener("change",updateChecklist));
  document.getElementById("prepReset")?.addEventListener("click",()=>{
    checks.forEach(check=>check.checked=false);
    updateChecklist();
  });
  updateChecklist();
})();
