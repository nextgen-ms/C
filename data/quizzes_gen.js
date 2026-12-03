(function(){let s=20260;const r=n=>{s=(s*1103515245+12345)&0x7fffffff;return Math.floor(s/65536)%n},
rg=(a,b)=>a+r(b-a+1),pick=a=>a[r(a.length)],R=String.raw;
function mk(q,code,ans,why){const set=new Set([ans]);let n=0;while(set.size<3&&n++<60){const d=ans+pick([-3,-2,-1,1,2,3,4,-4,10]);if(d>=0||ans<0)set.add(d)}
const o=[...set];for(let i=o.length-1;i>0;i--){const j=r(i+1);[o[i],o[j]]=[o[j],o[i]]}
return{t:"out",q,code,o:o.map(String),a:o.indexOf(ans),why}}
const Q="ما ناتج هذا الكود؟";
const B=[
()=>{const a=rg(1,9),b=rg(2,9),c=rg(2,9);return mk(Q,R`printf("%d", ${a} + ${b} * ${c});`,a+b*c,`الضرب أولًا: ${b}*${c} = ${b*c} ثم نضيف ${a}.`)},
()=>{const a=rg(10,99),b=rg(2,9);return mk(Q,R`printf("%d", ${a} % ${b});`,a%b,`باقي قسمة ${a} على ${b} هو ${a%b}.`)},
()=>{const a=rg(10,99),b=rg(2,9);return mk(Q,R`printf("%d", ${a} / ${b});`,Math.trunc(a/b),`قسمة صحيحة تقطع الكسر: ${Math.trunc(a/b)}.`)},
()=>{const a=rg(1,9),b=rg(1,9),c=rg(2,5);return mk(Q,R`int x = ${a};
x += ${b};
x *= ${c};
printf("%d", x);`,(a+b)*c,`x = ${a+b} ثم × ${c} = ${(a+b)*c}.`)},
()=>{const n=rg(3,9);return mk(Q,R`int s = 0;
for (int i = 1; i <= ${n}; i++)
    s += i;
printf("%d", s);`,n*(n+1)/2,`مجموع الأعداد من 1 إلى ${n} = ${n*(n+1)/2}.`)},
()=>{const a=rg(1,9),b=rg(1,9),c=rg(1,9),v=(a>b&&b>c)?1:0;return mk(Q,R`printf("%d", (${a} > ${b}) && (${b} > ${c}));`,v,`الناتج ${v} لأن الشرطين ${v?"صحيحان":"ليسا صحيحين معًا"}.`)},
()=>{const a=rg(1,40);return mk(Q,R`int x = ${a};
printf("%d", x++ + 1);`,a+1,`x++ تعطي القيمة ${a} قبل الزيادة ثم نضيف 1.`)},
()=>{const a=rg(1,50),b=rg(1,50);return mk(Q,R`printf("%d", ${a} > ${b} ? ${a} : ${b});`,Math.max(a,b),`العامل ?: يختار الأكبر: ${Math.max(a,b)}.`)}];
const I=[
()=>{const v=[rg(1,9),rg(1,9),rg(1,9),rg(1,9)],i=rg(0,3),j=rg(0,3);return mk(Q,R`int v[] = {${v.join(", ")}};
printf("%d", v[${i}] + v[${j}]);`,v[i]+v[j],`v[${i}]=${v[i]} و v[${j}]=${v[j]}.`)},
()=>{const v=[rg(1,9),rg(10,19),rg(20,29),rg(30,39)],k=rg(0,3);return mk(Q,R`int v[] = {${v.join(", ")}};
int *p = v;
p += ${k};
printf("%d", *p);`,v[k],`p تشير إلى v[${k}] = ${v[k]}.`)},
()=>{const w=pick(["memory","pointer","compiler","stack","heap","array","struct","function","buffer","linker"]);return mk(Q,R`printf("%zu", strlen("${w}"));`,w.length,`عدد حروف ${w} هو ${w.length} ولا يُحسب \\0.`)},
()=>{const a=rg(2,6),b=rg(2,6);return mk(Q,R`int c = 0;
for (int i = 0; i < ${a}; i++)
    for (int j = 0; j < ${b}; j++)
        c++;
printf("%d", c);`,a*b,`الجسم ينفذ ${a}×${b} = ${a*b} مرة.`)},
()=>{const a=rg(1,9),b=rg(1,9);return mk(Q,R`int f(void) {
    static int n = ${a};
    n += ${b};
    return n;
}
/* f(); */
printf("%d", f());`,a+2*b,`بعد الاستدعاء الأول ${a+b} وبعد الثاني ${a+2*b}.`)},
()=>{const m=[rg(1,9),rg(1,9),rg(1,9),rg(1,9),rg(1,9),rg(1,9)],i=rg(0,1),j=rg(0,2);return mk(Q,R`int m[2][3] = {{${m[0]}, ${m[1]}, ${m[2]}}, {${m[3]}, ${m[4]}, ${m[5]}}};
printf("%d", m[${i}][${j}]);`,m[i*3+j],`الصف ${i} والعمود ${j}.`)},
()=>{const a=rg(8,60);let n=a,c=0;while(n>0){n=Math.floor(n/2);c++}return mk(Q,R`int n = ${a}, c = 0;
while (n > 0) {
    n /= 2;
    c++;
}
printf("%d", c);`,c,`نقسم على 2 حتى الصفر: ${c} مرات.`)},
()=>{const p=rg(1,9),q=rg(1,9);return mk(Q,R`int a = ${p}, b = ${q};
int *x = &a, *y = &b;
*x = *y;
printf("%d", a + b);`,2*q,`a تصبح ${q} فالمجموع ${2*q}.`)}];
const A=[
()=>{const a=rg(5,60),b=rg(5,60);return mk(Q,R`printf("%d", ${a} & ${b});`,a&b,`AND على البتات: ${a} & ${b} = ${a&b}.`)},
()=>{const k=rg(2,9);return mk(Q,R`printf("%d", 1 << ${k});`,1<<k,`الإزاحة تضرب في 2 ${k} مرات = ${1<<k}.`)},
()=>{const a=rg(200,250),b=rg(10,100);return mk(Q,R`unsigned char c = ${a};
c += ${b};
printf("%d", c);`,(a+b)%256,`يلتف بعد 255: (${a}+${b}) mod 256 = ${(a+b)%256}.`)},
()=>{const a=rg(7,255);let n=a,c=0;while(n){n&=n-1;c++}return mk(Q,R`unsigned n = ${a};
int c = 0;
while (n) {
    n &= n - 1;
    c++;
}
printf("%d", c);`,c,`يعدّ البتات المضبوطة في ${a}: ${c}.`)},
()=>{const i=rg(0,2),j=rg(3,5);return mk(Q,R`int a[6];
int *p = &a[${i}];
int *q = &a[${j}];
printf("%td", q - p);`,j-i,`الفرق بين المؤشرين بعدد العناصر = ${j-i}.`)},
()=>{const a=rg(5,60),b=rg(5,60);return mk(Q,R`printf("%d", ${a} ^ ${b});`,a^b,`XOR: ${a} ^ ${b} = ${a^b}.`)},
()=>{const a=rg(20,255),k=rg(1,4);return mk(Q,R`int x = ${a};
printf("%d", x >> ${k});`,a>>k,`الإزاحة لليمين تقسم على 2^${k} مع التقطيع = ${a>>k}.`)},
()=>{const a=rg(5,60),b=rg(5,60),c=rg(5,60);return mk(Q,R`printf("%d", (${a} | ${b}) & ${c});`,(a|b)&c,`(${a}|${b}) = ${a|b} ثم & ${c} = ${(a|b)&c}.`)}];
const add=(id,G,per)=>{const L=QUIZ_LEVELS.find(l=>l.id===id);G.forEach(g=>{for(let i=0;i<per;i++)L.qs.push(g())})};
add("l1",B,8);add("l2",I,8);add("l3",A,8)})();
