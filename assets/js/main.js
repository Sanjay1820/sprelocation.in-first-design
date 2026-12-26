/* Shreeji Prime Relocation: responsive navigation, slider, enquiry and gallery. */
(() => {
  "use strict";
  const data=window.SITE_DATA;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $=(s,r=document)=>r.querySelector(s);
  const $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const quoteModal=$("#quoteModal"), mediaModal=$("#mediaModal");
  let previousFocus;
  document.documentElement.classList.add("js");
  function openDialog(dialog){
    if(dialog.open)return;
    previousFocus=document.activeElement;
    dialog.showModal();
    document.body.style.overflow="hidden";
    dialog.querySelector("button")?.focus();
  }
  function closeDialog(dialog){
    if(dialog?.open)dialog.close();
  }
  $$("dialog").forEach(dialog=>{
    dialog.addEventListener("click",event=>{
      if(event.target===dialog){
        const r=dialog.getBoundingClientRect();
        if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeDialog(dialog);
      }
    });
    dialog.addEventListener("close",()=>{
      document.body.style.overflow="";
      if(previousFocus?.isConnected)previousFocus.focus();
    });
  });
  function openQuoteModal(service=""){
    if(service)$("#mService").value=service;
    openDialog(quoteModal);
  }
  document.addEventListener("click",event=>{
    const quote=event.target.closest("[data-open-quote]");
    if(quote){openQuoteModal(quote.dataset.openQuote);return}
    const close=event.target.closest("[data-close]");
    if(close){closeDialog(close.closest("dialog"));return}
    const tile=event.target.closest("[data-image]");
    if(tile){
      const body=$("#mediaBody");body.replaceChildren();
      const image=document.createElement("img");image.src=tile.dataset.image;image.alt=tile.dataset.caption;
      const caption=document.createElement("p");caption.textContent=tile.dataset.caption;
      body.append(image,caption);openDialog(mediaModal);
    }
  });
  const nav=$("#navigation"), menu=$("#menuToggle"), drop=$(".nav-services"), dropToggle=$(".dropdown-toggle");
  function setMenu(isOpen){nav.classList.toggle("open",isOpen);menu.setAttribute("aria-expanded",isOpen);menu.setAttribute("aria-label",isOpen?"Close navigation":"Open navigation");}
  menu.addEventListener("click",()=>setMenu(!nav.classList.contains("open")));
  dropToggle.addEventListener("click",()=>{const open=drop.classList.toggle("open");dropToggle.setAttribute("aria-expanded",open)});
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&!quoteModal.open&&!mediaModal.open){
      setMenu(false);drop.classList.remove("open");dropToggle.setAttribute("aria-expanded","false");
    }
  });
  document.addEventListener("click",e=>{
    if(!e.target.closest(".site-header")){
      setMenu(false);drop.classList.remove("open");dropToggle.setAttribute("aria-expanded","false");
    }
  });
  nav.addEventListener("click",e=>{if(e.target.closest("a"))setMenu(false)});
  // Send the enquiry to a real destination; no fake delivery success.
  $$(".js-quote-form").forEach(form=>form.addEventListener("submit",event=>{
    event.preventDefault();
    const fields=new FormData(form);
    const phone=String(fields.get("phone")||"").replace(/\D/g,"");
    const phoneInput=form.querySelector('[name="phone"]');
    if(phone.length<7||phone.length>15){phoneInput.setCustomValidity("Enter a valid phone number.");phoneInput.reportValidity();return}
    const names={name:"Name",phone:"Phone",service:"Service",from:"Moving from",to:"Moving to",date:"Preferred date",message:"Details"};
    const lines=["Hello Shreeji Prime Relocation, I would like to discuss my relocation.",""];
    for(const [key,label] of Object.entries(names)){
      const value=String(fields.get(key)||"").trim();if(value)lines.push(label+": "+value);
    }
    const url="https://wa.me/"+data.brand.whatsappNumber+"?text="+encodeURIComponent(lines.join("\n"));
    window.open(url,"_blank","noopener,noreferrer");
  }));
  $$('input[name="phone"]').forEach(i=>i.addEventListener("input",()=>i.setCustomValidity("")));
  $$('input[type="date"]').forEach(i=>{const d=new Date(),local=new Date(d.getTime()-d.getTimezoneOffset()*60000);i.min=local.toISOString().slice(0,10)});
  const back=$("#backTop");
  window.addEventListener("scroll",()=>back.classList.toggle("visible",scrollY>500),{passive:true});
  back.addEventListener("click",()=>scrollTo({top:0,behavior:reduced?"auto":"smooth"}));
  $$("[data-year]").forEach(e=>e.textContent=new Date().getFullYear());
  if("IntersectionObserver" in window&&!reduced){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("in-view");observer.unobserve(entry.target)}
    }),{threshold:.1,rootMargin:"0px 0px -25px"});
    $$(".reveal").forEach(e=>observer.observe(e));
  }else $$(".reveal").forEach(e=>e.classList.add("in-view"));
  $$("[data-category-filter]").forEach(btn=>btn.addEventListener("click",()=>{
    $$("[data-category-filter]").forEach(b=>{b.classList.toggle("active",b===btn);b.setAttribute("aria-pressed",b===btn)});
    $$(".service-card[data-category]").forEach(card=>{
      card.hidden=btn.dataset.categoryFilter!=="all"&&card.dataset.category!==btn.dataset.categoryFilter;
      if(!card.hidden)card.classList.add("in-view");
    });
  }));
  const slides=$$(".hero-slide");
  if(slides.length){
    let current=0, paused=reduced, elapsed=0, last=performance.now();
    const duration=5600, progress=$("#slideProgress"), pause=$("#heroPause");
    $(".slide-count span").textContent="/ "+String(slides.length).padStart(2,"0");
    function show(index){
      current=(index+slides.length)%slides.length;
      slides.forEach((slide,i)=>{
        const active=i===current;
        slide.classList.toggle("is-active",active);
        slide.setAttribute("aria-hidden",String(!active));
        slide.inert=!active;
      });
      $$("[data-slide-select]").forEach((tab,i)=>{tab.classList.toggle("active",i===current);tab.setAttribute("aria-pressed",String(i===current))});
      $("#currentSlide").textContent=String(current+1).padStart(2,"0");elapsed=0;progress.style.width="0%";
    }
    function pauseUI(){pause.textContent=paused?"▶":"Ⅱ";pause.setAttribute("aria-label",paused?"Play slideshow":"Pause slideshow")}
    $("[data-slide-prev]").addEventListener("click",()=>show(current-1));
    $("[data-slide-next]").addEventListener("click",()=>show(current+1));
    pause.addEventListener("click",()=>{paused=!paused;pauseUI()});
    $$("[data-slide-select]").forEach(tab=>tab.addEventListener("click",()=>show(Number(tab.dataset.slideSelect))));
    // Continue autoplay during pointer hover and after tab/control clicks.
    function tick(now){
      if(!paused&&!document.hidden){
        elapsed+=Math.min(now-last,100);progress.style.width=Math.min(100,elapsed/duration*100)+"%";
        if(elapsed>=duration)show(current+1);
      }
      last=now;requestAnimationFrame(tick);
    }
    show(0);pauseUI();requestAnimationFrame(tick);
  }

})();
