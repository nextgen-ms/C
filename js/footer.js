(function(){const C=window.CONFIG;
window.socHTML=()=>[["WhatsApp",C.WHATSAPP_URL],["Facebook (الصفحة الشخصية)",C.FACEBOOK_URL],["Telegram",C.TELEGRAM_URL],["صفحة الأكاديمية",C.ACADEMY_PAGE_URL]].map(([n,u])=>/^https?:\/\//.test(u)?`<a href="${u}" target="_blank" rel="noopener noreferrer">${n}</a>`:`<a href="#" aria-disabled="true" title="الرابط غير مضاف بعد — عدّله في js/config.js" data-miss="${n}">${n}</a>`).join("");
document.addEventListener("click",e=>{const a=e.target.closest("[data-miss]");if(a){e.preventDefault();alert("رابط "+a.dataset.miss+" لم يُضف بعد. عدّله في js/config.js")}});
const h=document.getElementById("hd");
if(h){const cur=location.pathname.split("/").pop()||"index.html";
h.innerHTML=`<a class="brand" href="index.html"><img src="assets/logo.jpg" alt="NextGen Academy"><span>NextGen Academy</span></a><nav>${[["index.html","الرئيسية"],["learn.html","الدروس"],["quizzes.html","الاختبارات"],["dashboard.html","لوحة الطالب"]].map(([u,t])=>`<a href="${u}" class="${cur===u?"on":""}">${t}</a>`).join("")}</nav><span class="chip" id="sn"></span>`;
const sn=()=>{const s=window.Student&&Student.get();document.getElementById("sn").textContent=s?"👤 "+s.name:""};sn();addEventListener("student",sn)}
const f=document.getElementById("ft");if(!f)return;
f.innerHTML=`<div class="wrap fg"><div><a class="brand" href="index.html"><img src="assets/logo.jpg" alt="NextGen Academy">NextGen Academy</a><p>C Programming Mastery<br>Understand the Language. Master the Memory. Build Real Software.</p><div class="soc">${socHTML()}</div></div>
<div><h4>روابط سريعة</h4><a href="index.html#home">الرئيسية</a><a href="index.html#curriculum">المنهج</a><a href="index.html#instructor">المدرب</a><a href="index.html#contact">تواصل معنا</a></div>
<div><h4>التعلم</h4><a href="learn.html">الدروس</a><a href="quizzes.html">الاختبارات</a><a href="dashboard.html">لوحة الطالب</a></div>
<div><h4>المدرب</h4><p>Eng : Muhammad Sayed<br>Programming Instructor &amp; Founder of NextGen Academy</p></div></div>
<div class="copy">جميع الحقوق محفوظة | Eng : Muhammad Sayed --- NextGen Academy</div>`;
})();
