window.STAGES=[
["Computer Science and C Foundations","أساسيات الحاسب ولغة C وبيئة العمل"],
["C Language Fundamentals","بنية البرنامج، المتغيرات، أنواع البيانات، printf/scanf"],
["Operators and Expressions","العوامل، الأولويات، Undefined Behavior"],
["Control Flow and Decision Making","if، switch، الحلقات، تتبع التنفيذ"],
["Functions and Modular Programming","الدوال، النطاق، Recursion، الملفات الرأسية"],
["Arrays and Strings","المصفوفات، النصوص، string.h"],
["Pointers: Deep Understanding","المؤشرات من العنوان حتى Function Pointers"],
["Memory Management and Architecture","Stack وHeap وmalloc وأخطاء الذاكرة"],
["Structures and Advanced Data Types","struct، union، enum، typedef"],
["Files, Preprocessor and Multi-File Projects","الملفات، Macros، المشاريع متعددة الملفات"],
["Advanced C and Computer Internals","Compilation pipeline، Endianness، C11/C17/C23"],
["Professional Development and Real-World Engineering","GDB، Valgrind، Make، Git، الأمان"]];
window.STAGE_UI=[["0101","#2D8CFF"],["int","#5CC8FF"],["a+b","#FF9A1F"],["if","#34D399"],["f()","#A78BFA"],["[ ]","#F472B6"],["*p","#FF9A1F"],["heap","#2D8CFF"],["{ }","#5CC8FF"],["FILE","#34D399"],[".o","#A78BFA"],["gdb","#F472B6"]];
window.tileHTML=(i,big)=>`<div class="tile${big?" big":""}" style="--c:${STAGE_UI[i][1]}"><span>${STAGE_UI[i][0]}</span><i></i><i></i><i></i></div>`;
window.STAGE_TOPICS=[["History of C","Binary & Hex","Compilers","gcc"],["Variables","Data Types","printf / scanf","sizeof"],["Precedence","Bitwise","Casting","Overflow"],["if / switch","for / while","break","Loop tracing"],["Prototypes","Scope","Recursion","Call stack"],["Arrays","Strings","string.h","2D arrays"],["& and *","Arithmetic","const","Function pointers"],["Stack","Heap","malloc","Leaks"],["struct","union","enum","typedef"],["fopen","fgets","Binary files","Macros"],["Linking","Endianness","C17 / C23","volatile"],["GDB","Valgrind","Make","Git"]];
window.STAGE_AR=["أساسيات الحاسب ولغة C","أساسيات لغة C","العوامل والتعبيرات","التحكم في مسار البرنامج","الدوال والبرمجة المعيارية","المصفوفات والنصوص","المؤشرات بعمق","إدارة الذاكرة","الهياكل وأنواع البيانات","الملفات والمعالج المسبق","C المتقدمة وأسرار الحاسب","الاحتراف والهندسة العملية"];
window.STAGE_OBJ=[["فهم تاريخ C ولماذا نتعلمها","معرفة كيف يعمل الحاسب والذاكرة","تجهيز بيئة العمل وكتابة أول برنامج"],["فهم بنية البرنامج وأنواع البيانات","استخدام printf وscanf","التحويل بين الأنواع بأمان"],["استخدام العوامل الحسابية والمنطقية والـ bitwise","فهم الأولويات والإسناد","تجنب UB والـ overflow"],["اتخاذ القرارات بـ if وswitch","التكرار بـ for وwhile","تتبع الحلقات وحل مسائل الأنماط"],["كتابة دوال وprototypes","فهم النطاق والـ static","استخدام recursion بوعي"],["التعامل مع المصفوفات والنصوص","استخدام string.h بأمان","فهم المصفوفات متعددة الأبعاد وVLA"],["فهم العناوين والمؤشرات","استخدام const والمؤشرات المتعددة ومؤشرات الدوال","تجنب dangling وwild pointers"],["التمييز بين Stack وHeap","استخدام malloc وfree وrealloc","كشف أخطاء الذاكرة وتحديد الملكية"],["تصميم struct وunion وenum","بناء قوائم وجداول تجزئة","فهم padding والمحاذاة"],["قراءة وكتابة الملفات","استخدام الـ preprocessor وargs","معالجة الأخطاء بشكل منظم"],["فهم الترجمة والربط وendianness","معرفة معايير C11 وC17 وC23","التعامل مع الإشارات والتزامن وUB"],["كتابة كود نظيف وآمن","التصحيح والاختبار والتحليل","البناء والإدارة بـ Make وCMake وGit"]];
