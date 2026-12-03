// Deep-dive content merged into lessons by id (mech, inter, adv, walk, real, ex, quiz)
window.EXTRA={
"first-program":{
mech:`<p>عند تشغيل <code>gcc hello.c</code> يحدث التالي: الـ <b>preprocessor</b> يوسّع <code>#include &lt;stdio.h&gt;</code> فيلصق محتوى الملف الرأسي (تعريفات فقط وليس تنفيذ printf). ثم الـ <b>compiler</b> يحوّل الكود إلى assembly خاص بمعالجك، ثم الـ <b>assembler</b> ينتج object file فيه machine code ورموز غير محلولة مثل <code>printf</code>.</p><p>أخيرًا الـ <b>linker</b> يربط الملف بمكتبة C القياسية (libc) ويضيف كود البداية (<code>_start</code>) الذي يجهّز البيئة ثم يستدعي <code>main</code>، وعند عودتها يستدعي <code>exit</code> بالقيمة المرجعة. الناتج ملف بصيغة ELF على Linux أو PE على Windows.</p><div class="note">معنى هذا: main ليست أول ما يعمل فعليًا، بل هي أول دالة تكتبها أنت ويستدعيها كود بدء التشغيل.</div>`,
inter:{t:"<p>برنامج يقرأ وسائط سطر الأوامر: <code>argc</code> عدد الوسائط و <code>argv</code> مصفوفة نصوص، والعنصر الأول هو اسم البرنامج.</p>",c:String.raw`#include <stdio.h>

int main(int argc, char *argv[]) {
    printf("args=%d\n", argc);
    for (int i = 0; i < argc; i++)
        printf("[%d] %s\n", i, argv[i]);
    return 0;
}`},
adv:{t:"<p>استخدام ثوابت <code>EXIT_SUCCESS</code> و <code>EXIT_FAILURE</code> من <code>stdlib.h</code> يجعل رمز الخروج قابلًا للنقل بين الأنظمة، ويمكن قراءته في الـ shell بالأمر <code>echo $?</code>.</p>",c:String.raw`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    if (puts("start") == EOF)
        return EXIT_FAILURE;   // output failed
    return EXIT_SUCCESS;
}`},
walk:["السطر 1: يجلب تعريف printf و puts حتى يتحقق الـ compiler من استخدامهما.","<code>int main(void)</code>: نقطة الدخول وتُرجع int لنظام التشغيل، و void تعني بلا وسائط.","الاستدعاء <code>printf</code> يرسل النص إلى stdout وهو مخزَّن (buffered) فقد يتأخر ظهوره حتى سطر جديد أو نهاية البرنامج.","<code>return 0</code> يصبح رمز الخروج الذي تقرؤه الـ shell أو سكربتات البناء."],
real:["كل أدوات سطر الأوامر في Linux مكتوبة بهذا الهيكل نفسه (argc / argv).","أنظمة البناء تعتمد على رمز الخروج لمعرفة نجاح الخطوة أو فشلها.","أنظمة التشغيل ومحركات قواعد البيانات تبدأ من main مثلك."],
ex:[["اكتب برنامجًا يطبع اسمك وسطرين من مقدمة عنك، كل منها في سطر.","استخدم ثلاث استدعاءات printf وفي كل منها \\n."],["عدّل برنامج argv ليطبع عدد الوسائط ما عدا اسم البرنامج.","الوسائط الفعلية عددها argc - 1."],["اجعل البرنامج يُرجع EXIT_FAILURE عندما لا تُعطيه أي وسيط.","قارن argc مع 1."]],
quiz:[{q:"ما أول عنصر في argv؟",o:["اسم البرنامج","أول وسيط يكتبه المستخدم","NULL"],a:0,why:"argv[0] عادة اسم البرنامج أو مساره."},
{t:1,q:"main هي أول ما ينفذ فعليًا في العملية.",a:0,why:"كود بدء التشغيل (_start) يعمل أولًا ثم يستدعي main."},
{q:"أي أمر يعرض رمز خروج آخر برنامج في الـ shell؟",o:["echo $?","exit","gcc -E"],a:0,why:"المتغير ? يحمل رمز الخروج الأخير."}]},
"variables-types":{
mech:`<p>الـ compiler يحسب لكل متغير محلي موضعًا ثابتًا (offset) داخل stack frame للدالة، ويخزن القيمة بصيغة ثنائية حسب النوع. <code>int</code> يُخزَّن عادة كـ 4 bytes بصيغة two's complement، وعلى معظم المعالجات بترتيب little-endian.</p><p>الأعداد الحقيقية تُخزَّن بمعيار <b>IEEE 754</b>: بت إشارة، وأس (exponent)، وكسر (mantissa). لذلك القيمة 0.1 لا تُمثَّل بدقة في الثنائي، وتظهر فروق صغيرة عند الجمع.</p><div class="note">المحاذاة (alignment): يضع الـ compiler المتغيرات في عناوين تناسب حجمها لتسريع الوصول.</div>`,
inter:{t:"<p>مقارنة دقة float و double، وفخ مقارنة الأعداد الحقيقية بـ ==.</p>",c:String.raw`float a = 0.1f;
double b = 0.1;
printf("%.10f\n", a);
printf("%.20f\n", b);
printf("%d\n", 0.1 + 0.2 == 0.3);   // 0 (false)`},
adv:{t:"<p>حدود الأنواع في <code>limits.h</code>، والالتفاف (wrap-around) في unsigned.</p>",c:String.raw`#include <limits.h>

printf("%d %u\n", INT_MAX, UINT_MAX);
unsigned char c = 250;
c += 10;
printf("%d\n", c);      // 4  (260 mod 256)`},
walk:["الأسطر الأولى تُظهر أن float يعطي دقة أقل من double بنفس القيمة.","المقارنة بـ == تعطي 0 لأن المجموع 0.30000000000000004 تقريبًا.","INT_MAX هو أكبر int على منصتك، و UINT_MAX أكبر unsigned.","c += 10 يتجاوز 255 فيلتف الناتج إلى 4 لأن unsigned يعمل بمقياس 256."],
real:["الأنظمة المالية تتجنب float وتستخدم أعدادًا صحيحة (مثلًا بالقروش).","الأنظمة المدمجة تختار النوع الأصغر الكافي لتوفير الذاكرة.","البروتوكولات والملفات تستخدم أنواعًا ثابتة الحجم مثل uint32_t."],
ex:[["اطبع حجم كل من char و short و int و long و float و double على جهازك.","استخدم sizeof مع %zu."],["اكتب دالة تقارن عددين حقيقيين بسماحية epsilon.","تحقق أن الفرق المطلق أقل من 1e-9 مثلًا."],["جرّب تعريف int وأسند له INT_MAX ثم أضف 1 واشرح لماذا لا نعتمد على النتيجة.","signed overflow هو undefined behavior."]],
quiz:[{q:"لماذا يطبع 0.1 + 0.2 == 0.3 القيمة 0؟",o:["لأن الأعداد الحقيقية لا تُمثَّل بدقة في الثنائي","خطأ في printf","لأن == لا تعمل مع double"],a:0,why:"التمثيل التقريبي في IEEE 754."},
{q:"ناتج unsigned char c = 250; c += 10؟",o:["260","4","255"],a:1,why:"الالتفاف بمقياس 256."},
{t:1,q:"الملف limits.h يحتوي ثوابت مثل INT_MAX.",a:1,why:"وتعرّف حدود الأنواع الصحيحة."}]},
"pointer-basics":{
mech:`<p>المؤشر متغير عادي قيمته <b>عنوان</b>، وحجمه 8 bytes في نظام 64-bit. نوعه (<code>int *</code> مثلًا) لا يغيّر حجمه لكنه يخبر الـ compiler كم byte يقرأ وكيف يفسّرها عند الـ dereference.</p><p>تخيّل: <code>x</code> عند العنوان 0x1000 وقيمته 25، و <code>p</code> عند 0x1008 وقيمته 0x1000. التعبير <code>*p</code> يعني: اذهب إلى 0x1000 واقرأ int. وتعديل <code>*p</code> يعدّل x نفسه لأنهما نفس الخانة.</p><div class="note">الفرق: <code>p</code> هو العنوان، <code>*p</code> هو القيمة المخزنة عنده، و <code>&amp;p</code> هو عنوان المؤشر نفسه.</div>`,
inter:{t:"<p>مؤشر إلى مؤشر: يسمح بتغيير مؤشر داخل دالة أخرى.</p>",c:String.raw`int x = 7;
int *p = &x;
int **pp = &p;
**pp = 9;
printf("%d\n", x);     // 9`},
adv:{t:"<p>دالة swap عامة بدون معرفة النوع باستخدام <code>void *</code> و memcpy.</p>",c:String.raw`#include <string.h>

void swap_any(void *a, void *b, size_t n) {
    unsigned char tmp[64];          // assumes n <= 64
    memcpy(tmp, a, n);
    memcpy(a, b, n);
    memcpy(b, tmp, n);
}`},
walk:["<code>int *p = &x</code> يخزن عنوان x في p.","<code>**pp</code> يفك مستويين: pp → p → x.","في swap_any نمرر العناوين وعدد bytes لأن void * لا يعرف حجم النوع.","memcpy ينسخ bytes خام، ولذلك يجب ألا تتداخل المناطق."],
real:["معاملات الإخراج (out parameters) مثل scanf تعتمد على تمرير العناوين.","القوائم المرتبطة والأشجار كلها مؤشرات بين عقد.","برامج التشغيل تتعامل مع مسجلات العتاد عبر مؤشرات إلى عناوين ثابتة."],
ex:[["اكتب دالة minmax(int a, int b, int *mn, int *mx) تضع الأصغر والأكبر في المؤشرين.","استخدم if لتحديد الأصغر ثم اكتب عبر *mn و *mx."],["اطبع عنوان متغير وعنوان مؤشر يشير إليه بـ %p وفسّر الفرق.","حوّل العنوان إلى (void *) عند الطباعة."],["جرّب تعريف مؤشر int *p = NULL ثم قراءة *p وراقب ما يحدث (بدون أن تعتمد عليه).","هذا undefined behavior وغالبًا ينتهي بـ crash."]],
quiz:[{q:"ما حجم المؤشر على نظام 64-bit؟",o:["8 bytes","4 bytes","حسب النوع المشار إليه"],a:0,why:"كل المؤشرات للبيانات 8 bytes عادة."},
{q:"ما معنى &p إذا كان p مؤشرًا؟",o:["عنوان المؤشر نفسه","قيمة x","خطأ"],a:0,why:"للمؤشر عنوان مثل أي متغير."},
{t:1,q:"void * يمكن dereference مباشرة بدون cast.",a:0,why:"لا يمكن لأن حجم النوع غير معروف."}]},
"pointers-arrays":{
mech:`<p>عند استخدام اسم المصفوفة في تعبير يتحول (decays) إلى مؤشر لأول عنصر، لذلك <code>a[i]</code> تعرّفها اللغة بأنها <code>*(a + i)</code>. وجمع <code>i</code> إلى المؤشر يزيد العنوان بمقدار <code>i * sizeof(*a)</code>.</p><p>الفرق بين مؤشرين من نفس المصفوفة ناتجه <code>ptrdiff_t</code> بعدد العناصر لا bytes. ويُسمح بمؤشر يشير إلى ما بعد آخر عنصر (one-past-end) للمقارنة فقط، دون dereference.</p><div class="note">استثناءات التحول: <code>sizeof a</code> و <code>&amp;a</code> يعاملان المصفوفة كمصفوفة كاملة.</div>`,
inter:{t:"<p>المرور على مصفوفة بمؤشر بدل فهرس.</p>",c:String.raw`int a[] = {1, 2, 3, 4};
for (int *p = a; p < a + 4; p++)
    printf("%d ", *p);        // 1 2 3 4`},
adv:{t:"<p>تنفيذ strlen بالمؤشرات: نمشي حتى '\\0' ثم نطرح العنوانين.</p>",c:String.raw`#include <stddef.h>

size_t my_strlen(const char *s) {
    const char *p = s;
    while (*p) p++;
    return (size_t)(p - s);
}`},
walk:["المؤشر p يبدأ عند a ويتحرك عنصرًا واحدًا في كل دورة.","الشرط p < a + 4 يتوقف عند one-past-end.","في my_strlen الحلقة تتوقف عند أول byte قيمته 0.","الطرح p - s يعطي عدد الـ chars بين العنوانين."],
real:["دوال المكتبة القياسية (strlen, memcpy) تعمل بمؤشرات.","معالجة الصور والصوت تمر على buffers بمؤشرات سريعة.","تحليل النصوص والبروتوكولات يتحرك بمؤشر على الـ buffer."],
ex:[["اكتب دالة تعكس مصفوفة int باستخدام مؤشرين: واحد من البداية وآخر من النهاية.","بدّل العنصرين ثم قرّب المؤشرين حتى يلتقيا."],["اكتب my_strcpy(char *dst, const char *src).","انسخ حتى تنسخ '\\0' أيضًا."],["اشرح لماذا sizeof لمعامل مصفوفة داخل دالة يعطي حجم مؤشر.","المصفوفة تحوّلت إلى مؤشر عند التمرير."]],
quiz:[{q:"أي تعبير يساوي i[a]؟",o:["a[i]","&a[i]","a+i"],a:0,why:"a[i] تعني *(a+i) والجمع تبادلي."},
{t:1,q:"الفرق بين مؤشرين لنفس المصفوفة يُقاس بعدد العناصر.",a:1,why:"والناتج من نوع ptrdiff_t."},
{q:"ما نتيجة sizeof(a) داخل الدالة التي استلمت a كوسيط مصفوفة؟",o:["حجم مؤشر","حجم المصفوفة كاملة","0"],a:0,why:"الوسيط مؤشر في الحقيقة."}]},
"stack-heap":{
mech:`<p>تقسّم العملية ذاكرتها إلى مناطق: <b>Text</b> (الكود) و <b>Data/BSS</b> (المتغيرات العامة والـ static) و <b>Heap</b> و <b>Stack</b>. يتحرك الـ stack تلقائيًا مع كل استدعاء دالة (stack frame) وحجمه محدود نسبيًا، بينما الـ heap كبير ويُدار بطلبك.</p><p>تحجز <code>malloc</code> من مدير ذاكرة في libc يطلب صفحات من نظام التشغيل (brk أو mmap) ويقسمها إلى blocks، ويحتفظ بمعلومات صغيرة (metadata) قبل كل block. <code>free</code> لا تُرجع الذاكرة للنظام دائمًا بل تعيد block إلى قائمة الفراغات لإعادة استخدامه.</p><div class="note">لهذا الكتابة خارج حدود block تفسد metadata المجاور وقد ينهار البرنامج لاحقًا وفي مكان بعيد عن الخطأ.</div>`,
inter:{t:"<p>مصفوفة ديناميكية تنمو بمضاعفة السعة (amortized O(1) لكل إضافة).</p>",c:String.raw`typedef struct { int *d; size_t n, cap; } Vec;

int push(Vec *v, int x) {
    if (v->n == v->cap) {
        size_t c = v->cap ? v->cap * 2 : 4;
        int *t = realloc(v->d, c * sizeof *t);
        if (!t) return -1;
        v->d = t; v->cap = c;
    }
    v->d[v->n++] = x;
    return 0;
}`},
adv:{t:"<p>قاعدة الملكية: الدالة التي تحجز وتُرجع المؤشر تنقل المسؤولية للمستدعي.</p>",c:String.raw`#include <stdlib.h>
#include <string.h>

char *dup(const char *s) {
    size_t n = strlen(s) + 1;
    char *p = malloc(n);
    if (p) memcpy(p, s, n);
    return p;               // caller must free
}`},
walk:["push يتحقق هل امتلأت السعة، فإن امتلأت يضاعفها.","realloc تُسند أولًا لمتغير مؤقت t حتى لا نفقد المؤشر الأصلي عند الفشل.","dup تحسب الطول مع '\\0' ثم تنسخ بـ memcpy.","المستدعي يستلم المؤشر ويصبح مسؤولًا عن free."],
real:["المتصفحات ومحركات الألعاب تدير heap ضخمًا بمخصصات خاصة (allocators).","الحاويات الديناميكية (vector وhash tables) تعتمد هذا النمط.","الأنظمة المدمجة تتجنب heap أو تستخدم pools ثابتة لتفادي fragmentation."],
ex:[["اكتب دالة تحجز مصفوفة n عنصرًا وتملؤها بـ 0 وتُرجعها، مع التعامل مع فشل الحجز.","استخدم calloc وافحص NULL."],["اكتب Vec_free تحرر الذاكرة وتصفّر الحقول.","free(v->d) ثم d = NULL و n = cap = 0."],["اشرح الفرق بين stack overflow و heap overflow.","الأول بتجاوز حجم الـ stack بالتعمق في الاستدعاءات، والثاني بالكتابة خارج block."]],
quiz:[{q:"أين تُخزَّن المتغيرات المحلية العادية؟",o:["Stack","Heap","Text"],a:0,why:"في stack frame الدالة."},
{q:"لماذا نستخدم متغيرًا مؤقتًا مع realloc؟",o:["حتى لا نفقد المؤشر الأصلي عند الفشل","لتسريعها","مطلوب بالمعيار"],a:0,why:"عند الفشل تُرجع NULL ويبقى القديم صالحًا."},
{t:1,q:"free تُرجع دائمًا الذاكرة فورًا إلى نظام التشغيل.",a:0,why:"غالبًا تعيدها لمدير الذاكرة لإعادة الاستخدام."}]},
"memory-errors":{
mech:`<p>هذه الأخطاء undefined behavior لأن المعيار لا يحدد ماذا يحدث. عمليًا: الكتابة خارج block تفسد بيانات block مجاور أو metadata المدير، و use after free قد تقرأ بيانات تغيّرت لأن الذاكرة أُعيد استخدامها، و double free قد يفسد قوائم الفراغات.</p><p>الأدوات: <b>AddressSanitizer</b> يضيف "ذاكرة ظل" (shadow memory) تسجل صلاحية كل 8 bytes، ويضع مناطق حمراء (redzones) حول الـ blocks ويؤجل إعادة الاستخدام ليكشف الأخطاء. <b>Valgrind</b> ينفّذ البرنامج داخل محاكي ويراقب كل وصول.</p><div class="note">انتبه: الأخطاء الأمنية الشهيرة (exploits) مبنية في الغالب على buffer overflow و use after free.</div>`,
inter:{t:"<p>تسريب ينتج عن خروج مبكر قبل free.</p>",c:String.raw`int f(int n) {
    char *b = malloc(100);
    if (!b) return -1;
    if (n < 0) return -2;     // leak: b never freed
    free(b);
    return 0;
}`},
adv:{t:"<p>نمط goto cleanup: مخرج واحد يحرر كل الموارد، وهو شائع في كود C الاحترافي (مثل نواة Linux).</p>",c:String.raw`int load(const char *path) {
    int rc = -1;
    char *buf = NULL;
    FILE *f = fopen(path, "r");
    if (!f) return -1;
    buf = malloc(1024);
    if (!buf) goto done;
    /* use buf and f */
    rc = 0;
done:
    free(buf);                /* free(NULL) is safe */
    fclose(f);
    return rc;
}`},
walk:["في المثال الأول المسار n < 0 يخرج دون تحرير b.","في الحل نجمع كل الخروج في وسم done.","تهيئة buf بـ NULL تجعل free آمنة حتى لو لم نحجز.","نغلق الملف في كل المسارات مرة واحدة فقط."],
real:["الخوادم التي تعمل لأيام تنهار من تسريب بسيط يتراكم.","ثغرات Heartbleed وأمثالها بسبب قراءة خارج الحدود.","شركات البرمجيات تشغّل ASan في الاختبار الآلي لكل تعديل."],
ex:[["جرّب برنامجًا فيه use after free وشغّله مع -fsanitize=address ولاحظ التقرير.","اقرأ سطر المكان الذي حُرر فيه وسطر الاستخدام."],["أصلح دالة تنسخ نصًا إلى buffer صغير باستخدام snprintf.","مرّر sizeof buf كحد."],["حوّل دالة فيها ثلاث exits إلى نمط goto cleanup.","ابدأ بتهيئة كل المؤشرات بـ NULL."]],
quiz:[{q:"ما وظيفة redzones في ASan؟",o:["كشف الكتابة خارج حدود الـ block","تسريع البرنامج","ضغط الذاكرة"],a:0,why:"مناطق محرمة حول كل block."},
{t:1,q:"free(NULL) آمنة.",a:1,why:"المعيار يضمن أنها لا تفعل شيئًا."},
{q:"أي خطأ يحدث عند الخروج المبكر دون free؟",o:["memory leak","double free","use after free"],a:0,why:"الذاكرة تبقى محجوزة بلا مؤشر."}]}
};
