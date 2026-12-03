window.DEEP={
"first-program":{h:`<h2>تعمّق: ماذا يفعل الـ compiler فعلًا؟</h2>
<p>عند كتابة <code>gcc hello.c</code> لا تحدث ترجمة واحدة، بل سلسلة أدوات: الـ <b>preprocessor</b> يستبدل <code>#include &lt;stdio.h&gt;</code> بمحتوى الملف الرأسي (مئات الأسطر من الإعلانات)، ثم الـ compiler يحوّل الكود إلى <b>assembly</b> خاص بمعمارية المعالج، ثم الـ assembler ينتج <b>object file</b>، وأخيرًا الـ linker يربط الكود بمكتبة <code>libc</code> التي تحتوي تعريف <code>printf</code> الفعلي.</p>
<pre class="code dg">hello.c ──cpp──▶ hello.i ──cc1──▶ hello.s ──as──▶ hello.o ──ld + libc──▶ a.out</pre>
<h2>نقطة البداية الحقيقية</h2><p>البرنامج لا يبدأ من <code>main</code> مباشرة؛ الـ runtime يبدأ من دالة <code>_start</code> التي تجهّز الـ stack وتمرر <code>argc</code> و <code>argv</code> ثم تستدعي <code>main</code>، وما ترجعه <code>main</code> يُمرَّر إلى <code>exit</code>. يمكنك رؤيته في الطرفية بالأمر <code>echo $?</code> بعد التشغيل.</p>@@0@@
<h2>تطبيقات عملية</h2><ul><li>أنظمة التشغيل والـ drivers تُكتب بـ C لأنها تعطي تحكمًا مباشرًا بالذاكرة.</li><li>الأنظمة المدمجة (embedded) تعتمد على compiler يصنع ملفًا صغيرًا وسريعًا.</li></ul>
<h2>Code Walkthrough</h2><ul><li>استخدام <code>-S</code> يوقف الترجمة عند assembly، فتتعلم كيف يتحول كودك إلى تعليمات.</li><li>القيمة المرجعة 0 تُقرأ في الـ shell كنجاح، وأي قيمة أخرى تُستخدم كرمز خطأ في السكربتات.</li></ul>`,
code:[String.raw`gcc -S -O0 hello.c -o hello.s   # view generated assembly
gcc hello.c -o hello && ./hello
echo $?                          # prints 0 (main's return value)`],
quiz:[{q:"أي أداة تربط البرنامج بمكتبة libc؟",o:["linker","preprocessor","assembler"],a:0,why:"الـ linker يحل رموز مثل printf من المكتبات."},
{t:1,q:"الأمر gcc -S يتوقف عند توليد assembly.",a:1,why:"وينتج ملف بامتداد .s"}]},
"variables-types":{h:`<h2>تعمّق: كيف يُخزَّن العدد الصحيح؟</h2>
<p>الأعداد الصحيحة ذات الإشارة تُخزَّن غالبًا بطريقة <b>two's complement</b>: القيمة السالبة تُمثَّل بقلب البتات وإضافة 1. لذلك نطاق <code>int</code> بحجم 32 bit هو من <code>-2147483648</code> إلى <code>2147483647</code>. هذه الحدود متاحة كثوابت في <code>&lt;limits.h&gt;</code> مثل <code>INT_MAX</code>، فلا تكتب أرقامًا ثابتة.</p>
<pre class="code dg">int x = 20;   // 0x00000014 on a little-endian machine
address:  0x1000 0x1001 0x1002 0x1003
byte:       14     00     00     00</pre>
<h2>أعداد حقيقية ودقتها</h2><p><code>float</code> و <code>double</code> يخزنان القيم بصيغة IEEE 754 (علامة وأس وجزء كسري)، لذا كثير من القيم العشرية مثل 0.1 لا تُمثَّل بدقة تامة. نتيجة ذلك أن مقارنة الأعداد الحقيقية بـ <code>==</code> خطأ شائع؛ نقارن بفرق صغير (epsilon).</p>@@0@@
<h2>تطبيقات عملية</h2><ul><li>الحسابات المالية لا تستخدم float؛ تُخزَّن القيم كأعداد صحيحة بوحدة أصغر (مثل القروش).</li><li>اختيار <code>uint8_t</code> أو <code>int32_t</code> من <code>&lt;stdint.h&gt;</code> يضمن حجمًا ثابتًا بين المنصات.</li></ul>`,
code:[String.raw`#include <stdio.h>
#include <limits.h>
#include <math.h>

int main(void) {
    printf("INT_MAX = %d\n", INT_MAX);
    double a = 0.1 + 0.2;
    printf("equal? %d\n", a == 0.3);               // usually 0
    printf("close?  %d\n", fabs(a - 0.3) < 1e-9);  // 1
    return 0;
}`],
quiz:[{q:"أي ملف رأسي يحتوي INT_MAX؟",o:["limits.h","stdio.h","stdlib.h"],a:0,why:"limits.h يعرّف حدود الأنواع الصحيحة."},
{t:1,q:"مقارنة double بـ == قد تفشل بسبب أخطاء التقريب.",a:1,why:"لذلك نستخدم epsilon."}]},
"operators":{h:`<h2>تعمّق: الترقية والمقارنة بين signed و unsigned</h2>
<p>قبل تنفيذ العملية تُحوَّل أنواع مثل <code>char</code> و <code>short</code> إلى <code>int</code> (integer promotion). وعند الجمع بين <code>int</code> و <code>unsigned</code> يتحول الـ int إلى unsigned، فيصبح <code>-1</code> قيمة ضخمة جدًا. لهذا المقارنة <code>-1 &lt; 1u</code> تعطي <b>false</b> وهي مصيدة معروفة.</p>@@0@@
<h2>نقاط التسلسل (Sequence points)</h2><p>ترتيب تقييم أطراف العملية غير محدد في معظم العوامل. لذلك تعديل المتغير نفسه مرتين في تعبير واحد مثل <code>i = i++ + 1</code> يعطي سلوكًا غير معرّف. العوامل <code>&amp;&amp;</code> و <code>||</code> و <code>?:</code> و <code>,</code> هي الاستثناء لأنها تفرض ترتيبًا.</p>
<h2>تطبيقات عملية</h2><p>أخطاء الإشارة (signed/unsigned) من أشهر أسباب ثغرات الأمان في الأنظمة، لذلك تفعيل <code>-Wsign-compare</code> يكشف كثيرًا منها.</p>`,
code:[String.raw`int a = -1;
unsigned b = 1;
if (a < b) puts("less");
else       puts("not less");   // prints: not less`],
quiz:[{q:"ما نتيجة المقارنة (-1 < 1u)؟",o:["false","true","خطأ ترجمة"],a:0,why:"-1 يتحول إلى unsigned ضخم."},
{t:1,q:"العامل && يفرض ترتيب تقييم من اليسار لليمين.",a:1,why:"وهو يستخدم short-circuit."}]},
"functions":{h:`<h2>تعمّق: ما يحدث في الـ stack أثناء الاستدعاء</h2>
<p>كل استدعاء ينشئ <b>stack frame</b> يحمل الوسائط وعنوان الرجوع والمتغيرات المحلية. في <code>factorial(3)</code> تتراكم الإطارات ثم تُحل واحدة بعد الأخرى بترتيب عكسي (LIFO).</p>
<pre class="code dg">factorial(1) → returns 1
 factorial(2) → 2 * 1 = 2
  factorial(3) → 3 * 2 = 6
(stack grows ↑ while calling, shrinks ↓ while returning)</pre>
<h2>Recursion مقابل Iteration</h2><p>الـ recursion أوضح لبعض المسائل (الأشجار، التقسيم) لكنه يستهلك stack بعمق الاستدعاء، وقد يسبب stack overflow. الحل التكراري أرخص في الذاكرة. بعض الـ compilers تحسّن الاستدعاء الذيلي (tail call) عند تفعيل -O2 لكن المعيار لا يضمن ذلك.</p>@@0@@
<h2>تطبيقات عملية</h2><ul><li>تقسيم البرنامج إلى دوال صغيرة يسهل الاختبار وإعادة الاستخدام.</li><li>الدوال الخوارزمية مثل البحث الثنائي تُكتب بالطريقتين.</li></ul>`,
code:[String.raw`unsigned long fib_rec(unsigned n) {
    return n < 2 ? n : fib_rec(n - 1) + fib_rec(n - 2);   // exponential time
}
unsigned long fib_it(unsigned n) {
    unsigned long a = 0, b = 1;
    for (unsigned i = 0; i < n; i++) { unsigned long t = a + b; a = b; b = t; }
    return a;                                              // linear time
}`],
quiz:[{q:"بأي ترتيب تُزال stack frames عند الرجوع؟",o:["الأحدث أولًا (LIFO)","الأقدم أولًا","عشوائي"],a:0,why:"الـ stack يعمل بمبدأ LIFO."},
{t:1,q:"الحل التكراري يستهلك stack أقل من الـ recursion العميق.",a:1,why:"لأنه لا ينشئ إطارًا لكل خطوة."}]},
"pointer-basics":{h:`<h2>تعمّق: ماذا يوجد في الذاكرة؟</h2>
<pre class="code dg">int x = 10;      int *p = &amp;x;
address   value      name
0x1000    10         x
0x2000    0x1000     p     (p stores the address of x)</pre>
<p>حجم المؤشر ثابت (8 bytes على نظام 64-bit) مهما كان نوع ما يشير إليه. أما <b>نوع</b> المؤشر فيحدد كم bytes تُقرأ عند الـ dereference وكيف تُفسَّر. لذلك <code>int *</code> يقرأ 4 bytes و <code>char *</code> يقرأ byte واحدًا.</p>@@0@@
<h2>المؤشر العام void *</h2><p><code>void *</code> يحمل عنوانًا دون نوع، فلا يمكن عمل dereference أو حساب عليه قبل تحويله لنوع محدد. تعتمد عليه دوال مثل <code>malloc</code> و <code>qsort</code>.</p>
<h2>تطبيقات عملية</h2><ul><li>تمرير هياكل كبيرة للدوال دون نسخها.</li><li>بناء القوائم المرتبطة والأشجار.</li><li>التعامل مع العتاد عبر عناوين ذاكرة محددة في الأنظمة المدمجة.</li></ul>`,
code:[String.raw`int x = 10;
int *p = &x;
printf("x at %p holds %d\n", (void *)&x, x);
printf("p at %p holds %p\n", (void *)&p, (void *)p);
printf("sizeof(p)=%zu sizeof(*p)=%zu\n", sizeof p, sizeof *p);`],
quiz:[{q:"ما حجم المؤشر على نظام 64-bit عادةً؟",o:["8 bytes","4 bytes","يعتمد على النوع"],a:0,why:"المؤشرات بنفس الحجم مهما كان النوع المشار إليه."},
{t:1,q:"لا يمكن عمل dereference لمؤشر من نوع void * مباشرة.",a:1,why:"لأن النوع غير معروف."}]},
"pointers-arrays":{h:`<h2>تعمّق: array decay والفرق بين a و &a</h2>
<p>في معظم السياقات يتحول اسم المصفوفة إلى مؤشر لأول عنصر (decay). لكن مع <code>sizeof</code> و <code>&amp;</code> لا يحدث ذلك: <code>a</code> نوعه <code>int *</code> بعد الـ decay، بينما <code>&amp;a</code> نوعه <code>int (*)[5]</code> أي مؤشر للمصفوفة كلها، لذا <code>&amp;a + 1</code> يقفز بمقدار المصفوفة كاملة.</p>
<h2>طرح المؤشرات</h2><p>طرح مؤشرين داخل نفس المصفوفة يعطي <b>عدد العناصر</b> بينهما، من النوع <code>ptrdiff_t</code>. ويكون سلوكه غير معرّف إذا كان المؤشران في مصفوفتين مختلفتين.</p>@@0@@
<h2>تطبيقات عملية</h2><p>المرور على مصفوفة بمؤشرين (البداية والنهاية) هو أساس الخوارزميات في المكتبات، مثل أسلوب <code>begin/end</code>.</p>`,
code:[String.raw`int a[5] = {1, 2, 3, 4, 5};
int *first = a, *last = a + 4;
printf("%td elements apart\n", last - first);        // 4
printf("%zu bytes\n", sizeof a);                     // 20 (not pointer size)
printf("%d\n", *(&a + 1) - a);                       // 5 : whole-array step`],
quiz:[{q:"ما نتيجة طرح مؤشرين داخل نفس المصفوفة؟",o:["عدد العناصر بينهما","عدد bytes","خطأ دائمًا"],a:0,why:"النتيجة بوحدة العنصر من نوع ptrdiff_t."},
{t:1,q:"sizeof(a) لمصفوفة int a[5] تعطي حجم المصفوفة كلها.",a:1,why:"لأن الـ decay لا يحدث مع sizeof."}]},
"stack-heap":{h:`<h2>تعمّق: تخطيط الذاكرة وآلية الـ heap</h2>
<pre class="code dg">high addr  ┌──────────────┐
           │ Stack  ↓     │ locals, frames
           │   ...        │
           │ Heap   ↑     │ malloc / free
           │ BSS / Data   │ globals, static
low addr   │ Text (code)  │
           └──────────────┘</pre>
<p>الـ allocator يحتفظ ببيانات إضافية (metadata) قبل كل block، ولهذا الكتابة خارج حدود block قد تفسد حدود الكتل المجاورة وتظهر المشكلة لاحقًا في استدعاء <code>free</code>. مع تكرار الحجز والتحرير تتكوّن فراغات صغيرة غير متصلة وهذا هو <b>fragmentation</b>.</p>
<h2>نمو المصفوفة الديناميكية</h2><p>زيادة السعة بمقدار ثابت كل مرة بطيئة. القاعدة العملية هي مضاعفة السعة (growth factor)، فيصبح متوسط تكلفة الإضافة ثابتًا تقريبًا.</p>@@0@@
<h2>حماية من overflow في الحجز</h2><p><code>calloc(n, size)</code> تفحص أن <code>n * size</code> لا يتجاوز الحد، بينما <code>malloc(n * size)</code> قد يلتف الضرب فتحجز مساحة أصغر من المتوقع ثم تكتب خارجها.</p>`,
code:[String.raw`typedef struct { int *data; size_t len, cap; } Vec;

int vec_push(Vec *v, int x) {
    if (v->len == v->cap) {
        size_t nc = v->cap ? v->cap * 2 : 4;
        int *t = realloc(v->data, nc * sizeof *t);
        if (!t) return -1;          // old block still valid
        v->data = t; v->cap = nc;
    }
    v->data[v->len++] = x;
    return 0;
}`],
quiz:[{q:"ما فائدة مضاعفة السعة عند نمو المصفوفة الديناميكية؟",o:["تقليل عدد مرات realloc","تقليل حجم الكود","منع الـ leak"],a:0,why:"يجعل متوسط تكلفة الإضافة ثابتًا تقريبًا."},
{t:1,q:"calloc تفحص overflow عند ضرب العدد في الحجم.",a:1,why:"وهذا أحد أسباب تفضيلها في بعض الحالات."}]},
"memory-errors":{h:`<h2>تعمّق: كيف تقرأ تقرير AddressSanitizer؟</h2>
<p>التقرير يخبرك بنوع الخطأ (مثل <code>heap-use-after-free</code>)، وأين حدث الوصول (stack trace)، وأين حُجزت الذاكرة وأين حُررت. اقرأ أول سطر في الـ trace داخل ملفاتك، فهو غالبًا موضع الخطأ.</p>
<pre class="code dg">ERROR: AddressSanitizer: heap-use-after-free
READ of size 4 at 0x602000000010
  #0 main main.c:9      ← where it was used
freed by thread T0 here:
  #0 free
  #1 main main.c:8      ← where it was freed</pre>
<h2>أخطاء خفيّة</h2><ul><li><b>Off-by-one:</b> كتابة <code>i &lt;= n</code> بدل <code>i &lt; n</code> تكتب خارج المصفوفة بعنصر واحد.</li><li><b>Uninitialized read:</b> قراءة متغير أو ذاكرة malloc لم تُهيّأ، ونتيجتها عشوائية.</li><li><b>Stack smashing:</b> الكتابة فوق buffer محلي قد تفسد عنوان الرجوع، وهي أساس ثغرات خطيرة.</li></ul>@@0@@`,
code:[String.raw`int a[4];
for (int i = 0; i <= 4; i++)   // off-by-one: writes a[4]
    a[i] = i;
// fix: i < 4   (compile with -fsanitize=address to catch it)`],
quiz:[{q:"أي خطأ يسبب كتابة عنصر زائد خارج المصفوفة غالبًا؟",o:["off-by-one","memory leak","double free"],a:0,why:"استخدام <= بدل < في حد الحلقة."},
{t:1,q:"قراءة ذاكرة malloc غير المهيّأة تعطي قيمًا عشوائية.",a:1,why:"malloc لا تصفّر الذاكرة."}]},
"structs":{h:`<h2>تعمّق: Padding وترتيب الأعضاء</h2>
<p>المعالج يقرأ البيانات بكفاءة عندما تكون عناوينها مضاعفات حجمها (alignment). لذلك يضيف الـ compiler bytes فارغة بين الأعضاء.</p>
<pre class="code dg">struct A { char a; int b; char c; };   // sizeof = 12
 a [1] pad[3]  b [4]  c [1] pad[3]
struct B { int b; char a; char c; };   // sizeof = 8
 b [4]  a [1]  c [1] pad[2]</pre>
<p>ترتيب الأعضاء من الأكبر إلى الأصغر يوفّر الذاكرة، وهذا مهم عند وجود ملايين الكائنات. ويمكنك معرفة موضع أي عضو بالماكرو <code>offsetof</code> من <code>&lt;stddef.h&gt;</code>.</p>@@0@@
<h2>تطبيقات عملية</h2><ul><li>تمثيل سجلات الطلاب والحسابات والمنتجات.</li><li>هياكل البيانات مثل القوائم المرتبطة (self-referential struct).</li></ul>`,
code:[String.raw`#include <stddef.h>
struct A { char a; int b; char c; };
struct B { int b; char a; char c; };
printf("A=%zu B=%zu\n", sizeof(struct A), sizeof(struct B));   // 12 8
printf("offset of b in A = %zu\n", offsetof(struct A, b));     // 4`],
quiz:[{q:"ما فائدة ترتيب أعضاء struct من الأكبر إلى الأصغر؟",o:["تقليل padding","تسريع الترجمة","منع الأخطاء"],a:0,why:"يقلل الفراغات الناتجة عن المحاذاة."},
{t:1,q:"offsetof تعطي موضع العضو داخل الـ struct بالـ bytes.",a:1,why:"وهي معرّفة في stddef.h."}]},
"files":{h:`<h2>تعمّق: التخزين المؤقت والملفات الثنائية</h2>
<p>دوال stdio تستخدم <b>buffer</b> في الذاكرة ولا تكتب للقرص عند كل استدعاء. يتم الإفراغ عند <code>fclose</code> أو <code>fflush</code> أو امتلاء الـ buffer، ولهذا قد تضيع البيانات إذا انتهى البرنامج بشكل غير طبيعي قبل الإغلاق.</p>
<h2>نصي مقابل ثنائي</h2><p>الملف النصي يتحول فيه نهاية السطر حسب النظام (على Windows)، بينما <code>"rb"</code> و <code>"wb"</code> تحفظ bytes كما هي. لحفظ struct مباشرة نستخدم <code>fwrite</code>، لكن الملف يصبح مرتبطًا بالـ padding والـ endianness لهذه المنصة.</p>@@0@@
<h2>معرفة حجم الملف</h2><p>نستخدم <code>fseek(f, 0, SEEK_END)</code> ثم <code>ftell</code> ثم <code>rewind</code>. وللتفريق بين نهاية الملف وخطأ القراءة نستخدم <code>feof</code> و <code>ferror</code> بعد فشل القراءة وليس كشرط للحلقة.</p>`,
code:[String.raw`typedef struct { int id; double score; } Rec;
Rec r = {1, 95.5};
FILE *f = fopen("rec.bin", "wb");
if (!f || fwrite(&r, sizeof r, 1, f) != 1) { perror("write"); return 1; }
fclose(f);

f = fopen("rec.bin", "rb");
fseek(f, 0, SEEK_END);
long size = ftell(f);     // bytes in file
rewind(f);
fclose(f);`],
quiz:[{q:"متى تُكتب البيانات المخزنة مؤقتًا إلى القرص؟",o:["عند fclose أو fflush أو امتلاء buffer","فورًا دائمًا","عند fopen"],a:0,why:"stdio تستخدم buffering."},
{t:1,q:"حفظ struct مباشرة بـ fwrite يجعل الملف مرتبطًا بالمنصة.",a:1,why:"بسبب padding و endianness."}]}
};
