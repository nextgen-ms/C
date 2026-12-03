const $=s=>document.querySelector(s),C=window.CONFIG;
// nav
$("#bg").onclick=e=>{const o=$("#lk").classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",o)};
$("#lk").onclick=()=>$("#lk").classList.remove("open");
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll(".links a").forEach(a=>a.classList.toggle("on",a.hash==="#"+e.target.id))}),{rootMargin:"-45% 0px -50%"});
document.querySelectorAll("main section[id]").forEach(s=>io.observe(s));
// curriculum + projects
$("#stages").innerHTML=STAGES.map((s,i)=>`<a class="sc" href="learn.html#stage-${i}" style="--c:${STAGE_UI[i][1]}">${tileHTML(i)}<span class="sn">المرحلة ${String(i+1).padStart(2,"0")}</span><h3>${STAGE_AR[i]}</h3><p>${s[1]}</p><span class="go">ابدأ المرحلة</span></a>`).join("");
$("#soc").innerHTML=socHTML();
// stats count-up
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
document.querySelectorAll("[data-n]").forEach(el=>{const n=+el.dataset.n;if(rm){el.textContent=n;return}let i=0;const t=setInterval(()=>{el.textContent=++i;if(i>=n)clearInterval(t)},80)});
// terminal typing
const T=`$ gcc -Wall main.c -o main\n$ ./main\nHello, NextGen Academy!\n\nint x = 10;\nint *p = &x;\n*p = 25;   // x is now 25`;
if(rm)$("#ty").textContent=T;else{let i=0;(function f(){$("#ty").textContent=T.slice(0,++i);if(i<T.length)setTimeout(f,45)})()}
// brand extras
$("#mqi").innerHTML=(()=>{const w=["pointers","malloc()","free()","struct","stack","heap","printf()","C17","gcc -Wall","sizeof","recursion","valgrind"];return[...w,...w].map(x=>`<span>${x}</span>`).join("")})();
const sp=$("#sp");const upd=()=>{const h=document.documentElement;sp.style.transform=`scaleX(${scrollY/Math.max(1,h.scrollHeight-innerHeight)})`};addEventListener("scroll",upd,{passive:true});upd();
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");rio.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".card,section h2,.sub,details,.inst>*,.cta,.mem>*").forEach((el,i)=>{el.classList.add("rv");el.style.transitionDelay=(i%4)*70+"ms";rio.observe(el)});
document.addEventListener("pointermove",e=>{const c=e.target.closest&&e.target.closest(".card");if(c){const r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")}});
