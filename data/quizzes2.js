(function(){const L=QUIZ_LEVELS,add=(i,a)=>L[i].qs.push(...a);
add(0,[{t:"mcq",q:"أي دالة تطبع نصًا على الشاشة؟",o:["printf","scanf","main"],a:0,why:"printf للطباعة و scanf للقراءة."},
{t:"tf",q:"إرجاع 0 من main يعني أن البرنامج انتهى بنجاح.",o:["صحيح","خطأ"],a:0,why:"هذا هو العرف المعتمد."},
{t:"out",q:"ما ناتج هذا الكود؟",code:'printf("%d", 3 + 4 * 2);',o:["14","11","10"],a:1,why:"الضرب أولًا: 4*2=8 ثم 3+8=11."}]);
add(1,[{t:"mcq",q:"ما أصغر فهرس صالح في مصفوفة؟",o:["0","1","-1"],a:0,why:"الفهرسة تبدأ من 0."},
{t:"err",q:"أين الخطأ؟",code:String.raw`int add(int a, int b) {
    return a + b
}`,o:["نقص ; بعد a + b","اسم الدالة","النوع int"],a:0,why:"جملة return تحتاج فاصلة منقوطة."},
{t:"tf",q:"حلقة do-while تنفذ جسمها مرة واحدة على الأقل.",o:["صحيح","خطأ"],a:0,why:"الشرط يُفحص بعد التنفيذ."}]);
add(2,[{t:"out",q:"ما ناتج هذا الكود؟",code:String.raw`int a[] = {5, 6, 7};
int *p = a + 1;
printf("%d", *p);`,o:["5","6","7"],a:1,why:"a+1 تشير إلى العنصر الثاني."},
{t:"mcq",q:"أي أداة تكشف use after free أثناء التشغيل؟",o:["AddressSanitizer","git","make"],a:0,why:"تضيف فحوصًا عند الترجمة بـ -fsanitize=address."},
{t:"tf",q:"المصفوفة والمؤشر نفس الشيء تمامًا في C.",o:["صحيح","خطأ"],a:1,why:"يختلفان في sizeof والتعريف."}]);
L.push({id:"l4",title:"المستوى الرابع: الخبير",color:"#A78BFA",desc:"تفاصيل دقيقة ومصائد يقع فيها المحترفون.",qs:[
{t:"mcq",q:"ما نتيجة signed integer overflow؟",o:["undefined behavior","يلتف دائمًا إلى سالب","خطأ ترجمة"],a:0,why:"المعيار لا يحدد نتيجته."},
{t:"out",q:"ما ناتج هذا الكود؟",code:String.raw`unsigned char c = 255;
c++;
printf("%d", c);`,o:["256","0","255"],a:1,why:"unsigned يلتف حول القيمة العظمى فيعود إلى 0."},
{t:"err",q:"ما المشكلة في هذه الدالة؟",code:String.raw`int *f(void) {
    int x = 5;
    return &x;
}`,o:["إرجاع عنوان متغير محلي (dangling pointer)","نوع الإرجاع","لا توجد مشكلة"],a:0,why:"x يُحذف عند خروج الدالة."},
{t:"mcq",q:"أي مرحلة تحل الرموز بين ملفات object؟",o:["Linking","Preprocessing","Assembling"],a:0,why:"الـ linker يربط الرموز بين الملفات."},
{t:"tf",q:"استدعاء free(NULL) آمن ولا يفعل شيئًا.",o:["صحيح","خطأ"],a:0,why:"المعيار يضمن ذلك."}]})})();
QUIZ_LEVELS.push({id:"l5",title:"المستوى الخامس: التحدي الشامل",color:"#F472B6",desc:"أسئلة مختلطة من كل المراحل: مؤشرات وذاكرة وتزامن.",qs:[
{t:"out",q:"ما ناتج هذا الكود؟",code:String.raw`int a[] = {1, 2, 3, 4};
int *p = a;
p += 2;
printf("%d %d", *p, p[-1]);`,o:["3 2","2 1","4 3"],a:0,why:"p تشير إلى a[2]=3 و p[-1] هي a[1]=2."},
{t:"err",q:"ما الخطأ في هذا الكود؟",code:String.raw`char *s = malloc(5);
strcpy(s, "hello");`,o:["الحجم لا يتسع لـ \\0 (buffer overflow)","strcpy غير موجودة","لا يوجد خطأ"],a:0,why:"hello تحتاج 6 bytes."},
{t:"mcq",q:"أي ملف رأسي يعرّف uint32_t؟",o:["stdint.h","stdio.h","limits.h"],a:0,why:"الأنواع ثابتة الحجم في stdint.h."},
{t:"tf",q:"مع const int *p يمكنك تغيير p لتشير لمتغير آخر.",o:["صحيح","خطأ"],a:0,why:"المثبّت هو القيمة وليس المؤشر."},
{t:"out",q:"ما ناتج هذا الكود؟",code:String.raw`int x = 5;
printf("%d", x++ + 1);`,o:["6","7","5"],a:0,why:"x++ تُرجع 5 ثم تزيد."},
{t:"err",q:"ما نوع الخطأ هنا؟",code:String.raw`int *p;
*p = 10;`,o:["wild pointer","memory leak","double free"],a:0,why:"المؤشر لم يُهيَّأ."},
{t:"mcq",q:"أي ذاكرة تُحرَّر يدويًا؟",o:["الـ Heap","الـ Stack","الـ Text"],a:0,why:"بـ free."},
{t:"tf",q:"assert يبقى فعّالًا حتى عند تعريف NDEBUG.",o:["صحيح","خطأ"],a:1,why:"NDEBUG يعطّله."},
{t:"mcq",q:"ما sizeof لمصفوفة وسيط داخل دالة؟",o:["حجم مؤشر","حجم المصفوفة كلها","صفر"],a:0,why:"تتحول إلى مؤشر (decay)."},
{t:"mcq",q:"ما الـ data race؟",o:["وصول متزامن غير محمي مع وجود كتابة","فشل malloc","قفل دائم"],a:0,why:"وهي undefined behavior."}]});
