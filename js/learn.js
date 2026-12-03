const $=s=>document.querySelector(s),K="nextgen-c-progress-v1";
// Demo persistence only (localStorage): NOT a secure account, NOT synced.
let P;try{P=JSON.parse(localStorage.getItem(K))||{}}catch{P={}}
LESSONS.sort((a,b)=>a.stage-b.stage||(a.ord||0)-(b.ord||0));
LESSONS.forEach(l=>{const e=window.EXTRA&&EXTRA[l.id];if(e&&e.quiz)l.quiz=l.quiz.concat(e.quiz)});
const xh=l=>{const e=window.EXTRA&&EXTRA[l.id];if(!e)return"";const cb=c=>`<pre class="code"><code>${hl(c)}</code></pre>`;
 return(e.mech?`<h2>آلية العمل الداخلية</h2>${e.mech}`:"")+(e.inter?`<h2>مثال متوسط</h2>${e.inter.t}${cb(e.inter.c)}`:"")+(e.adv?`<h2>مثال متقدم</h2>${e.adv.t}${cb(e.adv.c)}`:"")+(e.walk?`<h2>شرح الكود خطوة بخطوة</h2><ol>${e.walk.map(x=>`<li>${x}</li>`).join("")}</ol>`:"")+(e.real?`<h2>تطبيقات واقعية</h2><ul>${e.real.map(x=>`<li>${x}</li>`).join("")}</ul>`:"")+(e.ex?`<h2>تمارين عملية</h2>${e.ex.map((x,i)=>`<div class="q"><b>تمرين ${i+1}:</b> ${x[0]}<details><summary>أحتاج تلميحًا</summary><p>${x[1]}</p></details></div>`).join("")}`:"")};
P.done=P.done||{};P.quiz=P.quiz||{};P.cur=P.cur||LESSONS[0].id;
const save=()=>{try{localStorage.setItem(K,JSON.stringify(P))}catch{}};
const idx=()=>Math.max(0,LESSONS.findIndex(l=>l.id===(location.hash.slice(1)||P.cur)));
function side(){const cid=location.hash.startsWith("#stage-")?"":LESSONS[idx()].id;
 const n=LESSONS.filter(l=>P.done[l.id]).length,pc=Math.round(n/LESSONS.length*100);
 $("#pb").style.width=pc+"%";$("#pt").textContent=`مكتمل ${n} من ${LESSONS.length} دروس متاحة (${pc}%)`;
 $("#cur").innerHTML=STAGES.map((s,i)=>{const ls=LESSONS.filter(l=>l.stage===i);
  return `<div class="stg" style="--c:${STAGE_UI[i][1]}"><button aria-expanded="${!!ls.length}" data-s="${i}" dir="ltr">${String(i+1).padStart(2,"0")}. ${s[0]}</button><ul ${ls.length?"":"hidden"}>${ls.map(l=>`<li><a href="#${l.id}" class="${P.done[l.id]?"done ":""}${l.id===cid?"cur":""}" dir="ltr">${l.title}</a></li>`).join("")}${ls.length?"":'<li><span>قيد الإعداد</span></li>'}</ul></div>`}).join("")}
$("#cur").onclick=e=>{const b=e.target.closest("button[data-s]");if(b){const u=b.nextElementSibling;u.hidden=!u.hidden;b.setAttribute("aria-expanded",!u.hidden)}if(e.target.closest("a"))$("#sb").classList.remove("show")};
$("#o1").onclick=()=>$("#sb").classList.toggle("show");
function stagePage(n){const ls=LESSONS.filter(l=>l.stage===n);
 $("#mn").innerHTML=`<header class="lh" style="--c:${STAGE_UI[n][1]}"><div><span class="tag" dir="ltr">Stage ${String(n+1).padStart(2,"0")} · ${STAGES[n][0]}</span><h1 style="font-size:2.3rem">${STAGE_AR[n]}</h1><p class="lead" style="margin:8px 0">${STAGES[n][1]}</p><div class="chips"><span>${ls.length} دروس</span><span>${ls.reduce((a,l)=>a+l.min,0)} دقيقة</span></div></div>${tileHTML(n,1)}</header><h2>دروس هذه المرحلة</h2>${ls.map((l,k)=>`<a class="lcard" href="#${l.id}"><b>${k+1}</b><div><h3 dir="ltr">${l.title}</h3><p>${l.intro}</p></div><span class="chip">${P.done[l.id]?"✓ مكتمل":l.min+" دقيقة"}</span></a>`).join("")}`;
 $("#ht").textContent="دروس المرحلة";$("#ho").textContent="أهداف المرحلة";$("#toc").innerHTML=ls.map(l=>`<li><a class="tl" href="#${l.id}">${l.title}</a></li>`).join("");$("#ob").innerHTML=STAGE_OBJ[n].map(x=>`<li>${x}</li>`).join("");$("#du").textContent=`${ls.length} دروس · ${ls.reduce((a,l)=>a+l.min,0)} دقيقة`;side();scrollTo(0,0)}
