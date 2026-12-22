(function(){

  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Old links pointed at sections of one long page.
  var moved={evidence:"/the-fork/evidence/",outcomes:"/the-fork/evidence/#outcomes",partner:"/the-fork/partners/",content:"/the-fork/easy-money/#films",contact:"/the-fork/partners/#contact"};
  var hash=location.hash.slice(1);
  if(/^\/the-fork\/?(index\.html)?$/.test(location.pathname)&&moved[hash]){location.replace(moved[hash]);return;}
  if(!window.gsap||!window.ScrollTrigger||reduce)return;
  gsap.registerPlugin(ScrollTrigger);

  /* Easy Money cover: headline words rise, the frame pops, the costs land one by one */
  if(document.querySelector(".hero")){
    gsap.timeline({defaults:{ease:"power3.out"}})
      .from(".hero h1 .w>span",{yPercent:110,rotate:3,stagger:.1,duration:.7})
      .from("[data-in]",{y:14,opacity:0,stagger:.08,duration:.5},"<.2")
      .from("#frame",{scale:.88,opacity:0,rotate:-2,duration:.7,ease:"back.out(1.5)"},"<")
      .from(".chip",{y:24,opacity:0,scale:.9,stagger:.09,duration:.5,ease:"back.out(2)"},"-=.3");
  }

  /* Scroll reveals */
  gsap.utils.toArray("[data-rise]").forEach(function(e){
    gsap.from(e,{y:36,opacity:0,duration:.7,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 88%",once:true}});
  });
  ScrollTrigger.batch("[data-pop]",{start:"top 90%",once:true,
    onEnter:function(b){gsap.from(b,{y:46,opacity:0,scale:.94,rotate:function(i){return i%2?1.5:-1.5},stagger:.1,duration:.6,ease:"back.out(1.4)",overwrite:true})}});

  if(document.getElementById("path")){
    gsap.from("[data-step]",{x:-30,opacity:0,stagger:.18,duration:.5,ease:"power3.out",scrollTrigger:{trigger:"#path",start:"top 85%",once:true}});
    gsap.from("#path .sep",{scale:0,rotate:-40,opacity:0,stagger:.18,delay:.25,duration:.4,ease:"back.out(3)",scrollTrigger:{trigger:"#path",start:"top 85%",once:true}});
  }

  /* Evidence: bars grow, numbers count */
  if(document.getElementById("bars"))gsap.from(".track i",{width:0,duration:1.1,ease:"power3.out",stagger:.15,scrollTrigger:{trigger:"#bars",start:"top 85%",once:true}});
  document.querySelectorAll("[data-count]").forEach(function(c){
    var o={v:0},end=+c.dataset.count;
    gsap.to(o,{v:end,duration:1.2,ease:"power2.out",onUpdate:function(){c.textContent=Math.round(o.v)},scrollTrigger:{trigger:c,start:"top 90%",once:true}});
  });
})();
