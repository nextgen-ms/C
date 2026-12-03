Object.assign(window.DEEP,{
"number-systems":{h:`<h2>تعمّق: التحويل والتمثيل</h2>
<p>للتحويل من عشري إلى ثنائي اقسم على 2 وسجّل البواقي من الأسفل للأعلى. مثال: 13 ← 1101. وكل خانة hex تساوي 4 bits بالضبط، لذلك <code>0xFF</code> = <code>1111 1111</code>، وهذا سبب استخدام Hex في العناوين والأقنعة.</p>
<pre class="code dg">13 / 2 = 6 r1
 6 / 2 = 3 r0
 3 / 2 = 1 r1
 1 / 2 = 0 r1   →  1101 (read bottom-up)</pre>
<h2>الوحدات والحدود</h2><p>n bit تعطي 2<sup>n</sup> قيمة: 8 bits ← 256 قيمة (0..255)، و16 bit ← 65536. وتمثيل الأعداد السالبة يتم بطريقة two's complement، فنطاق signed 8-bit هو من -128 إلى 127.</p>@@0@@
<h2>تطبيقات عملية</h2><ul><li>ألوان الويب مثل <code>#FF9A1F</code> هي ثلاثة bytes بـ Hex.</li><li>عناوين الذاكرة وأقنعة الشبكة تُكتب بـ Hex أو Binary.</li></ul>`,
code:[String.raw`#include <stdio.h>
int main(void) {
    unsigned n = 13;
    for (int i = 7; i >= 0; i--) putchar((n >> i) & 1 ? '1' : '0');
    printf("  = 0x%X\n", n);     // 00001101  = 0xD
    return 0;
}`],
quiz:[{q:"كم bits تقابل خانة Hex واحدة؟",o:["4","8","2"],a:0,why:"16 = 2^4."},{t:1,q:"signed 8-bit يغطي من -128 إلى 127.",a:1,why:"256 قيمة موزعة بين سالب وموجب."}]},
"printf-scanf":{h:`<h2>تعمّق: ما يحدث داخل scanf</h2>
<p>الإدخال يُقرأ من <b>buffer</b>؛ عند كتابة <code>12\\n</code> تقرأ <code>%d</code> الرقم وتترك <code>\\n</code> في الـ buffer. لذلك قراءة <code>%c</code> بعدها تأخذ <code>\\n</code> بدل الحرف المتوقع. الحل: مسافة قبل المحدد <code>" %c"</code> لتتجاوز الفراغات.</p>
<h2>القراءة الآمنة</h2><p>مع النصوص حدّد الحجم <code>%19s</code> أو استخدم <code>fgets</code> لأن <code>%s</code> بدون حد قد يتجاوز الـ buffer. وتحويل النص إلى رقم يتم بـ <code>strtol</code> التي تخبرك أين توقف التحويل.</p>@@0@@
<h2>تطبيقات عملية</h2><p>برامج القوائم والحاسبات تعتمد على قراءة مدخلات وفحصها قبل الاستخدام، ولا يُثق بمدخلات المستخدم أبدًا.</p>`,
code:[String.raw`char line[64];
if (!fgets(line, sizeof line, stdin)) return 1;
char *end;
long v = strtol(line, &end, 10);
if (end == line) { puts("not a number"); return 1; }
printf("value=%ld\n", v);`],
quiz:[{q:"لماذا يفشل %c بعد %d أحيانًا؟",o:["يقرأ \\n المتبقي في الـ buffer","خطأ في المترجم","لأن %c قديم"],a:0,why:"الـ newline يبقى بعد قراءة الرقم."},{t:1,q:"%s بدون تحديد عرض قد يسبب buffer overflow.",a:1,why:"لا تعرف scanf حجم المصفوفة."}]},
"bitwise":{h:`<h2>تعمّق: حيل شائعة بالـ bits</h2>
<ul><li><b>فحص الزوجية:</b> <code>(n &amp; 1) == 0</code> أسرع تعبيرًا من <code>%</code> في النية.</li><li><b>قوة 2:</b> <code>n &amp;&amp; !(n &amp; (n-1))</code>.</li><li><b>تبديل بدون متغير:</b> <code>a ^= b; b ^= a; a ^= b;</code> (يفشل إذا كان a و b نفس الكائن).</li><li><b>عد bits:</b> <code>n &amp;= n-1</code> يمسح أقل bit مضبوط في كل دورة.</li></ul>
<pre class="code dg">n = 0b1100
n-1 = 0b1011
n & (n-1) = 0b1000   ← lowest set bit cleared</pre>
<h2>الإزاحة والإشارة</h2><p>إزاحة <code>unsigned</code> لليمين تدخل أصفارًا (logical)، أما signed فسلوك الإزاحة لليمين على السالب implementation-defined. لذا استخدم unsigned دائمًا.</p>@@0@@
<h2>تطبيقات عملية</h2><p>تعبئة حقول متعددة في byte واحد (protocols)، وإدارة الصلاحيات، والتحكم في مسجلات العتاد (registers).</p>`,
code:[String.raw`unsigned popcount(unsigned n) {
    unsigned c = 0;
    while (n) { n &= n - 1; c++; }
    return c;
}   // popcount(0xF0) == 4`],
quiz:[{q:"ماذا يفعل n &= n - 1؟",o:["يمسح أقل bit مضبوط","يقلب كل البتات","يضاعف n"],a:0,why:"يستخدم لعد البتات المضبوطة."},{t:1,q:"الإزاحة لليمين على unsigned تدخل أصفارًا.",a:1,why:"وهي logical shift."}]},
"if-loops":{h:`<h2>تعمّق: تتبع الحلقات وتعقيدها</h2>
<p>تتبع الحلقة (loop tracing) يتم بجدول للقيم في كل دورة. الحلقات المتداخلة تتضاعف دوراتها: حلقة n داخل حلقة n تنفذ n² مرة، وهذا ما يسمى تعقيد <b>O(n²)</b>.</p>
<pre class="code dg">i  j  output
1  1  *
2  1  *
2  2  **   (inner loop repeats i times)</pre>
<h2>أخطاء الحدود (off-by-one)</h2><p>الحلقة <code>for (i = 0; i &lt; n; i++)</code> هي النمط القياسي للمصفوفات. أي تغيير في <code>&lt;</code> أو بداية العد غالبًا مصدر خطأ. وحلقة <code>while (1)</code> أو <code>for (;;)</code> حلقة لا نهائية مقصودة تنتهي بـ <code>break</code>.</p>@@0@@
<h2>تطبيقات عملية</h2><p>قراءة مدخلات حتى الانتهاء، والبحث في بيانات، وطباعة الأنماط، وكلها حلقات متداخلة أو شرطية.</p>`,
code:[String.raw`for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= i; j++) putchar('*');
    putchar('\n');
}
/* *
   **
   ***
   ****  */`],
quiz:[{q:"كم مرة يُنفَّذ الجسم في حلقتين متداخلتين كل منهما n؟",o:["n²","2n","n"],a:0,why:"كل دورة خارجية تنفذ n دورة داخلية."},{t:1,q:"for(;;) حلقة لا نهائية ما لم يوجد break أو return.",a:1,why:"الشرط الفارغ يعتبر دائمًا true."}]},
"switch-loops":{h:`<h2>تعمّق: switch داخل الـ compiler</h2>
<p>قد يحوّل الـ compiler switch إلى <b>jump table</b> عندما تكون القيم متقاربة، فيقفز مباشرة إلى الحالة بدل سلسلة if، وهذا أسرع. ويمكنه استخدام بحث ثنائي إن كانت القيم متباعدة.</p>
<h2>Fallthrough المقصود</h2><p>يُفيد في تجميع حالات تشترك في نفس التنفيذ. اكتب تعليقًا واضحًا، وتفعيل <code>-Wimplicit-fallthrough</code> ينبهك للحالات غير المقصودة. ومتغيرات داخل <code>case</code> تحتاج أقواسًا <code>{ }</code> لتفادي أخطاء التعريف.</p>@@0@@
<h2>تطبيقات عملية</h2><p>قوائم الخيارات، وآلات الحالة (state machines)، وتفسير أوامر المستخدم.</p>`,
code:[String.raw`switch (c) {
    case 'a': case 'e': case 'i': case 'o': case 'u':
        puts("vowel");          // intentional grouping
        break;
    default:
        puts("other");
}`],
quiz:[{q:"أي علم يحذر من fallthrough غير المقصود؟",o:["-Wimplicit-fallthrough","-O3","-g"],a:0,why:"يفعّل تحذيرات الحالات المتتابعة."},{t:1,q:"switch قد تُترجم إلى jump table.",a:1,why:"عندما تكون القيم متقاربة."}]},
"scope-storage":{h:`<h2>تعمّق: Storage Duration والـ Linkage</h2>
<p>لكل كائن في C <b>storage duration</b>: <code>automatic</code> (محلي، على الـ stack)، <code>static</code> (طوال البرنامج: globals و static)، <code>allocated</code> (الـ heap). والـ <b>linkage</b> يحدد رؤية الاسم بين الملفات: external (افتراضي للدوال والمتغيرات العامة) أو internal (مع static).</p>
<pre class="code dg">automatic → Stack  (dies at block end)
static    → Data/BSS (lives for the whole program)
allocated → Heap   (until free)</pre>
<h2>التهيئة</h2><p>المتغيرات static والعامة تُهيَّأ بصفر تلقائيًا (تذهب إلى BSS)، أما المحلية فلا. و <code>register</code> مجرد اقتراح للـ compiler ولا يمكن أخذ عنوانه.</p>@@0@@
<h2>تطبيقات عملية</h2><p>عدّاد داخلي بـ static، وإخفاء دوال مساعدة داخل ملف .c، وتجنب تلوث الـ namespace بين الوحدات.</p>`,
code:[String.raw`static int helper(int x) { return x * 2; }   // internal linkage

int next_id(void) {
    static int id;      // zero-initialized once
    return ++id;
}`],
quiz:[{q:"أين تعيش المتغيرات static؟",o:["Data/BSS","Stack","Heap"],a:0,why:"عمرها طوال البرنامج."},{t:1,q:"المتغيرات المحلية العادية تُهيَّأ بصفر تلقائيًا.",a:0,why:"خطأ، قيمتها غير محددة حتى تهيئتها."}]},
"arrays-strings":{h:`<h2>تعمّق: النصوص والذاكرة</h2>
<p>الفرق بين <code>char s[] = "Hi"</code> و <code>char *p = "Hi"</code>: الأول <b>نسخة</b> قابلة للتعديل على الـ stack، والثاني مؤشر إلى string literal في الذاكرة للقراءة فقط، وتعديله undefined behavior.</p>
<pre class="code dg">char s[] = "Hi";   → ['H']['i']['\\0']  (modifiable copy)
char *p  = "Hi";   → p ──▶ read-only literal</pre>
<h2>دوال string.h بالتفصيل</h2><ul><li><code>strlen</code> تعدّ حتى \\0 ولا تحسبه.</li><li><code>strcpy</code> لا تفحص الحجم؛ استخدم <code>snprintf</code>.</li><li><code>strncpy</code> قد لا تضيف \\0 إذا امتلأت الوجهة.</li><li><code>strcmp</code> تقارن حرفًا بحرف وتعيد الفرق.</li></ul>@@0@@
<h2>تطبيقات عملية</h2><p>تحليل المدخلات، ومعالجة ملفات النصوص، وبناء رسائل منسقة.</p>`,
code:[String.raw`char dst[8];
const char *src = "NextGen Academy";
snprintf(dst, sizeof dst, "%s", src);   // safe: truncated and terminated
printf("%s (%zu)\n", dst, strlen(dst)); // NextGen (7)`],
quiz:[{q:"ما خطورة تعديل char *p = \"Hi\"؟",o:["undefined behavior","لا شيء","يعمل دائمًا"],a:0,why:"string literal للقراءة فقط."},{t:1,q:"strncpy قد لا تضيف \\0 في نهاية الوجهة.",a:1,why:"إذا كان المصدر أطول من الحد."}]},
"arrays-2d":{h:`<h2>تعمّق: الذاكرة والحساب</h2>
<p>عنوان <code>m[r][c]</code> = بداية المصفوفة + (r × عدد الأعمدة + c) × حجم العنصر. لهذا يحتاج الـ compiler لعدد الأعمدة. المرور صفًا بصف يطابق ترتيب الذاكرة فيستفيد من الـ cache، أما المرور عمودًا بعمود فأبطأ على المصفوفات الكبيرة.</p>
<pre class="code dg">m[2][3] in memory:
[ m00 m01 m02 | m10 m11 m12 ]
index = r*3 + c</pre>
<h2>بدائل</h2><p>لمصفوفات بحجم غير ثابت نستخدم مصفوفة 1D بحجم <code>rows*cols</code> مع حساب الفهرس يدويًا، أو مصفوفة مؤشرات. ومصفوفات VLA اختيارية منذ C11 ولا يُنصح بها للأحجام الكبيرة (stack).</p>@@0@@
<h2>تطبيقات عملية</h2><p>الصور (بكسلات)، والجداول، والألعاب (لوحات)، والمصفوفات الرياضية.</p>`,
code:[String.raw`#define R 3
#define C 4
int g[R * C];
#define AT(r, c) g[(r) * C + (c)]

for (int r = 0; r < R; r++)
    for (int c = 0; c < C; c++) AT(r, c) = r * C + c;`],
quiz:[{q:"كيف يُحسب موضع m[r][c] في الذاكرة؟",o:["r*cols + c","c*rows + r","r + c"],a:0,why:"ترتيب row-major."},{t:1,q:"المرور صفًا بصف أسرع غالبًا بسبب الـ cache.",a:1,why:"لأنه يطابق ترتيب التخزين."}]},
"function-pointers":{h:`<h2>تعمّق: جداول الدوال و typedef</h2>
<p>مؤشرات الدوال تسمح ببناء <b>dispatch table</b>: مصفوفة دوال يتم اختيار الدالة منها بفهرس، وهي بديل نظيف عن سلسلة if/switch الطويلة، وتُستخدم في المفسرات والـ drivers. ويُنصح بـ <code>typedef</code> لتسهيل القراءة.</p>
<pre class="code dg">ops[0] → add
ops[1] → sub     result = ops[i](a, b);
ops[2] → mul</pre>
<h2>سلامة الاستخدام</h2><p>استدعاء مؤشر دالة بقيمة <code>NULL</code> أو بتوقيع غير مطابق سلوكه غير معرف، فافحص قبل الاستدعاء. وتحويل مؤشر دالة إلى <code>void *</code> ليس مضمونًا في المعيار.</p>@@0@@
<h2>تطبيقات عملية</h2><p>معالجات الأحداث (callbacks)، وخوارزميات الفرز العامة، والـ plugins.</p>`,
code:[String.raw`typedef int (*BinOp)(int, int);
int add(int a, int b) { return a + b; }
int sub(int a, int b) { return a - b; }

BinOp ops[] = { add, sub };
printf("%d %d\n", ops[0](5, 3), ops[1](5, 3));   // 8 2`],
quiz:[{q:"ما فائدة مصفوفة مؤشرات الدوال؟",o:["اختيار الدالة بفهرس (dispatch table)","تسريع الترجمة","حذف الدوال"],a:0,why:"بديل منظم عن سلسلة if أو switch."},{t:1,q:"استدعاء مؤشر دالة NULL سلوكه غير معرف.",a:1,why:"فافحصه قبل الاستدعاء."}]},
"preprocessor":{h:`<h2>تعمّق: مصائد الـ Macros</h2>
<p>الـ macro استبدال نصي، فـ <code>#define SQ(x) x*x</code> مع <code>SQ(1+2)</code> تصبح <code>1+2*1+2</code> = 5 وليس 9. ووسيط له أثر جانبي مثل <code>SQ(i++)</code> يُقيَّم مرتين. للحماية: أقواس حول كل وسيط وحول الناتج، أو استخدام <code>static inline</code> التي تحترم الأنواع.</p>
<h2>أدوات مفيدة</h2><ul><li><code>#x</code> يحوّل الوسيط إلى نص (stringify)، و <code>##</code> يدمج رمزين.</li><li>الماكروهات المعرّفة مسبقًا: <code>__FILE__</code> و <code>__LINE__</code> و <code>__func__</code> للتسجيل (logging).</li><li><code>-DDEBUG</code> يعرّف ماكرو من سطر الأوامر لتفعيل كود التشخيص.</li></ul>@@0@@
<h2>تطبيقات عملية</h2><p>الكود متعدد المنصات (<code>#ifdef _WIN32</code>) وتفعيل التشخيص وتفادي التضمين المكرر.</p>`,
code:[String.raw`#define LOG(msg) fprintf(stderr, "%s:%d: %s\n", __FILE__, __LINE__, msg)

static inline int sq(int x) { return x * x; }   // type-safe alternative
LOG("starting");`],
quiz:[{q:"ماذا يعطي SQ(1+2) إذا عُرِّف x*x بدون أقواس؟",o:["5","9","3"],a:0,why:"يتحول إلى 1+2*1+2."},{t:1,q:"static inline أكثر أمانًا من macro لأنها تحترم الأنواع.",a:1,why:"وتُقيَّم الوسائط مرة واحدة."}]},
"endianness":{h:`<h2>تعمّق: الشبكات والتسلسل (Serialization)</h2>
<p>بروتوكولات الشبكة تستخدم <b>big-endian</b> (network byte order). لذلك نحوّل القيم قبل الإرسال بدوال مثل <code>htonl</code> و <code>ntohl</code>. ولتبادل البيانات بين أجهزة مختلفة نكتب الـ bytes بترتيب محدد يدويًا بدل كتابة الـ struct كما هي.</p>
<pre class="code dg">0x12345678
little-endian: 78 56 34 12
big-endian   : 12 34 56 78</pre>
<h2>كتابة آمنة</h2><p>الإزاحة والأقنعة لا تتأثر بالـ endianness لأنها تعمل على <b>القيمة</b> لا على الـ bytes، فهي الطريقة المحمولة لتجزئة العدد.</p>@@0@@
<h2>تطبيقات عملية</h2><p>صيغ الملفات (PNG وغيرها تحدد ترتيبًا)، وبروتوكولات الشبكة، والاتصال بين أجهزة مختلفة المعمارية.</p>`,
code:[String.raw`#include <stdint.h>
void put_be32(unsigned char *b, uint32_t v) {   // portable big-endian write
    b[0] = v >> 24; b[1] = v >> 16; b[2] = v >> 8; b[3] = v;
}`],
quiz:[{q:"ما ترتيب bytes في بروتوكولات الشبكة؟",o:["big-endian","little-endian","عشوائي"],a:0,why:"يسمى network byte order."},{t:1,q:"الإزاحة والأقنعة على القيم لا تتأثر بـ endianness.",a:1,why:"لأنها تعمل على القيمة الرياضية."}]},
"compilation":{h:`<h2>تعمّق: الرموز والمكتبات</h2>
<p>كل ملف .o يحتوي <b>symbol table</b> فيها رموز معرّفة وأخرى غير معرّفة تنتظر الـ linker. تستطيع رؤيتها بالأمر <code>nm main.o</code>. المكتبات الساكنة (<code>.a</code>) تُنسخ داخل الملف التنفيذي وقت الربط، والديناميكية (<code>.so</code> أو <code>.dll</code>) تُحمَّل وقت التشغيل فيقل حجم الملف وتُشارَك بين البرامج.</p>
<pre class="code dg">ar rcs libutil.a util.o        # static library
gcc main.c -L. -lutil -o app    # link against it</pre>
<h2>One Definition Rule عمليًا</h2><p>تعريف نفس الدالة في ملفين يعطي <code>multiple definition</code>، وإعلانها دون تعريف يعطي <code>undefined reference</code>. ضع التعريفات في .c والإعلانات في .h.</p>@@0@@
<h2>تطبيقات عملية</h2><p>تقسيم المشاريع الكبيرة إلى وحدات تُترجم مستقلة فتتسارع إعادة البناء، وإنشاء مكتبات قابلة لإعادة الاستخدام.</p>`,
code:[String.raw`gcc -c util.c -o util.o
nm util.o            # list symbols (T = defined, U = undefined)
ar rcs libutil.a util.o
gcc main.c -L. -lutil -o app`],
quiz:[{q:"أي أمر يعرض جدول الرموز في ملف object؟",o:["nm","ls","cat"],a:0,why:"nm يعرض الرموز المعرّفة وغير المعرّفة."},{t:1,q:"المكتبة الديناميكية تُحمَّل وقت التشغيل.",a:1,why:"وتُشارَك بين البرامج."}]},
"pro-tools":{h:`<h2>تعمّق: منهجية التصحيح والاختبار</h2>
<p>طريقة محترفة لتتبع الخطأ: (1) أعد إنتاجه بحالة صغيرة، (2) فعّل التحذيرات والـ sanitizers، (3) استخدم GDB لتتبع القيم، (4) أصلح السبب الجذري لا العرض، (5) أضف اختبارًا يمنع عودته.</p>
<h2>اختبار الوحدات (Unit Testing)</h2><p>تكتب دوال صغيرة تتحقق من سلوك دوالك بقيم متوقعة، وتستخدم <code>assert</code> للشروط التي يجب ألا تفشل أبدًا. و <code>-DNDEBUG</code> يزيل assert في النسخة النهائية، فلا تضع داخلها أي كود له أثر جانبي.</p>@@0@@
<h2>الأمان (Secure C)</h2><ul><li>تحقق من كل مدخل وحجم قبل النسخ.</li><li>تجنب gets و strcpy بدون حدود.</li><li>فعّل <code>-fstack-protector</code> و <code>-D_FORTIFY_SOURCE=2</code>.</li></ul>
<h2>Git</h2><p>احفظ كل تغيير بـ commit صغير برسالة واضحة، واستخدم فروعًا (branches) للتجارب.</p>`,
code:[String.raw`#include <assert.h>
int clamp(int v, int lo, int hi) { return v < lo ? lo : v > hi ? hi : v; }

int main(void) {
    assert(clamp(5, 0, 10) == 5);
    assert(clamp(-3, 0, 10) == 0);
    assert(clamp(99, 0, 10) == 10);
    return 0;      // all tests passed
}`],
quiz:[{q:"ماذا يفعل -DNDEBUG؟",o:["يعطّل assert","يفعّل التحذيرات","يضيف رموز التصحيح"],a:0,why:"فلا تضع كودًا له أثر جانبي داخل assert."},{t:1,q:"أفضل إصلاح هو معالجة السبب الجذري وإضافة اختبار يمنع عودة الخطأ.",a:1,why:"وليس إخفاء العرض فقط."}]}
});