function render(){const sm=location.hash.match(/^#stage-(\d+)$/);if(sm){stagePage(+sm[1]);return}
 const i=idx(),l=LESSONS[i];const dp=(window.DEEP||{})[l.id],Qz=l.quiz.concat(dp&&dp.quiz||[]);P.cur=l.id;P.qs=P.qs||{};P.days=P.days||[];const td=new Date().toISOString().slice(0,10);if(!P.days.includes(td))P.days.push(td);save();
 const deep=dp?dp.h.replace(/@@(\d)@@/g,(_,k)=>`<pre class="code"><code>${hl(dp.code[k])}</code></pre>`):"";
 const body=l.body.replace(/@@(\d)@@/g,(_,k)=>`<pre class="code"><code>${hl(l.code[k])}</code></pre>`);
 const li=a=>a.map(x=>`<li>${x}</li>`).join("");
 $("#mn").innerHTML=`<header class="lh" style="--c:${STAGE_UI[l.stage][1]}"><div><span class="tag" dir="ltr">Stage ${String(l.stage+1).padStart(2,"0")} · ${STAGES[l.stage][0]}</span><h1 dir="ltr" style="text-align:start;font-size:2rem">${l.title}</h1><div class="chips"><span>⏱ ${l.min} دقيقة</span><span>🎯 ${l.obj.length} أهداف</span><span>❓ ${Qz.length} أسئلة</span></div></div>${tileHTML(l.stage,1)}</header><p class="lead">${l.intro}</p>${body}${deep}${xh(l)}
 <h2>أخطاء شائعة</h2><ul>${li(l.mistakes)}</ul><h2>أفضل الممارسات</h2><ul>${li(l.best)}</ul>
 <h2>اختبار الدرس (Knowledge Check)</h2><div id="qs"></div><div class="note" id="sc"></div>
 <h2>الملخص</h2><p>${l.summary}</p><p class="fb">الدرس التالي: ${l.next}</p>
 <div class="pager"><a class="btn" ${i?`href="#${LESSONS[i-1].id}"`:'aria-disabled="true" style="opacity:.4"'}>السابق</a><button class="btn p" id="mk">${P.done[l.id]?"✓ مكتمل (إلغاء)":"Mark as Completed"}</button><a class="btn" ${i<LESSONS.length-1?`href="#${LESSONS[i+1].id}"`:'aria-disabled="true" style="opacity:.4"'}>التالي</a></div>
 <div class="note">أنهيت الدرس؟ جرّب <a class="tl" href="quizzes.html">اختبارات المستويات</a> أو راجع <a class="tl" href="dashboard.html">لوحة الطالب</a>.</div><h2>تقدمك</h2><div class="stat"><div class="card"><b>${LESSONS.filter(x=>P.done[x.id]).length}/${LESSONS.length}</b>دروس مكتملة</div><div class="card"><b>${Object.values(P.quiz).reduce((a,b)=>a+b,0)}</b>إجابات صحيحة</div></div>`;
 const T=/\b(pointer|pointers|stack|heap|compiler|linker|preprocessor|undefined behavior|memory|buffer|struct|union|recursion|stack frame|NULL)\b/gi;
 document.querySelectorAll("#mn p,#mn li").forEach(el=>{if(el.closest(".note"))return;const w=document.createTreeWalker(el,4);const ns=[];while(w.nextNode())if(!w.currentNode.parentElement.closest("code,b,pre"))ns.push(w.currentNode);ns.forEach(n=>{if(!T.test(n.nodeValue))return;T.lastIndex=0;const s=document.createElement("span");s.innerHTML=n.nodeValue.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(T,m=>`<em class="t">${m}</em>`);n.replaceWith(s)})});
 document.querySelectorAll("#mn h2,#mn .q,#mn .note,#mn pre,#mn .lead").forEach((e,k)=>{e.classList.add("rv");e.style.transitionDelay=(k%3)*60+"ms";requestAnimationFrame(()=>setTimeout(()=>e.classList.add("in"),40+k*40))});
 $("#ht").textContent="في هذا الدرس";$("#ho").textContent="الأهداف";$("#ob").innerHTML=li(l.obj);$("#du").textContent=`المدة التقديرية: ${l.min} دقيقة`;
 $("#toc").innerHTML=[...document.querySelectorAll("#mn h2")].map(h=>`<li>${h.textContent}</li>`).join("");
 let ok=0;const ans={};
 $("#qs").innerHTML=Qz.map((q,n)=>{const o=q.t?["صحيح","خطأ"]:q.o;const a=q.t?(q.a?0:1):q.a;
  return `<div class="q" data-n="${n}" data-a="${a}"><b>${q.t?"True / False: ":""}${q.q}</b>${o.map((x,k)=>`<button class="o" data-k="${k}">${x}</button>`).join("")}<div class="fb" aria-live="polite"></div></div>`}).join("");
 $("#qs").onclick=e=>{const b=e.target.closest(".o");if(!b)return;const q=b.closest(".q"),n=+q.dataset.n,a=+q.dataset.a,k=+b.dataset.k;if(ans[n]!=null)return;ans[n]=k;
  q.querySelectorAll(".o").forEach((x,j)=>{x.disabled=true;if(j===a)x.classList.add("ok");else if(j===k)x.classList.add("no")});
  if(k===a)ok++;q.querySelector(".fb").textContent=(k===a?"إجابة صحيحة. ":"إجابة غير صحيحة. ")+Qz[n].why;
  P.quiz[l.id]=ok;P.qs[l.id]={ok,total:Qz.length};save();$("#sc").textContent=`النتيجة: ${ok} من ${Object.keys(ans).length} أجبت عنها (من ${Qz.length})`;
  if(Object.keys(ans).length===Qz.length){const r=document.createElement("button");r.className="btn";r.textContent="Retry";r.onclick=render;$("#sc").append(" ",r)}};
 $("#mk").onclick=()=>{P.done[l.id]=!P.done[l.id];save();render()};
 side();window.scrollTo(0,0);document.title=l.title+" | C Programming Mastery"}
$("#mn").addEventListener("click",()=>$("#sb").classList.remove("show"));
requireStudent(()=>{addEventListener("hashchange",render);render()});
