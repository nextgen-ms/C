(function(){const g=id=>QUIZ_LEVELS.find(l=>l.id===id),q=ids=>ids.flatMap(i=>g(i).qs);
const B={id:"l1",title:"مبتدئ",color:"#34D399",desc:"أساسيات اللغة: الصياغة والأنواع والعوامل والتحكم.",qs:q(["l1","s1","s2","s3","s4"])},
I={id:"l2",title:"متوسط",color:"#2D8CFF",desc:"الدوال والمصفوفات والنصوص والمؤشرات والذاكرة.",qs:q(["l2","s5","s6","s7","s8"])},
A={id:"l3",title:"متقدم",color:"#FF9A1F",desc:"الهياكل والملفات والمفاهيم المتقدمة والاحترافية.",qs:q(["l3","l4","l5","s9","s10","s11","s12"])};
QUIZ_LEVELS.length=0;QUIZ_LEVELS.push(B,I,A)})();
