(function(){const K="nextgen-student-v1";
window.Student={get(){try{return JSON.parse(localStorage.getItem(K))}catch{return null}},set(s){try{localStorage.setItem(K,JSON.stringify(s))}catch{}dispatchEvent(new Event("student"))}};
window.requireStudent=function(cb){const s=Student.get();if(s){cb(s);return}
const g=document.createElement("div");g.className="gate";g.setAttribute("role","dialog");g.setAttribute("aria-modal","true");
g.innerHTML=`<form class="gc" id="gf"><img src="assets/logo.jpg" alt="NextGen Academy"><h2>أهلًا بك في NextGen Academy</h2><p class="fb">عرّفنا بنفسك قبل أن تبدأ. بياناتك تُحفظ على جهازك فقط.</p>
<label for="gn">الاسم</label><input id="gn" class="in" required minlength="2" autocomplete="name">
<label for="ga">العمر</label><input id="ga" class="in" type="number" min="6" max="90" required>
<label for="gg">هدفك من الكورس</label><select id="gg" class="in" required><option value="">اختر</option><option>دراسة الجامعة</option><option>احتراف البرمجة</option><option>الأنظمة المدمجة</option><option>فهم الذاكرة والمؤشرات</option><option>هواية وتعلم</option></select>
<label for="gl">مستواك الحالي</label><select id="gl" class="in" required><option value="">اختر</option><option>مبتدئ</option><option>متوسط</option><option>متقدم</option></select>
<button class="btn p" type="submit" style="width:100%;margin-top:16px">ابدأ التعلم</button><a class="fb" href="index.html" style="display:block;text-align:center;margin-top:10px">العودة للرئيسية</a></form>`;
document.body.append(g);document.body.classList.add("locked");document.getElementById("gn").focus();
g.querySelector("form").onsubmit=e=>{e.preventDefault();Student.set({name:gn.value.trim(),age:+ga.value,goal:gg.value,level:gl.value,since:new Date().toISOString().slice(0,10)});g.remove();document.body.classList.remove("locked");cb(Student.get())}}})();
