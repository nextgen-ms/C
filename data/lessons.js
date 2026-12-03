window.LESSONS=[
{id:"first-program",stage:0,title:"First C Program",min:20,
intro:"في هذا الدرس تكتب أول برنامج بلغة C، وتفهم كيف يتحول النص الذي تكتبه إلى ملف تنفيذي يعمل على الجهاز.",
obj:["كتابة برنامج Hello World وفهم كل سطر فيه","معرفة مراحل التحويل من source code إلى executable","تجميع البرنامج وتشغيله باستخدام gcc"],
body:`<h2>الشرح</h2><p>الحاسب لا يفهم إلا لغة الآلة. لذلك نكتب البرنامج بلغة C في ملف نصي بامتداد <code>.c</code>، ثم يقوم الـ compiler بترجمته إلى ملف تنفيذي.</p>
<h2>آلية العمل الداخلية</h2><ul><li><b>Preprocessing:</b> معالجة أوامر <code>#include</code> و <code>#define</code>.</li><li><b>Compilation:</b> تحويل الكود إلى assembly.</li><li><b>Assembling:</b> إنتاج object file.</li><li><b>Linking:</b> ربط الـ object files مع المكتبات لإنتاج executable.</li></ul>
<h2>أول مثال</h2>@@0@@
<h2>شرح الكود سطرًا بسطر</h2><ul><li><code>#include &lt;stdio.h&gt;</code> يضيف تعريف الدالة <code>printf</code>.</li><li><code>int main(void)</code> نقطة بداية البرنامج، وتُرجع <code>int</code> إلى نظام التشغيل.</li><li><code>printf</code> تطبع النص، و <code>\\n</code> تنقل المؤشر إلى سطر جديد.</li><li><code>return 0;</code> تعني أن البرنامج انتهى بنجاح.</li></ul>
<h2>التجميع والتشغيل</h2><p>داخل Code::Blocks يكفي الضغط على <b>F9</b>. وهذه الأوامر للطرفية فقط:</p>@@1@@
<div class="note">الأمر <code>-Wall -Wextra</code> يفعّل التحذيرات. اجعله عادة دائمة منذ أول يوم.</div>`,
code:[String.raw`#include <stdio.h>

int main(void) {
    printf("Hello, NextGen Academy!\n");
    return 0;
}`,String.raw`gcc -Wall -Wextra -std=c17 hello.c -o hello
./hello`],
mistakes:["نسيان الفاصلة المنقوطة ; في نهاية الجملة.","كتابة Main بحرف كبير — C حساسة لحالة الأحرف.","نسيان #include <stdio.h> فيظهر تحذير أو خطأ عند استخدام printf."],
best:["استخدم int main(void) عندما لا تحتاج arguments.","فعّل التحذيرات دائمًا وتعامل معها كأخطاء."],
quiz:[{q:"أي مرحلة تعالج أوامر #include؟",o:["Linking","Preprocessing","Assembling"],a:1,why:"الـ preprocessor هو أول مرحلة وهو الذي ينفذ أوامر #include و #define."},
{t:1,q:"القيمة 0 المرجعة من main تعني عادةً أن البرنامج انتهى بنجاح.",a:1,why:"صحيح، النظام يعتبر 0 نجاحًا وأي قيمة أخرى رمز خطأ."},
{q:"ما ناتج: printf(\"A\\nB\");",o:["AB في سطر واحد","A ثم B في سطر جديد","خطأ في الترجمة"],a:1,why:"الـ escape sequence ‎\\n‎ تنقل إلى سطر جديد."}],
summary:"كتبنا أول برنامج، وعرفنا أن الترجمة تمر بأربع مراحل، وأن التحذيرات جزء أساسي من العمل الاحترافي.",next:"المتغيرات وأنواع البيانات (Variables and Data Types)."},
{id:"variables-types",stage:1,ord:0,title:"Variables and Data Types",min:30,
intro:"المتغير هو اسم لمنطقة في الذاكرة تحتفظ بقيمة من نوع محدد. اختيار النوع الصحيح يحدد حجم الذاكرة ونطاق القيم الممكنة.",
obj:["تعريف المتغيرات وتهيئتها","التمييز بين int و char و float و double","استخدام sizeof وformat specifiers بشكل صحيح"],
body:`<h2>الشرح</h2><p>عند كتابة <code>int age = 20;</code> يحجز الـ compiler مساحة في الذاكرة تكفي لـ <code>int</code> ويربطها بالاسم <code>age</code> ويخزن فيها القيمة.</p>
<h2>الأنواع الأساسية</h2><ul><li><code>char</code>: بايت واحد (يخزن حرفًا أو رقمًا صغيرًا).</li><li><code>int</code>: عدد صحيح، حجمه الشائع 4 bytes.</li><li><code>float</code> و <code>double</code>: أعداد حقيقية بدقة مختلفة.</li></ul>
<div class="note">المعيار يحدد حدودًا دنيا فقط؛ حجم <code>int</code> يعتمد على المنصة (implementation-defined). لذلك استخدم <code>sizeof</code> ولا تفترض.</div>
<h2>مثال</h2>@@0@@
<h2>Format specifiers</h2><ul><li><code>%d</code> للـ int، <code>%c</code> للـ char، <code>%f</code> للـ float/double في printf، <code>%zu</code> لنتيجة sizeof.</li></ul>`,
code:[String.raw`#include <stdio.h>

int main(void) {
    int age = 20;
    double gpa = 3.75;
    char grade = 'A';

    printf("age=%d gpa=%.2f grade=%c\n", age, gpa, grade);
    printf("sizeof(int)=%zu sizeof(double)=%zu\n", sizeof(int), sizeof(double));
    return 0;
}`],
mistakes:["استخدام متغير قبل تهيئته فتكون قيمته عشوائية (indeterminate).","عدم تطابق format specifier مع النوع، وهذا undefined behavior.","افتراض أن حجم int هو 4 bytes في كل الأجهزة."],
best:["هيّئ كل متغير عند تعريفه.","اختر أسماء واضحة مثل studentCount بدل x."],
quiz:[{q:"أي specifier يطبع نتيجة sizeof بشكل صحيح؟",o:["%d","%zu","%f"],a:1,why:"sizeof يُرجع size_t، والـ specifier المخصص له هو %zu."},
{t:1,q:"حجم int ثابت على كل المنصات ويساوي 4 bytes.",a:0,why:"خطأ، المعيار لا يثبته؛ يعتمد على المنصة، واستخدم sizeof."},
{q:"ما قيمة متغير محلي لم يُهيَّأ؟",o:["دائمًا 0","قيمة غير محددة","NULL"],a:1,why:"المتغيرات المحلية (automatic) لا تُهيَّأ تلقائيًا."}],
summary:"المتغير اسم لمساحة ذاكرة ذات نوع. اختر النوع بعناية، وهيّئ القيم، وطابق الـ format specifier مع النوع.",next:"printf and scanf."},
{id:"pointer-basics",stage:6,title:"Pointer Fundamentals",min:35,
intro:"المؤشر (pointer) متغير يخزن عنوان متغير آخر في الذاكرة. فهمه هو ما يفصل بين من يكتب C ومن يتقنها.",
obj:["فهم العلاقة بين المتغير وعنوانه","استخدام العاملين & و *","تعديل متغير عبر pointer داخل دالة"],
body:`<h2>الشرح</h2><p>كل متغير له عنوان في الذاكرة. العامل <code>&amp;x</code> يعطيك عنوان <code>x</code>، والعامل <code>*p</code> يوصلك للقيمة الموجودة في العنوان الذي يحمله <code>p</code>.</p>
<h2>مثال أساسي</h2>@@0@@
<h2>Pass by pointer</h2><p>C تمرر الوسائط بالقيمة (pass by value). لتعديل متغير الدالة المستدعية نمرر عنوانه:</p>@@1@@
<div class="note">قاعدة: لا تستخدم (dereference) مؤشرًا غير مهيأ أو <code>NULL</code>. النتيجة undefined behavior.</div>`,
code:[String.raw`#include <stdio.h>

int main(void) {
    int x = 10;
    int *p = &x;      // p holds the address of x

    *p = 25;          // modifies x through p
    printf("x=%d, *p=%d\n", x, *p);
    return 0;
}`,String.raw`#include <stdio.h>

void swap(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int main(void) {
    int u = 1, v = 2;
    swap(&u, &v);
    printf("u=%d v=%d\n", u, v);
    return 0;
}`],
mistakes:["استخدام pointer غير مهيأ (wild pointer).","نسيان العامل & عند استدعاء دالة تتوقع pointer.","الخلط بين * في التعريف و * في الـ dereference."],
best:["هيّئ المؤشرات بـ NULL أو بعنوان صحيح.","افحص الـ pointer قبل استخدامه عندما يكون مصدره غير مضمون."],
quiz:[{q:"ماذا يعطي التعبير &x؟",o:["قيمة x","عنوان x","حجم x"],a:1,why:"عامل address-of يُرجع عنوان المتغير."},
{t:1,q:"استخدام pointer قيمته NULL مع * هو undefined behavior.",a:1,why:"صحيح، dereference لـ NULL سلوكه غير معرف وغالبًا يسبب crash."},
{q:"لماذا تأخذ swap مؤشرين؟",o:["لأن C تمرر بالقيمة فنحتاج العناوين","لتسريع الترجمة","لأن int لا يمكن تمريره"],a:0,why:"الدالة تستلم نسخًا من القيم، فنمرر العناوين لتعديل الأصل."}],
summary:"المؤشر يخزن عنوانًا، & يجلب العنوان و * يصل للقيمة، وتمرير العناوين يسمح للدوال بتعديل متغيرات المستدعي.",next:"Pointers and Arrays."},
{id:"if-loops",stage:3,title:"if-else and Loops",min:35,
intro:"التحكم في مسار التنفيذ هو ما يجعل البرنامج يتخذ قرارات ويكرر العمل. نتعلم هنا if وelse وfor وwhile.",
obj:["كتابة شروط باستخدام if / else if / else","استخدام for وwhile بشكل صحيح","تتبع تنفيذ الحلقة يدويًا (loop tracing)"],
body:`<h2>الشرح</h2><p>في C أي قيمة غير صفرية تعتبر <b>true</b> والصفر يعتبر <b>false</b>. لذلك الشرط <code>if (x)</code> معناه: نفذ إذا كانت x لا تساوي صفرًا.</p>
<h2>if / else</h2>@@0@@
<h2>حلقة for</h2><p>تتكون من ثلاثة أجزاء: التهيئة، الشرط، والتحديث. يُفحص الشرط قبل كل دورة.</p>@@1@@
<div class="note">تتبع الحلقة: i=1 فتُضاف 1، ثم i=2 فتصبح 3، ثم i=3 فتصبح 6، وعندما يصبح i=4 يفشل الشرط وتنتهي الحلقة.</div>
<h2>while مقابل do-while</h2><p><code>while</code> تفحص الشرط أولًا وقد لا تنفذ أبدًا، أما <code>do-while</code> فتنفذ مرة واحدة على الأقل.</p>`,
code:[String.raw`int score = 72;
if (score >= 90)      printf("A\n");
else if (score >= 70) printf("B\n");
else                  printf("C\n");`,String.raw`int sum = 0;
for (int i = 1; i <= 3; i++) {
    sum += i;
}
printf("sum=%d\n", sum);   // sum=6`],
mistakes:["كتابة = بدل == داخل الشرط، فيحدث assignment بدل المقارنة.","وضع ; بعد if أو for مباشرة فيصبح الجسم فارغًا.","خطأ off-by-one في حدود الحلقة (< بدل <=)."],
best:["استخدم الأقواس {} دائمًا حتى مع سطر واحد.","استخدم for عندما يكون عدد الدورات معروفًا، و while عندما يعتمد على شرط."],
quiz:[{q:"كم مرة تنفذ for(int i=0;i<5;i++)؟",o:["4","5","6"],a:1,why:"i تأخذ القيم 0,1,2,3,4 أي خمس دورات."},
{t:1,q:"حلقة do-while تنفذ جسمها مرة واحدة على الأقل.",a:1,why:"الشرط يُفحص بعد تنفيذ الجسم."},
{q:"ما المشكلة في if (x = 5)؟",o:["لا مشكلة","assignment وليس مقارنة","خطأ في الترجمة دائمًا"],a:1,why:"يسند 5 إلى x والنتيجة غير صفرية فالشرط دائمًا true. المقصود غالبًا =="}],
summary:"الشرط غير الصفري true. استخدم for للتكرار المعروف، و while / do-while عندما يعتمد على شرط، وتتبّع الحلقة يدويًا لتكتشف أخطاء الحدود.",next:"Functions."},
{id:"functions",stage:4,title:"Functions",min:35,
intro:"الدالة تجمع جزءًا من الكود تحت اسم واحد لإعادة استخدامه وتبسيط البرنامج.",
obj:["تعريف دالة وكتابة prototype لها","فهم Parameters وReturn value","فهم أن C تمرر الوسائط بالقيمة"],
body:`<h2>الشرح</h2><p>الدالة لها نوع إرجاع واسم ووسائط. الـ prototype يخبر الـ compiler بشكل الدالة قبل استخدامها.</p>
<h2>مثال</h2>@@0@@
<h2>آلية العمل الداخلية</h2><p>عند الاستدعاء يُنشأ stack frame جديد يحتوي نسخًا من الوسائط والمتغيرات المحلية، ويُزال عند الرجوع. لهذا تعديل الوسيط داخل الدالة لا يغيّر المتغير الأصلي.</p>
<h2>Recursion</h2><p>دالة تستدعي نفسها. تحتاج دائمًا إلى base case وإلا ينتهي الـ stack (stack overflow).</p>@@1@@`,
code:[String.raw`#include <stdio.h>

int square(int n);          // prototype

int main(void) {
    printf("%d\n", square(6));   // 36
    return 0;
}

int square(int n) {
    return n * n;
}`,String.raw`unsigned long factorial(unsigned n) {
    if (n <= 1) return 1;          // base case
    return n * factorial(n - 1);   // recursive case
}`],
mistakes:["استدعاء دالة قبل تعريفها أو تعريف prototype لها.","نسيان base case في الـ recursion.","توقع أن تعديل الوسيط يغير المتغير الأصلي."],
best:["اجعل كل دالة تؤدي مهمة واحدة.","استخدم أسماء تصف الفعل مثل calculateTotal."],
quiz:[{q:"ماذا يحدث عند تعديل وسيط من نوع int داخل الدالة؟",o:["يتغير الأصل","يتغير النسخة المحلية فقط","خطأ ترجمة"],a:1,why:"C تمرر بالقيمة فتُنشأ نسخة محلية."},
{t:1,q:"الـ recursion بدون base case قد يسبب stack overflow.",a:1,why:"كل استدعاء يستهلك stack frame ولا يتوقف."},
{q:"وظيفة prototype؟",o:["تنفيذ الدالة","إعلام الـ compiler بشكل الدالة","تسريع البرنامج"],a:1,why:"يعرّف الاسم والنوع والوسائط قبل الاستخدام."}],
summary:"الدالة وحدة قابلة لإعادة الاستخدام، وتمرر الوسائط بالقيمة، وكل استدعاء له stack frame خاص به.",next:"Arrays and Strings."},
{id:"pointers-arrays",stage:6,title:"Pointers and Arrays",min:40,
intro:"المصفوفة والمؤشر مرتبطان بقوة في C: اسم المصفوفة يتحول في معظم السياقات إلى عنوان أول عنصر.",
obj:["فهم array-to-pointer decay","استخدام pointer arithmetic","معرفة الفرق بين المصفوفة والمؤشر"],
body:`<h2>الشرح</h2><p>العناصر متجاورة في الذاكرة. التعبير <code>a[i]</code> يكافئ تمامًا <code>*(a + i)</code>.</p>
<h2>Pointer arithmetic</h2><p>عند جمع 1 إلى pointer من نوع <code>int *</code> ينتقل العنوان بمقدار <code>sizeof(int)</code> وليس 1 byte.</p>@@0@@
<div class="note">المصفوفة ليست مؤشرًا: <code>sizeof(a)</code> يعطي حجم المصفوفة كاملة، بينما <code>sizeof(p)</code> يعطي حجم المؤشر. وعند تمرير المصفوفة لدالة تتحول إلى مؤشر فيضيع حجمها، لذلك نمرر الحجم كوسيط.</div>
<h2>تمرير مصفوفة لدالة</h2>@@1@@`,
code:[String.raw`int a[3] = {10, 20, 30};
int *p = a;                 // same as &a[0]

printf("%d %d\n", *p, *(p + 2));   // 10 30
printf("%d\n", a[1]);              // 20`,String.raw`int sum(const int *arr, size_t n) {
    int s = 0;
    for (size_t i = 0; i < n; i++) s += arr[i];
    return s;
}`],
mistakes:["الوصول خارج حدود المصفوفة (undefined behavior).","استخدام sizeof على pointer داخل الدالة لمعرفة حجم المصفوفة.","نسيان تمرير حجم المصفوفة."],
best:["مرّر الحجم دائمًا مع المصفوفة.","استخدم const إذا كانت الدالة لا تعدّل العناصر."],
quiz:[{q:"التعبير a[2] يساوي:",o:["*(a+2)","&(a+2)","a+2"],a:0,why:"الفهرسة تعرف بدلالة pointer arithmetic."},
{t:1,q:"المصفوفة والمؤشر نفس الشيء تمامًا في C.",a:0,why:"خطأ، يتشابهان في الاستخدام لكن sizeof والتعريف يختلفان."},
{q:"إذا كان p من نوع int* فإن p+1 تزيد العنوان بمقدار:",o:["1 byte","sizeof(int)","8 bytes دائمًا"],a:1,why:"الحساب يتم بوحدة حجم النوع المشار إليه."}],
summary:"a[i] تساوي *(a+i)، والمصفوفة تتحول لمؤشر عند تمريرها، ويجب تمرير حجمها دائمًا.",next:"Function Pointers."},
{id:"operators",stage:2,title:"Operators and Precedence",min:30,
intro:"العوامل تبني التعبيرات. فهم الأولويات والقسمة الصحيحة يمنع أخطاء كثيرة يصعب اكتشافها.",
obj:["استخدام العوامل الحسابية والمنطقية والمقارنة","فهم Operator Precedence","تجنب أخطاء integer division وoverflow"],
body:`<h2>الشرح</h2><p>تنفذ C التعبيرات حسب أولوية العوامل: الضرب والقسمة قبل الجمع والطرح، والمقارنة قبل <code>&amp;&amp;</code>، و <code>&amp;&amp;</code> قبل <code>||</code>. عند الشك استخدم الأقواس.</p>
<h2>القسمة الصحيحة</h2><p>إذا كان الطرفان int فالناتج int ويُقطع الجزء الكسري.</p>@@0@@
<h2>العوامل المنطقية و short-circuit</h2><p>في <code>a &amp;&amp; b</code> إذا كانت a تساوي false فلا يُقيَّم b أصلًا. هذا يسمح بكتابة <code>p != NULL &amp;&amp; *p == 5</code> بأمان.</p>
<div class="note">Signed integer overflow هو undefined behavior، بينما unsigned يلتف (wrap around) حسب المعيار.</div>
<h2>Undefined Behavior في التعبيرات</h2>@@1@@`,
code:[String.raw`int a = 7, b = 2;
printf("%d\n", a / b);          // 3
printf("%f\n", (double)a / b);  // 3.500000
printf("%d\n", a % b);          // 1`,String.raw`int i = 1;
int r = i++ + i++;   // undefined behavior: unsequenced modifications`],
mistakes:["توقع أن 7/2 يساوي 3.5 عند استخدام int.","الاعتماد على ترتيب تقييم غير محدد مثل i++ + i++.","كتابة a & b بدل a && b."],
best:["استخدم الأقواس لتوضيح النية.","لا تعدّل المتغير نفسه أكثر من مرة في تعبير واحد."],
quiz:[{q:"ناتج 7 / 2 عندما يكون الطرفان int؟",o:["3.5","3","4"],a:1,why:"القسمة الصحيحة تقطع الجزء الكسري."},
{t:1,q:"signed integer overflow هو undefined behavior.",a:1,why:"صحيح، المعيار لا يحدد نتيجته."},
{q:"في p != NULL && *p == 5 متى لا يُقيَّم *p؟",o:["عندما p تساوي NULL","دائمًا","أبدًا"],a:0,why:"short-circuit يوقف التقييم عند أول false."}],
summary:"احذر القسمة الصحيحة والأولويات وoverflow، واستخدم الأقواس، واستفد من short-circuit.",next:"Assignment, Ternary and Compound Operators."},
{id:"stack-heap",stage:7,title:"Stack vs Heap and malloc",min:45,
intro:"البرنامج يستخدم مناطق ذاكرة مختلفة. فهم الفرق بين Stack وHeap هو أساس إدارة الذاكرة في C.",
obj:["التمييز بين Stack وHeap","استخدام malloc وfree وrealloc","فهم ownership للذاكرة"],
body:`<h2>الشرح</h2><ul><li><b>Stack:</b> للمتغيرات المحلية، وتُدار تلقائيًا وتُحرَّر عند خروج الدالة.</li><li><b>Heap:</b> ذاكرة ديناميكية تطلبها بـ <code>malloc</code> وتحررها بنفسك بـ <code>free</code>.</li><li><b>Static/Global:</b> تعيش طوال عمر البرنامج.</li></ul>
<h2>malloc و free</h2>@@0@@
<p><code>malloc</code> تُرجع <code>NULL</code> عند الفشل، فافحصها دائمًا. الذاكرة المحجوزة بها قيم عشوائية، وبدلها <code>calloc</code> تصفّرها.</p>
<h2>realloc</h2>@@1@@
<div class="note">Ownership: حدّد بوضوح من يملك الذاكرة ومن مسؤول عن free. كل malloc يقابله free واحد بالضبط.</div>`,
code:[String.raw`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 5;
    int *a = malloc(n * sizeof *a);
    if (a == NULL) return 1;

    for (int i = 0; i < n; i++) a[i] = i * i;
    printf("%d\n", a[4]);   // 16

    free(a);
    a = NULL;
    return 0;
}`,String.raw`int *tmp = realloc(a, 10 * sizeof *a);
if (tmp == NULL) { free(a); return 1; }  // keep old pointer until success
a = tmp;`],
mistakes:["نسيان free (memory leak).","استخدام الذاكرة بعد free (use after free).","كتابة a = realloc(a, ...) مباشرة فيضيع المؤشر الأصلي عند الفشل."],
best:["افحص نتيجة malloc دائمًا.","اجعل المؤشر NULL بعد free.","استخدم sizeof *p بدل sizeof(type) لتقليل الأخطاء."],
quiz:[{q:"من يحرر ذاكرة الـ Heap؟",o:["النظام تلقائيًا عند خروج الدالة","المبرمج بـ free","الـ compiler"],a:1,why:"Heap لا يُحرر تلقائيًا؛ مسؤولية المبرمج."},
{t:1,q:"malloc تصفّر الذاكرة التي تحجزها.",a:0,why:"خطأ، القيم عشوائية. calloc هي التي تصفّر."},
{q:"لماذا لا نكتب a = realloc(a, n)؟",o:["بطيئة","قد نفقد المؤشر الأصلي عند فشل realloc","غير مسموحة"],a:1,why:"عند الفشل تُرجع NULL فيتسرب الـ block القديم."}],
summary:"Stack تلقائي وHeap يدوي. افحص malloc، حرر كل ما حجزته مرة واحدة، وحدد مالك كل block.",next:"Memory Errors."},
{id:"memory-errors",stage:7,title:"Memory Errors",min:40,
intro:"أخطاء الذاكرة من أخطر مشاكل C وأصعبها اكتشافًا. نتعرف على أشهرها وكيف نتجنبها.",
obj:["التعرف على leak وdouble free وuse after free وbuffer overflow","فهم لماذا هي undefined behavior","استخدام أدوات الكشف"],
body:`<h2>أشهر الأخطاء</h2><ul><li><b>Memory leak:</b> حجز ذاكرة وعدم تحريرها.</li><li><b>Double free:</b> استدعاء free مرتين لنفس العنوان.</li><li><b>Use after free:</b> استخدام مؤشر بعد تحرير ما يشير إليه (dangling pointer).</li><li><b>Buffer overflow:</b> الكتابة خارج حدود الـ buffer.</li></ul>
<h2>مثال خطأ</h2>@@0@@
<h2>الإصلاح</h2>@@1@@
<div class="note">هذه الأخطاء قد تعمل بشكل طبيعي أحيانًا ثم تفشل لاحقًا. غياب الـ crash لا يعني أن الكود صحيح. استخدم <code>-fsanitize=address,undefined</code> مع gcc أو Clang، أو Valgrind على Linux.</div>`,
code:[String.raw`char buf[4];
strcpy(buf, "hello");       // buffer overflow

int *p = malloc(sizeof *p);
free(p);
*p = 5;                     // use after free
free(p);                    // double free`,String.raw`char buf[8];
snprintf(buf, sizeof buf, "%s", "hello");  // bounded

int *p = malloc(sizeof *p);
if (p) { *p = 5; free(p); p = NULL; }      // free(NULL) is safe`],
mistakes:["استخدام strcpy بدون التأكد من الحجم.","الاحتفاظ بنسخ من المؤشر بعد تحريره.","الخروج المبكر من الدالة قبل free."],
best:["استخدم دوال محدودة الحجم مثل snprintf.","فعّل AddressSanitizer أثناء التطوير.","اجعل المؤشر NULL بعد free."],
quiz:[{q:"ماذا يسمى استدعاء free مرتين لنفس العنوان؟",o:["Memory leak","Double free","Stack overflow"],a:1,why:"سلوكه غير معرف وقد يفسد الـ heap."},
{t:1,q:"إذا لم يتعطل البرنامج فلا توجد أخطاء ذاكرة فيه.",a:0,why:"خطأ، undefined behavior قد لا يظهر أثره فورًا."},
{q:"أي أداة تكشف أخطاء الذاكرة أثناء التشغيل؟",o:["AddressSanitizer","git","make"],a:0,why:"تضيف فحوصًا وقت التشغيل عند الترجمة بـ -fsanitize=address."}],
summary:"أخطاء الذاكرة هي undefined behavior. تجنبها بالحدود الآمنة وملكية واضحة وتحرير واحد، وافحص بالأدوات.",next:"Ownership, Alignment and Safe Memory."},
{id:"arrays-strings",stage:5,title:"Arrays and Strings",min:40,
intro:"المصفوفة تخزن عناصر من نوع واحد متجاورة في الذاكرة، والنص في C هو مصفوفة char تنتهي بـ null terminator.",
obj:["تعريف المصفوفات والوصول لعناصرها","فهم أن النص ينتهي بـ '\\0'","استخدام strlen وstrcpy وstrcmp بأمان"],
body:`<h2>المصفوفات</h2><p>الفهرسة تبدأ من 0 ولا يوجد أي فحص تلقائي للحدود، فالوصول خارجها undefined behavior.</p>@@0@@
<h2>النصوص</h2><p>النص <code>"Hi"</code> يُخزن كثلاثة bytes: <code>'H'</code> و <code>'i'</code> و <code>'\\0'</code>. لذلك المصفوفة التي تحمل نصًا طوله n تحتاج n+1 عنصرًا.</p>@@1@@
<div class="note">لا تقارن النصوص بـ <code>==</code>، فهذا يقارن العناوين. استخدم <code>strcmp</code> التي تُرجع 0 عند التساوي.</div>`,
code:[String.raw`int a[5] = {1, 2, 3};   // rest are 0
for (int i = 0; i < 5; i++) printf("%d ", a[i]);
// a[5] would be out of bounds`,String.raw`#include <string.h>

char name[16] = "C";
strcat(name, "ode");                 // "Code"
printf("%zu\n", strlen(name));       // 4
if (strcmp(name, "Code") == 0) puts("equal");`],
mistakes:["نسيان مساحة الـ null terminator.","استخدام == لمقارنة النصوص.","استخدام strcpy بدون التأكد من حجم الوجهة."],
best:["استخدم snprintf أو strncpy بحذر مع الحجم.","مرّر حجم المصفوفة دائمًا مع المصفوفة."],
quiz:[{q:"كم عنصرًا يلزم لتخزين النص Hello؟",o:["5","6","4"],a:1,why:"خمسة أحرف زائد '\\0'."},
{t:1,q:"strcmp تُرجع 0 عندما يتساوى النصان.",a:1,why:"صحيح، وتُرجع قيمة سالبة أو موجبة حسب الترتيب."},
{q:"ما نتيجة a[5] في مصفوفة حجمها 5؟",o:["0","undefined behavior","آخر عنصر"],a:1,why:"آخر فهرس صالح هو 4."}],
summary:"الفهرسة من 0 بلا فحص حدود، والنص مصفوفة char تنتهي بـ '\\0'، وقارن النصوص بـ strcmp.",next:"Pointer Fundamentals."},
{id:"structs",stage:8,title:"Structures, Unions and typedef",min:40,
intro:"struct تجمع بيانات مختلفة الأنواع تحت اسم واحد لنمذجة كيان حقيقي مثل طالب أو حساب بنكي.",
obj:["تعريف struct واستخدام . و ->","فهم padding وalignment","التمييز بين struct وunion واستخدام typedef"],
body:`<h2>الشرح</h2>@@0@@
<p>مع المؤشر نستخدم الأسهم: <code>p-&gt;age</code> تكافئ <code>(*p).age</code>.</p>
<h2>Padding و Alignment</h2><p>يضيف الـ compiler bytes فارغة لمحاذاة الأعضاء، لذلك <code>sizeof</code> للـ struct قد يكون أكبر من مجموع أعضائه. ترتيب الأعضاء من الأكبر إلى الأصغر يقلل الضياع.</p>
<h2>union</h2><p>الأعضاء تتشارك نفس المساحة، وحجمها يساوي أكبر عضو، ويكون عضو واحد فقط صالحًا في كل وقت.</p>@@1@@`,
code:[String.raw`typedef struct {
    char name[20];
    int  age;
} Student;

Student s = {"Ali", 20};
Student *p = &s;
p->age = 21;
printf("%s %d\n", s.name, s.age);`,String.raw`typedef union {
    int   i;
    float f;
} Value;

Value v;
v.i = 1;     // reading v.f now would reinterpret the bytes`],
mistakes:["افتراض أن sizeof(struct) يساوي مجموع الأعضاء.","استخدام . مع مؤشر بدل ->.","قراءة عضو union غير الذي كُتب آخرًا."],
best:["استخدم typedef لتبسيط الأسماء.","مرّر struct الكبيرة بمؤشر const بدل النسخ."],
quiz:[{q:"أي تعبير يكافئ p->x؟",o:["*p.x","(*p).x","&p.x"],a:1,why:"النقطة أعلى أولوية من *، لذلك نحتاج الأقواس."},
{t:1,q:"أعضاء union تتشارك نفس مساحة الذاكرة.",a:1,why:"حجم union يساوي أكبر أعضائها."},
{q:"سبب زيادة sizeof لـ struct؟",o:["padding للمحاذاة","خطأ في الـ compiler","الـ typedef"],a:0,why:"المحاذاة تضيف bytes فارغة بين الأعضاء."}],
summary:"struct تنمذج البيانات، و -> للمؤشرات، والـ padding يزيد الحجم، وunion تتشارك الذاكرة.",next:"Enumerations and Bit Fields."},
{id:"files",stage:9,title:"File Handling",min:40,
intro:"لحفظ البيانات بعد انتهاء البرنامج نتعامل مع الملفات عبر FILE pointer ودوال stdio.",
obj:["فتح الملفات وإغلاقها بأمان","القراءة والكتابة النصية","معالجة أخطاء الملفات"],
body:`<h2>الشرح</h2><p><code>fopen(path, mode)</code> تُرجع <code>FILE *</code> أو <code>NULL</code> عند الفشل. أهم الأوضاع: <code>"r"</code> قراءة، <code>"w"</code> كتابة تمسح المحتوى، <code>"a"</code> إضافة في النهاية، وإضافة <code>b</code> للملفات الثنائية.</p>@@0@@
<div class="note">افحص دائمًا نتيجة fopen، وأغلق الملف بـ fclose لضمان تفريغ البيانات المخزنة (buffer flush).</div>
<h2>القراءة</h2>@@1@@`,
code:[String.raw`FILE *f = fopen("data.txt", "w");
if (!f) { perror("fopen"); return 1; }
fprintf(f, "score=%d\n", 95);
fclose(f);`,String.raw`char line[128];
FILE *f = fopen("data.txt", "r");
if (!f) { perror("fopen"); return 1; }
while (fgets(line, sizeof line, f)) fputs(line, stdout);
fclose(f);`],
mistakes:["عدم فحص نتيجة fopen.","نسيان fclose.","استخدام gets (خطيرة وأُزيلت من C11) بدل fgets."],
best:["استخدم fgets مع حجم الـ buffer.","استخدم perror لإظهار سبب الفشل."],
quiz:[{q:"ماذا يفعل الوضع w على ملف موجود؟",o:["يضيف في النهاية","يمسح محتواه","يقرأه فقط"],a:1,why:"w يقتطع الملف إلى الصفر."},
{t:1,q:"fopen تُرجع NULL عند الفشل.",a:1,why:"ويجب فحصها قبل الاستخدام."},
{q:"أي دالة أكثر أمانًا لقراءة سطر؟",o:["gets","fgets","scanf بدون حد"],a:1,why:"fgets تأخذ حجم الـ buffer."}],
summary:"افتح، افحص، استخدم، أغلق. واستعمل fgets وperror.",next:"Compilation Pipeline."},
{id:"compilation",stage:10,title:"Compilation Pipeline and Linking",min:35,
intro:"فهم ما يحدث بين الكود والملف التنفيذي يشرح أخطاء الربط ويفتح باب المشاريع متعددة الملفات.",
obj:["مراحل الترجمة الأربع بالتفصيل","الفرق بين declaration وdefinition","فهم أخطاء linker الشائعة"],
body:`<h2>المراحل</h2><p>يمكنك إيقاف gcc عند أي مرحلة لرؤية ناتجها:</p>@@0@@
<h2>Translation Unit</h2><p>كل ملف .c بعد الـ preprocessing يسمى translation unit ويُترجم مستقلًا إلى object file، ثم يربطها الـ linker ويحل الرموز (symbols) بين الملفات.</p>
<h2>Multi-file</h2>@@1@@
<div class="note">خطأ undefined reference يأتي من الـ linker، أي أن الدالة أُعلن عنها لكن لم يوجد تعريف لها في الملفات المربوطة.</div>`,
code:[String.raw`gcc -E main.c -o main.i   # preprocess
gcc -S main.c -o main.s   # assembly
gcc -c main.c -o main.o   # object file
gcc main.o -o main        # link`,String.raw`// math_utils.h
#ifndef MATH_UTILS_H
#define MATH_UTILS_H
int add(int a, int b);     // declaration
#endif

// build: gcc main.c math_utils.c -o app`],
mistakes:["وضع تعريف دالة داخل ملف رأسي فيتكرر عند الربط.","نسيان header guards.","نسيان ملف .c في أمر البناء."],
best:["ضع الإعلانات في .h والتعريفات في .c.","استخدم header guards دائمًا."],
quiz:[{q:"أي مرحلة تنتج ملف .o؟",o:["Preprocessing","Compilation/Assembling","Execution"],a:1,why:"الترجمة تنتج object file."},
{t:1,q:"undefined reference خطأ يصدر من الـ linker.",a:1,why:"لأن الرمز غير معرّف في أي object file."},
{q:"وظيفة header guard؟",o:["تسريع البناء","منع التضمين المكرر","تشفير الملف"],a:1,why:"تمنع إعادة تعريف نفس المحتوى."}],
summary:"Preprocess ثم Compile ثم Assemble ثم Link. الإعلان في .h والتعريف في .c.",next:"Debugging and Professional Tools."},
{id:"pro-tools",stage:11,title:"Debugging and Professional Tools",min:40,
intro:"المبرمج المحترف لا يخمّن الأخطاء، بل يستخدم التحذيرات والـ sanitizers وأدوات التصحيح.",
obj:["تفعيل التحذيرات والـ sanitizers","استخدام GDB للأوامر الأساسية","كتابة Makefile بسيط"],
body:`<h2>التحذيرات والـ Sanitizers</h2>@@0@@
<p>AddressSanitizer يكشف overflows وuse after free، و UBSan يكشف undefined behavior مثل signed overflow.</p>
<h2>GDB</h2><ul><li><code>break main</code> نقطة توقف، <code>run</code> تشغيل، <code>next</code> سطر تالٍ، <code>print x</code> عرض قيمة، <code>bt</code> عرض call stack.</li></ul>
<h2>Makefile</h2>@@1@@
<div class="note">تذكير: Valgrind متاح غالبًا على Linux فقط. أما sanitizers فتعمل مع gcc وClang على معظم المنصات.</div>`,
code:[String.raw`gcc -std=c17 -g -Wall -Wextra -Wpedantic \
    -fsanitize=address,undefined main.c -o main`,String.raw`CC=gcc
CFLAGS=-std=c17 -g -Wall -Wextra

app: main.o util.o
	$(CC) $^ -o $@

%.o: %.c
	$(CC) $(CFLAGS) -c $< -o $@

clean:
	rm -f *.o app`],
mistakes:["تجاهل التحذيرات.","الاختبار بدون -g فيصعب استخدام GDB.","الخلط بين المسافات والـ Tab في Makefile (يجب Tab قبل الأوامر)."],
best:["اعتبر التحذيرات أخطاء أثناء التطوير.","شغّل الاختبارات مع sanitizers باستمرار.","استخدم Git لحفظ كل تغيير."],
quiz:[{q:"أي خيار يضيف رموز التصحيح؟",o:["-g","-c","-o"],a:0,why:"-g يضيف معلومات يستعملها GDB."},
{t:1,q:"AddressSanitizer يكشف use after free.",a:1,why:"من أهم وظائفه كشف أخطاء الذاكرة."},
{q:"أمر GDB لعرض call stack؟",o:["bt","step","list"],a:0,why:"bt اختصار backtrace."}],
summary:"فعّل التحذيرات والـ sanitizers، وتعلّم GDB وMake، فهذه عدة أي مهندس C محترف.",next:"Makefile and Project Layout."},
{id:"number-systems",stage:0,title:"Number Systems and ASCII",min:25,
intro:"الحاسب يخزن كل شيء بالنظام الثنائي. فهم الأنظمة العددية يجعل الذاكرة والمؤشرات أوضح بكثير لاحقًا.",
obj:["التحويل بين Binary وDecimal وHex","فهم Bits وBytes","معرفة كيف تُخزَّن الحروف بـ ASCII"],
body:`<h2>الأنظمة العددية</h2><ul><li><b>Binary:</b> أساس 2 (الأرقام 0 و 1).</li><li><b>Octal:</b> أساس 8.</li><li><b>Decimal:</b> أساس 10.</li><li><b>Hexadecimal:</b> أساس 16 (0-9 ثم A-F)، وهو المستخدم لعرض عناوين الذاكرة.</li></ul>
<p>مثال: <code>1011</code> ثنائي = 8 + 0 + 2 + 1 = 11 عشري. والـ <b>byte</b> يتكون من 8 bits ويحمل قيمًا من 0 إلى 255.</p>
<h2>الطباعة بأنظمة مختلفة</h2>@@0@@
<h2>ASCII</h2><p>كل حرف يُخزَّن كرقم؛ الحرف <code>'A'</code> يساوي 65 و <code>'a'</code> يساوي 97 و <code>'0'</code> يساوي 48. لذلك <code>char</code> هو في الحقيقة عدد صغير.</p>@@1@@`,
code:[String.raw`int n = 255;
printf("dec=%d hex=%x oct=%o\n", n, n, n);
// dec=255 hex=ff oct=377`,String.raw`char c = 'A';
printf("%c = %d\n", c, c);      // A = 65
printf("%c\n", c + 1);          // B`],
mistakes:["الخلط بين الرقم 0 والحرف '0' (قيمتهما 0 و 48).","كتابة 010 معتقدًا أنه عشري، فهو octal يساوي 8."],
best:["استخدم Hex عند التعامل مع bits وعناوين الذاكرة.","احفظ قيم 0 و A و a في ASCII."],
quiz:[{q:"ما قيمة 1010 الثنائية بالعشري؟",o:["10","12","5"],a:0,why:"8 + 2 = 10."},
{t:1,q:"الـ byte يتكون من 8 bits.",a:1,why:"صحيح، ويحمل 256 قيمة مختلفة."},
{q:"قيمة الحرف 'A' في ASCII؟",o:["65","97","48"],a:0,why:"A=65 و a=97 و 0=48."}],
summary:"الحاسب يعمل بالثنائي، والـ Hex اختصار مريح له، والحروف أرقام حسب ASCII.",next:"Structure of a C Program."},
{id:"printf-scanf",stage:1,title:"printf and scanf",min:30,
intro:"printf تطبع بصيغة محددة، و scanf تقرأ من المستخدم. كلاهما يعتمد على format specifiers.",
obj:["التحكم في عرض الأرقام بـ printf","قراءة مدخلات بـ scanf بأمان","فحص قيمة scanf المرجعة"],
body:`<h2>printf</h2><p>يمكنك التحكم في العرض: العرض الأدنى (<code>%5d</code>)، المحاذاة لليسار (<code>%-5d</code>)، التصفير (<code>%05d</code>)، وعدد الخانات العشرية (<code>%.2f</code>).</p>@@0@@
<h2>scanf</h2><p>تحتاج عنوان المتغير لتكتب فيه، لذلك نستخدم <code>&amp;</code>. وتُرجع عدد القيم التي قرأتها بنجاح.</p>@@1@@
<div class="note">مع <code>double</code> نستخدم <code>%lf</code> في scanf، بينما printf تقبل <code>%f</code>.</div>`,
code:[String.raw`printf("%5d|%-5d|%05d\n", 42, 42, 42);
// "   42|42   |00042"
printf("%.2f\n", 3.14159);   // 3.14`,String.raw`int age;
if (scanf("%d", &age) != 1) {
    puts("invalid input");
    return 1;
}
printf("age=%d\n", age);`],
mistakes:["نسيان & في scanf للأنواع الأساسية.","استخدام %f مع double في scanf.","عدم فحص القيمة المرجعة."],
best:["افحص نتيجة scanf دائمًا.","استخدم fgets ثم sscanf عند الحاجة لتحكم أكبر."],
quiz:[{q:"ما ناتج printf(\"%5d|\", 42)؟",o:["   42|","42   |","00042|"],a:0,why:"العرض 5 والمحاذاة لليمين افتراضيًا."},
{t:1,q:"scanf تحتاج عنوان المتغير (&) لتكتب فيه.",a:1,why:"لأنها تعدّل المتغير الأصلي."},
{q:"أي specifier يُستخدم لقراءة double بـ scanf؟",o:["%f","%lf","%d"],a:1,why:"%lf لـ double في scanf."}],
summary:"printf للعرض المنسق، و scanf للقراءة مع & وفحص القيمة المرجعة.",next:"Type Conversion and Casting."},
{id:"bitwise",stage:2,ord:1,title:"Bitwise Operators",min:35,
intro:"العوامل على مستوى bits أساسية في الأنظمة المدمجة والأعلام (flags) والتعامل مع العتاد.",
obj:["استخدام & و | و ^ و ~","استخدام الإزاحة << و >>","كتابة masks لضبط ومسح واختبار bits"],
body:`<h2>العوامل</h2><ul><li><code>&amp;</code> AND: 1 فقط إن كان الاثنان 1.</li><li><code>|</code> OR: 1 إن كان أحدهما 1.</li><li><code>^</code> XOR: 1 إن اختلفا.</li><li><code>~</code> NOT: يقلب كل البتات.</li><li><code>&lt;&lt;</code> و <code>&gt;&gt;</code>: إزاحة، والإزاحة لليسار بمقدار 1 تضاعف القيمة غالبًا.</li></ul>
<h2>مثال</h2>@@0@@
<h2>Flags و Masks</h2>@@1@@
<div class="note">استخدم <code>unsigned</code> مع العمليات على bits، فإزاحة signed سالبة سلوكها implementation-defined.</div>`,
code:[String.raw`unsigned a = 5, b = 3;      // 0101 and 0011
printf("%u %u %u\n", a & b, a | b, a ^ b);   // 1 7 6
printf("%u\n", a << 1);                      // 10`,String.raw`#define FLAG_READ  (1u << 0)
#define FLAG_WRITE (1u << 1)

unsigned perm = 0;
perm |= FLAG_WRITE;                 // set
perm &= ~FLAG_WRITE;                // clear
if (perm & FLAG_READ) puts("can read");   // test`],
mistakes:["الخلط بين & و &&.","إزاحة أكبر من أو تساوي عدد bits النوع (undefined behavior)."],
best:["اجعل الأعلام ثوابت مسماة.","استخدم unsigned مع bits."],
quiz:[{q:"ناتج 5 & 3؟",o:["1","7","6"],a:0,why:"0101 & 0011 = 0001."},
{t:1,q:"الإزاحة لليسار بمقدار 1 تضاعف القيمة غالبًا.",a:1,why:"كل إزاحة تعادل ضرب في 2 ما لم يحدث overflow."},
{q:"أي عامل يقلب bit محددًا؟",o:["&","^","~"],a:1,why:"XOR مع 1 يقلب البت."}],
summary:"استخدم | للضبط و & مع ~ للمسح و & للاختبار و ^ للقلب، وفضّل unsigned.",next:"if-else and Loops."},
{id:"switch-loops",stage:3,title:"switch, break and continue",min:30,
intro:"switch تختار بين قيم ثابتة، و break و continue تتحكمان في الحلقات بدقة.",
obj:["كتابة switch صحيحة","فهم fallthrough","استخدام break و continue"],
body:`<h2>switch</h2><p>تقارن قيمة صحيحة بعدة <code>case</code>. بدون <code>break</code> يستمر التنفيذ إلى الحالة التالية وهذا هو <b>fallthrough</b>.</p>@@0@@
<h2>break و continue</h2><p><code>break</code> تنهي الحلقة، و <code>continue</code> تقفز للدورة التالية.</p>@@1@@
<div class="note">الشرط في switch يجب أن يكون عددًا صحيحًا أو char، ولا يقبل نصوصًا أو أعدادًا حقيقية.</div>`,
code:[String.raw`int day = 2;
switch (day) {
    case 1:  puts("Sat");  break;
    case 2:  puts("Sun");  break;
    default: puts("Other");
}`,String.raw`for (int i = 1; i <= 6; i++) {
    if (i == 3) continue;   // skip 3
    if (i == 5) break;      // stop at 5
    printf("%d ", i);       // 1 2 4
}`],
mistakes:["نسيان break فيحدث fallthrough غير مقصود.","استخدام switch مع نصوص."],
best:["أضف default دائمًا.","اكتب تعليقًا عند قصد fallthrough."],
quiz:[{q:"ماذا يحدث عند غياب break في case؟",o:["يستمر التنفيذ للحالة التالية","خطأ ترجمة","يتوقف البرنامج"],a:0,why:"هذا هو fallthrough."},
{t:1,q:"continue تقفز إلى الدورة التالية من الحلقة.",a:1,why:"وتتجاهل بقية جسم الدورة الحالية."},
{q:"ناتج الحلقة في المثال (1..6 مع continue عند 3 و break عند 5)؟",o:["1 2 4","1 2 3 4","1 2 4 6"],a:0,why:"تتخطى 3 وتتوقف عند 5."}],
summary:"switch للقيم الثابتة مع break و default، و break و continue للتحكم في الحلقات.",next:"Pattern Problems and Loop Design."},
{id:"scope-storage",stage:4,title:"Scope and Storage Classes",min:35,
intro:"النطاق (scope) يحدد أين يُرى المتغير، والـ storage class يحدد عمره وموضعه.",
obj:["التمييز بين local و global","استخدام static","فهم extern"],
body:`<h2>النطاق</h2><p>المتغير المحلي يُرى داخل الكتلة التي عُرّف فيها ويُحذف عند خروجها. المتغير العام يُرى في الملف كله ويعيش طوال البرنامج.</p>
<h2>static</h2><p>داخل دالة: المتغير يحتفظ بقيمته بين الاستدعاءات ويُهيَّأ مرة واحدة. على مستوى الملف: يجعل الرمز خاصًا بهذا الملف (internal linkage).</p>@@0@@
<h2>extern</h2><p>تعلن أن المتغير معرّف في ملف آخر.</p>@@1@@
<div class="note">قلّل المتغيرات العامة قدر الإمكان لأنها تصعّب الفهم والاختبار.</div>`,
code:[String.raw`int counter(void) {
    static int n = 0;   // initialized once
    return ++n;
}
// counter() -> 1, then 2, then 3`,String.raw`// config.c
int max_users = 100;

// main.c
extern int max_users;   // declaration only`],
mistakes:["الاعتماد على متغيرات عامة كثيرة.","توقع أن المتغير المحلي يحتفظ بقيمته بين الاستدعاءات."],
best:["اجعل الدوال والمتغيرات الخاصة بالملف static.","مرّر القيم كوسائط بدل استخدام globals."],
quiz:[{q:"ماذا تفعل static داخل دالة؟",o:["تحتفظ بقيمة المتغير بين الاستدعاءات","تجعله عامًا","تحذفه"],a:0,why:"عمره طوال البرنامج ونطاقه محلي."},
{t:1,q:"extern تعلن المتغير ولا تعرّفه.",a:1,why:"التعريف يكون في ملف واحد آخر."},
{q:"أين يعيش المتغير المحلي العادي؟",o:["Stack","Heap","ملف"],a:0,why:"ويُحذف عند نهاية الكتلة."}],
summary:"المحلي على الـ stack، والعام طوال البرنامج، و static تحفظ القيمة أو تخفي الرمز، و extern تعلن.",next:"Recursion in Depth."},
{id:"function-pointers",stage:6,title:"Function Pointers",min:40,
intro:"مؤشر الدالة يخزن عنوان دالة، فيسمح بتمرير السلوك كوسيط واستخدام الـ callbacks.",
obj:["تعريف مؤشر دالة واستدعاؤه","كتابة callback","فهم استخدام qsort"],
body:`<h2>الصياغة</h2><p><code>int (*op)(int, int)</code> تعني: op مؤشر إلى دالة تأخذ int و int وتُرجع int. الأقواس ضرورية.</p>@@0@@
<h2>Callbacks</h2><p>دالة <code>qsort</code> تأخذ دالة مقارنة من عندك، فتفرز أي نوع بيانات.</p>@@1@@
<div class="note">اسم الدالة بدون أقواس هو عنوانها. مع الأقواس يعني استدعاءها.</div>`,
code:[String.raw`int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }

int (*op)(int, int) = add;
printf("%d\n", op(3, 4));   // 7
op = mul;
printf("%d\n", op(3, 4));   // 12`,String.raw`#include <stdlib.h>

int cmp(const void *x, const void *y) {
    int a = *(const int *)x, b = *(const int *)y;
    return (a > b) - (a < b);
}
// qsort(arr, n, sizeof arr[0], cmp);`],
mistakes:["نسيان الأقواس في (*op).","عدم تطابق توقيع الدالة مع نوع المؤشر."],
best:["استخدم typedef لتبسيط الصياغة.","وثّق شروط الـ callback."],
quiz:[{q:"ماذا يعني int (*p)(int)؟",o:["مؤشر إلى دالة","دالة تُرجع مؤشرًا","مصفوفة"],a:0,why:"الأقواس حول *p تجعله مؤشرًا للدالة."},
{t:1,q:"qsort تستخدم دالة مقارنة يمررها المبرمج.",a:1,why:"هذا مثال على callback."},
{q:"ما الذي يمثل عنوان الدالة؟",o:["اسمها بدون أقواس","اسمها مع أقواس","return"],a:0,why:"الأقواس تعني الاستدعاء."}],
summary:"مؤشر الدالة يتيح تمرير السلوك، ويُستخدم في callbacks مثل qsort.",next:"const and Pointers."},
{id:"arrays-2d",stage:5,title:"Two-Dimensional Arrays",min:30,
intro:"المصفوفة ثنائية الأبعاد تمثل جدولًا من صفوف وأعمدة، وتُخزَّن في الذاكرة صفًا بعد صف.",
obj:["تعريف مصفوفة 2D وتهيئتها","المرور على عناصرها بحلقات متداخلة","فهم row-major order وتمريرها لدالة"],
body:`<h2>الشرح</h2><p><code>int m[2][3]</code> تعني صفين و3 أعمدة. العناصر متجاورة في الذاكرة بترتيب <b>row-major</b>: كل عناصر الصف الأول ثم الثاني.</p>@@0@@
<h2>تمريرها لدالة</h2><p>يجب تحديد عدد الأعمدة في الوسيط لأن الـ compiler يحتاجه لحساب موضع العنصر.</p>@@1@@`,
code:[String.raw`int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
for (int r = 0; r < 2; r++) {
    for (int c = 0; c < 3; c++) printf("%d ", m[r][c]);
    printf("\n");
}`,String.raw`void show(int rows, int m[][3]) {
    for (int r = 0; r < rows; r++)
        printf("%d\n", m[r][0]);
}`],
mistakes:["عكس ترتيب الصف والعمود.","نسيان تحديد عدد الأعمدة في وسيط الدالة."],
best:["استخدم أسماء rows و cols بدل أرقام ثابتة.","تحقق من الحدود في كل بعد."],
quiz:[{q:"كم عنصرًا في int m[2][3]؟",o:["5","6","8"],a:1,why:"2×3 = 6."},
{t:1,q:"المصفوفة ثنائية الأبعاد تُخزَّن صفًا بعد صف.",a:1,why:"هذا هو row-major order."},
{q:"ما الذي يجب تحديده في وسيط الدالة؟",o:["عدد الصفوف","عدد الأعمدة","لا شيء"],a:1,why:"لحساب عنوان العنصر [r][c]."}],
summary:"2D arrays صفوف وأعمدة بترتيب row-major، وتمريرها يتطلب عدد الأعمدة.",next:"String Manipulation."},
{id:"preprocessor",stage:9,title:"Preprocessor and Macros",min:30,
intro:"الـ preprocessor يعالج النص قبل الترجمة: يضمّن الملفات ويستبدل الـ macros ويتحكم بالترجمة الشرطية.",
obj:["استخدام #include و #define","كتابة macros آمنة","استخدام الترجمة الشرطية و header guards"],
body:`<h2>#define</h2><p>استبدال نصي بحت قبل الترجمة، وليس له نوع ولا نطاق.</p>@@0@@
<div class="note">ضع كل وسيط وكل الناتج بين أقواس، وتجنب تمرير تعبيرات لها آثار جانبية مثل <code>i++</code>.</div>
<h2>الترجمة الشرطية</h2>@@1@@`,
code:[String.raw`#define PI 3.14159
#define SQUARE(x) ((x) * (x))

printf("%d\n", SQUARE(2 + 1));   // 9`,String.raw`#ifndef CONFIG_H
#define CONFIG_H
#ifdef DEBUG
    #define LOG(msg) puts(msg)
#else
    #define LOG(msg)
#endif
#endif`],
mistakes:["نسيان الأقواس في macro فتتغير الأولوية.","نسيان header guard."],
best:["فضّل const و inline على macros عندما يكفي ذلك.","سمِّ الـ macros بحروف كبيرة."],
quiz:[{q:"ما وظيفة #ifndef مع #define في ملف رأسي؟",o:["منع التضمين المكرر","تسريع التشغيل","تعريف دالة"],a:0,why:"هذا هو header guard."},
{t:1,q:"الـ macro استبدال نصي يتم قبل الترجمة.",a:1,why:"الـ preprocessor يعمل قبل الـ compiler."},
{q:"لماذا نضع أقواسًا حول وسائط macro؟",o:["لتجنب أخطاء الأولوية","لتسريعها","إلزامي"],a:0,why:"الاستبدال نصي فقد تتغير أولوية العوامل."}],
summary:"الـ preprocessor نصي: استخدم أقواسًا وheader guards وفضّل const عندما يكفي.",next:"Command Line Arguments."},
{id:"endianness",stage:10,title:"Endianness and Memory Layout",min:30,
intro:"ترتيب تخزين bytes في الذاكرة يختلف بين المعالجات، وهذا مهم عند التعامل مع الملفات والشبكات.",
obj:["التمييز بين little و big endian","اختبار endianness برمجيًا","فهم أثره على الملفات والشبكات"],
body:`<h2>الشرح</h2><p>القيمة <code>0x12345678</code> تُخزَّن في <b>little-endian</b> بحيث يأتي البايت الأقل أهمية أولًا (<code>78 56 34 12</code>)، وفي <b>big-endian</b> بالعكس. معظم أجهزة x86 و ARM الحديثة little-endian.</p>@@0@@
<div class="note">الوصول إلى bytes عبر <code>unsigned char *</code> مسموح، أما إعادة تفسير أنواع أخرى فقد يخالف قواعد الـ aliasing.</div>`,
code:[String.raw`unsigned x = 1;
unsigned char *b = (unsigned char *)&x;
puts(b[0] == 1 ? "little-endian" : "big-endian");`],
mistakes:["افتراض endianness ثابتة عند كتابة ملفات ثنائية.","تخزين structs كاملة في ملف دون مراعاة padding وendianness."],
best:["اكتب البيانات byte بـ byte بترتيب محدد.","استخدم أنواعًا ثابتة الحجم مثل uint32_t."],
quiz:[{q:"ما الذي يُخزَّن أولًا في little-endian؟",o:["البايت الأقل أهمية","البايت الأعلى أهمية","لا فرق"],a:0,why:"LSB يأتي في أقل عنوان."},
{t:1,q:"يُسمح بقراءة bytes أي كائن عبر unsigned char *.",a:1,why:"هذا استثناء معتمد في المعيار."},
{q:"أي نوع يضمن حجمًا ثابتًا؟",o:["int","uint32_t","long"],a:1,why:"من stdint.h وحجمه 32 bit."}],
summary:"Endianness تحدد ترتيب bytes، ولا تفترضها عند تبادل البيانات.",next:"C Standards: C11, C17, C23."},
{id:"const-pointers",stage:6,title:"const and Pointers",min:35,
intro:"الكلمة const مع المؤشرات لها ثلاث صيغ مختلفة، وفهمها يحمي الكود من التعديل غير المقصود ويوثّق نيتك.",
obj:["التمييز بين pointer to const و const pointer","قراءة التصريحات المعقدة من اليمين لليسار","استخدام const في وسائط الدوال"],
body:`<h2>القاعدة: اقرأ من اليمين</h2><ul><li><code>const int *p</code> ← p مؤشر إلى int ثابت: لا تعدّل القيمة، لكن يمكنك تغيير p.</li><li><code>int *const p</code> ← p مؤشر ثابت: يمكنك تعديل القيمة، لكن لا تغيّر p.</li><li><code>const int *const p</code> ← الاثنان ثابتان.</li></ul>@@0@@
<h2>لماذا نستخدمها؟</h2><p>تعريف الوسيط <code>const char *s</code> يعد المستدعي أن الدالة لن تعدّل النص، فيمكن تمرير string literal بأمان، ويكتشف الـ compiler أي محاولة تعديل. ومكتبة المعيار تستخدمها: <code>size_t strlen(const char *s)</code>.</p>
<h2>تحويلات خطيرة</h2><p>تحويل <code>const int *</code> إلى <code>int *</code> بـ cast يلغي الحماية، وتعديل كائن عُرِّف أصلًا const هو undefined behavior.</p>@@1@@
<div class="note">الحماية هنا على مستوى الـ compiler. هي أداة توثيق وفحص، وليست حماية وقت التشغيل.</div>
<h2>تطبيقات عملية</h2><p>واجهات المكتبات، ودوال القراءة فقط، وبيانات الإعدادات الثابتة.</p>`,
code:[String.raw`int a = 1, b = 2;
const int *p = &a;     // pointer to const
// *p = 5;             // error: read-only through p
p = &b;                // OK

int *const q = &a;     // const pointer
*q = 5;                // OK
// q = &b;             // error`,String.raw`size_t my_len(const char *s) {
    size_t n = 0;
    while (s[n]) n++;
    return n;          // s[n] = 'x' would not compile
}`],
mistakes:["الخلط بين موضع const قبل * وبعده.","إلغاء const بـ cast ثم التعديل."],
best:["اجعل وسائط القراءة فقط const دائمًا.","اقرأ التصريح من اليمين إلى اليسار."],
quiz:[{q:"ماذا يعني int *const p؟",o:["المؤشر ثابت والقيمة قابلة للتعديل","القيمة ثابتة","الاثنان ثابتان"],a:0,why:"const بعد النجمة تثبّت المؤشر نفسه."},{t:1,q:"const char * تسمح بتمرير string literal لدالة لا تعدّله.",a:1,why:"وهذا هو الاستخدام القياسي."},{q:"تعديل كائن عُرِّف const عبر cast هو:",o:["undefined behavior","مسموح","خطأ ترجمة دائمًا"],a:0,why:"قد يكون الكائن في ذاكرة للقراءة فقط."}],
summary:"const قبل النجمة يثبّت القيمة، وبعدها يثبّت المؤشر. استخدمها في وسائط القراءة فقط.",next:"Pointer to Pointer."},
{id:"pointer-pointer",stage:6,title:"Pointer to Pointer",min:35,
intro:"المؤشر المزدوج (**) يشير إلى مؤشر آخر. يُستخدم لتعديل مؤشر داخل دالة، ولبناء مصفوفات النصوص والمصفوفات الديناميكية ثنائية الأبعاد.",
obj:["فهم المستويات المتعددة للمؤشرات","تعديل مؤشر داخل دالة","التعامل مع argv ومصفوفة النصوص"],
body:`<h2>الفكرة</h2><pre class="code dg">int x = 5;   int *p = &amp;x;   int **pp = &amp;p;
pp ──▶ p ──▶ x
**pp == *p == x == 5</pre>
<h2>لماذا نحتاجه؟</h2><p>لأن C تمرر بالقيمة، فلتغيير <b>المؤشر نفسه</b> داخل دالة (مثل تخصيص ذاكرة له) نمرر عنوانه أي <code>**</code>.</p>@@0@@
<h2>مصفوفة النصوص و argv</h2><p><code>char *names[3]</code> مصفوفة مؤشرات، وعند تمريرها تصبح <code>char **</code>. وهكذا يعمل <code>int main(int argc, char **argv)</code>: argv مؤشر إلى مصفوفة مؤشرات كل منها يشير إلى نص.</p>@@1@@
<h2>تطبيقات عملية</h2><p>قراءة arguments سطر الأوامر، وبناء قوائم مرتبطة، ودوال تخصّص الذاكرة وتعيدها عبر الوسيط.</p>`,
code:[String.raw`#include <stdlib.h>
int alloc_int(int **out, int v) {
    *out = malloc(sizeof **out);
    if (!*out) return -1;
    **out = v;
    return 0;
}
// int *p; if (alloc_int(&p, 7) == 0) { /* use *p */ free(p); }`,String.raw`int main(int argc, char **argv) {
    for (int i = 0; i < argc; i++)
        printf("arg[%d] = %s\n", i, argv[i]);
    return 0;
}`],
mistakes:["نسيان dereference أول مرة عند الكتابة (*out بدل out).","عدم تحرير الذاكرة المخصّصة داخل الدالة."],
best:["وثّق من يملك الذاكرة المعادة.","افحص نتيجة malloc قبل الكتابة."],
quiz:[{q:"لماذا نمرر int ** لدالة تخصّص ذاكرة؟",o:["لتغيير المؤشر الأصلي","لتسريع الدالة","لأن malloc تتطلب ذلك"],a:0,why:"التمرير بالقيمة يجعل المؤشر المحلي نسخة."},{t:1,q:"argv نوعه char ** في main.",a:1,why:"مؤشر إلى مصفوفة مؤشرات نصوص."},{q:"ما قيمة **pp في المثال أعلاه؟",o:["5","عنوان x","عنوان p"],a:0,why:"**pp تصل إلى x."}],
summary:"** تشير إلى مؤشر، ونستخدمه لتعديل المؤشر داخل الدوال وللتعامل مع مصفوفات النصوص و argv.",next:"Dangling and Wild Pointers."},
{id:"recursion-depth",stage:4,title:"Recursion in Depth",min:40,
intro:"الـ recursion حل أنيق لمسائل لها بنية متكررة، لكنه يحتاج فهمًا دقيقًا للـ base case وتكلفة الـ stack.",
obj:["تصميم دالة recursive بـ base case صحيح","فهم أنماط recursion الشائعة","التعرف على مخاطر العمق والتكرار"],
body:`<h2>التفكير الاستقرائي</h2><p>اسأل: ما أصغر حالة أعرف حلها (base case)؟ وكيف أرد المسألة الأكبر إلى مسألة أصغر؟</p>
<h2>أنماط شائعة</h2><ul><li><b>Linear:</b> مثل factorial وsum.</li><li><b>Divide and Conquer:</b> مثل binary search وmerge sort.</li><li><b>Backtracking:</b> مثل الـ permutations وحل المتاهات.</li></ul>@@0@@
<h2>التكلفة</h2><p>كل استدعاء يستهلك stack frame، فالعمق الكبير (مئات الآلاف) يسبب stack overflow. وفي <code>fib</code> الساذجة يتكرر الحساب بشكل أسي، وعلاجه بالتخزين المؤقت (memoization) أو التكرار.</p>@@1@@
<h2>تطبيقات عملية</h2><p>معالجة الأشجار والمجلدات، وتحليل التعبيرات، والبحث والفرز السريع.</p>`,
code:[String.raw`int binary_search(const int *a, int lo, int hi, int key) {
    if (lo > hi) return -1;                 // base case: not found
    int mid = lo + (hi - lo) / 2;           // avoids (lo+hi) overflow
    if (a[mid] == key) return mid;
    return a[mid] < key
        ? binary_search(a, mid + 1, hi, key)
        : binary_search(a, lo, mid - 1, key);
}`,String.raw`static unsigned long memo[91];
unsigned long fib(unsigned n) {
    if (n < 2) return n;
    if (memo[n]) return memo[n];
    return memo[n] = fib(n - 1) + fib(n - 2);   // O(n) instead of O(2^n)
}`],
mistakes:["نسيان base case أو كتابته بشكل لا يُبلَغ أبدًا.","حساب (lo+hi)/2 الذي قد يعمل overflow."],
best:["اكتب base case أولًا.","فضّل التكرار عندما يكون العمق كبيرًا."],
quiz:[{q:"ما فائدة memoization في fib؟",o:["تجنب إعادة حساب نفس القيم","تقليل حجم الكود","حذف base case"],a:0,why:"تحوّل التعقيد من أسي إلى خطي."},{t:1,q:"binary search تتطلب مصفوفة مرتبة.",a:1,why:"لأنها تقسم المجال بناءً على الترتيب."},{q:"لماذا نكتب lo + (hi - lo)/2؟",o:["لتجنب overflow","لتسريعها","لا فرق"],a:0,why:"lo+hi قد يتجاوز حد int."}],
summary:"Base case ثم تصغير المسألة. احذر عمق الـ stack والتكرار الأسي، وفكّر في memoization أو التكرار.",next:"Arrays and Strings."},
{id:"enums-bitfields",stage:8,title:"Enumerations and Bit Fields",min:30,
intro:"enum يعطي أسماء مقروءة لثوابت صحيحة، و bit fields تتيح تعبئة حقول صغيرة داخل عدد صحيح واحد.",
obj:["تعريف enum واستخدامه مع switch","فهم أن enum في C أعداد صحيحة","استخدام bit fields وفهم حدودها"],
body:`<h2>enum</h2><p>القيم تبدأ من 0 وتزيد بواحد ما لم تحدد غير ذلك. وفي C هي من نوع <code>int</code> عمليًا ولا يوجد فحص صارم، فيمكن إسناد أي رقم لمتغير enum.</p>@@0@@
<div class="note">استخدم switch مع enum وفعّل <code>-Wswitch</code> ليحذرك الـ compiler إذا نسيت حالة.</div>
<h2>Bit Fields</h2><p>تحدد عدد bits لكل حقل. مفيدة لتوفير الذاكرة وتمثيل رؤوس بروتوكولات، لكن ترتيبها ومحاذاتها <b>implementation-defined</b>، فلا تعتمد عليها لتبادل البيانات بين منصات مختلفة. ولا يمكن أخذ عنوان bit field.</p>@@1@@
<h2>تطبيقات عملية</h2><p>حالات الآلة (state machines)، وأكواد الأخطاء، ومسجلات العتاد.</p>`,
code:[String.raw`typedef enum { RED, GREEN = 5, BLUE } Color;   // 0, 5, 6

const char *name(Color c) {
    switch (c) {
        case RED:   return "red";
        case GREEN: return "green";
        case BLUE:  return "blue";
    }
    return "?";
}`,String.raw`struct Flags {
    unsigned ready : 1;
    unsigned mode  : 3;     // 0..7
    unsigned level : 4;     // 0..15
};   // fits in 1 byte or a word, depending on compiler`],
mistakes:["افتراض أن enum يمنع القيم الخارجة عن قائمته.","الاعتماد على ترتيب bit fields بين المنصات."],
best:["استخدم enum بدل أرقام سحرية.","استخدم أقنعة وإزاحات صريحة عند تبادل البيانات."],
quiz:[{q:"ما قيمة BLUE في المثال (RED, GREEN = 5, BLUE)؟",o:["6","2","1"],a:0,why:"تكمل العد من آخر قيمة محددة."},{t:1,q:"ترتيب bit fields في الذاكرة محدد بالمعيار بالكامل.",a:0,why:"خطأ، هو implementation-defined."},{q:"لماذا نفعّل -Wswitch؟",o:["للتحذير من حالات enum الناقصة","لتسريع switch","لإلغاء default"],a:0,why:"ينبهك إذا نسيت أحد أعضاء enum."}],
summary:"enum أسماء لأعداد صحيحة بلا فحص صارم، و bit fields توفر مساحة لكنها غير محمولة.",next:"Linked Lists."},
{id:"linked-list",stage:8,title:"Linked Lists",min:45,
intro:"القائمة المرتبطة تطبيق عملي يجمع struct والمؤشرات والذاكرة الديناميكية: كل عنصر (node) يحمل بيانات ومؤشرًا للعنصر التالي.",
obj:["تعريف self-referential struct","إدراج وحذف وبحث في القائمة","تحرير الذاكرة بدون leaks"],
body:`<h2>البنية</h2><pre class="code dg">head ──▶ [10|•]──▶ [20|•]──▶ [30|NULL]
(each node is malloc'ed separately on the heap)</pre>
<p>الـ struct تحتوي مؤشرًا إلى نفس النوع (self-referential)، ولا يمكن أن تحتوي نسخة من نفسها. ومقارنة بالمصفوفة: الإدراج في البداية O(1) لكن الوصول بفهرس O(n)، والعناصر غير متجاورة فيقل استفادة الـ cache.</p>@@0@@
<h2>الحذف مع تعديل المؤشر</h2><p>نستخدم مؤشرًا مزدوجًا <code>Node **</code> لنتعامل مع حذف الرأس بنفس منطق غيره دون حالات خاصة.</p>@@1@@
<h2>تحرير القائمة</h2><p>احفظ المؤشر التالي قبل <code>free</code> وإلا تفقد بقية القائمة (use after free).</p>@@2@@
<h2>تطبيقات عملية</h2><p>الطوابير والمكدسات (stacks)، وقوائم الانتظار في أنظمة التشغيل، والـ hash table chaining.</p>`,
code:[String.raw`typedef struct Node { int val; struct Node *next; } Node;

int push_front(Node **head, int v) {
    Node *n = malloc(sizeof *n);
    if (!n) return -1;
    n->val = v; n->next = *head;
    *head = n;
    return 0;
}`,String.raw`void remove_val(Node **head, int v) {
    for (Node **pp = head; *pp; pp = &(*pp)->next) {
        if ((*pp)->val == v) {
            Node *dead = *pp;
            *pp = dead->next;     // unlink
            free(dead);
            return;
        }
    }
}`,String.raw`void free_list(Node *h) {
    while (h) {
        Node *next = h->next;   // save before free
        free(h);
        h = next;
    }
}`],
mistakes:["فقدان رأس القائمة (leak) عند الإدراج.","استخدام node بعد free.","عدم فحص NULL عند الوصول إلى next."],
best:["اجعل كل عملية تُرجع حالة النجاح.","اختبر الحالات الحدية: قائمة فارغة، عنصر واحد، حذف الرأس."],
quiz:[{q:"ما تعقيد الإدراج في بداية القائمة المرتبطة؟",o:["O(1)","O(n)","O(log n)"],a:0,why:"يكفي تعديل مؤشرين."},{t:1,q:"يجب حفظ next قبل free(node) عند تحرير القائمة.",a:1,why:"وإلا نفقد الوصول للعناصر التالية."},{q:"لماذا نستخدم Node ** في الحذف؟",o:["لتوحيد حذف الرأس وغيره","لتسريع الحذف","لأنها إلزامية"],a:0,why:"نعدّل المؤشر الذي يشير للعنصر مهما كان موضعه."}],
summary:"القائمة المرتبطة nodes على الـ heap يربطها next. احذر leaks وuse-after-free، واختبر الحالات الحدية.",next:"Hash Tables."},
{id:"makefile",stage:11,title:"Makefile and Project Layout",min:35,
intro:"عندما يكبر المشروع نحتاج أداة بناء تعيد ترجمة ما تغيّر فقط. Make هي الأداة الكلاسيكية لذلك.",
obj:["كتابة Makefile بقواعد وتبعيات","استخدام المتغيرات والقواعد النمطية","تنظيم مجلدات مشروع C"],
body:`<h2>القاعدة الأساسية</h2><p>القاعدة: <code>target: dependencies</code> ثم أمر يبدأ بـ <b>Tab</b>. يقارن make أوقات التعديل فيعيد بناء الهدف فقط إذا تغيّرت تبعياته.</p>@@0@@
<h2>تتبع ملفات الرأس</h2><p>إذا تغيّر ملف .h يجب إعادة ترجمة الملفات التي تضمّنه. الخيار <code>-MMD -MP</code> يولّد ملفات .d بالتبعيات تلقائيًا ثم نضمّنها بـ <code>-include</code>.</p>
<h2>هيكل مشروع</h2><pre class="code dg">project/
├── include/   public headers (.h)
├── src/       sources (.c)
├── tests/     unit tests
├── build/     generated objects
└── Makefile</pre>
<h2>تطبيقات عملية</h2><p>تفعيل أعلام التحذير والـ sanitizers في هدف debug منفصل، وهدف release بالتحسين <code>-O2</code>.</p>@@1@@`,
code:[String.raw`CC      = gcc
CFLAGS  = -std=c17 -Wall -Wextra -MMD -MP
SRC     = $(wildcard src/*.c)
OBJ     = $(SRC:src/%.c=build/%.o)

app: $(OBJ)
	$(CC) $^ -o $@

build/%.o: src/%.c | build
	$(CC) $(CFLAGS) -Iinclude -c $< -o $@

build:
	mkdir -p build

-include $(OBJ:.o=.d)
.PHONY: clean
clean:
	rm -rf build app`,String.raw`debug: CFLAGS += -g -O0 -fsanitize=address,undefined
debug: app
release: CFLAGS += -O2 -DNDEBUG
release: app`],
mistakes:["استخدام مسافات بدل Tab قبل الأوامر.","عدم تتبع ملفات .h فلا تُعاد الترجمة.","نسيان .PHONY للأهداف غير الملفية."],
best:["افصل build artifacts في مجلد مستقل.","فعّل التحذيرات دائمًا."],
quiz:[{q:"ماذا يجب أن يسبق أمر الـ recipe في Makefile؟",o:["Tab","مسافتان","فاصلة"],a:0,why:"Make يتطلب محرف Tab."},{t:1,q:"الخيار -MMD يولّد ملفات تبعيات لملفات الرأس.",a:1,why:"وتُضمَّن بـ -include."},{q:"لماذا .PHONY؟",o:["للأهداف التي ليست ملفات مثل clean","لتسريع البناء","لإخفاء الأخطاء"],a:0,why:"لتعمل دائمًا حتى لو وُجد ملف بنفس الاسم."}],
summary:"Make يعيد بناء ما تغيّر فقط. استخدم تتبع التبعيات وهيكلًا منظمًا وأهدافًا للـ debug والـ release.",next:"CMake Fundamentals."},
{id:"dangling-wild",stage:6,title:"Dangling and Wild Pointers",min:35,
intro:"أخطر أخطاء المؤشرات ليست في الصياغة بل في العمر: مؤشر يشير إلى ذاكرة لم تعد صالحة، أو مؤشر لم يُهيَّأ أصلًا.",
obj:["التمييز بين dangling وwild وNULL pointer","معرفة أسباب كل نوع","تطبيق قواعد الحماية العملية"],
body:`<h2>الأنواع</h2><ul><li><b>Wild pointer:</b> مؤشر لم يُهيَّأ، فيحمل عنوانًا عشوائيًا.</li><li><b>Dangling pointer:</b> كان يشير لذاكرة صالحة ثم انتهى عمرها (بعد free أو بعد خروج الدالة).</li><li><b>NULL pointer:</b> مؤشر لا يشير لشيء، وdereference له undefined behavior.</li></ul>
<h2>أسباب الـ dangling</h2><ol><li>استخدام مؤشر بعد <code>free</code>.</li><li>إرجاع عنوان متغير محلي من دالة.</li><li>الاحتفاظ بمؤشر إلى عنصر في مصفوفة ثم إعادة <code>realloc</code> لها فتنتقل إلى مكان آخر.</li></ol>@@0@@
<pre class="code dg">p = malloc(..) ──▶ [block]
realloc(p, ..) → block moved
old copy of p ──▶ (freed) ← dangling</pre>
<h2>الحماية</h2><p>هيّئ المؤشرات، واجعلها NULL بعد free، ولا تُرجع عنوان متغير محلي، ولا تحتفظ بمؤشرات داخلية إلى ذاكرة قد تُنقل. وفعّل AddressSanitizer أثناء التطوير.</p>@@1@@`,
code:[String.raw`int *bad(void) {
    int x = 42;
    return &x;            // dangling: x dies at return
}

int *ok(void) {
    int *p = malloc(sizeof *p);
    if (p) *p = 42;
    return p;             // caller must free
}`,String.raw`int *a = malloc(4 * sizeof *a);
int *second = &a[1];
a = realloc(a, 1000 * sizeof *a);   // may move the block
// *second is now dangling: use a[1] instead`],
mistakes:["الاحتفاظ بمؤشر إلى عنصر داخل مصفوفة ثم استخدام realloc.","ترك مؤشر محلي غير مهيأ."],
best:["اجعل المؤشر NULL بعد free.","استخدم الفهارس بدل المؤشرات الداخلية مع المصفوفات الديناميكية."],
quiz:[{q:"ما الـ dangling pointer؟",o:["مؤشر لذاكرة انتهى عمرها","مؤشر غير مهيأ","مؤشر NULL"],a:0,why:"كان صالحًا ثم تحررت الذاكرة أو خرج نطاقها."},{t:1,q:"realloc قد تنقل الكتلة فتجعل المؤشرات القديمة dangling.",a:1,why:"لذلك استخدم الفهارس."},{q:"أي خيار يقلل أخطاء use-after-free؟",o:["p = NULL بعد free","استخدام register","زيادة الحجم"],a:0,why:"فيظهر الخطأ فورًا بدل أن يخفى."}],
summary:"Wild = غير مهيأ، Dangling = انتهى عمر ما يشير إليه. هيّئ وصفّر بعد free ولا تُرجع عنوان محلي.",next:"Stack vs Heap and malloc."},
{id:"string-manip",stage:5,title:"String Manipulation",min:40,
intro:"التعامل مع النصوص هو أكثر مصدر لأخطاء الذاكرة في C، لذلك نكتب أدوات صغيرة ونفهم كيف تعمل الدوال القياسية داخليًا.",
obj:["كتابة دوال نصية يدويًا","استخدام strchr وstrstr وstrtok","التعامل مع الحدود والـ null terminator"],
body:`<h2>كيف تعمل strlen داخليًا؟</h2><p>تمر على المصفوفة حتى تجد <code>'\\0'</code>، وتعقيدها O(n)، فلا تستدعها داخل شرط حلقة بشكل متكرر.</p>@@0@@
<h2>البحث والتقطيع</h2><p><code>strchr</code> تبحث عن حرف، و <code>strstr</code> عن نص داخل نص، وكلاهما تُرجع مؤشرًا داخل النص الأصلي أو NULL. أما <code>strtok</code> فتعدّل النص الأصلي بوضع \\0 مكان الفواصل وتحتفظ بحالة داخلية فلا تصلح للـ threads.</p>@@1@@
<h2>قاعدة الحدود</h2><p>قبل أي نسخ: هل الوجهة تتسع للنص مع \\0؟ استخدم <code>snprintf</code> وتحقق من قيمتها المرجعة لاكتشاف الاقتطاع.</p>`,
code:[String.raw`size_t my_strlen(const char *s) {
    const char *p = s;
    while (*p) p++;
    return (size_t)(p - s);
}

void to_upper(char *s) {
    for (; *s; s++) if (*s >= 'a' && *s <= 'z') *s -= 'a' - 'A';
}`,String.raw`char csv[] = "ali,sara,omar";
for (char *t = strtok(csv, ","); t; t = strtok(NULL, ","))
    printf("[%s]\n", t);          // csv is modified by strtok`],
mistakes:["استخدام strtok على string literal (تعدّله).","استخدام strlen في شرط الحلقة بشكل متكرر."],
best:["تحقق من النتيجة المرجعة لـ snprintf.","استخدم الدوال من <ctype.h> مثل toupper."],
quiz:[{q:"ما تعقيد strlen؟",o:["O(n)","O(1)","O(log n)"],a:0,why:"تمر على كل الحروف حتى \\0."},{t:1,q:"strtok تعدّل النص الذي تقطّعه.",a:1,why:"وتضع \\0 بدل الفواصل."},{q:"ما الذي ترجعه strchr إذا لم تجد الحرف؟",o:["NULL","-1","0"],a:0,why:"تُرجع مؤشرًا أو NULL."}],
summary:"فهم الحدود و\\0 يحميك. تعمل الدوال النصية بالمرور على الحروف، وstrtok تعدّل الأصل.",next:"Variable Length Arrays."},
{id:"cli-args",stage:9,title:"Command Line Arguments",min:30,
intro:"البرامج الحقيقية تأخذ خيارات من سطر الأوامر. نتعلم قراءة argc وargv والتحقق منها وتحويلها بأمان.",
obj:["قراءة argc وargv","تحويل النصوص إلى أرقام بأمان","كتابة رسالة usage واضحة"],
body:`<h2>argc و argv</h2><p><code>argc</code> عدد العناصر و <code>argv[0]</code> اسم البرنامج، و <code>argv[argc]</code> تساوي NULL دائمًا. كل عنصر نص حتى لو كان رقمًا.</p>
<h2>التحويل الآمن</h2><p><code>atoi</code> لا تخبرك بالخطأ. استخدم <code>strtol</code> وافحص <code>endptr</code> و <code>errno</code> للتأكد أن النص كله رقم وأنه ضمن النطاق.</p>@@0@@
<h2>تصميم الواجهة</h2><p>عند خطأ في الاستخدام اطبع <code>usage</code> إلى <code>stderr</code> وارجع بقيمة غير صفرية، فتعتمد السكربتات على رمز الإرجاع.</p>@@1@@`,
code:[String.raw`#include <errno.h>
#include <stdlib.h>

int parse_int(const char *s, int *out) {
    char *end; errno = 0;
    long v = strtol(s, &end, 10);
    if (end == s || *end != '\0' || errno == ERANGE) return -1;
    if (v < INT_MIN || v > INT_MAX) return -1;
    *out = (int)v;
    return 0;
}`,String.raw`int main(int argc, char **argv) {
    int n;
    if (argc != 2 || parse_int(argv[1], &n) != 0) {
        fprintf(stderr, "usage: %s <number>\n", argv[0]);
        return 2;
    }
    printf("%d squared = %d\n", n, n * n);
    return 0;
}`],
mistakes:["استخدام atoi دون فحص.","الوصول إلى argv[1] دون فحص argc."],
best:["اطبع الأخطاء إلى stderr.","استخدم رموز إرجاع واضحة."],
quiz:[{q:"ماذا تحمل argv[0]؟",o:["اسم البرنامج","أول معامل","NULL"],a:0,why:"المعاملات تبدأ من argv[1]."},{t:1,q:"strtol أفضل من atoi لأنها تتيح كشف الأخطاء.",a:1,why:"عبر endptr وerrno."},{q:"أين نطبع رسائل الخطأ؟",o:["stderr","stdout فقط","ملف"],a:0,why:"ليفصل المخرجات عن الأخطاء."}],
summary:"افحص argc، وحوّل بـ strtol، واطبع usage إلى stderr وارجع بقيمة خطأ.",next:"Error Handling Patterns."},
{id:"c-standards",stage:10,title:"C Standards: C11, C17, C23",min:35,
intro:"فهم الفرق بين المعيار وإضافات المترجم يجعل كودك محمولًا. نعتمد C17 أساسًا للتعلم ونعرف أبرز الجديد في C23.",
obj:["معرفة الفرق بين C99 وC11 وC17 وC23","التمييز بين ميزات المعيار وميزات المترجم","تحديد المعيار وقت الترجمة"],
body:`<h2>خريطة المعايير</h2><ul><li><b>C99:</b> أنواع <code>long long</code> و <code>_Bool</code> وتعليقات <code>//</code> وتعريف المتغير داخل for.</li><li><b>C11:</b> <code>_Static_assert</code> و <code>_Alignof</code> و <code>_Generic</code> و threads و atomics (اختيارية).</li><li><b>C17:</b> إصدار تصحيحي بلا ميزات جديدة، وهو الأساس المستقر للتدريس.</li><li><b>C23:</b> الكلمات <code>true</code> و <code>false</code> و <code>nullptr</code> و <code>constexpr</code> للثوابت، والمعرّف <code>#embed</code>، و <code>typeof</code>، وأرقام ثنائية <code>0b1010</code> وفواصل أرقام <code>1'000'000</code>.</li></ul>@@0@@
<h2>المعيار مقابل المترجم</h2><p><code>__attribute__</code> و <code>typeof</code> (قبل C23) و <code>#pragma once</code> ميزات خاصة بمترجمات مثل GCC أو Clang. استخدم <code>-std=c17 -pedantic</code> لتكتشف الاعتماد عليها.</p>@@1@@`,
code:[String.raw`#include <assert.h>
_Static_assert(sizeof(int) >= 4, "int must be at least 32 bits");

#define TYPE_NAME(x) _Generic((x), int: "int", double: "double", default: "other")
// TYPE_NAME(3) -> "int"`,String.raw`gcc -std=c17 -pedantic -Wall -Wextra main.c -o main
gcc -std=c2x main.c -o main    # try C23 features (compiler dependent)`],
mistakes:["افتراض أن ميزات GCC متاحة في كل مترجم.","استخدام C23 دون التحقق من دعم المترجم."],
best:["حدد -std صراحة في كل مشروع.","وثّق أي اعتماد على ميزة خاصة بمترجم."],
quiz:[{q:"أي معيار يُعد الأساس المستقر في هذا المنهج؟",o:["C17","C23","C89"],a:0,why:"C17 إصدار تصحيحي مستقر لـ C11."},{t:1,q:"_Static_assert تفحص شرطًا وقت الترجمة.",a:1,why:"وتوقف الترجمة برسالة إذا فشل."},{q:"أي مما يلي ميزة C23؟",o:["nullptr","_Generic","long long"],a:0,why:"_Generic من C11 و long long من C99."}],
summary:"C17 أساس مستقر، و C23 يضيف nullptr وconstexpr وغيرهما. حدّد -std وميّز المعيار عن إضافات المترجم.",next:"Variadic Functions and stdarg."},
{id:"variadic",stage:10,title:"Variadic Functions and stdarg",min:35,
intro:"printf دالة بعدد وسائط متغير. نتعلم كيف تُكتب مثلها بـ stdarg وما مخاطرها.",
obj:["استخدام va_list وva_start وva_arg وva_end","فهم default argument promotions","تجنب أخطاء عدم تطابق الأنواع"],
body:`<h2>الآلية</h2><p>الوسائط الإضافية تُمرَّر على الـ stack أو في سجلات دون معلومات نوع. الدالة هي المسؤولة عن معرفة عددها وأنواعها (مثل format string أو عدّاد). و <b>default promotions</b> تحوّل <code>char</code> و <code>short</code> إلى <code>int</code> و <code>float</code> إلى <code>double</code>، لذلك نقرأ <code>va_arg(ap, int)</code> وليس char.</p>@@0@@
<h2>المخاطر</h2><p>قراءة نوع مختلف عما مُرِّر هو undefined behavior، ولا يوجد فحص من المترجم إلا مع سمة <code>format</code> في GCC. ومرر دائمًا عدّادًا أو قيمة حارسة (sentinel).</p>@@1@@`,
code:[String.raw`#include <stdarg.h>

int sum(int count, ...) {
    va_list ap;
    va_start(ap, count);
    int total = 0;
    for (int i = 0; i < count; i++) total += va_arg(ap, int);
    va_end(ap);
    return total;
}
// sum(3, 10, 20, 30) == 60`,String.raw`#include <stdarg.h>
#include <stdio.h>

void logf(const char *fmt, ...) {
    va_list ap;
    va_start(ap, fmt);
    fputs("[LOG] ", stderr);
    vfprintf(stderr, fmt, ap);   // forwards the argument list
    va_end(ap);
}`],
mistakes:["قراءة وسائط أكثر مما مُرِّر.","استخدام va_arg(ap, float) (الصحيح double).","نسيان va_end."],
best:["استخدم vprintf وأخواتها لتمرير va_list.","وثّق نوع وعدد الوسائط المتوقعة."],
quiz:[{q:"أي نوع نقرأه عند تمرير float في دالة variadic؟",o:["double","float","int"],a:0,why:"default promotion تحوّل float إلى double."},{t:1,q:"المترجم يفحص أنواع الوسائط المتغيرة تلقائيًا.",a:0,why:"خطأ، لا يوجد فحص قياسي لها."},{q:"أي دالة تمرر va_list إلى printf؟",o:["vprintf","sprintf","puts"],a:0,why:"vprintf تأخذ va_list."}],
summary:"stdarg يعطيك وسائط بلا فحص أنواع. اعرف العدد والنوع بنفسك، واستخدم vprintf للتمرير.",next:"setjmp and longjmp."},
{id:"hash-table",stage:8,title:"Hash Tables",min:45,
intro:"جدول التجزئة يخزن أزواج مفتاح وقيمة ويصل إليها في وقت ثابت تقريبًا، وهو تطبيق شامل للـ struct والمؤشرات والذاكرة.",
obj:["فهم دالة التجزئة والتصادمات","بناء جدول بطريقة chaining","إدارة ذاكرة المفاتيح والقيم"],
body:`<h2>الفكرة</h2><pre class="code dg">hash("ali") % 8 = 3
buckets: [0] [1] [2] [3]→(ali,20)→(sara,22) [4] ...
(collision: two keys in the same bucket, linked in a list)</pre>
<p>دالة التجزئة تحوّل المفتاح إلى رقم ثم نأخذ باقي القسمة على عدد الـ buckets. التصادم حتمي، ونعالجه بقائمة مرتبطة في كل bucket (chaining). وعندما يزيد عدد العناصر عن عدد الـ buckets بكثير ننفذ rehash إلى حجم أكبر.</p>@@0@@
<h2>الإدراج والبحث</h2>@@1@@
<h2>الذاكرة</h2><p>حدّد من يملك المفتاح: هل ننسخه بـ <code>strdup</code> أم نحتفظ بمؤشر المستدعي؟ والنسخ أسلم. وعند الحذف حرّر المفتاح والعقدة معًا.</p>`,
code:[String.raw`typedef struct Entry { char *key; int val; struct Entry *next; } Entry;
#define NB 64
static Entry *tab[NB];

static unsigned hash(const char *s) {          // djb2
    unsigned h = 5381;
    while (*s) h = h * 33 + (unsigned char)*s++;
    return h;
}`,String.raw`Entry *find(const char *k) {
    for (Entry *e = tab[hash(k) % NB]; e; e = e->next)
        if (strcmp(e->key, k) == 0) return e;
    return NULL;
}
int put(const char *k, int v) {
    Entry *e = find(k);
    if (e) { e->val = v; return 0; }
    e = malloc(sizeof *e);
    if (!e) return -1;
    e->key = strdup(k);                 // POSIX; or malloc + strcpy
    if (!e->key) { free(e); return -1; }
    unsigned i = hash(k) % NB;
    e->val = v; e->next = tab[i]; tab[i] = e;
    return 0;
}`],
mistakes:["نسيان نسخ المفتاح فيتغير بعد تعديل الأصل.","استخدام دالة تجزئة سيئة تجمع المفاتيح في bucket واحد."],
best:["اختبر حالات التصادم والمفتاح المكرر.","حرّر كل المفاتيح والعقد عند الحذف."],
quiz:[{q:"ما التصادم في جدول التجزئة؟",o:["مفتاحان في نفس الـ bucket","فشل malloc","مفتاح فارغ"],a:0,why:"ويُعالج بـ chaining أو open addressing."},{t:1,q:"متوسط زمن البحث في جدول تجزئة جيد يقارب ثابتًا.",a:1,why:"O(1) في المتوسط مع توزيع جيد."},{q:"لماذا ننسخ المفتاح بـ strdup؟",o:["لنملكه ولا يتغير بتغير الأصل","لتسريع البحث","إلزامي"],a:0,why:"يحدد ownership بوضوح."}],
summary:"التجزئة + chaining تعطي بحثًا سريعًا. حدّد ownership للمفاتيح وحرّر كل شيء.",next:"File Handling."},
{id:"setjmp",stage:10,title:"setjmp and longjmp",min:35,
intro:"setjmp وlongjmp تسمحان بالقفز غير المحلي (non-local jump) من عمق استدعاءات إلى نقطة محفوظة، وهي أقرب شيء في C إلى معالجة الاستثناءات.",
obj:["فهم كيف تحفظ setjmp حالة التنفيذ","استخدام longjmp للخروج من استدعاءات متداخلة","معرفة قيودها الخطيرة"],
body:`<h2>الآلية</h2><p><code>setjmp(env)</code> تحفظ سياق التنفيذ (سجلات وعنوان الـ stack) في <code>jmp_buf</code> وتُرجع 0 في المرة الأولى. عند استدعاء <code>longjmp(env, v)</code> يعود التنفيذ إلى نفس نقطة setjmp فتُرجع القيمة <code>v</code> (غير صفرية).</p>@@0@@
<pre class="code dg">setjmp() → 0 ──▶ call a() ──▶ call b() ──▶ longjmp(env,1)
   ▲                                          │
   └────── returns 1 ◀────────────────────────┘</pre>
<h2>القيود</h2><ul><li>الدالة التي استدعت setjmp يجب أن تكون ما تزال نشطة، وإلا سلوك غير معرّف.</li><li>المتغيرات المحلية المعدّلة بعد setjmp قيمتها غير محددة ما لم تكن <code>volatile</code>.</li><li>لا تُنفَّذ destructors أو تحرير تلقائي: قد تسرّب ذاكرة تم حجزها بين النقطتين.</li></ul>@@1@@
<h2>تطبيقات عملية</h2><p>الخروج من تحليل متداخل عند خطأ، وتنفيذ مفسرات، وبعض المكتبات التي تحاكي الاستثناءات.</p>`,
code:[String.raw`#include <setjmp.h>
static jmp_buf env;

static void fail(void) { longjmp(env, 1); }

int main(void) {
    if (setjmp(env) == 0) {
        puts("working...");
        fail();                 // jump back
    } else {
        puts("recovered from error");
    }
    return 0;
}`,String.raw`volatile int stage = 0;      // volatile: safe to read after longjmp
if (setjmp(env) == 0) { stage = 1; fail(); }
printf("stage=%d\n", stage);`],
mistakes:["استدعاء longjmp بعد عودة الدالة التي استدعت setjmp.","تسريب ذاكرة تم حجزها قبل القفز."],
best:["استخدمها بحذر شديد وفي حالات الأخطاء الحرجة فقط.","فضّل رموز الإرجاع للأخطاء العادية."],
quiz:[{q:"ماذا ترجع setjmp عند أول استدعاء؟",o:["0","1","-1"],a:0,why:"وغير الصفر يعني عودة عبر longjmp."},{t:1,q:"longjmp تحرر الذاكرة المحجوزة بين النقطتين تلقائيًا.",a:0,why:"خطأ، لا يوجد تنظيف تلقائي."},{q:"لماذا نستخدم volatile مع متغير يُعدَّل بعد setjmp؟",o:["قيمته قد تكون غير محددة بعد longjmp","لتسريعه","لحمايته"],a:0,why:"قد يكون محفوظًا في سجل لم يُستعد."}],
summary:"setjmp/longjmp قفز غير محلي بلا تنظيف تلقائي. استخدمها بحذر ومع volatile.",next:"Signals."},
{id:"signals",stage:10,title:"Signals",min:35,
intro:"الإشارات (signals) رسائل يرسلها نظام التشغيل للبرنامج مثل Ctrl+C أو خطأ في الذاكرة. معالجتها تتطلب قواعد صارمة.",
obj:["تسجيل signal handler","فهم قيود الكود داخل handler","استخدام sig_atomic_t"],
body:`<h2>أشهر الإشارات</h2><ul><li><code>SIGINT</code>: مقاطعة من لوحة المفاتيح (Ctrl+C).</li><li><code>SIGTERM</code>: طلب إنهاء.</li><li><code>SIGSEGV</code>: وصول غير صالح للذاكرة.</li><li><code>SIGFPE</code>: خطأ حسابي مثل القسمة على صفر.</li></ul>@@0@@
<h2>قاعدة ذهبية</h2><p>الـ handler قد يقاطع البرنامج في أي لحظة، لذلك مسموح فيه فقط عدد محدود من الدوال (async-signal-safe) مثل <code>write</code>، ولا يجوز <code>printf</code> أو <code>malloc</code>. والطريقة الآمنة: handler يضبط علمًا من نوع <code>volatile sig_atomic_t</code> ثم تفحصه الحلقة الرئيسية.</p>@@1@@
<div class="note">السلوك التفصيلي لـ signal() يختلف بين الأنظمة؛ على POSIX يُفضَّل <code>sigaction</code>. والإشارات جزء من المعيار بشكل محدود، والباقي خاص بنظام التشغيل.</div>`,
code:[String.raw`#include <signal.h>
static volatile sig_atomic_t stop = 0;

static void on_int(int sig) { (void)sig; stop = 1; }   // only set a flag

int main(void) {
    signal(SIGINT, on_int);
    while (!stop) { /* do work */ }
    puts("clean shutdown");
    return 0;
}`,String.raw`#include <unistd.h>   // POSIX
static void handler(int s) {
    (void)s;
    const char msg[] = "caught\n";
    write(STDERR_FILENO, msg, sizeof msg - 1);   // async-signal-safe
}`],
mistakes:["استخدام printf أو malloc داخل handler.","افتراض أن SIGSEGV يمكن إصلاحها بالعودة."],
best:["اجعل الـ handler أقصر ما يمكن.","استخدم sigaction على أنظمة POSIX."],
quiz:[{q:"أي نوع آمن لعلم يُعدَّل داخل handler؟",o:["volatile sig_atomic_t","int عادي","char *"],a:0,why:"يضمن كتابة ذرية دون تحسين خاطئ."},{t:1,q:"استخدام printf داخل signal handler غير آمن.",a:1,why:"لأنها ليست async-signal-safe."},{q:"أي إشارة ترسل عند Ctrl+C؟",o:["SIGINT","SIGSEGV","SIGFPE"],a:0,why:"SIGINT = interrupt."}],
summary:"اجعل الـ handler يضبط علمًا فقط، واستخدم volatile sig_atomic_t، ولا تستدعِ دوالًا غير آمنة.",next:"Strict Aliasing and Undefined Behavior."},
{id:"strict-aliasing",stage:10,title:"Strict Aliasing and Undefined Behavior",min:45,
intro:"المترجم الحديث يفترض أن برنامجك لا يخالف قواعد اللغة، ويستغل هذا الافتراض في التحسين. فهم الـ aliasing وUB يفسر أخطاء تظهر فقط عند -O2.",
obj:["فهم قاعدة strict aliasing","التمييز بين UB وunspecified وimplementation-defined","إعادة تفسير البيانات بطريقة قانونية"],
body:`<h2>ثلاثة أنواع من السلوك</h2><ul><li><b>Undefined behavior:</b> المعيار لا يفرض أي نتيجة (كل شيء ممكن).</li><li><b>Unspecified:</b> عدة نتائج مقبولة دون توثيق (مثل ترتيب تقييم الوسائط).</li><li><b>Implementation-defined:</b> المترجم يوثّق سلوكه (مثل حجم int).</li></ul>
<h2>Strict aliasing</h2><p>الكتابة عبر مؤشر من نوع والقراءة عبر مؤشر من نوع غير متوافق لنفس الذاكرة (مثل <code>float*</code> و <code>int*</code>) تخالف effective type، فقد يعيد المترجم ترتيب العمليات ويعطي نتيجة خاطئة. الاستثناء هو الوصول عبر <code>char *</code> / <code>unsigned char *</code>.</p>@@0@@
<h2>الطريقة القانونية</h2><p>لإعادة تفسير bits استخدم <code>memcpy</code> (المترجم يحسّنها غالبًا إلى تعليمة واحدة) أو <code>union</code> (مسموح في C لقراءة العضو الآخر).</p>@@1@@
<h2>لماذا يهم؟</h2><p>كود يعمل بـ -O0 ويفشل بـ -O2 غالبًا علامة UB. استخدم <code>-fsanitize=undefined</code> ولا تعتمد على أن "الجهاز عندي يعمل".</p>`,
code:[String.raw`float f = 1.0f;
unsigned u = *(unsigned *)&f;      // violates strict aliasing: UB`,String.raw`#include <string.h>
#include <stdint.h>

uint32_t float_bits(float f) {
    uint32_t u;
    memcpy(&u, &f, sizeof u);      // well-defined and optimized well
    return u;
}`],
mistakes:["Cast المؤشرات بين أنواع غير متوافقة ثم القراءة.","افتراض أن الكود الذي يعمل بدون تحسين صحيح."],
best:["استخدم memcpy لإعادة التفسير.","شغّل الاختبارات بـ -O2 مع UBSan."],
quiz:[{q:"أي طريقة آمنة لقراءة bits عدد حقيقي؟",o:["memcpy","*(unsigned *)&f","cast مباشر"],a:0,why:"تتفادى مخالفة strict aliasing."},{t:1,q:"الوصول عبر unsigned char * مسموح لأي كائن.",a:1,why:"هذا استثناء في قاعدة aliasing."},{q:"ما الفرق بين UB وimplementation-defined؟",o:["الثاني يوثّقه المترجم","لا فرق","الأول موثّق"],a:0,why:"UB لا يضمن أي نتيجة."}],
summary:"المترجم يفترض خلو الكود من UB. أعد التفسير بـ memcpy، وافحص بـ UBSan و-O2.",next:"Threads and the C Memory Model."},
{id:"cmake",stage:11,title:"CMake Fundamentals",min:35,
intro:"CMake مولّد بناء متعدد المنصات: يكتب لك Makefile أو مشروع Ninja أو Visual Studio من وصف واحد.",
obj:["كتابة CMakeLists.txt بسيط","تحديد معيار C وتفعيل التحذيرات","فهم الـ out-of-source build"],
body:`<h2>لماذا CMake؟</h2><p>Make يرتبط بأوامر shell الخاصة بنظامك، بينما CMake يصف المشروع بشكل مجرد (targets و sources و properties) ويولّد ملفات البناء المناسبة لنظامك.</p>@@0@@
<h2>خطوات البناء</h2><p>نبني خارج مجلد المصدر (out-of-source) فيبقى المصدر نظيفًا: <code>cmake -S . -B build</code> ثم <code>cmake --build build</code>.</p>@@1@@
<h2>مكتبات واختبارات</h2><p>تنشئ مكتبة بـ <code>add_library</code> وتربطها بـ <code>target_link_libraries</code>، وتفعّل الاختبارات بـ <code>enable_testing()</code> و <code>add_test</code> ثم <code>ctest</code>.</p>`,
code:[String.raw`cmake_minimum_required(VERSION 3.16)
project(demo C)

set(CMAKE_C_STANDARD 17)
set(CMAKE_C_STANDARD_REQUIRED ON)

add_library(util src/util.c)
target_include_directories(util PUBLIC include)

add_executable(app src/main.c)
target_link_libraries(app PRIVATE util)
target_compile_options(app PRIVATE -Wall -Wextra)

enable_testing()
add_test(NAME smoke COMMAND app)`,String.raw`cmake -S . -B build -DCMAKE_BUILD_TYPE=Debug
cmake --build build
ctest --test-dir build`],
mistakes:["البناء داخل مجلد المصدر.","نسيان تحديد CMAKE_C_STANDARD."],
best:["استخدم target_* بدل المتغيرات العامة.","احتفظ بمجلد build خارج Git."],
quiz:[{q:"ما أمر البناء بعد التوليد؟",o:["cmake --build build","make cmake","gcc build"],a:0,why:"يعمل مع أي مولّد."},{t:1,q:"CMake يولّد ملفات بناء بدل أن يترجم الكود بنفسه.",a:1,why:"ثم تنفذ الأداة الناتجة الترجمة."},{q:"ما فائدة target_link_libraries؟",o:["ربط الأهداف ببعضها","إنشاء ملف رأسي","حذف مكتبة"],a:0,why:"وتنقل شروط التضمين تلقائيًا."}],
summary:"CMake يصف الأهداف ويولّد البناء لأي منصة. ابنِ خارج المصدر واستخدم target_*.",next:"Introduction to Embedded C."},
{id:"embedded-c",stage:11,title:"Introduction to Embedded C",min:40,
intro:"في الأنظمة المدمجة تتعامل مع ذاكرة صغيرة وعتاد مباشر. C هي اللغة الأساسية هناك لأنها تعطيك هذا التحكم.",
obj:["فهم الفرق بين hosted وfreestanding","التعامل مع registers بمؤشرات volatile","استخدام أنواع ثابتة الحجم"],
body:`<h2>بيئة مختلفة</h2><p>غالبًا لا يوجد نظام تشغيل ولا heap كبير. الذاكرة بالكيلوبايت، والـ stack محدود، وتجنّب <code>malloc</code> شائع. المعيار يسمي هذه البيئة <b>freestanding</b>.</p>
<h2>التحكم في العتاد</h2><p>مسجلات العتاد (registers) تُوصَل بعناوين ثابتة، فنصل إليها بمؤشر <code>volatile</code> حتى لا يحذف المترجم قراءة أو كتابة تبدو زائدة. ونستخدم bit masks لضبط البتات.</p>@@0@@
<h2>مقاطعات وقيود</h2><p>دالة الـ interrupt service routine تكون قصيرة وتضبط أعلامًا فقط، وكل متغير مشترك معها <code>volatile</code>. وتُفضَّل أنواع <code>uint8_t</code> و <code>uint32_t</code> لأن حجم int يختلف بين الأجهزة.</p>@@1@@
<div class="note">أسماء العناوين والـ headers هنا توضيحية. في مشروع حقيقي تأتي من ملف الـ datasheet أو الـ SDK الخاص بالمعالج.</div>`,
code:[String.raw`#include <stdint.h>
#define GPIO_OUT (*(volatile uint32_t *)0x40020014u)   // example address
#define LED_BIT  (1u << 5)

void led_on(void)  { GPIO_OUT |=  LED_BIT; }
void led_off(void) { GPIO_OUT &= ~LED_BIT; }`,String.raw`static volatile uint8_t tick_flag = 0;

void timer_isr(void) { tick_flag = 1; }     // keep ISRs tiny

int main(void) {
    for (;;) {
        if (tick_flag) { tick_flag = 0; /* handle tick */ }
    }
}`],
mistakes:["نسيان volatile على المسجلات.","استخدام malloc أو printf داخل ISR."],
best:["استخدم أنواعًا ثابتة الحجم.","اجعل ISR قصيرة وعدّل متغيرات volatile فقط."],
quiz:[{q:"لماذا نستخدم volatile مع مسجلات العتاد؟",o:["لمنع حذف القراءة والكتابة","لتسريع الكود","لتوفير الذاكرة"],a:0,why:"القيمة قد تتغير خارج البرنامج."},{t:1,q:"استخدام malloc شائع جدًا داخل مقاطعات الأنظمة المدمجة.",a:0,why:"خطأ، يُتجنب لعدم أمانه وزمنه غير المحدد."},{q:"أي نوع يضمن حجمًا ثابتًا؟",o:["uint32_t","int","long"],a:0,why:"من stdint.h."}],
summary:"المدمجة: ذاكرة صغيرة، registers بمؤشرات volatile، ISR قصيرة، وأنواع ثابتة الحجم.",next:"Unit Testing and TDD."},
{id:"vla",stage:5,title:"Variable Length Arrays",min:30,
intro:"VLA مصفوفة يُحدَّد حجمها وقت التشغيل على الـ stack. تبدو مريحة لكنها مثيرة للجدل وتحمل مخاطر.",
obj:["تعريف VLA واستخدامها","معرفة حدودها ومخاطرها","اختيار البديل المناسب"],
body:`<h2>الصياغة</h2><p>منذ C99 يمكن كتابة <code>int a[n]</code> حيث <code>n</code> متغير. الذاكرة تُحجَز على الـ stack وتُحرَّر عند خروج الكتلة. وفي C11 صار دعمها <b>اختياريًا</b> (ماكرو <code>__STDC_NO_VLA__</code>)، وفي C23 أُبقي على VLA types.</p>@@0@@
<h2>المخاطر</h2><ul><li>حجم كبير أو غير مفحوص يسبب stack overflow بلا إمكانية فحص الفشل.</li><li>لا يمكن تهيئتها بقائمة تهيئة.</li><li>مصدر ثغرات أمان إذا كان الحجم من مدخل المستخدم.</li></ul>
<h2>البدائل</h2><p>للأحجام الكبيرة أو غير الموثوقة استخدم <code>malloc</code> مع فحص النتيجة. وللأحجام الصغيرة المعروفة استخدم مصفوفة ثابتة. وVLA مفيدة في تعريف وسائط الدوال: <code>void f(int n, int m[n][n])</code>.</p>@@1@@`,
code:[String.raw`void print_squares(int n) {
    int sq[n];                       // VLA: size known at run time
    for (int i = 0; i < n; i++) sq[i] = i * i;
    for (int i = 0; i < n; i++) printf("%d ", sq[i]);
}`,String.raw`int *make_array(size_t n) {
    if (n == 0 || n > 1000000) return NULL;     // validate first
    return malloc(n * sizeof(int));              // heap: failure is checkable
}`],
mistakes:["استخدام VLA بحجم قادم من مدخل المستخدم.","افتراض أن كل المترجمات تدعمها."],
best:["افحص الحجم قبل أي استخدام.","فضّل malloc عند عدم ضمان الحجم."],
quiz:[{q:"أين تُحجَز VLA؟",o:["Stack","Heap","Data"],a:0,why:"ولذلك الحجم الكبير خطر."},{t:1,q:"دعم VLA اختياري منذ C11.",a:1,why:"ويمكن التحقق عبر __STDC_NO_VLA__."},{q:"أفضل بديل عند حجم غير موثوق؟",o:["malloc مع فحص","VLA أكبر","مصفوفة global"],a:0,why:"لأن الفشل يمكن اكتشافه."}],
summary:"VLA على الـ stack: مناسبة للأحجام الصغيرة الموثوقة فقط، ومخاطرتها كبيرة، وmalloc بديل أسلم.",next:"Pointer Fundamentals."},
{id:"threads",stage:10,title:"Threads and the C Memory Model",min:45,
intro:"البرنامج متعدد الخيوط (multithreaded) يشغّل عدة مسارات تنفيذ على نفس الذاكرة. القوة هنا تأتي مع أخطر أنواع الأخطاء: الـ data races.",
obj:["إنشاء threads وانتظارها","فهم data race ولماذا هي undefined behavior","حماية البيانات المشتركة بـ mutex"],
body:`<h2>ما هو الـ thread؟</h2><p>كل thread له stack خاص به، لكن الـ heap والمتغيرات العامة مشتركة. المعيار C11 عرّف <code>&lt;threads.h&gt;</code> كميزة <b>اختيارية</b> (<code>__STDC_NO_THREADS__</code>)، وعمليًا يُستخدم <b>POSIX threads</b> (<code>pthread</code>) على Linux وmacOS، وهي ليست جزءًا من ISO C.</p>@@0@@
<h2>Data Race</h2><p>تحدث عندما يصل threadان إلى نفس الذاكرة، أحدهما يكتب، دون تزامن. في المعيار هذا <b>undefined behavior</b>، فالعملية <code>counter++</code> ليست ذرية: هي قراءة ثم زيادة ثم كتابة، وقد تتداخل بين thread وآخر فتضيع زيادات.</p>
<pre class="code dg">T1: read 5 → add → write 6
T2: read 5 → add → write 6     ← one increment lost (expected 7)</pre>
<h2>Mutex</h2><p>القفل يسمح لـ thread واحد فقط بدخول المقطع الحرج (critical section). اجعله صغيرًا، وحرّره دائمًا على كل المسارات.</p>@@1@@
<div class="note">الأخطاء المتزامنة قد لا تظهر في كل تشغيل. استخدم ThreadSanitizer (<code>-fsanitize=thread</code>) لكشفها.</div>`,
code:[String.raw`#include <pthread.h>
#include <stdio.h>

static int counter = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

static void *worker(void *arg) {
    (void)arg;
    for (int i = 0; i < 100000; i++) {
        pthread_mutex_lock(&lock);
        counter++;                      // critical section
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}`,String.raw`int main(void) {
    pthread_t t1, t2;
    pthread_create(&t1, NULL, worker, NULL);
    pthread_create(&t2, NULL, worker, NULL);
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);
    printf("counter = %d\n", counter);   // 200000 with the mutex
    return 0;
}
// gcc -pthread -fsanitize=thread main.c`],
mistakes:["تعديل متغير مشترك بلا قفل.","نسيان unlock على مسار خروج مبكر.","تمرير عنوان متغير محلي لـ thread قد ينتهي قبله."],
best:["قلل الحالة المشتركة قدر الإمكان.","اختبر بـ ThreadSanitizer."],
quiz:[{q:"ما الـ data race؟",o:["وصول متزامن غير محمي لنفس الذاكرة مع وجود كتابة","فشل malloc","تأخر thread"],a:0,why:"وهي undefined behavior في C."},{t:1,q:"pthread جزء من معيار ISO C.",a:0,why:"خطأ، هي POSIX. و<threads.h> اختيارية في C11."},{q:"ما فائدة mutex؟",o:["السماح لـ thread واحد في المقطع الحرج","تسريع الذاكرة","منع free"],a:0,why:"لحماية البيانات المشتركة."}],
summary:"الـ threads تتشارك heap وglobals. حمِ البيانات المشتركة بـ mutex، واكشف الأخطاء بـ ThreadSanitizer.",next:"Atomic Operations."},
{id:"atomics",stage:10,title:"Atomic Operations",min:40,
intro:"العمليات الذرية (atomic) تتيح تعديل متغير مشترك دون قفل، مع ضمانات عن ترتيب ظهور التعديلات بين الـ threads.",
obj:["استخدام _Atomic وstdatomic.h","فهم memory orders الأساسية","معرفة متى تكفي الذرية ومتى نحتاج mutex"],
body:`<h2>الفكرة</h2><p>C11 أضاف <code>&lt;stdatomic.h&gt;</code> (ميزة اختيارية، <code>__STDC_NO_ATOMICS__</code>). العملية على <code>atomic_int</code> مثل <code>atomic_fetch_add</code> تتم كوحدة واحدة لا تتداخل مع غيرها، فلا يحدث data race على هذا المتغير.</p>@@0@@
<h2>Memory Order</h2><ul><li><code>memory_order_relaxed</code>: ذرية فقط بلا ترتيب لبقية الذاكرة (مناسبة للعدّادات).</li><li><code>memory_order_release</code> / <code>acquire</code>: الكتابة release تجعل كل ما سبقها مرئيًا لمن يقرأ القيمة نفسها بـ acquire.</li><li><code>memory_order_seq_cst</code>: الافتراضي، وهو الأقوى والأبسط للفهم.</li></ul>@@1@@
<h2>متى نستخدمها؟</h2><p>للأعلام والعدّادات البسيطة. أما حماية بنية بيانات مركبة (قائمة، struct) فتحتاج mutex أو تصميمًا متقدمًا بلا قفل (lock-free) صعب وكثير الأخطاء.</p>
<div class="note">ابدأ دائمًا بـ seq_cst ولا تنتقل لرتب أضعف إلا بعد قياس حاجتك وفهمك الكامل.</div>`,
code:[String.raw`#include <stdatomic.h>

static atomic_int hits = 0;

void on_request(void) {
    atomic_fetch_add_explicit(&hits, 1, memory_order_relaxed);
}
int read_hits(void) { return atomic_load(&hits); }`,String.raw`static int data;
static atomic_int ready = 0;

void producer(void) {
    data = 42;                                                   // plain write
    atomic_store_explicit(&ready, 1, memory_order_release);      // publish
}
int consumer(void) {
    while (!atomic_load_explicit(&ready, memory_order_acquire)) ;
    return data;                                                 // sees 42
}`],
mistakes:["استخدام int عادي كعلم بين threads.","اختيار relaxed دون فهم أثره على الترتيب."],
best:["ابدأ بـ seq_cst.","استخدم mutex عندما تحمي بيانات مركبة."],
quiz:[{q:"ما الرتبة الافتراضية للعمليات الذرية؟",o:["seq_cst","relaxed","acquire"],a:0,why:"الأقوى والأبسط للتفكير."},{t:1,q:"atomic_fetch_add لا يسبب data race على المتغير نفسه.",a:1,why:"العملية ذرية."},{q:"ماذا يضمن release/acquire؟",o:["ظهور ما سبق الكتابة لمن يقرأ بعدها","تسريع الكود","منع التبديل"],a:0,why:"يبني علاقة happens-before."}],
summary:"الذرية تعالج المتغيرات البسيطة دون قفل. ابدأ بـ seq_cst، وللبنى المركبة استخدم mutex.",next:"Debugging and Professional Tools."},
{id:"unit-testing",stage:11,title:"Unit Testing and TDD",min:40,
intro:"الاختبار الآلي يحوّل الثقة بالكود من إحساس إلى دليل. نتعلم كتابة اختبارات وحدة صغيرة وأساس منهج TDD.",
obj:["كتابة اختبارات وحدة دون مكتبة خارجية","فهم دورة Red-Green-Refactor","تصميم كود قابل للاختبار"],
body:`<h2>ما هو اختبار الوحدة؟</h2><p>اختبار صغير يتحقق من سلوك دالة واحدة بمدخلات معروفة ونتيجة متوقعة، ويعمل بسرعة ودون الاعتماد على ملفات أو شبكة. الاختبار الجيد <b>مستقل</b> و<b>قابل للتكرار</b> ويفشل برسالة تقول أين المشكلة.</p>@@0@@
<h2>TDD: Red → Green → Refactor</h2><ol><li><b>Red:</b> اكتب اختبارًا يفشل لأن الميزة غير موجودة.</li><li><b>Green:</b> اكتب أقل كود يجعله ينجح.</li><li><b>Refactor:</b> حسّن الكود وأبقِ الاختبارات خضراء.</li></ol>
<h2>ماذا نختبر؟</h2><ul><li>الحالات العادية، والحالات الحدية (صفر، فارغ، أكبر قيمة).</li><li>الأخطاء: مدخل غير صالح يجب أن يُرفض.</li><li>كل خطأ يُكتشف يتحول إلى اختبار يمنع رجوعه (regression test).</li></ul>
<h2>كود قابل للاختبار</h2><p>افصل المنطق عن الإدخال والإخراج: دالة تحسب وتُرجع نتيجة أسهل من دالة تقرأ من <code>stdin</code> وتطبع. ومرّر الاعتماديات (مثل مؤشر دالة) بدل الاعتماد على global.</p>@@1@@`,
code:[String.raw`#include <stdio.h>

static int tests = 0, failed = 0;
#define CHECK(cond) do { tests++; if (!(cond)) { failed++; \
    fprintf(stderr, "FAIL %s:%d: %s\n", __FILE__, __LINE__, #cond); } } while (0)

int clamp(int v, int lo, int hi) { return v < lo ? lo : v > hi ? hi : v; }

int main(void) {
    CHECK(clamp(5, 0, 10) == 5);
    CHECK(clamp(-1, 0, 10) == 0);     // boundary
    CHECK(clamp(10, 0, 10) == 10);    // boundary
    CHECK(clamp(99, 0, 10) == 10);
    printf("%d tests, %d failed\n", tests, failed);
    return failed != 0;               // non-zero exit fails CI
}`,String.raw`/* testable: pure logic, no I/O */
int average(const int *a, size_t n, double *out) {
    if (!a || n == 0 || !out) return -1;      // invalid input rejected
    long sum = 0;
    for (size_t i = 0; i < n; i++) sum += a[i];
    *out = (double)sum / (double)n;
    return 0;
}`],
mistakes:["اختبار يعتمد على ترتيب تنفيذ اختبار آخر.","اختبار الحالة الطبيعية فقط.","وضع المنطق داخل main فلا يمكن اختباره."],
best:["اجعل رمز الخروج غير صفري عند الفشل ليعمل مع CI.","شغّل الاختبارات مع sanitizers."],
quiz:[{q:"ما ترتيب دورة TDD؟",o:["Red ثم Green ثم Refactor","Green ثم Red","Refactor ثم Red"],a:0,why:"اختبار يفشل، ثم نجاح، ثم تحسين."},{t:1,q:"الحالات الحدية جزء أساسي من الاختبار الجيد.",a:1,why:"لأن معظم الأخطاء تظهر عند الحدود."},{q:"لماذا نفصل المنطق عن الإدخال والإخراج؟",o:["ليسهل اختباره","لتصغير الملف","إلزامي"],a:0,why:"الدوال النقية تُختبر بمدخلات ثابتة."}],
summary:"الاختبار الآلي دليل على صحة الكود. اكتب اختبارات صغيرة، وغطِّ الحدود والأخطاء، وصمّم كودًا قابلًا للاختبار.",next:"Performance and Optimization."},
{id:"performance",stage:11,title:"Performance and Optimization",min:45,
intro:"التحسين الجيد يبدأ بالقياس لا بالتخمين. نتعلم كيف نجد موضع البطء وأي التحسينات تستحق العناء.",
obj:["قياس الأداء بـ profiler","فهم دور الـ cache وطبقات الذاكرة","استخدام أعلام التحسين بوعي"],
body:`<h2>قاعدة أولى: قِس قبل أن تحسّن</h2><p>معظم وقت البرنامج يُصرف في جزء صغير من الكود. استخدم أدوات مثل <code>perf</code> أو <code>gprof</code> أو <code>valgrind --tool=callgrind</code> لإيجاد هذا الجزء، ثم حسّنه وأعد القياس.</p>
<h2>الخوارزمية أولًا</h2><p>تحويل O(n²) إلى O(n log n) يتفوق على أي تحسين دقيق. بعدها تأتي تفاصيل الجهاز.</p>
<h2>الـ Cache وتخطيط الذاكرة</h2><p>الوصول إلى RAM أبطأ من الـ cache بعشرات المرات. القراءة المتتابعة (stride 1) مفيدة لأن الـ cache يجلب سطرًا كاملًا (عادة 64 byte). لذلك نمرّ على المصفوفة 2D صفًا بصف، ونفضّل مصفوفة من structs متجاورة على قوائم مرتبطة متفرقة.</p>@@0@@
<pre class="code dg">CPU ── L1 (~ns) ── L2 ── L3 ── RAM (~100 ns) ── Disk
fast / small  ───────────────────▶  slow / large</pre>
<h2>أعلام المترجم</h2><p><code>-O0</code> بلا تحسين (للتصحيح)، <code>-O2</code> الخيار المعتاد، <code>-O3</code> قد يزيد الحجم. لا تضع <code>-ffast-math</code> إلا لو قبلت اختلاف نتائج الأعداد الحقيقية. ولا تقارن الأداء بدون <code>-O2</code>.</p>@@1@@
<div class="note">التحسين المبكر مصدر تعقيد. كود واضح وصحيح أولًا، ثم حسّن ما أثبت القياس أنه عنق الزجاجة.</div>`,
code:[String.raw`#define N 2048
static int m[N][N];

long sum_rows(void) {           // cache friendly: row-major order
    long s = 0;
    for (int r = 0; r < N; r++)
        for (int c = 0; c < N; c++) s += m[r][c];
    return s;
}
long sum_cols(void) {           // usually several times slower
    long s = 0;
    for (int c = 0; c < N; c++)
        for (int r = 0; r < N; r++) s += m[r][c];
    return s;
}`,String.raw`gcc -O2 -g main.c -o app
perf record ./app && perf report        # Linux profiler
# portable timing inside code:
# clock_t t0 = clock(); work(); double s = (double)(clock()-t0)/CLOCKS_PER_SEC;`],
mistakes:["التحسين قبل القياس.","مقارنة الأداء بدون تفعيل التحسين.","التضحية بالوضوح لمكسب لا يُقاس."],
best:["حسّن الخوارزمية أولًا.","كرر القياس بعد كل تغيير."],
quiz:[{q:"ما أول خطوة قبل التحسين؟",o:["القياس بـ profiler","إعادة كتابة الكود","استخدام -O3"],a:0,why:"لتعرف العنق الفعلي."},{t:1,q:"المرور على مصفوفة 2D صفًا بصف أسرع غالبًا لأنه مناسب للـ cache.",a:1,why:"يطابق ترتيب التخزين."},{q:"أي تحسين غالبًا الأكبر أثرًا؟",o:["تحسين الخوارزمية","تقصير أسماء المتغيرات","حذف التعليقات"],a:0,why:"فرق التعقيد يتفوق على التفاصيل الدقيقة."}],
summary:"قِس أولًا، حسّن الخوارزمية، وافهم الـ cache، واستخدم -O2 وتجنب التحسين المبكر.",next:"POSIX and Cross-Platform Development."},
{id:"posix-portable",stage:11,title:"POSIX and Cross-Platform Development",min:40,
intro:"الكود المحمول يعمل على أكثر من نظام. نفرّق بين ما يضمنه معيار C، وما تضيفه POSIX، وما يخص كل نظام تشغيل.",
obj:["التمييز بين ISO C وPOSIX وAPIs النظام","كتابة كود محمول بالترجمة الشرطية","عزل الكود الخاص بالمنصة"],
body:`<h2>ثلاث طبقات</h2><ul><li><b>ISO C:</b> اللغة والمكتبة القياسية (<code>stdio.h</code> و <code>stdlib.h</code>...) وتعمل في كل مكان.</li><li><b>POSIX:</b> واجهات نظام موحدة على Linux وmacOS وغيرها: <code>fork</code> و <code>open</code> و <code>read</code> و <code>pthread</code> و <code>sigaction</code>. وWindows لا يدعمها أصلًا بالكامل.</li><li><b>Platform APIs:</b> مثل Win32 (<code>CreateFile</code>) وخاصة بنظام واحد.</li></ul>@@0@@
<h2>استراتيجية المحمول</h2><p>اعتمد المكتبة القياسية قدر الإمكان، وجمّع الكود الخاص بالمنصة في ملفات صغيرة خلف واجهة موحدة (abstraction layer)، واستخدم <code>#ifdef</code> في مكان واحد فقط وليس في كل مكان.</p>@@1@@
<h2>مصائد شائعة</h2><ul><li>نهاية السطر: <code>\\n</code> أو <code>\\r\\n</code>.</li><li>فواصل المسارات: <code>/</code> أو <code>\\</code>.</li><li>حجم <code>long</code>: 32 bit على Windows 64 و64 bit على Linux 64.</li><li>الـ endianness والـ alignment.</li></ul>
<div class="note">استخدم أنواع <code>stdint.h</code> و <code>size_t</code> و <code>%zu</code>، وترجم بـ <code>-std=c17 -pedantic</code> على أكثر من مترجم ونظام.</div>`,
code:[String.raw`#if defined(_WIN32)
    #include <windows.h>
    void sleep_ms(unsigned ms) { Sleep(ms); }
#else
    #include <unistd.h>
    void sleep_ms(unsigned ms) { usleep(ms * 1000u); }
#endif`,String.raw`/* platform.h : the only header the rest of the code includes */
void sleep_ms(unsigned ms);
const char *path_sep(void);

/* platform_posix.c and platform_win.c implement it;
   the build system (CMake) chooses which file to compile. */`],
mistakes:["افتراض أن POSIX متاحة في كل مكان.","افتراض أن long بحجم 64 bit.","نشر #ifdef في كل الملفات."],
best:["اعزل الكود الخاص بالمنصة في وحدة واحدة.","اختبر على أكثر من نظام ومترجم."],
quiz:[{q:"أي مما يلي ليس من ISO C؟",o:["fork","printf","malloc"],a:0,why:"fork من POSIX."},{t:1,q:"حجم long ثابت على كل المنصات.",a:0,why:"خطأ، يختلف بين Windows 64 وLinux 64."},{q:"أفضل طريقة لإدارة الفروق بين المنصات؟",o:["طبقة تجريد في ملفات منفصلة","#ifdef في كل مكان","تجاهلها"],a:0,why:"تقلل التعقيد وتسهّل الصيانة."}],
summary:"ISO C تعمل في كل مكان، وPOSIX على أنظمة يونكس، وWin32 خاصة بويندوز. اعزل الفروق خلف واجهة موحدة.",next:"Common C Vulnerabilities."},
{id:"vulnerabilities",stage:11,title:"Common C Vulnerabilities",min:45,
intro:"معظم الثغرات الأمنية في برامج C سببها أخطاء ذاكرة وحسابات. معرفتها بهدف الدفاع تساعدك على كتابة كود لا يقع فيها.",
obj:["التعرف على فئات الثغرات الشائعة","فهم سبب كل فئة وكيف تُمنع","ربطها بالأخطاء التي تعلمناها في الذاكرة"],
body:`<h2>خريطة الثغرات الأكثر شيوعًا</h2><ul><li><b>Buffer overflow:</b> الكتابة خارج حدود buffer فتفسد بيانات مجاورة.</li><li><b>Use after free / double free:</b> استخدام ذاكرة بعد تحريرها.</li><li><b>Integer overflow:</b> حساب حجم خاطئ ينتج حجزًا أصغر من اللازم.</li><li><b>Format string:</b> تمرير مدخل المستخدم كنص تنسيق.</li><li><b>Uninitialized memory:</b> قراءة قيم متبقية قد تكشف بيانات حساسة.</li><li><b>TOCTOU:</b> تغيّر الحالة بين الفحص والاستخدام.</li></ul>
<h2>1) Buffer overflow</h2><p>السبب: نسخ دون فحص الحجم. الوقاية: دوال محدودة الحجم، والتحقق من الطول، والتجميع بأعلام الحماية.</p>@@0@@
<h2>2) Integer overflow في حساب الحجم</h2><p>الضرب <code>count * size</code> قد يلتف فيحجز <code>malloc</code> مساحة صغيرة ثم يكتب الكود بعدد كبير. افحص الضرب قبل تنفيذه.</p>@@1@@
<h2>3) Format string</h2><p>كتابة <code>printf(user_input)</code> تجعل المستخدم يتحكم بالتنسيق. القاعدة: النص الثابت دائمًا هو التنسيق.</p>@@2@@
<h2>4) TOCTOU</h2><p>فحص <code>access(path)</code> ثم <code>fopen(path)</code> يترك فجوة قد يغيّر فيها طرف آخر الملف. الأفضل أن تفتح الملف مباشرة وتتعامل مع الخطأ.</p>
<div class="note">الهدف من هذا الدرس الدفاع وكتابة كود آمن، وليس استغلال الأنظمة. اختبر برامجك أنت فقط.</div>`,
code:[String.raw`char name[16];
// BAD: strcpy(name, input);   // no length check
// GOOD:
snprintf(name, sizeof name, "%s", input);   // truncates, always terminated`,String.raw`#include <stdint.h>
void *alloc_array(size_t count, size_t size) {
    if (size != 0 && count > SIZE_MAX / size) return NULL;   // overflow check
    return malloc(count * size);
}`,String.raw`// BAD : printf(user_input);
// GOOD:
printf("%s", user_input);`],
mistakes:["الثقة في أي مدخل خارجي.","ضرب الأحجام دون فحص overflow.","استخدام مدخل كـ format string."],
best:["تحقق من كل مدخل قبل الاستخدام.","استخدم calloc أو فحصًا صريحًا للضرب.","فعّل تحذيرات format (-Wformat-security)."],
quiz:[{q:"ما الصيغة الآمنة لطباعة نص من المستخدم؟",o:["printf(\"%s\", s)","printf(s)","puts بدون فحص"],a:0,why:"التنسيق يجب أن يكون نصًا ثابتًا."},{t:1,q:"ضرب count * size قد يلتف ويؤدي لحجز مساحة أصغر من المطلوب.",a:1,why:"لذلك نفحصه بـ SIZE_MAX."},{q:"ما الـ TOCTOU؟",o:["تغيّر الحالة بين الفحص والاستخدام","نوع من الحلقات","خطأ ترجمة"],a:0,why:"Time-Of-Check to Time-Of-Use."}],
summary:"أغلب الثغرات: حدود وأحجام وتنسيق ومدخلات. تحقق من كل شيء، وتجنّب الدوال غير المحدودة.",next:"Secure C Programming."},
{id:"secure-c",stage:11,title:"Secure C Programming",min:45,
intro:"الأمان ليس إضافة في النهاية بل عادات في الكتابة. نجمع القواعد العملية التي تقلل الثغرات في أي مشروع C.",
obj:["تطبيق قواعد الترميز الآمن","استخدام أعلام الحماية والـ sanitizers","تصميم دفاعي للدوال والواجهات"],
body:`<h2>المبادئ</h2><ol><li><b>لا تثق بالمدخلات:</b> تحقق من الطول والنطاق والصيغة.</li><li><b>قلّل الامتيازات والتعقيد:</b> كود أبسط = مساحة هجوم أقل.</li><li><b>فشل آمن:</b> عند الخطأ أوقف العملية ولا تتابع بحالة فاسدة.</li><li><b>دفاع متعدد الطبقات:</b> تحقق + أعلام مترجم + اختبارات.</li></ol>
<h2>الدوال الخطرة وبدائلها</h2><ul><li><code>gets</code> ← <code>fgets</code> (أُزيلت gets من C11).</li><li><code>strcpy</code> و <code>strcat</code> ← <code>snprintf</code> أو نسخ مفحوص.</li><li><code>sprintf</code> ← <code>snprintf</code>.</li><li><code>atoi</code> ← <code>strtol</code> مع فحص الأخطاء.</li></ul>
<h2>تصميم الواجهة الدفاعية</h2><p>ادرس كل دالة: ما الذي يحدث لو كان المؤشر NULL؟ الطول صفر؟ سالب؟ مرّر الحجم دائمًا مع الـ buffer، وأرجع حالة نجاح واضحة.</p>@@0@@
<h2>أعلام حماية المترجم</h2><p>أضف أثناء التطوير والإصدار: <code>-Wall -Wextra -Wformat-security</code>، و <code>-fstack-protector-strong</code>، و <code>-D_FORTIFY_SOURCE=2</code> (مع -O2)، و <code>-fsanitize=address,undefined</code> في الاختبارات. وهذه خاصة بـ GCC وClang وليست من المعيار.</p>@@1@@
<h2>مسح الأسرار</h2><p>بعد استخدام كلمة مرور أو مفتاح امسح الذاكرة بدالة لا يحذفها المترجم (مثل <code>explicit_bzero</code> أو <code>memset_s</code> إن توفرت)، فـ <code>memset</code> العادية قد تُحذف بالتحسين.</p>`,
code:[String.raw`int copy_name(char *dst, size_t dst_size, const char *src) {
    if (!dst || dst_size == 0 || !src) return -1;
    int n = snprintf(dst, dst_size, "%s", src);
    return (n < 0 || (size_t)n >= dst_size) ? -1 : 0;   // -1 if truncated
}`,String.raw`gcc -std=c17 -O2 -Wall -Wextra -Wformat-security \
    -fstack-protector-strong -D_FORTIFY_SOURCE=2 \
    -fsanitize=address,undefined main.c -o main`],
mistakes:["تجاهل القيمة المرجعة لدالة قد تفشل.","استخدام memset لمسح الأسرار دون ضمان بقائها بعد التحسين.","التحقق في طبقة واحدة فقط."],
best:["قرر سياسة واحدة للأخطاء وطبّقها في كل المشروع.","شغّل الاختبارات بـ sanitizers ضمن الـ CI."],
quiz:[{q:"بديل آمن لـ sprintf؟",o:["snprintf","strcat","gets"],a:0,why:"تأخذ حجم الـ buffer."},{t:1,q:"أعلام -fstack-protector خاصة بالمترجم وليست جزءًا من معيار C.",a:1,why:"وهي متاحة في GCC وClang."},{q:"لماذا قد لا تنفع memset لمسح الأسرار؟",o:["المترجم قد يحذفها بالتحسين","لأنها بطيئة","غير موجودة"],a:0,why:"إذا لم تُقرأ الذاكرة بعدها يعتبرها المترجم زائدة."}],
summary:"تحقق من المدخلات، واستخدم دوالًا محدودة الحجم، وفعّل حماية المترجم والـ sanitizers، وصمّم الدوال دفاعيًا.",next:"Static Analysis and Valgrind."},
{id:"static-analysis",stage:11,title:"Static Analysis and Valgrind",min:40,
intro:"أدوات التحليل تجد أخطاء لا تراها العين. نجمع بين التحليل الساكن (قبل التشغيل) والديناميكي (أثناء التشغيل).",
obj:["الفرق بين التحليل الساكن والديناميكي","استخدام compiler warnings وclang-tidy وcppcheck","استخدام Valgrind وقراءة تقريره"],
body:`<h2>التحليل الساكن (Static)</h2><p>يفحص الكود دون تشغيله: يجد متغيرات غير مهيأة، وتسريبات محتملة، ومسارات لا تُنفَّذ، وأخطاء استخدام الدوال. الأدوات: تحذيرات المترجم <code>-Wall -Wextra</code>، وـ <code>clang-tidy</code>، وـ <code>cppcheck</code>، و <code>gcc -fanalyzer</code>. وقد يعطي إنذارات كاذبة (false positives) فاقرأ كل إنذار بتفكير.</p>
<h2>التحليل الديناميكي (Dynamic)</h2><p>يراقب البرنامج أثناء تشغيله. <b>Valgrind (memcheck)</b> على Linux يكشف التسريبات والقراءة غير المهيأة والوصول خارج الحدود بدون إعادة ترجمة، لكنه أبطأ بكثير. <b>AddressSanitizer</b> أسرع لكنه يتطلب إعادة ترجمة.</p>@@0@@
<h2>قراءة تقرير Valgrind</h2><p>ابحث عن: <code>Invalid read/write</code> (وصول خاطئ)، <code>Conditional jump depends on uninitialised value</code>، و <code>definitely lost</code> (تسريب مؤكد). وسطر الـ stack الأول داخل ملفك هو غالبًا موضع الخطأ، ويفيد الترجمة بـ <code>-g</code> لإظهار أرقام الأسطر.</p>@@1@@
<div class="note">الأداتان تكمّل إحداهما الأخرى ولا تغني عن الاختبارات. والتحليل لا يثبت غياب الأخطاء، بل يكشف ما وصل إليه.</div>`,
code:[String.raw`gcc -std=c17 -g -Wall -Wextra -fanalyzer main.c -o main   # static
cppcheck --enable=warning,style main.c                   # static
valgrind --leak-check=full --track-origins=yes ./main    # dynamic (Linux)`,String.raw`int main(void) {
    int *p = malloc(3 * sizeof *p);
    p[3] = 1;          // Valgrind: Invalid write of size 4
    return 0;          // and: 12 bytes definitely lost
}`],
mistakes:["الاعتماد على أداة واحدة.","تجاهل الإنذارات باعتبارها كاذبة دون فحص.","ترك الترجمة بدون -g فلا تظهر أرقام الأسطر."],
best:["شغّل التحليل الساكن في كل commit.","شغّل الاختبارات تحت Valgrind أو ASan دوريًا."],
quiz:[{q:"ما الفرق الأساسي بين التحليل الساكن والديناميكي؟",o:["الساكن بدون تشغيل والديناميكي أثناء التشغيل","لا فرق","الساكن أبطأ دائمًا"],a:0,why:"كل منهما يكتشف أنواعًا مختلفة من المشكلات."},{t:1,q:"Valgrind يعمل بدون إعادة ترجمة البرنامج.",a:1,why:"لكنه أبطأ من ASan."},{q:"ماذا يعني definitely lost في تقرير Valgrind؟",o:["تسريب ذاكرة مؤكد","خطأ ترجمة","مؤشر NULL"],a:0,why:"ذاكرة لا يوجد لها أي مؤشر عند نهاية البرنامج."}],
summary:"ادمج الساكن والديناميكي: warnings وclang-tidy وcppcheck قبل التشغيل، وValgrind أو ASan أثناءه.",next:"Clean Code and Naming."},
{id:"history-c",stage:0,ord:-3,title:"History of C and Why C?",min:30,
intro:"قبل كتابة السطر الأول نفهم من أين جاءت C ولماذا ما زالت أساس أنظمة التشغيل والأنظمة المدمجة بعد أكثر من نصف قرن.",
obj:["معرفة مراحل تطور C ومعاييرها","فهم لماذا نتعلم C","مقارنة C بـ C++ وJava وPython"],
body:`<h2>النشأة</h2><p>طوّر <b>Dennis Ritchie</b> لغة C في مختبرات Bell Labs في أوائل السبعينيات، انطلاقًا من لغة B، وكان الهدف كتابة نظام UNIX بلغة عالية المستوى بدل assembly. وبعد إعادة كتابة نواة UNIX بـ C صارت اللغة أساس أنظمة التشغيل الحديثة.</p>
<h2>المعايير</h2><ul><li><b>K&amp;R C:</b> مرجع الكتاب الشهير (1978).</li><li><b>C89/C90:</b> أول معيار (ANSI ثم ISO).</li><li><b>C99:</b> تعليقات <code>//</code> و <code>long long</code> و <code>_Bool</code>.</li><li><b>C11 / C17:</b> ميزات التزامن والـ atomics، و C17 إصدار تصحيحي مستقر نعتمده في هذا المنهج.</li><li><b>C23:</b> أحدث معيار.</li></ul>
<h2>لماذا C؟</h2><ul><li><b>سرعة وتحكم:</b> تنتج كودًا قريبًا من العتاد بحد أدنى من الـ overhead.</li><li><b>أساس الأنظمة:</b> أنظمة التشغيل والـ drivers والأنظمة المدمجة وقواعد البيانات.</li><li><b>أساس معرفي:</b> تفهم الذاكرة والمؤشرات فتفهم بقية اللغات أعمق.</li><li><b>محمولة:</b> مترجم C متوفر لمعظم المعالجات.</li></ul>
<h2>مقارنة سريعة</h2>@@0@@
<h2>النموذج الإجرائي</h2><p>C لغة <b>procedural</b>: البرنامج مجموعة دوال تُنفَّذ خطوة بخطوة على بيانات، بدون كائنات أو garbage collection. أنت المسؤول عن الذاكرة، وهذا سر قوتها ومصدر مخاطرها.</p>`,
code:[String.raw`Language | Memory mgmt        | Typical use
---------+--------------------+---------------------------
C        | manual (malloc)    | OS, embedded, drivers
C++      | manual + RAII      | engines, large systems
Java     | garbage collector  | enterprise, Android
Python   | garbage collector  | scripting, data, AI`],
mistakes:["اعتبار C لغة قديمة لا فائدة منها.","الخلط بين C وC++ فهما لغتان مختلفتان."],
best:["تعلّم C لفهم الأساس، ثم انتقل لما تحتاجه.","حدّد المعيار (C17) عند الترجمة."],
quiz:[{q:"من مطوّر لغة C؟",o:["Dennis Ritchie","Bjarne Stroustrup","James Gosling"],a:0,why:"Stroustrup للـ C++ وGosling للـ Java."},{t:1,q:"C17 إصدار تصحيحي مستقر نعتمده أساسًا للتعلم.",a:1,why:"ويضاف إليه فروق C23 لاحقًا."},{q:"ما نموذج البرمجة في C؟",o:["procedural","كائني فقط","وظيفي بحت"],a:0,why:"دوال وبيانات بدون كائنات."}],
summary:"C ولدت لكتابة UNIX، وتطورت بمعايير حتى C23، وتعطيك سرعة وتحكمًا مقابل مسؤولية الذاكرة.",next:"How Computers Execute Programs."},
{id:"computer-basics",stage:0,ord:-2,title:"How Computers Execute Programs",min:35,
intro:"لكي تفهم المؤشرات والذاكرة لاحقًا لازم تعرف أين يعيش برنامجك: في CPU وRAM والتخزين وكيف يتحركون معًا.",
obj:["معرفة مكونات الحاسب الأساسية","فهم دورة fetch-decode-execute","التمييز بين وحدات الذاكرة"],
body:`<h2>المكونات</h2><ul><li><b>CPU:</b> ينفذ التعليمات واحدة بعد أخرى، ويحتوي registers سريعة جدًا وصغيرة.</li><li><b>Cache:</b> ذاكرة صغيرة سريعة بين CPU وRAM.</li><li><b>RAM:</b> ذاكرة مؤقتة تفقد محتواها عند انقطاع الكهرباء، وفيها يعيش البرنامج أثناء التشغيل.</li><li><b>Storage (SSD/HDD):</b> تخزين دائم أبطأ بكثير.</li></ul>
<pre class="code dg">Registers → L1/L2/L3 Cache → RAM → SSD/HDD
fastest / smallest  ──────────────▶  slowest / largest</pre>
<h2>دورة التنفيذ</h2><p>يكرر الـ CPU: <b>Fetch</b> (جلب التعليمة من الذاكرة) ثم <b>Decode</b> (فهمها) ثم <b>Execute</b> (تنفيذها). عنوان التعليمة التالية يحمله مسجل خاص اسمه Program Counter.</p>
<h2>البرنامج في الذاكرة</h2><p>عند التشغيل يحمّل نظام التشغيل الملف التنفيذي إلى RAM: الكود في قسم <code>text</code>، والمتغيرات العامة في <code>data/BSS</code>، والـ stack للمتغيرات المحلية، والـ heap للحجز الديناميكي.</p>
<h2>وحدات الذاكرة</h2><p>الـ byte = 8 bits. و <code>KiB = 1024 bytes</code> و <code>MiB = 1024 KiB</code>، بينما KB و MB في التسويق غالبًا تعني 1000 و 1,000,000.</p>@@0@@`,
code:[String.raw`#include <stdio.h>
#include <limits.h>

int main(void) {
    printf("bits in a byte: %d\n", CHAR_BIT);          // usually 8
    printf("sizeof(int)   : %zu bytes\n", sizeof(int));
    printf("sizeof(void*) : %zu bytes\n", sizeof(void *)); // 8 on 64-bit
    return 0;
}`],
mistakes:["الخلط بين RAM والتخزين الدائم.","اعتبار KB = 1024 دائمًا دون التفريق عن KiB."],
best:["تخيّل الذاكرة كصف طويل من bytes لكل منها عنوان.","اربط كل متغير بمكانه: stack أو heap أو static."],
quiz:[{q:"أي مكوّن أسرع؟",o:["Registers","RAM","SSD"],a:0,why:"المسجلات داخل الـ CPU مباشرة."},{t:1,q:"RAM تحتفظ ببياناتها بعد إغلاق الجهاز.",a:0,why:"خطأ، هي ذاكرة مؤقتة."},{q:"ما ترتيب دورة التنفيذ؟",o:["Fetch ثم Decode ثم Execute","Execute ثم Fetch","Decode ثم Fetch"],a:0,why:"يجلب التعليمة ثم يفهمها ثم ينفذها."}],
summary:"CPU ينفذ التعليمات من RAM بدورة fetch-decode-execute، والذاكرة هرمية، والبرنامج يُقسَّم في الذاكرة إلى text وdata وstack وheap.",next:"Setting Up Code::Blocks (Windows)."},
{id:"dev-setup",stage:0,ord:-1,title:"Setting Up Code::Blocks (Windows)",min:25,
intro:"نحتاج برنامجًا واحدًا بسيطًا نكتب فيه كود C ونشغّله على Windows. سنستخدم Code::Blocks لأنه يأتي بمحرر ومترجم معًا في تثبيت واحد.",
obj:["تثبيت Code::Blocks على Windows","إنشاء مشروع C جديد","كتابة برنامج وتشغيله بالضغط على F9"],
body:`<h2>البرنامج: Code::Blocks</h2><p>برنامج مجاني يجمع <b>المحرر</b> الذي تكتب فيه و<b>المترجم GCC</b> الذي يحوّل الكود إلى برنامج، فلا تحتاج إعدادات إضافية.</p>
<h2>خطوات التثبيت</h2><ol><li>افتح الموقع الرسمي <b>codeblocks.org</b> ثم <b>Downloads</b> ثم <b>Binary Release</b>.</li><li>حمّل الملف الذي يحتوي اسمه على <code>mingw-setup</code> (مثل <code>codeblocks-XX-mingw-setup.exe</code>)، لأنه يشمل المترجم.</li><li>شغّل الملف واضغط <b>Next</b> حتى النهاية بالإعدادات الافتراضية.</li><li>افتح Code::Blocks. إذا سألك عن المترجم اختر <b>GNU GCC Compiler</b> ثم اضغط <b>Set as default</b> ثم <b>OK</b>.</li></ol>
<div class="note">أسماء الملفات وأرقام الإصدارات تتغير مع الوقت، لكن الخطوات نفسها.</div>
<h2>أول مشروع</h2><ol><li>من القائمة: <b>File ← New ← Project</b>.</li><li>اختر <b>Console application</b> ثم <b>Go</b>.</li><li>اختر لغة <b>C</b> (وليس C++) ثم <b>Next</b>.</li><li>اكتب اسم المشروع واختر مجلدًا ثم <b>Finish</b>.</li><li>من اليسار افتح <b>Sources ← main.c</b>.</li></ol>
<h2>التشغيل</h2><p>اكتب الكود التالي مكان الموجود ثم اضغط <b>F9</b> (Build and run). تظهر نافذة سوداء فيها الناتج.</p>@@0@@@@1@@
<h2>إذا لم يعمل</h2><ul><li>رسالة تقول أن المترجم غير موجود: تأكد أنك حمّلت نسخة <code>mingw-setup</code>.</li><li>نافذة تُغلق بسرعة: اضغط F9 من داخل البرنامج بدل فتح الملف التنفيذي مباشرة.</li></ul>`,
code:[String.raw`#include <stdio.h>

int main(void) {
    printf("Hello, NextGen Academy!\n");
    return 0;
}`,String.raw`Hello, NextGen Academy!

Process returned 0 (0x0)   execution time : 0.01 s
Press any key to continue.`],
mistakes:["اختيار C++ بدل C عند إنشاء المشروع.","تحميل نسخة بدون المترجم."],
best:["احفظ كل مشاريعك في مجلد واحد منظم.","اضغط F9 بعد كل تعديل لترى النتيجة."],
quiz:[{q:"أي ملف تثبيت نحمّل ليشمل المترجم؟",o:["mingw-setup","source","docs"],a:0,why:"النسخة التي فيها mingw تحتوي GCC."},{t:1,q:"نختار لغة C وليس C++ عند إنشاء المشروع.",a:1,why:"لأننا نتعلم لغة C."},{q:"ما زر البناء والتشغيل؟",o:["F9","F1","Esc"],a:0,why:"Build and run."}],
summary:"ثبّت Code::Blocks (نسخة mingw-setup)، أنشئ مشروع Console application بلغة C، واضغط F9 للتشغيل.",next:"First C Program."},
{id:"clean-code",stage:11,title:"Clean Code and Naming",min:40,
intro:"الكود يُقرأ أكثر مما يُكتب. الكود النظيف أقل أخطاء وأسهل في الصيانة والتعاون، وهو علامة المهندس المحترف.",
obj:["اختيار أسماء معبرة واتفاقيات ثابتة","كتابة دوال صغيرة وواضحة","التوثيق بالتعليقات بشكل مفيد"],
body:`<h2>التسمية</h2><ul><li>الاسم يصف <b>المعنى</b> لا النوع: <code>student_count</code> أفضل من <code>n</code>.</li><li>اتفاقية واحدة للمشروع: <code>snake_case</code> للدوال والمتغيرات، و <code>UPPER_CASE</code> للماكرو والثوابت.</li><li>دوال الوحدة بسابقة تمنع التعارض: <code>list_push</code> و <code>list_pop</code>.</li><li>تجنب أسماء محجوزة للمعيار مثل التي تبدأ بـ <code>_</code> أو <code>str</code> + حرف صغير.</li></ul>
<h2>الدوال</h2><p>الدالة تؤدي مهمة واحدة وتكون قصيرة بما يكفي لتُفهم بنظرة. قلّل الوسائط، وتجنّب الآثار الجانبية الخفية، وأرجع حالة نجاح واضحة.</p>@@0@@
<h2>التعليقات والتوثيق</h2><p>الكود يشرح <b>كيف</b>، والتعليق يشرح <b>لماذا</b>. وثّق الواجهات في الملف الرأسي: ماذا تفعل الدالة، وما شروط المدخلات، وما القيم المرجعة، ومن يملك الذاكرة. لا تكتب تعليقًا يكرر الكود.</p>@@1@@
<h2>تنظيم الملفات</h2><p>ملف رأسي واحد لكل وحدة (module) فيه الإعلانات العامة فقط، وكل ما هو داخلي يُعرَّف <code>static</code> في ملف الـ .c. وأبقِ ترتيب الملف ثابتًا: includes ثم ثوابت ثم دوال داخلية ثم عامة.</p>`,
code:[String.raw`/* unclear */
int f(int a, int b) { return a * b / 100; }

/* clear */
#define PERCENT_DIVISOR 100
int percent_of(int value, int percent) {
    return value * percent / PERCENT_DIVISOR;
}`,String.raw`/**
 * Parses a decimal integer from text.
 * @param s    NUL-terminated string, must not be NULL
 * @param out  receives the value on success
 * @return 0 on success, -1 on invalid or out-of-range input
 */
int parse_int(const char *s, int *out);`],
mistakes:["أسماء من حرف واحد خارج الحلقات القصيرة.","دوال تفعل أكثر من شيء.","تعليقات قديمة لا تطابق الكود."],
best:["اتفق على أسلوب واحد واستخدم أداة تنسيق مثل clang-format.","اجعل الواجهة العامة صغيرة."],
quiz:[{q:"ما الذي يجب أن يشرحه التعليق الجيد؟",o:["لماذا نفعل ذلك","ما يقوله الكود حرفيًا","اسم الكاتب"],a:0,why:"الكود يبيّن كيف، والتعليق يبيّن السبب."},{t:1,q:"الدالة الجيدة تؤدي مهمة واحدة واضحة.",a:1,why:"فتسهل قراءتها واختبارها."},{q:"ما فائدة سابقة مثل list_ في أسماء الدوال؟",o:["منع تعارض الأسماء بين الوحدات","تسريع البرنامج","إلزام المترجم"],a:0,why:"لأن C ليس فيها namespaces."}],
summary:"أسماء معبرة، دوال صغيرة، وتوثيق يشرح السبب وشروط الواجهة، وملفات منظمة بواجهة عامة صغيرة.",next:"Git and Version Control."},
{id:"git-basics",stage:11,title:"Git and Version Control",min:40,
intro:"Git يحفظ تاريخ مشروعك ويسمح بالتجربة بأمان والتعاون مع غيرك. كل مشروع جاد يستخدم نظام تحكم بالإصدارات.",
obj:["فهم repository وcommit وbranch","استخدام الأوامر الأساسية","كتابة رسائل commit جيدة"],
body:`<h2>المفاهيم</h2><ul><li><b>Repository:</b> مجلد المشروع مع تاريخه الكامل.</li><li><b>Commit:</b> لقطة من حالة الملفات برسالة تصف التغيير.</li><li><b>Branch:</b> خط تطوير مستقل للتجارب والميزات.</li><li><b>Merge:</b> دمج فرع في آخر.</li></ul>
<pre class="code dg">main:    A──B──C──────────F
              \         /
feature:       D──E────┘</pre>
<h2>الأوامر الأساسية</h2>@@0@@
<h2>ما لا يُحفظ في Git</h2><p>لا تضع الملفات الناتجة (<code>.o</code> والتنفيذية ومجلد <code>build/</code>) ولا الأسرار (كلمات المرور والمفاتيح)، واستخدم <code>.gitignore</code>.</p>@@1@@
<h2>رسائل commit</h2><p>سطر أول قصير يصف التغيير (مثل: Fix off-by-one in vec_push)، وتفاصيل السبب إن لزم. commit صغير ومركّز أفضل من commit ضخم يخلط تغييرات كثيرة.</p>
<h2>تطبيق على مشاريع C</h2><p>ضع <code>git commit</code> بعد كل ميزة تعمل، وشغّل الاختبارات قبل الدمج، وجرّب الأفكار الخطرة في فرع منفصل.</p>`,
code:[String.raw`git init
git add main.c util.c
git commit -m "Add vec_push with growth"
git switch -c feature/hash-table     # new branch
git status
git log --oneline
git switch main && git merge feature/hash-table`,String.raw`# .gitignore
build/
*.o
*.d
app
.env`],
mistakes:["commit ضخم بدون وصف.","رفع أسرار أو ملفات ناتجة.","العمل المباشر على الفرع الرئيسي دون اختبار."],
best:["commit صغير ورسالة واضحة.","فرع لكل ميزة وملف .gitignore من البداية."],
quiz:[{q:"ما الـ branch؟",o:["خط تطوير مستقل","نسخة احتياطية","ملف"],a:0,why:"يسمح بالتجربة دون التأثير على الفرع الرئيسي."},{t:1,q:"يجب رفع كلمات المرور في المستودع للمحافظة عليها.",a:0,why:"خطأ، لا تُرفع الأسرار أبدًا."},{q:"أي أمر يعرض تاريخ commits مختصرًا؟",o:["git log --oneline","git add","git init"],a:0,why:"يعرض سطرًا لكل commit."}],
summary:"Git يحفظ التاريخ ويدعم الفروع. التزم بـ commit صغيرة ورسائل واضحة، واستبعد الملفات الناتجة والأسرار.",next:"Software Project Architecture."},
{id:"project-architecture",stage:11,title:"Software Project Architecture",min:45,
intro:"عندما يكبر المشروع تحتاج بنية واضحة: وحدات مستقلة وواجهات صغيرة واتجاه تبعية منظم، وإلا يصعب تغييره واختباره.",
obj:["تقسيم المشروع إلى وحدات (modules)","تصميم واجهات تخفي التفاصيل","فهم opaque types وتنظيم التبعيات"],
body:`<h2>الطبقات والوحدات</h2><p>ابنِ المشروع في طبقات: منطق التطبيق في الأعلى، ثم وحدات خدمات (ملفات، شبكة)، ثم طبقة المنصة. قاعدة التبعية: الطبقات العليا تعتمد على السفلى وليس العكس، وتجنّب التبعيات الدائرية بين الوحدات.</p>
<pre class="code dg">app (main.c)
  ├─ student_service
  │    └─ list / hash_table   (data structures)
  └─ storage (files)
       └─ platform (posix / win)</pre>
<h2>الإخفاء بـ Opaque Type</h2><p>نعلن في الملف الرأسي النوع دون تعريفه، فلا يستطيع المستخدم الوصول لأعضائه، ويمكنك تغيير التنفيذ دون كسر الآخرين.</p>@@0@@
<h2>تنفيذ الوحدة</h2>@@1@@
<h2>مبادئ</h2><ul><li><b>واجهة صغيرة وتنفيذ مخفي</b> (information hiding).</li><li><b>مسؤولية واحدة</b> لكل وحدة.</li><li><b>Ownership واضح:</b> من ينشئ ومن يحرّر (<code>stack_create</code> و <code>stack_destroy</code>).</li><li><b>رموز أخطاء موحدة</b> في المشروع.</li></ul>
<h2>تطبيق: مشروع إدارة طلاب</h2><p>وحدات: <code>student</code> (النموذج)، <code>storage</code> (حفظ وقراءة الملفات)، <code>ui</code> (الإدخال والإخراج)، و <code>main</code> للربط. كل وحدة لها اختبارات مستقلة.</p>`,
code:[String.raw`/* stack.h : public interface */
#ifndef STACK_H
#define STACK_H
#include <stddef.h>

typedef struct Stack Stack;          /* opaque: layout hidden */

Stack *stack_create(void);
int    stack_push(Stack *s, int v);
int    stack_pop(Stack *s, int *out);
void   stack_destroy(Stack *s);
#endif`,String.raw`/* stack.c : private implementation */
#include "stack.h"
#include <stdlib.h>

struct Stack { int *data; size_t len, cap; };

Stack *stack_create(void) { return calloc(1, sizeof(Stack)); }
void stack_destroy(Stack *s) { if (s) { free(s->data); free(s); } }`],
mistakes:["كشف تفاصيل الـ struct في الملف الرأسي دون حاجة.","تبعيات دائرية بين ملفات الرأس.","متغيرات عامة مشتركة بين الوحدات."],
best:["صمّم الواجهة قبل التنفيذ.","اختبر كل وحدة بمعزل عن غيرها."],
quiz:[{q:"ما الـ opaque type؟",o:["نوع معلن دون كشف تركيبه","نوع بلا حجم","نوع ثابت"],a:0,why:"يخفي التفاصيل خلف الواجهة."},{t:1,q:"الأفضل أن تعتمد الطبقات السفلى على العليا.",a:0,why:"خطأ، الاتجاه الصحيح من العليا إلى السفلى."},{q:"لماذا نوفر create وdestroy؟",o:["لتوضيح ملكية الذاكرة","لتسريع البرنامج","للتعليقات فقط"],a:0,why:"فيعرف المستخدم من يحرّر."}],
summary:"قسّم المشروع إلى وحدات بواجهات صغيرة وأنواع مخفية وتبعيات منظمة، مع ownership واضح.",next:"OS Interaction: Processes and Files."},
{id:"os-interaction",stage:11,title:"OS Interaction: Processes and Files",min:45,
intro:"برنامجك لا يعمل وحده: نظام التشغيل يمنحه ذاكرة وملفات وعمليات. نتعرف على هذه العلاقة بأمثلة POSIX (Linux وmacOS).",
obj:["فهم الـ process وfile descriptors","استخدام read وwrite وopen","فهم fork وexec وwait بشكل مبسط"],
body:`<h2>العملية (Process)</h2><p>كل برنامج قيد التشغيل process له مساحة ذاكرة خاصة ومعرّف <code>PID</code>. المكتبة القياسية تتعامل مع النظام عبر <b>system calls</b> مثل <code>read</code> و <code>write</code> و <code>open</code>، فـ <code>printf</code> تستدعي <code>write</code> في النهاية.</p>
<h2>File Descriptors</h2><p>كل ملف مفتوح يمثله رقم صغير: <code>0</code> = stdin و <code>1</code> = stdout و <code>2</code> = stderr. دوال POSIX تعمل بهذه الأرقام مباشرة، بينما <code>FILE *</code> تغلّفها مع buffer.</p>@@0@@
<h2>fork و exec و wait</h2><p><code>fork()</code> ينسخ العملية فتصبح اثنتين، وترجع 0 في الابن وPID الابن في الأب. <code>exec</code> يستبدل برنامج العملية ببرنامج آخر. <code>waitpid</code> ينتظر انتهاء الابن. هذه أساس عمل الـ shell.</p>@@1@@
<div class="note">هذه واجهات POSIX وليست من ISO C، ولا تعمل بهذا الشكل على Windows. عالج قيم الإرجاع دائمًا (فشل fork يرجع -1).</div>
<h2>تطبيق</h2><p>فكرة Mini Shell: اقرأ سطرًا، قسّمه إلى كلمات، ثم fork وexec للأمر، وانتظر الابن.</p>`,
code:[String.raw`#include <unistd.h>
#include <fcntl.h>

int main(void) {
    int fd = open("out.txt", O_WRONLY | O_CREAT | O_TRUNC, 0644);
    if (fd < 0) return 1;
    const char msg[] = "hello from write()\n";
    write(fd, msg, sizeof msg - 1);
    close(fd);
    return 0;
}`,String.raw`#include <sys/wait.h>
#include <unistd.h>
#include <stdio.h>

int main(void) {
    pid_t pid = fork();
    if (pid < 0) { perror("fork"); return 1; }
    if (pid == 0) {                         /* child */
        execlp("ls", "ls", "-l", (char *)NULL);
        perror("exec");                     /* only if exec failed */
        _exit(127);
    }
    int status;
    waitpid(pid, &status, 0);               /* parent waits */
    return 0;
}`],
mistakes:["عدم فحص قيم إرجاع fork وopen.","نسيان _exit بعد فشل exec في الابن.","افتراض أن الكود يعمل على Windows."],
best:["فحص كل system call.","أغلق file descriptors بعد الاستخدام."],
quiz:[{q:"ما رقم stdout كـ file descriptor؟",o:["1","0","2"],a:0,why:"0 للإدخال و2 للأخطاء."},{t:1,q:"fork تُرجع 0 في العملية الابن.",a:1,why:"وتُرجع PID الابن في الأب."},{q:"ما وظيفة exec؟",o:["استبدال برنامج العملية ببرنامج آخر","نسخ العملية","إنهاء العملية"],a:0,why:"النسخ يتم بـ fork."}],
summary:"البرنامج عملية تتعامل مع النظام عبر system calls وfile descriptors. fork وexec وwait أساس الـ shell، وهي POSIX وليست ISO C.",next:"انتهت الدروس المتاحة حاليًا."},
{id:"assign-ternary",stage:2,ord:0,title:"Assignment, Ternary and Compound Operators",min:30,
intro:"الإسناد في C هو تعبير له قيمة، وهذا يفسر أخطاء مشهورة ويتيح اختصارات مفيدة مثل += والعامل الشرطي ?:.",
obj:["استخدام عوامل الإسناد المركبة","استخدام العامل الشرطي ?: بوضوح","فهم أن الإسناد يُرجع قيمة"],
body:`<h2>الإسناد المركب</h2><p><code>x += 5</code> تكافئ <code>x = x + 5</code> مع تقييم x مرة واحدة. ومثلها <code>-=</code> و <code>*=</code> و <code>/=</code> و <code>%=</code> و <code>&amp;=</code> و <code>|=</code> و <code>&lt;&lt;=</code>.</p>
<h2>الإسناد تعبير له قيمة</h2><p>التعبير <code>a = b = 0</code> يعمل لأن <code>b = 0</code> ترجع 0 فتُسند إلى a. وكذلك يفسر خطأ <code>if (x = 5)</code> الذي يسند ثم يعتبر الشرط true.</p>@@0@@
<h2>العامل الشرطي ?:</h2><p>الصيغة <code>cond ? a : b</code> تُرجع a إن تحقق الشرط وإلا b. مناسب للتعبيرات القصيرة، وتجنب تداخله فيصعب فهمه.</p>@@1@@
<div class="note">نوع ناتج <code>?:</code> يُحدَّد من الطرفين بعد التحويلات المعتادة، فخلط int مع double يعطي double.</div>`,
code:[String.raw`int a, b;
a = b = 7;          // both become 7
a += 3;             // 10
b <<= 1;            // 14
printf("%d %d\n", a, b);`,String.raw`int score = 72;
const char *grade = score >= 50 ? "pass" : "fail";
int abs_v = (score < 0) ? -score : score;
printf("%s %d\n", grade, abs_v);`],
mistakes:["كتابة = بدل == في الشروط.","تداخل ?: عدة مرات فتضيع القراءة."],
best:["استخدم المركب لتقليل التكرار.","فعّل -Wall ليحذرك من إسناد داخل شرط."],
quiz:[{q:"ماذا تساوي x += 5؟",o:["x = x + 5","x = 5","x == 5"],a:0,why:"اختصار للجمع والإسناد."},{t:1,q:"الإسناد في C تعبير له قيمة.",a:1,why:"ولذلك يعمل a = b = 0."},{q:"ما ناتج (3 > 2) ? 10 : 20؟",o:["10","20","1"],a:0,why:"الشرط صحيح فيُختار الأول."}],
summary:"الإسناد تعبير، والمركب اختصار، و?: للتعبيرات القصيرة. احذر = داخل الشروط.",next:"Bitwise Operators."},
{id:"patterns",stage:3,title:"Pattern Problems and Loop Design",min:35,
intro:"مسائل الأنماط هي أفضل تدريب على الحلقات المتداخلة: تتعلم كيف تحوّل شكلًا إلى علاقة بين رقم الصف ورقم العمود.",
obj:["تحليل نمط إلى صفوف وأعمدة","كتابة الحلقات المتداخلة المناسبة","التحقق بتتبع الجدول"],
body:`<h2>طريقة التفكير</h2><ol><li>عدّ الصفوف ← الحلقة الخارجية.</li><li>لكل صف: كم مسافة وكم رمز؟ ← حلقات داخلية.</li><li>اكتب العلاقة بدلالة رقم الصف <code>i</code>.</li><li>اختبر بصفين أو ثلاثة يدويًا.</li></ol>
<h2>مثال: هرم</h2><p>في الصف i (من 1 إلى n): عدد المسافات <code>n - i</code> وعدد النجوم <code>2*i - 1</code>.</p>@@0@@
<pre class="code dg">n = 3
  *      i=1: 2 spaces, 1 star
 ***     i=2: 1 space , 3 stars
*****    i=3: 0 spaces, 5 stars</pre>
<h2>أنماط أخرى</h2><p>جدول الضرب: <code>i * j</code> في صف وعمود. ومثلث أرقام: القيمة تعتمد على j أو i+j. استخدم <code>%d</code> بعرض ثابت مثل <code>%3d</code> لمحاذاة الأعمدة.</p>@@1@@
<h2>تطبيق</h2><p>الحلقات المتداخلة نفسها تستخدم في معالجة الصور والجداول والمصفوفات.</p>`,
code:[String.raw`int n = 3;
for (int i = 1; i <= n; i++) {
    for (int s = 0; s < n - i; s++) putchar(' ');
    for (int k = 0; k < 2 * i - 1; k++) putchar('*');
    putchar('\n');
}`,String.raw`for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 5; j++) printf("%3d", i * j);
    putchar('\n');
}`],
mistakes:["خلط حدود الحلقة الداخلية بالخارجية.","نسيان طباعة سطر جديد بعد كل صف."],
best:["ارسم الجدول على ورقة قبل الكتابة.","سمِّ المتغيرات row وcol عند التعقيد."],
quiz:[{q:"في هرم n صفًا، كم نجمة في الصف i؟",o:["2*i - 1","i","n - i"],a:0,why:"1 و3 و5 ..."},{t:1,q:"الحلقة الخارجية في الأنماط تمثل عادة الصفوف.",a:1,why:"والداخلية تطبع محتوى كل صف."},{q:"ما فائدة %3d؟",o:["محاذاة الأعمدة بعرض ثابت","تقريب الرقم","طباعة ثلاثة أرقام"],a:0,why:"عرض الحقل 3 خانات."}],
summary:"حلّل النمط إلى علاقة بين الصف والعمود، واكتب الحلقات، وتحقق بتتبع يدوي.",next:"Functions."},
{id:"program-structure",stage:1,ord:-1,title:"Structure of a C Program",min:30,
intro:"قبل المتغيرات والعوامل نفهم أجزاء ملف C: الـ includes والتعليقات والـ tokens والدالة main وكيف نقسم المشروع بين ملفات .h و.c.",
obj:["معرفة أجزاء البرنامج بالترتيب","التمييز بين tokens وkeywords وidentifiers","كتابة تعليقات وثوابت صحيحة"],
body:`<h2>الأجزاء بالترتيب</h2><ol><li>التعليقات التعريفية.</li><li><code>#include</code> للملفات الرأسية.</li><li>الثوابت و <code>#define</code>.</li><li>إعلانات الدوال (prototypes).</li><li><code>main</code>.</li><li>تعريفات الدوال.</li></ol>@@0@@
<h2>Tokens</h2><p>الـ compiler يقسّم الكود إلى وحدات صغيرة (tokens): <b>keywords</b> مثل <code>int</code> و <code>return</code>، <b>identifiers</b> أسماء تضعها أنت، <b>constants</b> مثل <code>42</code> و <code>'A'</code>، <b>strings</b>، <b>operators</b>، <b>punctuators</b> مثل <code>;</code> و <code>{}</code>.</p>
<h2>قواعد الأسماء</h2><ul><li>تبدأ بحرف أو <code>_</code> ثم حروف وأرقام.</li><li>حساسة لحالة الأحرف.</li><li>لا تساوي keyword.</li><li>تجنب البدء بـ <code>_</code> متبوعة بحرف كبير فهي محجوزة.</li></ul>
<h2>التعليقات والثوابت</h2><p><code>//</code> لسطر و <code>/* */</code> لعدة أسطر (ولا تتداخل). والثابت إما <code>const</code> أو <code>#define</code>. الأول له نوع ويفحصه المترجم، والثاني استبدال نصي.</p>@@1@@
<h2>ملفات المصدر والرأسية</h2><p>الـ <code>.h</code> يحوي إعلانات (ما هو متاح)، والـ <code>.c</code> يحوي التعريفات (التنفيذ). نستخدم <code>#include "mine.h"</code> لملفاتنا و <code>&lt;stdio.h&gt;</code> لملفات النظام.</p>`,
code:[String.raw`/* demo.c - structure of a small program */
#include <stdio.h>

#define MAX_USERS 100
static const double TAX_RATE = 0.14;

int add(int a, int b);           // prototype

int main(void) {
    printf("%d\n", add(2, 3));
    return 0;
}

int add(int a, int b) { return a + b; }`,String.raw`const int limit = 10;        // typed, checked by the compiler
#define LIMIT 10                // plain text replacement
// int arr[limit];              // C99+: VLA or error depending on context
int arr[LIMIT];                 // constant expression: always OK`],
mistakes:["تسمية متغير بكلمة محجوزة مثل int.","تداخل التعليقات /* */.","تضمين ملف .c بدل .h."],
best:["رتب الملف بترتيب ثابت.","اجعل أسماء الثوابت بحروف كبيرة."],
quiz:[{q:"أي مما يلي keyword؟",o:["return","total","main2"],a:0,why:"return كلمة محجوزة."},{t:1,q:"الأسماء في C حساسة لحالة الأحرف.",a:1,why:"Count تختلف عن count."},{q:"أين توضع تعريفات الدوال عادةً؟",o:["ملف .c","ملف .h فقط","التعليقات"],a:0,why:"والإعلانات في .h."}],
summary:"البرنامج: includes ثم ثوابت ثم prototypes ثم main ثم تعريفات. والمترجم يقسم الكود إلى tokens.",next:"Variables and Data Types."},
{id:"type-conversion",stage:1,ord:1,title:"Type Conversion and Casting",min:40,
intro:"تحويل الأنواع يحدث تلقائيًا في كثير من العمليات، وفهمه يفسر نتائج غير متوقعة ويمنع أخطاء الدقة والإشارة.",
obj:["فهم التحويل الضمني (implicit)","استخدام التحويل الصريح (cast)","التعرف على مخاطر الفقدان والإشارة"],
body:`<h2>التحويل الضمني</h2><p>عند خلط أنواع في عملية، يُرقّى النوع الأصغر إلى الأكبر: <code>char</code> و <code>short</code> إلى <code>int</code> أولًا (integer promotion)، ثم يُحوَّل إلى النوع الأعلى رتبة: <code>int</code> ← <code>long</code> ← <code>float</code> ← <code>double</code>.</p>@@0@@
<h2>التحويل الصريح (cast)</h2><p><code>(double)a / b</code> يحوّل a إلى double <b>قبل</b> القسمة. وهو يحوّل القيمة المباشرة التي يليها فقط، فـ <code>(double)(a / b)</code> تقسم أولًا بالأعداد الصحيحة ثم تحوّل.</p>
<h2>مخاطر</h2><ul><li><b>فقدان الدقة:</b> double إلى int يقطع الكسر، و double إلى float يفقد دقة.</li><li><b>Overflow عند التضييق:</b> تحويل قيمة كبيرة إلى نوع أصغر قد يلتف أو يكون سلوكه implementation-defined للأنواع signed.</li><li><b>مقارنة signed وunsigned:</b> الـ signed يتحول إلى unsigned فيصبح -1 رقمًا ضخمًا.</li></ul>@@1@@
<div class="note">تحويل عدد حقيقي خارج نطاق النوع الصحيح الهدف هو undefined behavior.</div>`,
code:[String.raw`int a = 7, b = 2;
printf("%d\n",  a / b);             // 3   (integer division)
printf("%.2f\n", (double)a / b);    // 3.50
printf("%.2f\n", (double)(a / b));  // 3.00 (divided first)
double d = 9.99;
int i = (int)d;                     // 9 (truncation, not rounding)`,String.raw`int x = -1;
unsigned y = 1;
printf("%d\n", x < y);              // 0 : x becomes a huge unsigned value
unsigned char c = (unsigned char)300;   // 44 (300 mod 256)
printf("%d\n", c);`],
mistakes:["افتراض أن cast لـ int يقرّب بدل أن يقطع.","القسمة بالأعداد الصحيحة ثم التحويل إلى double.","مقارنة signed وunsigned."],
best:["فعّل -Wconversion -Wsign-compare.","اجعل التحويل صريحًا حيث يوجد فقدان مقصود."],
quiz:[{q:"ما ناتج (double)7 / 2؟",o:["3.5","3","4"],a:0,why:"7 تتحول إلى double قبل القسمة."},{t:1,q:"cast من double إلى int يقطع الجزء الكسري.",a:1,why:"9.99 تصبح 9."},{q:"ما نتيجة (int)9.99؟",o:["9","10","9.99"],a:0,why:"التقطيع وليس التقريب."}],
summary:"الأنواع الأصغر تُرقّى تلقائيًا، و cast يُحوّل القيمة التالية له فقط. احذر التضييق ومقارنة signed بـ unsigned.",next:"Operators and Precedence."},
{id:"ownership-alignment",stage:7,title:"Ownership, Alignment and Safe Memory",min:45,
intro:"بعد فهم malloc وfree نضع قواعد تصميم تمنع الأخطاء: من يملك الذاكرة، وكيف تُحاذى، وكيف نكتب كودًا يحرر بشكل مضمون.",
obj:["تحديد ownership لكل block","فهم alignment وعلاقته بـ malloc","كتابة مسارات تنظيف آمنة"],
body:`<h2>Ownership</h2><p>لكل ذاكرة محجوزة <b>مالك</b> واحد مسؤول عن تحريرها. اكتب قاعدة واضحة في التوثيق: هل الدالة تُرجع ذاكرة يجب على المستدعي تحريرها؟ وهل تأخذ ملكية الوسيط؟ والتسمية الثابتة تساعد: <code>xxx_create</code> يقابلها <code>xxx_destroy</code>.</p>
<h2>Alignment</h2><p>الأنواع تحتاج عناوين مضاعفة لمحاذاتها (مثل 8 لـ double). <code>malloc</code> تُرجع عنوانًا محاذى بما يكفي لأي نوع أساسي (<code>max_align_t</code>)، فلا تقلق عند الاستخدام العادي. ولمحاذاة أكبر استخدم <code>aligned_alloc</code> (C11).</p>@@0@@
<h2>التنظيف الموحّد</h2><p>الدوال التي تحجز عدة موارد تحتاج مسار تنظيف واحد. نمط شائع: استخدام <code>goto cleanup</code> في نهاية الدالة (استخدام مقبول ومعتمد في كود النواة) بدل تكرار free في كل فرع.</p>@@1@@
<h2>قواعد عملية</h2><ul><li>اضبط المؤشر NULL بعد التحرير.</li><li>لا تحتفظ بمؤشر داخلي لذاكرة قد تتحرك بـ realloc.</li><li>استخدم <code>sizeof *p</code> بدل <code>sizeof(type)</code>.</li><li>اختبر بـ ASan وValgrind.</li></ul>`,
code:[String.raw`#include <stdalign.h>
#include <stdlib.h>
#include <stdio.h>

int main(void) {
    printf("max align = %zu\n", alignof(max_align_t));
    void *p = aligned_alloc(64, 128);        // size multiple of alignment
    printf("aligned: %d\n", ((size_t)p % 64) == 0);
    free(p);
    return 0;
}`,String.raw`int build_report(const char *path) {
    int rc = -1;
    FILE *f = NULL; char *buf = NULL;

    f = fopen(path, "r");
    if (!f) goto cleanup;
    buf = malloc(4096);
    if (!buf) goto cleanup;

    /* ... use f and buf ... */
    rc = 0;
cleanup:
    free(buf);                    // free(NULL) is safe
    if (f) fclose(f);
    return rc;
}`],
mistakes:["عدم تحديد من يحرر الذاكرة.","تكرار free في كل فرع بدل مسار موحد.","استخدام aligned_alloc بحجم ليس مضاعفًا للمحاذاة."],
best:["وثّق ownership في الواجهات.","مسار تنظيف واحد لكل دالة."],
quiz:[{q:"ما الذي تضمنه malloc من ناحية المحاذاة؟",o:["مناسبة لأي نوع أساسي","محاذاة 1 byte","محاذاة 4096"],a:0,why:"لأنها مضاعفة max_align_t."},{t:1,q:"استخدام goto cleanup لتجميع التنظيف أسلوب مقبول في كود C الاحترافي.",a:1,why:"يمنع التكرار وأخطاء التسريب."},{q:"ما فائدة التسمية create/destroy؟",o:["توضيح من يملك الذاكرة","تسريع البرنامج","إلزام المترجم"],a:0,why:"تجعل الملكية ظاهرة."}],
summary:"حدد المالك، وافهم المحاذاة، ووحّد مسار التنظيف، وصفّر المؤشر بعد free.",next:"Structures, Unions and typedef."},
{id:"error-handling",stage:9,title:"Error Handling Patterns",min:40,
intro:"أي عملية قد تفشل: ملف غير موجود، ذاكرة لا تكفي، مدخل غير صالح. التعامل المنظم مع الأخطاء هو ما يفرّق برنامجًا موثوقًا عن آخر ينهار.",
obj:["استخدام رموز الإرجاع وerrno","كتابة دوال تُبلغ عن الفشل بوضوح","فهم assert مقابل معالجة الأخطاء"],
body:`<h2>الطرق الشائعة</h2><ul><li><b>رمز إرجاع:</b> 0 نجاح وقيمة سالبة أو غير صفرية خطأ.</li><li><b>NULL:</b> للدوال التي ترجع مؤشرًا.</li><li><b>errno:</b> متغير يضبطه النظام والمكتبة ويُقرأ فورًا بعد الفشل، ويُحوَّل لنص بـ <code>strerror</code> أو <code>perror</code>.</li></ul>
<div class="note">لا تفحص errno إلا بعد أن تتأكد أن الدالة فشلت فعلًا، فبعض الدوال قد تغيّره في حالة النجاح.</div>@@0@@
<h2>تصميم واجهة تُبلغ بالفشل</h2><p>أعد enum لرموز الأخطاء بدل أرقام سحرية، وأعد النتيجة عبر مؤشر خرج، وتحقق من كل استدعاء.</p>@@1@@
<h2>assert مقابل الأخطاء</h2><p><code>assert</code> لأخطاء <b>المبرمج</b> (شرط يجب ألا يحدث أبدًا)، ويُلغى في النسخة النهائية بـ NDEBUG. أما الأخطاء المتوقعة (ملف مفقود، مدخل خاطئ) فتُعالج بمنطق عادي.</p>
<h2>سياسة واضحة</h2><p>قرر أين تُعالج الأخطاء: طبقة منخفضة تُبلغ، وطبقة عليا تقرر (إعادة المحاولة أو إنهاء). ولا تبتلع الخطأ بصمت.</p>`,
code:[String.raw`#include <errno.h>
#include <stdio.h>
#include <string.h>

FILE *f = fopen("missing.txt", "r");
if (!f) {
    fprintf(stderr, "open failed: %s\n", strerror(errno));
    return 1;
}
fclose(f);`,String.raw`typedef enum { OK = 0, ERR_NULL, ERR_RANGE, ERR_NOMEM } Status;

Status safe_divide(int a, int b, int *out) {
    if (!out) return ERR_NULL;
    if (b == 0) return ERR_RANGE;
    *out = a / b;
    return OK;
}
// if (safe_divide(10, 0, &r) != OK) { /* handle */ }`],
mistakes:["تجاهل القيم المرجعة.","قراءة errno بعد استدعاءات أخرى.","استخدام assert لمدخلات المستخدم."],
best:["اجعل رموز الأخطاء موثقة.","عالج الخطأ عند الطبقة المناسبة."],
quiz:[{q:"متى نقرأ errno؟",o:["فورًا بعد فشل الدالة","دائمًا قبل الاستدعاء","في نهاية البرنامج"],a:0,why:"لأنها قد تتغير باستدعاءات لاحقة."},{t:1,q:"assert مناسب للتحقق من مدخلات المستخدم.",a:0,why:"هو لأخطاء المبرمج فقط."},{q:"أي خيار أفضل لرموز الأخطاء؟",o:["enum بأسماء واضحة","أرقام سحرية","نصوص"],a:0,why:"أوضح وأسهل في الفحص."}],
summary:"استخدم رموز إرجاع واضحة وerrno بحذر، واحتفظ بـ assert لأخطاء المبرمج، ولا تبتلع الأخطاء.",next:"Compilation Pipeline and Linking."}];
