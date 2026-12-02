/* ============================================================================
 * HT Lab · Python 3 课程 · 模块 0 · 起步上路
 * 关卡 id：1–8（全部内置零基础四栏拆解；每关示例与标准答案均在 Python 3 实跑验证）
 * ==========================================================================*/
window.PYTHON_MODULES = window.PYTHON_MODULES || [];
window.PYTHON_MODULES.push({
  id: "p0",
  name: "模块 0 · 起步上路",
  levels: [
    {
      id: 1,
      title: "认识 Python：写出并运行第一个程序",
      minutes: 12,
      gist: "写出并运行你的第一个 Python 程序，掌握 print() 与注释，学会在终端运行脚本并读懂 Traceback 行号。",
      lesson: "写 Python 程序，本质上是把解决问题的步骤写成一份清晰的「行动清单」，交给 Python 解释器从上到下依次执行。和 C、C++ 需要先手工编译成可执行文件不同，Python 是典型的==解释型语言==：把代码保存为 .py 源文件（如 hello.py，推荐使用 UTF-8 编码）后，在命令行输入 python hello.py（macOS 或 Linux 常用 python3 hello.py），或在 VS Code、IDLE 里点一下运行，立刻就能看到结果。\n"
        + "这一关最重要的内置工具是「输出函数」print()。把文字放进成对的英文单引号或双引号里（这叫「字符串」），再塞进 print() 的括号中，Python 就会把内容打印到屏幕上。和 C 的 printf 不同，**print() 默认在每次输出末尾自动换行**；如果你在括号里用英文逗号传入多个参数，它会自动用空格拼在一起输出。如果想改分隔符或结尾字符，还可以传入关键字参数 sep（默认空格）和 end（默认换行符 \\n）。\n"
        + "以井号 # 开头的内容叫「单行注释」，解释器会直接跳过 # 到该行末尾的全部文字。注释不是给电脑看的，而是写给一周后的自己和同伴看的——记录「为什么这样写」远比重复代码字面意思更有价值。\n"
        + "初学者最怕满屏红色报错，其实 Python 的错误回溯「Traceback」是你在排错时最好的朋友。看到报错时记住一个秘诀：**从最底下一行往上看**。最底下一行写着错误类型和直接原因（例如 SyntaxError 表示语法错，NameError 表示拼错了名字），往上一两行能看到 File \"hello.py\", line 3 这样的精确行号；如果那一行看起来没毛病，记得顺手检查它的**上一行末尾**是不是漏掉了右括号或结束引号。\n"
        + "注意：Python 3 中 print 是函数，必须加英文圆括号写成 print(...)，不能像老旧教程那样写成 print \"hi\"；同时写代码时请切回英文输入法，!!千万不要用中文全角括号或引号!!。",
      beginner: {
        idea: "把 Python 想成一位「逐行读清单的助手」：保存成 .py 文件，用 print(...) 让它开口说话，用 # 写给自己看的备忘，报错时从底向上找 line 行号。",
        read: [
          "第 1 行以 # 开头，是注释，Python 运行时会直接跳过它。",
          "第 2 行 print(\"Hello, Python!\") 原样打印引号里的文字，并且自动换到下一行。",
          "第 3 行传了两个参数：前面的字符串原样输出，后面的 2 + 3 会先算出 5，再和前面用空格拼起来。",
          "第 4 行传了三个字符串并用 sep=\"-\" 指定短横线作为连接符，结果输出 A-B-C。"
        ],
        steps: [
          "先在开头写一行 # 注释，说明这个程序的功能。",
          "第 1 条 print() 直接输出 Hello, HT Lab!。",
          "第 2 条 print() 传两个参数：\"3 + 4 =\" 和 3 + 4，让 Python 自己算结果。",
          "第 3 条 print() 传入 \"Python\"、\"3\"、\"Ready\" 三个字符串，并加上 sep=\"-\"。"
        ],
        pitfall: "最常踩的两个坑：中文输入法敲出全角括号（）或引号“”，以及把 3 + 4 也放进引号里导致原样打出 3 + 4 而不做计算。"
      },
      example: {
        code: "# 第一个 Python 程序：输出欢迎语与简单计算\n"
          + "print(\"Hello, Python!\")\n"
          + "print(\"2 + 3 =\", 2 + 3)\n"
          + "print(\"A\", \"B\", \"C\", sep=\"-\")",
        output: "Hello, Python!\n2 + 3 = 5\nA-B-C",
        explain: "第 1 行是注释，用来说明脚本用途，不会产生任何输出。第 2 行调用 print() 打印一句问候语，Python 会自动在结尾补一个换行符。"
          + "第 3 行向 print() 传了两个参数，中间用英文逗号隔开：第一个是字符串 \"2 + 3 =\"，第二个是算术表达式 2 + 3，Python 会先算出 5，再用默认的单个空格把两部分连起来打印。"
          + "第 4 行用关键字参数 sep=\"-\" 把默认空格分隔符改成了短横线，因此三个字符串被拼成了 A-B-C。"
      },
      pitfalls: [
        "沿用 Python 2 写法漏掉括号：写成 print \"hello\" 会直接报 SyntaxError，Python 3 一律写成 print(\"hello\")。",
        "中文全角标点混入代码：中文括号（）、逗号，或引号“”肉眼很像英文符号，但解释器会直接报 SyntaxError: invalid character。",
        "把表达式写进引号里：print(\"3 + 4\") 只会原样打印 3 + 4 四个字符，不会算出 7。",
        "把 print 拼成 Print 或 pirnt：Python 严格区分大小写，大小写错了会立刻触发 NameError。",
        "看到 Traceback 只看第一行不看最后一行：真正说明错误原因和最终出错位置的是最后几行，养成从底向上读报错的习惯。"
      ],
      takeaways: [
        "Python 是解释型语言，保存为 .py 文件后用 python 文件名.py 直接运行",
        "print() 默认自动换行，多参数默认用空格分隔，可用 sep 和 end 自定义",
        "# 开头的是单行注释，用来解释代码意图",
        "读 Traceback 从下往上读：先看底部的错误类型，再看 line 行号定位"
      ],
      questions: [
        {
          q: "执行语句 `print(\"1 + 2\", 1 + 2)` 后，屏幕上会输出什么？",
          options: [
            "1 + 2 = 3",
            "1 + 2 3",
            "3 3",
            "1 + 2 1 + 2"
          ],
          answer: 1,
          explain: "第一个参数 \"1 + 2\" 带引号，是字符串，原样输出 1 + 2；第二个参数 1 + 2 不带引号，会先计算得到 3；print() 默认用单个空格连接多个参数，所以输出 1 + 2 3。A 多了等号；C 误把字符串也算成了 3；D 忘了第二个参数会求值。"
        },
        {
          q: "程序报错弹出 Traceback 时，最有效的排错顺序是什么？",
          options: [
            "忽略 Traceback，把整个文件删掉重写",
            "只看第一行 Traceback (most recent call last): 就足够定位",
            "从最底下一行往上看：先读错误类型与提示，再看上面的 line 行号",
            "把所有中文注释全部删掉就能消除报错"
          ],
          answer: 2,
          explain: "Traceback 的最后一行直接给出错误类型（如 SyntaxError、NameError）与原因，紧邻其上的 File ..., line N 指出出错行号，从下往上读效率最高。A 盲目重写浪费时间；B 第一行只是固定标题不含具体位置；D 注释会被解释器忽略，删注释通常解决不了代码本身的错误。"
        },
        {
          q: "下列哪条语句会输出 `2026/05/01`？",
          options: [
            "print(\"2026\", \"05\", \"01\", end=\"/\")",
            "print(\"2026\", \"05\", \"01\", sep=\"/\")",
            "print(\"2026\" / \"05\" / \"01\")",
            "print(\"2026\", \"05\", \"01\")"
          ],
          answer: 1,
          explain: "sep 控制多个参数之间的分隔符，sep=\"/\" 会把三个参数拼成 2026/05/01。A 的 end=\"/\" 只改变整行末尾的字符，中间仍是空格（输出 2026 05 01/）；C 对字符串做除法会触发 TypeError；D 使用默认空格分隔，输出 2026 05 01。"
        }
      ],
      passRatio: 0.8,
      mission: "写出你的第一个完整 Python 程序，至少包含一行 # 注释，并按顺序用三次 print() 输出下面三行：\n"
        + "第一行：Hello, HT Lab!\n"
        + "第二行：3 + 4 = 7（要求传入 \"3 + 4 =\" 和表达式 3 + 4，让 Python 自己算出 7，不要把 7 写死在字符串里）\n"
        + "第三行：Python-3-Ready（要求向 print() 传入 \"Python\"、\"3\"、\"Ready\" 三个字符串，并用 sep=\"-\" 连接）\n"
        + "写完先过代码结构检查，再在本机用 python 运行并把输出粘贴到下方比对。",
      starter: "# 在下面写出你的三条 print() 语句\n"
        + "# 第 1 行输出 Hello, HT Lab!\n"
        + "# 第 2 行用表达式 3 + 4 输出 3 + 4 = 7\n"
        + "# 第 3 行用 sep=\"-\" 输出 Python-3-Ready\n",
      hint: "第一行写 print(\"Hello, HT Lab!\")；第二行写 print(\"3 + 4 =\", 3 + 4)；第三行写 print(\"Python\", \"3\", \"Ready\", sep=\"-\")。检查一下所有括号、引号和逗号是不是都是英文半角。",
      check: {
        calls: [["print", "Hello, HT Lab!"], ["print", "sep"]],
        callCounts: [["print", 3, 5]],
        patterns: [["\\b3\\s*\\+\\s*4\\b", "第二行请让 Python 计算表达式 3 + 4，不要把 7 写死在字符串里。"]],
        minLines: 3,
        message: "需要 3 次 print() 调用：第一行输出 Hello, HT Lab!，第二行包含表达式 3 + 4，第三行使用 sep 参数拼接。",
        ok: "三条 print()、表达式计算和 sep 参数都用对了，漂亮的第一步！"
      },
      expectedOutput: "Hello, HT Lab!\n3 + 4 = 7\nPython-3-Ready",
      solution: "# 模块 0 第 1 关：第一个 Python 程序\n"
        + "print(\"Hello, HT Lab!\")\n"
        + "print(\"3 + 4 =\", 3 + 4)\n"
        + "print(\"Python\", \"3\", \"Ready\", sep=\"-\")",
      mastery: [
        "能独立编写 .py 文件并在命令行或编辑器中运行",
        "能灵活使用 print() 的多参数、sep 和 end 控制输出格式",
        "看到 Traceback 时能从下往上快速定位错误类型与出错行号"
      ]
    },
    {
      id: 2,
      title: "变量与基本类型：int、float、str、bool、None 与 type()",
      minutes: 14,
      gist: "认识 Python 五种最常见的基本数据类型，理解动态类型与变量标签直觉，学会用 type() 查看对象类型。",
      lesson: "在 Python 里，理解变量最好的方式不是把它想成「固定大小的铁盒」，而是把它想成**贴在内存对象上的名字标签**。写下 count = 42 时，Python 先在内存里造出整数对象 42，再把标签 count 贴上去。因为类型是跟着「对象」走而不是锁死在变量名上，Python 不需要提前写类型声明，这种机制叫==动态类型==。\n"
        + "日常写程序最常打交道的是五种基本类型：\n"
        + "第一，int（整数）：Python 的整数**支持任意精度**，没有 32 位或 64 位溢出上限，算几百位的大数也游刃有余；大数字还可以用下划线分位提高可读性，如 1_000_000。\n"
        + "第二，float（浮点数）：带小数点或科学计数法的小数，如 3.14、1e-3，底层遵循 IEEE 754 双精度标准。\n"
        + "第三，str（字符串）：用成对单引号或双引号括起来的文本。Python 没有单独的「字符类型」，单个字母 \"A\" 也是长度为 1 的 str。\n"
        + "第四，bool（布尔值）：只有 True 和 False 两个取值，用来表示「真 / 假」或开关状态。\n"
        + "第五，None（空值）：表示「暂无值 / 尚未设置」，它的类型是唯一的 NoneType，常用来做默认占位值。\n"
        + "想知道某个变量当前指向的对象属于什么类型，调用内置函数 type(x) 即可；如果想拿到干净的类型名称字符串（如 \"int\"、\"float\"），直接读取它的属性 type(x).__name__。\n"
        + "记住：True、False、None 首字母都**必须大写**，写成 true 或 none 会直接报 NameError；变量命名推荐小写加下划线（如 unit_price），并且!!不要用 print、str、int、list 等内置名称当变量名!!，否则会把原来的内置功能覆盖掉。",
      beginner: {
        idea: "把变量当成便利贴，贴在具体的数字、文字、开关或空值上；想看它贴在什么类型的对象上，就用 type(变量).__name__ 查一下。",
        read: [
          "前 5 行分别创建了整数、小数、字符串、布尔值和空值五个变量，不需要在前面写类型名。",
          "后 5 行每次 print() 都先打印变量当前的值，再用 type(...).__name__ 打印对应的类型名。",
          "留意 None 的类型名不是 None 而是 NoneType，True 和 False 的首字母都是大写的。"
        ],
        steps: [
          "框架里已经帮你定义好了 lessons、pi、course、active、remark 五个变量，先核对它们的值和类型。",
          "写五条 print()，每条按 \"变量名 =\"、变量、\"|\"、type(变量).__name__ 的顺序传入四个参数。",
          "运行程序，核对五行的数值和右侧类型名（int、float、str、bool、NoneType）是否完全一致。"
        ],
        pitfall: "最常踩的坑是把 True 写成 true、把 None 写成 \"None\"（加了引号就变成 str 而不是 NoneType 了！），或者漏掉 __name__ 两侧的双下划线。"
      },
      example: {
        code: "count = 42\n"
          + "ratio = 0.75\n"
          + "lang = \"Python\"\n"
          + "is_ready = True\n"
          + "empty = None\n\n"
          + "print(count, type(count).__name__)\n"
          + "print(ratio, type(ratio).__name__)\n"
          + "print(lang, type(lang).__name__)\n"
          + "print(is_ready, type(is_ready).__name__)\n"
          + "print(empty, type(empty).__name__)",
        output: "42 int\n0.75 float\nPython str\nTrue bool\nNone NoneType",
        explain: "前 5 行依次把五个标签绑定到 int、float、str、bool 和 NoneType 五种对象上。虽然写法里没有出现类型关键字，但 Python 会根据右侧字面量自动确定对象类型。"
          + "后 5 行用 type(x).__name__ 取出每种类型的简洁名称：如果直接写 print(type(count)) 会打印出 <class 'int'>，加上 .__name__ 后就能得到清爽的 int。"
      },
      pitfalls: [
        "把布尔值或空值写成小写：true、false、none 都不是关键字，Python 会把它们当成未定义的变量名并报 NameError。",
        "给 None 或 True 加上引号：\"None\" 和 \"True\" 的类型都是 str，不再是空值或布尔值。",
        "拿内置名当变量名：写下 str = \"hi\" 或 print = 1 后，后面再调用 str() 或 print() 会立刻触发 TypeError: ... is not callable。",
        "把 3.0 误认为 int：只要带了小数点，3.0 在 Python 里就是 float，type(3.0).__name__ 是 \"float\"。",
        "变量名以数字开头或含连字符：写成 2nd = 10 或 user-name = \"a\" 都会直接语法报错，应改用 second 或 user_name。"
      ],
      takeaways: [
        "Python 变量是指向对象的名字标签，类型跟着对象走（动态类型）",
        "五种核心基本类型：int、float、str、bool、NoneType（唯一值 None）",
        "Python 的 int 没有固定位数上限，不会像 C 那样发生整型溢出",
        "True、False、None 首字母必须大写，不能随意加引号",
        "用 type(x).__name__ 可以直接拿到干净的类型名字符串"
      ],
      questions: [
        {
          q: "执行 `x = \"42\"` 后，`type(x).__name__` 的结果是？",
          options: [
            "int",
            "float",
            "str",
            "number"
          ],
          answer: 2,
          explain: "只要被引号包起来，哪怕里面全是数字字符，它在 Python 里也是字符串 str，所以 type(\"42\").__name__ 是 \"str\"。A 要不加引号写 x = 42 才是 int；B 需要小数点且无引号；D Python 中没有叫 number 的基本类型名。"
        },
        {
          q: "下列哪个赋值语句的写法是合法且符合 Python 规范的？",
          options: [
            "2nd_score = 90",
            "flag = true",
            "empty_val = None",
            "user-age = 18"
          ],
          answer: 2,
          explain: "empty_val 使用小写字母加下划线，None 首字母大写表示空值，完全合法且符合 PEP 8 规范。A 变量名不能以数字开头；B 布尔真值必须大写为 True，true 会报 NameError；D 减号会被解释成减法运算，不能用于变量名。"
        },
        {
          q: "如果误写了 `type = \"book\"`，接下来再执行 `type(123)` 会发生什么？",
          options: [
            "正常返回 <class 'int'>",
            "返回 \"book\"",
            "触发 TypeError，因为名字 type 已被字符串对象覆盖",
            "自动把 \"book\" 转换成整数"
          ],
          answer: 2,
          explain: "Python 允许你给变量起和内置函数一样的名字，但一旦把标签 type 贴到字符串 \"book\" 上，它就不再指向内置函数 type，再写 type(123) 相当于把字符串当函数调用，触发 TypeError: 'str' object is not callable。因此绝不要覆盖内置名字。"
        }
      ],
      passRatio: 0.8,
      mission: "定义并初始化五个变量：lessons = 75、pi = 3.14、course = \"Python\"、active = True、remark = None。\n"
        + "然后用五次 print() 和 type(...).__name__ 按顺序输出这五个变量的值与类型名，格式严格如下：\n"
        + "lessons = 75 | int\n"
        + "pi = 3.14 | float\n"
        + "course = Python | str\n"
        + "active = True | bool\n"
        + "remark = None | NoneType\n"
        + "要求类型名必须由 type(...).__name__ 动态取得，不要直接写死在字符串里。",
      starter: "lessons = 75\n"
        + "pi = 3.14\n"
        + "course = \"Python\"\n"
        + "active = True\n"
        + "remark = None\n\n"
        + "# 在下面用五次 print() 和 type(...).__name__ 输出五个变量的值与类型名\n",
      hint: "每行都可以写成 print(\"lessons =\", lessons, \"|\", type(lessons).__name__) 的形式，逗号会自动帮你插入空格，既干净又不需要提前用复杂的字符串拼接。",
      check: {
        calls: ["print", "type"],
        callCounts: [["type", 5, 10], ["print", 5, 10]],
        patterns: [
          ["\\blessons\\s*=", "请保留并定义变量 lessons。"],
          ["\\bpi\\s*=", "请保留并定义变量 pi。"],
          ["\\bcourse\\s*=", "请保留并定义变量 course。"],
          ["\\bactive\\s*=\\s*True\\b", "请定义布尔变量 active = True。"],
          ["\\bremark\\s*=\\s*None\\b", "请定义空值变量 remark = None。"],
          ["__name__", "请使用 type(...).__name__ 获取类型名称。"]
        ],
        minLines: 10,
        message: "需要定义五个不同类型的变量，并用 5 次 print() 与 type(...).__name__ 依次输出它们的值和类型名。",
        ok: "五种基本类型和 type(...).__name__ 全部运用准确！"
      },
      expectedOutput: "lessons = 75 | int\npi = 3.14 | float\ncourse = Python | str\nactive = True | bool\nremark = None | NoneType",
      solution: "lessons = 75\n"
        + "pi = 3.14\n"
        + "course = \"Python\"\n"
        + "active = True\n"
        + "remark = None\n\n"
        + "print(\"lessons =\", lessons, \"|\", type(lessons).__name__)\n"
        + "print(\"pi =\", pi, \"|\", type(pi).__name__)\n"
        + "print(\"course =\", course, \"|\", type(course).__name__)\n"
        + "print(\"active =\", active, \"|\", type(active).__name__)\n"
        + "print(\"remark =\", remark, \"|\", type(remark).__name__)",
      mastery: [
        "能一眼分辨 int、float、str、bool、NoneType 五种基本类型",
        "理解 Python 动态类型和「变量是指向对象的标签」直觉",
        "会用 type(x).__name__ 检查任意对象的类型，并避免覆盖内置名"
      ]
    },
    {
      id: 3,
      title: "算术、比较与逻辑运算",
      minutes: 15,
      gist: "分清真除法、整除与取余，理解幂运算和浮点精度误差，掌握比较运算与 and / or / not 的短路求值。",
      lesson: "Python 的算术运算符里，加 +、减 -、乘 * 与日常数学一致，但除法刻意拆成了两个分工明确的符号：\n"
        + "单斜杠 / 是「真除法」，哪怕两边都是整数，10 / 2 的结果也一定是浮点数 5.0；双斜杠 // 是「向下取整除」（地板除），7 // 2 得 3，而负数 -7 // 2 会向更小的整数方向取整得 -4，这一点和 C 语言向零截断不同。\n"
        + "百分号 % 是「取余」运算，用来拿除法剩下的余数（比如把总秒数拆成小时、分钟和剩余秒数，或者用 n % 2 判断奇偶）。\n"
        + "幂运算用两个星号表示（例如 2 ** 8 得到 256），它的优先级高于乘除与一元负号，因此负号放在前面时会先算乘方再取负，要算负数的平方务必加括号写 (-2) 接乘方。\n"
        + "写小数计算时要对「浮点精度误差」心里有数：计算机底层用二进制存储浮点数，十进制的 0.1 其实是无限循环二进制小数，所以 0.1 + 0.2 在屏幕上会变成 0.30000000000000004。展示结果或做近似比较时常用 round(x, 2) 保留两位小数（注意 Python 3 的 round 采用银行家舍入法，即四舍六入五成双）。\n"
        + "比较运算（!=、<、<=、>、>= 以及判断相等的双等号 ==）都会产出 bool 值。\n"
        + "逻辑运算 and、or、not 具有==短路求值==特性：计算 A and B 时，一旦 A 为假就立刻停手不再计算 B；计算 A or B 时，一旦 A 为真就不再计算 B。借助短路特性，写出 divisor != 0 and (100 / divisor > 5) 在 divisor 为 0 时右边根本不会执行，从而优雅躲开 ZeroDivisionError。\n"
        + "核心：做除法前先问自己要不要保留小数——要精确小数用 /，只要整数商配余数用 // 和 %；涉及可能为 0 的除数，先把非零判断放在 and 左边。",
      beginner: {
        idea: "记住三组易混搭档：/ 永远出小数而 // 只要整数商，0.1 + 0.2 有微小二进制误差需要 round()，and / or 会「偷懒短路」提前停手。",
        read: [
          "前 4 行把 135 分钟拆成小时和剩余分钟：// 拿到完整小时数 2，% 拿到剩下的 15 分钟，/ 拿到精确小数 2.25。",
          "power 那一行用双星号算出 2 的 8 次方 256。",
          "float_add 用 round(0.1 + 0.2, 2) 消除了二进制浮点尾数误差，得到干净的 0.3。",
          "最后两行演示短路：因为 divisor 是 0，divisor != 0 已经为 False，and 右边的 100 / divisor 根本不会被执行，所以不会报错。"
        ],
        steps: [
          "用 // 3600 算出 hours，用 (total_seconds % 3600) // 60 算出 minutes，用 % 60 算出 seconds。",
          "用 round(total_seconds / 3600, 2) 算出保留两位小数的精确小时数。",
          "用双星号算出 3 的 4 次方，再用 round(unit + unit + unit, 2) 与 0.3 比较相等。",
          "用 d != 0 and (10 / d > 2) 验证短路求值，最后按题目要求依次打印 5 行。"
        ],
        pitfall: "最常踩的坑是把 10 / d > 2 写在 and 左边（那样还是会先除零报错！），以及忘记把 3725 秒里的剩余分钟先对 3600 取余再除以 60。"
      },
      example: {
        code: "total_minutes = 135\n"
          + "hours = total_minutes // 60\n"
          + "minutes = total_minutes % 60\n"
          + "exact_hours = total_minutes / 60\n\n"
          + "print(\"time:\", hours, \"h\", minutes, \"m\")\n"
          + "print(\"exact:\", exact_hours)\n"
          + "print(\"power:\", 2 ** 8)\n"
          + "print(\"float_add:\", round(0.1 + 0.2, 2))\n\n"
          + "divisor = 0\n"
          + "safe_check = divisor != 0 and (100 / divisor > 5)\n"
          + "print(\"safe_check:\", safe_check)",
        output: "time: 2 h 15 m\nexact: 2.25\npower: 256\nfloat_add: 0.3\nsafe_check: False",
        explain: "135 // 60 得到整数商 2，135 % 60 得到余数 15，135 / 60 得到精确浮点商 2.25，把三种除法相关运算的分工一次看清。"
          + "2 的 8 次方算出 256；round(0.1 + 0.2, 2) 把 0.30000000000000004 四舍五入为 0.3。"
          + "最后两行中 divisor 为 0，由于 and 左边的 divisor != 0 为 False，Python 直接短路返回 False，完全跳过右边的 100 / divisor，程序安全运行完毕。"
      },
      pitfalls: [
        "以为整数相除会得到整数：在 Python 3 中 8 / 2 的结果是浮点数 4.0，要整数商必须写 8 // 2。",
        "直接拿未处理的浮点加法做相等判断：0.1 + 0.2 和 0.3 比较会得到 False，应先用 round() 或判断差值绝对值小于极小阈值。",
        "搞错负数地板除方向：-7 // 2 的结果是 -4 而不是 -3，因为 // 始终向数轴左侧（更小整数）取整。",
        "把短路保护条件写反：写成 (10 / d > 2) and d != 0 时，Python 先算左边，依然会立刻触发 ZeroDivisionError。",
        "在 Python 里用 ^ 做乘方：^ 是按位异或运算符，2 ^ 3 得到 1 而不是 8，乘方必须用双星号。"
      ],
      takeaways: [
        "/ 永远返回 float，// 向下取整除，% 取余数，双星号做幂运算",
        "浮点数存在二进制表示误差，近似展示或比较可用 round(x, n)",
        "and 与 or 都会短路求值，可以把防错条件放在左侧保护右侧表达式",
        "Python 里 ^ 是按位异或而不是乘方"
      ],
      questions: [
        {
          q: "在 Python 3 中，表达式 `7 / 2` 和 `-7 // 2` 的结果分别是？",
          options: [
            "3 和 -3",
            "3.5 和 -3",
            "3.5 和 -4",
            "3 和 -4"
          ],
          answer: 2,
          explain: "单斜杠 / 是真除法，7 / 2 得 3.5；双斜杠 // 是向下取整除（朝负无穷方向取整），-3.5 向下取整是 -4 而不是 -3。A 和 D 误以为 / 会截断成整数；B 误以为 // 是向零截断。"
        },
        {
          q: "当 `n = 0` 时，执行 `n != 0 and (100 / n > 10)` 会发生什么？",
          options: [
            "抛出 ZeroDivisionError 崩溃",
            "直接返回 False，不会触发除零错误",
            "返回 True",
            "返回 0"
          ],
          answer: 1,
          explain: "and 具有短路求值特性：先求左边的 n != 0，结果为 False，整个 and 表达式已注定为假，Python 直接返回 False，根本不会计算右边的 100 / n。A 忽视了短路；C 逻辑值相反；D 混淆了 n 的值与比较表达式的布尔结果。"
        },
        {
          q: "表达式 `-3 ** 2` 在 Python 中的计算结果是？",
          options: [
            "9",
            "-9",
            "-6",
            "语法错误"
          ],
          answer: 1,
          explain: "幂运算符的优先级高于一元负号 -，所以 Python 会把 -3 ** 2 解析为 -(3 ** 2)，先算 3 的平方得 9 再加负号，结果是 -9。想算负 3 的平方必须加括号写成 (-3) ** 2。A 忽略了优先级；C 误把乘方当乘法；D 写法语法完全合法。"
        }
      ],
      passRatio: 0.8,
      mission: "已知 total_seconds = 3725、unit = 0.1、d = 0，编写程序完成以下 5 项运算并按顺序输出 5 行：\n"
        + "1) 用 // 和 % 把 total_seconds 拆成小时 hours、分钟 minutes、秒 seconds，输出：hms: 1 2 5\n"
        + "2) 用真除法 / 计算总小时数并用 round(..., 2) 保留 2 位小数，输出：hours_exact: 1.03\n"
        + "3) 用幂运算符算出 3 的 4 次方，输出：power: 81\n"
        + "4) 用 round(unit + unit + unit, 2) 与 0.3 判断相等，输出：price_ok: True\n"
        + "5) 用 and 短路写安全判断 d != 0 and (10 / d > 2)，输出：short_circuit: False",
      starter: "total_seconds = 3725\n"
        + "unit = 0.1\n"
        + "d = 0\n\n"
        + "# 1. 用 // 和 % 算出 hours, minutes, seconds\n"
        + "# 2. 用 / 和 round(..., 2) 算出 hours_exact\n"
        + "# 3. 用幂运算符算出 3 的 4 次方\n"
        + "# 4. 用 round(unit + unit + unit, 2) == 0.3 验证近似相等\n"
        + "# 5. 用 d != 0 and (10 / d > 2) 验证短路求值并依次输出 5 行\n",
      hint: "3725 秒拆解方式：hours = total_seconds // 3600，minutes = (total_seconds % 3600) // 60，seconds = total_seconds % 60。第 5 题务必把 d != 0 写在 and 左边。",
      check: {
        calls: ["print", "round"],
        callCounts: [["print", 5, 8], ["round", 2, 5]],
        patterns: [
          ["//", "需要用到整除运算符 // 。"],
          ["%", "需要用到取余运算符 % 。"],
          ["(?<![/*])/(?![/*])", "需要用到真除法运算符 / 。"],
          ["\\*\\*", "需要用到幂运算符 ** 。"],
          ["\\band\\b", "需要用到 and 完成短路求值判断。"]
        ],
        minLines: 8,
        message: "需要同时使用 //、%、/、幂运算符、round() 以及 and 短路判断，并按顺序打印 5 行结果。",
        ok: "整除、取余、真除法、幂运算、浮点舍入与短路求值全部运用到位！"
      },
      expectedOutput: "hms: 1 2 5\nhours_exact: 1.03\npower: 81\nprice_ok: True\nshort_circuit: False",
      solution: "total_seconds = 3725\n"
        + "unit = 0.1\n"
        + "d = 0\n\n"
        + "hours = total_seconds // 3600\n"
        + "minutes = (total_seconds % 3600) // 60\n"
        + "seconds = total_seconds % 60\n"
        + "hours_exact = round(total_seconds / 3600, 2)\n"
        + "power_val = 3 ** 4\n"
        + "price_ok = round(unit + unit + unit, 2) == 0.3\n"
        + "short_circuit = d != 0 and (10 / d > 2)\n\n"
        + "print(\"hms:\", hours, minutes, seconds)\n"
        + "print(\"hours_exact:\", hours_exact)\n"
        + "print(\"power:\", power_val)\n"
        + "print(\"price_ok:\", price_ok)\n"
        + "print(\"short_circuit:\", short_circuit)",
      mastery: [
        "能准确选择 /、//、% 与幂运算符解决拆分与计算问题",
        "知道浮点精度误差的成因，并会用 round() 做展示与近似比较",
        "能利用 and / or 短路特性避免除零等运行时错误"
      ]
    },
    {
      id: 4,
      title: "字符串入门与 f-string 格式化",
      minutes: 16,
      gist: "掌握字符串索引、负索引、切片和常用清洗方法，用现代 f-string 写出对齐整齐、精度可控的格式化输出。",
      lesson: "字符串 str 是由字符排成一队的有序序列。内置函数 len(s) 返回字符个数，方括号 s[i] 按下标取单个字符：正索引从左往右从 0 开始，而 Python 独具魅力的「负索引」从右往左数——s[-1] 永远是最后一个字符，s[-2] 是倒数第二个。\n"
        + "想截取连续子串就用「切片」s[start:stop:step]，务必牢记==左闭右开==原则：包含 start，**不包含 stop**。省略 start 默认从头开始，省略 stop 默认切到末尾；如果把步长设为 -1（即 s[::-1]），就能一行把字符串整条反转。\n"
        + "日常文本处理离不开字符串自带的方法，且可以像流水线一样链式调用：s.strip() 去掉首尾空格与换行，s.lower() / s.upper() / s.title() 统一大小写，s.replace(old, new) 替换子串，s.split(sep) 按分隔符拆成多段。\n"
        + "把变量拼进句子或报表时，Python 3.6+ 最推荐==f-string==：在引号前加字母 f，花括号 {} 里直接写变量或表达式，冒号 : 后面可以跟格式说明符来精确控制展示效果——例如 f\"{score:.2f}\" 固定保留 2 位小数，f\"{name:<8}\" 左对齐占 8 格，f\"{score:>7.2f}\" 右对齐占 7 格并保留 2 位小数。\n"
        + "注意：字符串是不可变对象，调用 raw.strip() 或 s.replace(...) **不会原地改动原字符串**，而是返回一个全新的字符串；如果忘了用变量接住返回值，原变量内容纹丝不动！",
      beginner: {
        idea: "把字符串当成编号的列车车厢：车头是 0、车尾是 -1，切片 [起:止] 像剪下一段车厢，f-string 则是带对齐格子的漂亮展示牌。",
        read: [
          "第 2 行 raw.strip().lower() 连续做了两步：先掐掉前后空格，再把所有字母转成小写，并存进新变量 clean。",
          "第 3–5 行展示三种切片：[:6] 从头切到索引 5，[7:] 从索引 7 切到结尾，[::-1] 倒着切实现反转。",
          "第 8 行演示正负索引：clean[0] 取首字符 p，clean[-1] 取末字符 3。",
          "第 10 行是 f-string 对齐排版：<8 表示左对齐占 8 格，>7.2f 表示右对齐占 7 格且保留 2 位小数。"
        ],
        steps: [
          "先对 raw 调用 .strip() 去掉前后空格，再用 .split(\":\") 拆出商品名称部分和价格部分。",
          "对名称部分调用 .replace(\"_\", \" \").title() 得到 \"Coffee Latte\"，对价格部分用 float() 转成小数。",
          "用切片 item[:3].upper() 拿到三位大写代码 code，再用 code[::-1] 得到反转代码 rev_code。",
          "用四条带 f-string 的 print() 依次输出，第 3 行用 item[-1]，第 4 行用 f\"{code:<6}|{price:>7.2f}\"。"
        ],
        pitfall: "最常踩的两个坑：写 f-string 忘了引号前面的字母 f（结果把 {item} 原样打印出来），以及把切片 s[:3] 误以为会包含下标 3 从而多算一位。"
      },
      example: {
        code: "raw = \"  pyTHon_3.13  \"\n"
          + "clean = raw.strip().lower()\n"
          + "name = clean[:6]\n"
          + "ver = clean[7:]\n"
          + "rev = name[::-1]\n"
          + "score = 93.456\n\n"
          + "print(f\"clean={clean} len={len(clean)}\")\n"
          + "print(f\"first={clean[0]} last={clean[-1]}\")\n"
          + "print(f\"name={name} ver={ver} rev={rev}\")\n"
          + "print(f\"{name:<8}|{score:>7.2f}\")",
        output: "clean=python_3.13 len=11\nfirst=p last=3\nname=python ver=3.13 rev=nohtyp\npython  |  93.46",
        explain: "raw 前后各有空格且大小写混杂，第 2 行链式调用 .strip().lower() 一次性清洗成 \"python_3.13\"。"
          + "第 3、4 行用切片按位置截出名称与版本号，注意 [:6] 取下标 0 到 5 共 6 个字符，不包含下标 6 的下划线。第 5 行 [::-1] 把 \"python\" 倒过来得到 \"nohtyp\"。"
          + "最后一行用 f-string 对齐：\"python\" 占 6 格，左对齐补 2 个右侧空格凑满 8 格；93.456 格式化为 \"93.46\" 占 5 格，右对齐补 2 个左侧空格凑满 7 格。"
      },
      pitfalls: [
        "忘了把字符串方法的返回值赋回变量：单独写 raw.strip() 不赋值，raw 本身完全没变。",
        "写 f-string 漏了开头的 f：print(\"{name}\") 只会原样打印花括号和字母 name。",
        "下标越界引发 IndexError：长度为 5 的字符串合法正索引是 0..4，写 s[5] 会立刻崩溃（但切片 s[:100] 很宽容，不会越界报错）。",
        "试图原地修改单个字符：写成 s[0] = \"P\" 会报 TypeError，因为字符串不可变，应通过切片拼接新字符串。",
        "对齐符号方向记反：记住尖括号指向哪边就往哪边靠，< 左对齐、> 右对齐、^ 居中对齐。"
      ],
      takeaways: [
        "字符串支持正索引（0 起）和负索引（-1 为末尾），切片 s[start:stop:step] 左闭右开",
        "s[::-1] 是最地道的字符串反转写法",
        "strip / lower / upper / title / replace / split 都返回新字符串，不改原串",
        "f-string 用 {val:<宽度}、{val:>宽度.2f} 轻松控制对齐与小数精度"
      ],
      questions: [
        {
          q: "给定 `s = \"Python\"`，表达式 `s[1:4]` 和 `s[-2]` 的结果分别是？",
          options: [
            "\"Pyth\" 和 \"n\"",
            "\"yth\" 和 \"o\"",
            "\"ytho\" 和 \"o\"",
            "\"yth\" 和 \"h\""
          ],
          answer: 1,
          explain: "切片 s[1:4] 左闭右开，取索引 1、2、3 对应的字符 y、t、h，即 \"yth\"；负索引 -1 是最后一个字符 \"n\"，-2 是倒数第二个字符 \"o\"。A 把起点当成 0 且终点包含 4；C 误包含了索引 4；D 算错了倒数第 2 个位置。"
        },
        {
          q: "执行下面两行代码后，打印出的内容是什么？\n`msg = \"  hi  \"`\n`msg.strip()`\n`print(len(msg))`",
          options: [
            "2",
            "4",
            "6",
            "抛出 TypeError"
          ],
          answer: 2,
          explain: "字符串是不可变对象，msg.strip() 会返回一个去掉空格的新字符串 \"hi\"，但原变量 msg 并没有被重新赋值，依然指向长度为 6 的 \"  hi  \"。要让它生效必须写 msg = msg.strip()。A 是误以为原地修改的结果；B 数错了空格数；D 语法和运行都完全合法。"
        },
        {
          q: "表达式 `f\"{3.5:>6.2f}\"` 的结果是（用 ␣ 表示空格）？",
          options: [
            "\"3.50␣␣\"",
            "\"␣␣3.50\"",
            "\"␣3.50␣\"",
            "\"003.50\""
          ],
          answer: 1,
          explain: ".2f 先把 3.5 格式化为占 4 格的 \"3.50\"，>6 表示总宽 6 格且右对齐，所以在左侧补 2 个空格得到 \"  3.50\"。A 是左对齐 <6；C 是居中对齐 ^6；D 是补零写法 06.2f。"
        }
      ],
      passRatio: 0.8,
      mission: "给定原始记录 raw = \"  coffee_latte:18.5  \"，编写程序完成清洗、切片与 f-string 格式化，按顺序输出 4 行：\n"
        + "1) 用 .strip() 去掉前后空白，按冒号拆出商品名称部分与价格部分；把名称中的下划线替换为空格并转为标题格式，得到 item = \"Coffee Latte\"，把价格转为浮点数 price。\n"
        + "2) 用切片取出 item 的前 3 个字母并转大写得到 code（\"COF\"），再用切片反转得到 rev_code（\"FOC\"）。\n"
        + "3) 用负索引 [-1] 取出 item 的最后一个字符。\n"
        + "4) 用 f-string 输出以下 4 行（第 4 行 code 左对齐占 6 格，竖线后 price 右对齐占 7 格并保留 2 位小数）：\n"
        + "item: Coffee Latte\n"
        + "code: COF (rev: FOC)\n"
        + "last_char: e\n"
        + "COF   |  18.50",
      starter: "raw = \"  coffee_latte:18.5  \"\n\n"
        + "# 1. 用 .strip() 清洗空白，再用 .split(\":\") 拆出名称和价格\n"
        + "# 2. 用 .replace(\"_\", \" \").title() 得到 item，用 float() 得到 price\n"
        + "# 3. 用切片 [:3] 和 .upper() 得到 code，用 [::-1] 得到 rev_code\n"
        + "# 4. 用 f-string 输出 4 行结果（含 [-1]、:<6 与 >7.2f）\n",
      hint: "名称与价格拆分可用 name_part, price_part = cleaned.split(\":\")；第四行写法为 print(f\"{code:<6}|{price:>7.2f}\")。注意冒号后面的空格和括号格式要和预期输出逐字一致。",
      check: {
        calls: ["print", ".strip", ".replace", ".upper", "float"],
        callCounts: [["print", 4, 6]],
        require: { fstring: true, slice: true },
        patternsRaw: [
          ["\\[\\s*-1\\s*\\]", "请使用负索引 [-1] 取得最后一个字符。"],
          ["\\[::-1\\]", "请使用切片 [::-1] 反转字符串。"],
          [":\\s*<\\d+", "请在 f-string 中使用左对齐说明符（如 :<6）。"],
          ["\\.2f", "请在 f-string 中使用 .2f 保留两位小数。"]
        ],
        minLines: 8,
        message: "需要用到 .strip()、.replace()、.upper()、float()、切片（含 [::-1]）、负索引 [-1] 以及带对齐与 .2f 精度的 f-string。",
        ok: "字符串清洗、索引切片和 f-string 对齐排版一次通关！"
      },
      expectedOutput: "item: Coffee Latte\ncode: COF (rev: FOC)\nlast_char: e\nCOF   |  18.50",
      solution: "raw = \"  coffee_latte:18.5  \"\n"
        + "cleaned = raw.strip()\n"
        + "name_part, price_part = cleaned.split(\":\")\n"
        + "item = name_part.replace(\"_\", \" \").title()\n"
        + "price = float(price_part)\n"
        + "code = item[:3].upper()\n"
        + "rev_code = code[::-1]\n\n"
        + "print(f\"item: {item}\")\n"
        + "print(f\"code: {code} (rev: {rev_code})\")\n"
        + "print(f\"last_char: {item[-1]}\")\n"
        + "print(f\"{code:<6}|{price:>7.2f}\")",
      mastery: [
        "能熟练用正负索引和左闭右开切片精准截取或反转字符串",
        "能链式组合 strip / replace / split / upper / title 清洗原始文本",
        "能用 f-string 写出带对齐方向、宽度与小数精度的整齐输出"
      ]
    },
    {
      id: 5,
      title: "标准输入 input() 与类型转换",
      minutes: 15,
      gist: "让程序读取键盘输入的外部数据，吃透 input() 永远返回字符串的特性，掌握类型转换与 split() 一次读多个值。",
      lesson: "到上一关为止，数据都写死在源码里；要想让程序真正应对外部变化，就得从标准输入读取数据。内置函数 input() 会暂停程序，等用户在终端输入一行文字并按下回车，再把**去掉末尾换行符的那一整行文本**返回给你。\n"
        + "新手第一条铁律：**input() 的返回值永远是 str（字符串）**，哪怕你敲的是 6 或 2.5。如果你忘了转换就直接做加法，\"6\" + \"2\" 会把两段文字粘成 \"62\" 而不是算出 8！想做数学运算，必须显式做==类型转换==：int(s) 转整数、float(s) 转小数、str(n) 把数字转回字符串。\n"
        + "实际场景里经常在同一行输入多个用空格隔开的值（例如 6 2.5）。最地道的 Python 写法是用 input().split() 把这一行按任意空白拆成多段，再用「解包赋值」a, b = input().split() 分别接住，然后各自用 int() 或 float() 转换。如果同一行全是整数，也可以写成 a, b = map(int, input().split())。\n"
        + "平时写互动小工具可以给 input() 加提示语，如 input(\"请输入姓名：\")；但在需要严格比对标准输出的练习与评测中，应写**不带提示参数的空 input()**，避免提示语混进输出结果里。运行后终端光标静静闪烁，不是程序卡死了，它正停在 input() 等你输入数据并敲回车！\n"
        + "注意：!!int(\"3.5\") 会直接抛出 ValueError!!，因为带小数点的文本不能一步变成整数；如果确实要截断取整，应先转 float(\"3.5\") 再转 int(...)。",
      beginner: {
        idea: "把 input() 想成收快递的窗口：递进来的一切都默认包着一层「字符串纸箱」，想当数字算数就必须先拆箱——用 int() 或 float() 转换。",
        read: [
          "第 1 行 input().strip() 读入第一行文字并顺手去掉可能误敲的前后空格。",
          "第 2 行 input().split() 读入第二行 \"6 2.5\"，按空格拆成两段，分别交给 qty_text 和 price_text。",
          "第 3、4 行把两个字符串分别用 int() 和 float() 转换成可计算的整数与小数。",
          "第 5–9 行算出总价 total，再用 f-string 把金额统一保留两位小数打印出来。"
        ],
        steps: [
          "第 1 行写 label = input().strip() 读取矩形标签名。",
          "第 2 行写 w_str, h_str = input().split() 一次读出宽和高的文本。",
          "分别用 int(w_str) 和 float(h_str) 转成 width 和 height，算出 area 和 perimeter。",
          "用三次带 f-string 的 print() 按要求输出 label、area、perimeter（保留 2 位小数），在本机运行时依次敲入两行测试数据。"
        ],
        pitfall: "最常踩的两个坑：忘了把 input() 的结果转成 int / float 导致字符串拼接或乘以小数报 TypeError，以及在 input(\"请输入:\") 里写了提示语导致输出多出多余文字。"
      },
      example: {
        code: "name = input().strip()\n"
          + "qty_text, price_text = input().split()\n"
          + "qty = int(qty_text)\n"
          + "price = float(price_text)\n"
          + "total = qty * price\n\n"
          + "print(f\"buyer: {name}\")\n"
          + "print(f\"qty: {qty}, unit: {price:.2f}\")\n"
          + "print(f\"total: {total:.2f}\")",
        input: "Alice\n6 2.5",
        output: "buyer: Alice\nqty: 6, unit: 2.50\ntotal: 15.00",
        explain: "程序运行后先读取第 1 行 \"Alice\" 存入 name；接着读取第 2 行 \"6 2.5\"，.split() 按空格把它拆成 \"6\" 和 \"2.5\" 并解包给 qty_text 与 price_text。"
          + "再通过 int() 和 float() 转换成数值 6 和 2.5 后相乘得 15.0，最后用 f-string 按两位小数整齐输出。"
      },
      pitfalls: [
        "忘了做类型转换直接算加法：a = input(); b = input(); print(a + b) 在输入 3 和 4 时会打印出 34 而不是 7。",
        "用 int() 直接转小数文本：输入 \"3.25\" 时写 int(\"3.25\") 会立刻报 ValueError，带小数点的数字必须用 float()。",
        "解包个数与输入项数不匹配：写了 a, b = input().split() 却只输入了一个数或三个数，会触发 ValueError: not enough / too many values to unpack。",
        "把提示语写进 input() 污染输出：在需要严格比对输出的题目里写 input(\"width: \") 会让输出行多出一截提示文字，导致逐行比对失败。",
        "用 .split(\" \") 代替 .split()：连续两个空格时 .split(\" \") 会产生空字符串元素，而不带参数的 .split() 会自动吞掉任意数量的连续空白，更稳健。"
      ],
      takeaways: [
        "input() 永远返回 str，做算术前必须用 int() 或 float() 转换",
        "不带参数的 .split() 按任意空白拆分一行文本，配合解包可一次读取多个值",
        "int() 不能直接解析含小数点的字符串，小数文本应先用 float()",
        "做输出比对练习时使用无参 input()，运行后在黑框直接输入测试数据按回车"
      ],
      questions: [
        {
          q: "运行下面代码并在键盘依次输入 `10` 和 `20` 后，会输出什么？\n`a = input()`\n`b = input()`\n`print(a + b)`",
          options: [
            "30",
            "1020",
            "10 20",
            "抛出 TypeError"
          ],
          answer: 1,
          explain: "input() 始终返回字符串，所以 a 是 \"10\"，b 是 \"20\"，字符串做 + 运算是首尾拼接，结果输出 1020。A 需要先转 int(a) + int(b)；C 中间没有空格；D 两个字符串相加完全合法不会报错。"
        },
        {
          q: "用户输入字符串 `\"7.5\"`，下列哪种转换会抛出 `ValueError`？",
          options: [
            "float(\"7.5\")",
            "int(float(\"7.5\"))",
            "int(\"7.5\")",
            "str(7.5)"
          ],
          answer: 2,
          explain: "int() 解析字符串时只接受纯整数格式（可带正负号和空白），遇到小数点会直接抛出 ValueError。A 正常得 7.5；B 先转成 float 再截断为 int 正常得 7；D 把数字转字符串正常得 \"7.5\"。"
        },
        {
          q: "当一行输入是 `\"  8   3.25  \"`（中间有多个空格且首尾也有空格）时，写 `w, h = input().split()` 会得到什么？",
          options: [
            "抛出 ValueError，因为空格太多",
            "w 是 \"\"，h 是 \"8\"",
            "w 是 \"8\"，h 是 \"3.25\"",
            "w 是 8，h 是 3.25（自动转成数字）"
          ],
          answer: 2,
          explain: "无参 .split() 会自动忽略首尾空白并把连续空白视为同一个分隔符，所以精准得到列表 [\"8\", \"3.25\"] 并解包给 w 和 h。注意它不会自动转成数字（D 错），w 和 h 仍是字符串；A、B 则是误传了显式单空格 .split(\" \") 才会遇到的问题。"
        }
      ],
      passRatio: 0.8,
      mission: "写一个矩形计算程序，从标准输入读取两行数据（请使用无参 input()）：\n"
        + "- 第 1 行：一个标签名（如 Desk）\n"
        + "- 第 2 行：两个用空格隔开的数字，依次为整数宽度 width 和小数高度 height（如 8 3.25）\n"
        + "用 .split() 拆分第 2 行，并用 int() 和 float() 转换后计算面积 area = width * height 与周长 perimeter = 2 * (width + height)，按顺序输出 3 行（面积与周长保留 2 位小数）：\n"
        + "label: Desk\n"
        + "area: 26.00\n"
        + "perimeter: 22.50",
      input: "Desk\n8 3.25",
      starter: "# 1. 用 input().strip() 读取第 1 行标签名 label\n"
        + "# 2. 用 input().split() 读取第 2 行，并用 int() 和 float() 转成 width 和 height\n"
        + "# 3. 计算 area 和 perimeter，并用 f-string 按格式输出 3 行\n",
      hint: "前四行写成：label = input().strip()、w_str, h_str = input().split()、width = int(w_str)、height = float(h_str)。最后两行用 :.2f 保留两位小数。",
      check: {
        calls: ["input", ".split", "int", "float", "print"],
        callCounts: [["input", 2, 4], ["print", 3, 5]],
        require: { fstring: true },
        minLines: 7,
        message: "需要两次 input()、一次 .split()、以及 int()、float() 类型转换，并用 f-string 输出 3 行结果。",
        ok: "标准输入解析、类型转换与格式化输出全部正确！"
      },
      expectedOutput: "label: Desk\narea: 26.00\nperimeter: 22.50",
      solution: "label = input().strip()\n"
        + "w_str, h_str = input().split()\n"
        + "width = int(w_str)\n"
        + "height = float(h_str)\n"
        + "area = width * height\n"
        + "perimeter = 2 * (width + height)\n\n"
        + "print(f\"label: {label}\")\n"
        + "print(f\"area: {area:.2f}\")\n"
        + "print(f\"perimeter: {perimeter:.2f}\")",
      mastery: [
        "能熟练用 input() + split() + int()/float() 读取单行与多行输入",
        "牢记 input() 永远返回 str，能在算术前自觉完成类型转换",
        "知道无参 .split() 对多余空格的容错优势"
      ]
    },
    {
      id: 6,
      title: "真值测试、身份与成员判断",
      minutes: 15,
      gist: "掌握 Python 的 Truthy / Falsy 真值规则，分清值相等与身份相同（is None），并用 in / not in 优雅检查成员关系。",
      lesson: "在 Python 里，**任何对象都可以直接放进 bool() 或条件语句里做「真值测试」**。你不需要背哪些东西是「真值（Truthy）」，只要记住极短的一张「假值（Falsy）」名单，其余几乎全是真值：\n"
        + "假值家族只有三类：布尔假 False 与空值 None；数值零（0、0.0）；以及所有空的容器（空字符串 \"\"、空列表 []、空元组 ()、空字典 {}、空集合 set()）。反过来说，非零数字、非空字符串和非空容器统统是真值——尤其留神 **bool(\"0\") 和 bool(\"False\") 都是 True**，因为它们是有字符的非空字符串！\n"
        + "接下来分清两个极易混淆的判断：双等号 == 比较两个对象的**值是否相等**；而关键字 is（以及 is not）比较两个变量是否指向内存里的**同一个对象（身份相同）**。就算两个列表都装着 [1, 2]，它们也各自占一块内存，值相等为 True，身份相同却是 False。\n"
        + "PEP 8 规范明确规定：==判断一个变量是不是 None，一律写 x is None 或 x is not None==，不要拿等号去和 None 比较——因为整个 Python 进程里 None 只有一个全局单例对象，用 is 既快又不会被自定义对象的相等规则误导。反之，比较普通数字或字符串的内容时，绝对不要用 is。\n"
        + "最后是极好用的成员运算符 in 和 not in：它们检查某段子串是否在字符串里（如 \"py\" in \"python\"），或某个元素是否在列表、元组等容器中，读起来几乎和自然英语一样直观。\n"
        + "记住：判空值用 is None / is not None，比内容用 == / !=，查包含用 in / not in；空容器和 0 为假，非空字符串哪怕写着 \"False\" 也是真。",
      beginner: {
        idea: "抓住三把尺子：bool() 看对象是不是「空的或零」，is 看是不是「同一个本体」（专用来判 None），in / not in 看「在不在里面」。",
        read: [
          "前两行把 0、\"0\"、\"\"、[] 放进 bool() 测试：空串、空列表和数字 0 都是 False，但字符串 \"0\" 长度是 1，所以是 True。",
          "第 4–7 行对比值与身份：nickname is None 返回 True；a 和 b 虽然内容都是 [1, 2]，但分别新建了两次，所以值相等为 True、is 为 False。",
          "最后两行用 in 和 not in 检查子串是否存在于 text 里，直接得到清晰的布尔结果。"
        ],
        steps: [
          "保留框架里的 token、left、right、title 四个变量。",
          "第 1 行打印 truthy: 和四个 bool(...) 结果，留意 \"False\" 和 [0] 都是非空的真值。",
          "第 2 行用 token is None，第 3 行同时用 left == right 和 left is right。",
          "第 4、5 行分别用 \"Python\" in title 和 \"Java\" not in title 输出结果。"
        ],
        pitfall: "最常踩的坑是凭直觉以为 bool(\"False\") 或 bool([0]) 是 False——它们一个是非空字符串、一个是含有一个元素的非空列表，结果都是 True！"
      },
      example: {
        code: "print(\"bool_zero:\", bool(0), \"bool_str0:\", bool(\"0\"))\n"
          + "print(\"bool_empty:\", bool(\"\"), \"bool_empty_list:\", bool([]))\n\n"
          + "nickname = None\n"
          + "a = [1, 2]\n"
          + "b = [1, 2]\n"
          + "print(\"is_none:\", nickname is None)\n"
          + "print(\"value_eq:\", a == b, \"same_obj:\", a is b)\n\n"
          + "text = \"learn python 3\"\n"
          + "print(\"has_py:\", \"python\" in text, \"no_rust:\", \"rust\" not in text)",
        output: "bool_zero: False bool_str0: True\nbool_empty: False bool_empty_list: False\nis_none: True\nvalue_eq: True same_obj: False\nhas_py: True no_rust: True",
        explain: "前两行直观对比了假值（0、\"\"、[]）与容易误判的真值（\"0\"）。"
          + "中间四行展示了 is None 的标准判空写法，以及两个内容相同的独立列表用相等符号比较返回 True、用 is 比较返回 False 的核心差异。"
          + "最后两行演示了成员运算 in 与 not in 在字符串查找中的简洁用法（注意字符串匹配区分大小写）。"
      },
      pitfalls: [
        "把非空字符串 \"False\" 或 \"0\" 当作假值：bool() 只看字符串是不是空的，只要长度大于 0 就是 True。",
        "把含零列表 [0] 当作假值：[0] 的长度是 1，不是空列表，所以 bool([0]) 是 True。",
        "用 is 比较普通整数或字符串的内容：小整数和短字符串可能因为解释器缓存碰巧返回 True，换成大数或拼接字符串立刻变成 False，比内容一律用相等运算符。",
        "忽略 in 对字符串的大小写敏感：\"python\" in \"Python 3\" 结果是 False，需要忽略大小写时应先统一 .lower()。",
        "写成 not x in seq 而不是 x not in seq：虽然结果一致，但 x not in seq 才是更地道清晰的 Python 风格。"
      ],
      takeaways: [
        "Falsy 假值包括：False、None、0、0.0 以及所有空容器（\"\"、[]、()、{}、set()）",
        "非空字符串（含 \"0\"、\"False\"）和非空容器（含 [0]）都是 Truthy 真值",
        "== 比较值相等，is 比较对象身份相同；判断空值一律用 is None / is not None",
        "in 和 not in 可简洁检查子串或容器成员是否存在"
      ],
      questions: [
        {
          q: "下面四个表达式中，哪一个的结果是 `False`？",
          options: [
            "bool(\"False\")",
            "bool([0])",
            "bool(\" \")",
            "bool([])"
          ],
          answer: 3,
          explain: "[] 是空列表，属于假值家族，bool([]) 为 False。A 的 \"False\" 是 5 个字符的非空串；B 的 [0] 含有一个元素是非空列表；C 的 \" \" 含有一个空格字符也是非空串，这三者全都是 True。"
        },
        {
          q: "在 Python 代码规范（PEP 8）中，判断变量 `result` 是否为空值 `None`，推荐怎么写？",
          options: [
            "result == None",
            "result is None",
            "not result",
            "result in [None]"
          ],
          answer: 1,
          explain: "None 是全局单例对象，PEP 8 明确推荐用 result is None 做身份判断。A 虽然多数时候能跑但可能受自定义相等方法干扰；C 会把 0、\"\"、[] 等其他假值也误判进来；D 没必要额外构造列表。"
        },
        {
          q: "执行 `a = [1, 2]; b = [1, 2]` 后，`a == b` 和 `a is b` 分别返回什么？",
          options: [
            "True 和 True",
            "True 和 False",
            "False 和 True",
            "False 和 False"
          ],
          answer: 1,
          explain: "a 和 b 分别创建了两个独立的列表对象，它们保存的元素值完全一致，所以 a == b 为 True；但它们位于内存中的不同位置、不是同一个对象，所以 a is b 为 False。"
        }
      ],
      passRatio: 0.8,
      mission: "给定初始变量 token = None、left = [10, 20]、right = [10, 20]、title = \"Python 3 Tutorial\"，请编写程序按顺序输出以下 5 行：\n"
        + "1) 用 bool() 依次测试 \"\"、\"False\"、0、[0] 的真值，输出：truthy: False True False True\n"
        + "2) 用 is None 检查 token，输出：token_missing: True\n"
        + "3) 同时用 == 和 is 比较 left 与 right，输出：list_eq: True list_is: False\n"
        + "4) 用 in 检查 \"Python\" 是否在 title 中，输出：has_python: True\n"
        + "5) 用 not in 检查 \"Java\" 是否不在 title 中，输出：no_java: True",
      starter: "token = None\n"
        + "left = [10, 20]\n"
        + "right = [10, 20]\n"
        + "title = \"Python 3 Tutorial\"\n\n"
        + "# 在下面补全 5 条 print()，分别完成真值测试、is None、== 与 is、in 与 not in\n",
      hint: "第一行写 print(\"truthy:\", bool(\"\"), bool(\"False\"), bool(0), bool([0]))；第三行写 print(\"list_eq:\", left == right, \"list_is:\", left is right)。注意不要用等号代替 is None。",
      check: {
        calls: ["bool", "print"],
        callCounts: [["bool", 4, 8], ["print", 5, 8]],
        patternsRaw: [
          ["\\bis\\s+None\\b", "请使用 is None 判断 token 是否为空。"],
          ["==", "请使用 == 比较 left 和 right 的值。"],
          ["\\bleft\\s+is\\s+right\\b|\\bright\\s+is\\s+left\\b", "请使用 is 比较 left 和 right 的对象身份。"],
          ["['\"]Python['\"]\\s+in\\s+title\\b", "请使用 \"Python\" in title 判断子串存在。"],
          ["['\"]Java['\"]\\s+not\\s+in\\s+title\\b", "请使用 \"Java\" not in title 判断子串不存在。"]
        ],
        minLines: 9,
        message: "需要用到 4 次 bool()、is None、==、is、in 和 not in，并按顺序输出 5 行。",
        ok: "真值测试、身份判断与成员运算全部掌握扎实！"
      },
      expectedOutput: "truthy: False True False True\ntoken_missing: True\nlist_eq: True list_is: False\nhas_python: True\nno_java: True",
      solution: "token = None\n"
        + "left = [10, 20]\n"
        + "right = [10, 20]\n"
        + "title = \"Python 3 Tutorial\"\n\n"
        + "print(\"truthy:\", bool(\"\"), bool(\"False\"), bool(0), bool([0]))\n"
        + "print(\"token_missing:\", token is None)\n"
        + "print(\"list_eq:\", left == right, \"list_is:\", left is right)\n"
        + "print(\"has_python:\", \"Python\" in title)\n"
        + "print(\"no_java:\", \"Java\" not in title)",
      mastery: [
        "能一眼判断任意值的 Truthy / Falsy，不再被 \"0\"、\"False\"、[0] 迷惑",
        "坚持用 is None 判空、用相等运算符比内容、用 is 比对象身份",
        "能熟练用 in / not in 编写高可读性的包含检查"
      ]
    },
    {
      id: 7,
      title: "可变与不可变对象初识",
      minutes: 15,
      gist: "分清不可变对象的「重新绑定」与可变对象的「原地修改」，借助 id() 与 is 看透别名共享陷阱。",
      lesson: "吃透 Python 对象模型，最核心的分水岭就是区分「不可变对象（immutable）」和「可变对象（mutable）」。\n"
        + "int、float、bool、str、tuple 都属于==不可变对象==：一旦创建出来，它内部的值就永远固定不变。当你写 n = 1000 再写 n = n + 1 时，Python 并不是把旧的 1000 擦掉改成 1001，而是新造一个对象 1001，再把标签 n **重新绑定**到新对象上。同理，对字符串做拼接或 .upper()，都只是产生新字符串；原先贴在旧字符串上的其他别名变量完全不受影响。\n"
        + "相反，列表 list（以及后面会学的字典 dict、集合 set）属于==可变对象==：可以在不更换对象身份的前提下「原地修改」内容。比如 nums = [1, 2]，调用 nums.append(3) 追加元素后，对象还是内存里原来那一个——用内置函数 id(obj) 查看对象唯一编号，追加前后的 id(nums) 完全一致。\n"
        + "这就引出了初学者最常踩的**别名共享（aliasing）陷阱**：写 nums_alias = nums 并没有复制列表，只是给**同一个列表**多贴了一张标签（此时 nums_alias is nums 为 True）。一旦通过任一名字调用 .append()，两个名字看到的内容会同步改变！如果你想保留一份互不干扰的副本，必须显式调用 nums.copy()（或切片 nums[:]）。\n"
        + "小技巧：id() 返回的具体内存编号每次运行都不同，做实验或自动化测试时，把修改前的 before_id = id(x) 记下来，再比较 id(x) 和 before_id 是否相等，就能得到跨平台完全确定的 True / False！\n"
        + "核心：Python 里的赋值 b = a 永远只是给同一对象贴新标签，绝不会自动复制数据；修改可变列表前，先想清楚要不要用 .copy() 建独立副本。",
      beginner: {
        idea: "不可变对象像刻在石头上的字，改它只能换一块新石头重新贴标签；可变列表像白板，擦写都在同一块白板上，贴在同一块白板上的所有别名都会一起变。",
        read: [
          "前 5 行测试不可变字符串：给 a 贴了别名 a_alias 并记下旧 id，拼接 \"!\" 后 a 换了新对象，所以 str_same_id 为 False，旧别名也没跟着变。",
          "后半段测试可变列表：nums_alias = nums 是共享同一块白板的别名，nums_copy = nums.copy() 则是另买的一块独立白板。",
          "调用 nums.append(3) 后，nums 的 id 没变（原地修改），nums_alias 跟着变成了 [1, 2, 3]，而独立副本 nums_copy 依然稳稳保持 [1, 2]。"
        ],
        steps: [
          "先记下 n_id = id(n)，执行 n = n + 1 后比较 id(n) == n_id。",
          "给 word 建别名 word_ref = word，再把 word 重新绑定为 word + \"3\"，用 word_ref is word 检查是否已指向不同对象。",
          "给 items 建别名 items_ref = items 和副本 items_copy = items.copy()，记下 items_id = id(items) 后调用 items.append(3)。",
          "按题目要求输出 4 行布尔结果，不要打印每次运行都会变的 id 具体数字。"
        ],
        pitfall: "最常踩的坑是直接 print(id(items))——id 数值每次运行都不一样无法通过比对；另一个坑是误以为 b = a 复制了列表。"
      },
      example: {
        code: "# 不可变对象：重新绑定会产生新对象，原别名不受影响\n"
          + "a = \"hi\"\n"
          + "a_alias = a\n"
          + "a_before = id(a)\n"
          + "a = a + \"!\"\n"
          + "print(\"str_same_id:\", id(a) == a_before, \"alias_changed:\", a_alias == a)\n\n"
          + "# 可变对象：原地修改保持原身份，别名会同步看到变化\n"
          + "nums = [1, 2]\n"
          + "nums_alias = nums\n"
          + "nums_copy = nums.copy()\n"
          + "nums_before = id(nums)\n"
          + "nums.append(3)\n"
          + "print(\"list_same_id:\", id(nums) == nums_before)\n"
          + "print(\"alias_sync:\", nums_alias == nums, \"same_obj:\", nums_alias is nums)\n"
          + "print(\"copy_independent:\", nums_copy == [1, 2], \"copy_is_same:\", nums_copy is nums)",
        output: "str_same_id: False alias_changed: False\nlist_same_id: True\nalias_sync: True same_obj: True\ncopy_independent: True copy_is_same: False",
        explain: "上半段对字符串 a 拼接 \"!\" 后，Python 生成了新字符串对象，所以 id(a) 与 a_before 不同（False），且原别名 a_alias 仍然指向 \"hi\"。"
          + "下半段对列表 nums 调用 .append(3) 是原地修改，对象身份不变（list_same_id 为 True），共享引用的 nums_alias 同步变长，而用 .copy() 创建的 nums_copy 独立于原列表，值仍为 [1, 2] 且身份不同。"
      },
      pitfalls: [
        "以为 b = a 复制了列表：这只是新建别名，修改 b 会意外改坏 a，想独立修改必须用 a.copy() 或 a[:]。",
        "把 list = list.append(3) 写成赋值：.append() 是原地修改，它的返回值是 None，把返回值赋回去会把整个列表清空成 None！",
        "混淆重新绑定和原地修改：执行 nums = nums + [3] 会新建列表并重新绑定（id 会变），不会影响旧别名；而 nums.append(3) 或 nums += [3] 会原地修改（id 不变），会影响旧别名。",
        "在小整数上误判 id 行为：CPython 会缓存 -5 到 256 的常用小整数，所以两个独立算出的 10 往往共享同一个 id，做身份实验时不要依赖小整数缓存。",
        "直接打印 id(x) 做断言：内存地址每次运行都会变化，应始终输出 id(x) == before_id 或 a is b 这类确定性布尔值。"
      ],
      takeaways: [
        "int、float、bool、str、tuple 是不可变对象，修改本质是创建新对象并重新绑定",
        "list、dict、set 是可变对象，可通过 .append() 等方法原地修改而不改变 id()",
        "b = a 只是贴上新标签（别名共享），创建独立列表副本需用 .copy()",
        "验证对象身份变化时，用 id(x) == old_id 或 is 输出确定的布尔值"
      ],
      questions: [
        {
          q: "执行下面代码后，`print(a)` 会输出什么？\n`a = [1, 2]`\n`b = a`\n`b.append(3)`",
          options: [
            "[1, 2]",
            "[1, 2, 3]",
            "None",
            "抛出 TypeError"
          ],
          answer: 1,
          explain: "b = a 让 b 和 a 指向内存里的同一个列表对象；b.append(3) 原地往这个列表末尾追加了 3，因此通过 a 看到的也是 [1, 2, 3]。A 只有在写 b = a.copy() 时才会保持不变；C 是把 a = a.append(3) 写错时的结果。"
        },
        {
          q: "执行 `x = [1, 2]; x = x.append(3)` 后，`x` 的值是什么？",
          options: [
            "[1, 2, 3]",
            "[1, 2]",
            "None",
            "3"
          ],
          answer: 2,
          explain: "列表的 .append() 方法是原地修改方法，按 Python 惯例原地修改方法返回 None 以提醒调用者它改动了原对象，所以把返回值赋给 x 后，x 变成了 None！正确写法是直接写一行 x.append(3)，不要赋值。"
        },
        {
          q: "下面哪组类型**全部**属于 Python 的不可变对象？",
          options: [
            "int、str、list",
            "int、float、str、tuple",
            "str、bool、dict",
            "list、dict、set"
          ],
          answer: 1,
          explain: "int、float、str、tuple（以及 bool）一经创建内容就不能原地修改，全是不可变对象。A 包含可变的 list；C 包含可变的 dict；D 三个全是可变容器。"
        }
      ],
      passRatio: 0.8,
      mission: "编写实验程序，用 id()、is 和相等比较验证不可变对象与可变对象的区别，按顺序输出 4 行确定性布尔结果：\n"
        + "1) n = 1000，先记下 n_id = id(n)，再重新绑定 n = n + 1，输出：int_same_id: False\n"
        + "2) word = \"py\"，设别名 word_ref = word，再重新绑定 word = word + \"3\"，输出：str_alias_same: False\n"
        + "3) items = [1, 2]，设别名 items_ref = items 与副本 items_copy = items.copy()，记下 items_id = id(items) 后调用 items.append(3)，输出：list_same_id: True alias_is_same: True\n"
        + "4) 检查副本是否保持 [1, 2] 且与 items 不是同一对象，输出：copy_unchanged: True copy_is_same: False",
      starter: "n = 1000\n"
        + "word = \"py\"\n"
        + "items = [1, 2]\n\n"
        + "# 1. 记录 id(n) 后执行 n = n + 1，输出 int_same_id: ...\n"
        + "# 2. 设别名 word_ref = word 后执行 word = word + \"3\"，输出 str_alias_same: ...\n"
        + "# 3. 建别名 items_ref 与副本 items_copy = items.copy()，记录 id(items) 后 items.append(3)\n"
        + "# 4. 输出 list_same_id / alias_is_same 与 copy_unchanged / copy_is_same 两行\n",
      hint: "注意先在修改前保存 n_id = id(n) 和 items_id = id(items)，再修改变量，最后用 id(n) == n_id、word_ref is word、id(items) == items_id、items_ref is items、items_copy == [1, 2]、items_copy is items 输出。",
      check: {
        calls: ["id", ".append", ".copy", "print"],
        callCounts: [["id", 4, 8], ["print", 4, 6]],
        require: { list: true },
        patterns: [
          ["\\bis\\b", "请使用 is 检查对象身份是否相同。"],
          ["==", "请使用 == 比较 id 或列表内容是否相等。"]
        ],
        minLines: 12,
        message: "需要使用 id()（修改前后对比）、.append() 原地修改、.copy() 独立拷贝以及 is 和 ==，输出 4 行布尔结果。",
        ok: "可变与不可变对象的绑定、原地修改和独立拷贝全部验证清晰！"
      },
      expectedOutput: "int_same_id: False\nstr_alias_same: False\nlist_same_id: True alias_is_same: True\ncopy_unchanged: True copy_is_same: False",
      solution: "n = 1000\n"
        + "n_id = id(n)\n"
        + "n = n + 1\n\n"
        + "word = \"py\"\n"
        + "word_ref = word\n"
        + "word = word + \"3\"\n\n"
        + "items = [1, 2]\n"
        + "items_ref = items\n"
        + "items_copy = items.copy()\n"
        + "items_id = id(items)\n"
        + "items.append(3)\n\n"
        + "print(\"int_same_id:\", id(n) == n_id)\n"
        + "print(\"str_alias_same:\", word_ref is word)\n"
        + "print(\"list_same_id:\", id(items) == items_id, \"alias_is_same:\", items_ref is items)\n"
        + "print(\"copy_unchanged:\", items_copy == [1, 2], \"copy_is_same:\", items_copy is items)",
      mastery: [
        "能清晰解释为什么不可变对象修改后 id 会变，而可变列表原地修改 id 不变",
        "能识别别名共享陷阱，在需要保留原始列表时自觉使用 .copy()",
        "知道 .append() 等原地方法返回 None，不会误写成 x = x.append(...)"
      ]
    },
    {
      id: 8,
      title: "模块 0 实战：命令行账单与单位换算器",
      minutes: 18,
      gist: "综合运用输入解析、字符串清洗、算术换算、布尔判断与 f-string 表格对齐，打造一个清爽实用的命令行小工具。",
      lesson: "这一关是模块 0 的收官综合实战，我们把前 7 关学过的全部基础拼成一条标准的「输入 → 处理 → 输出」数据流水线：先用 input()、.strip()、.split() 与类型转换拿到干净数据，再做价格核算与单位换算，最后用 f-string 排出像收银小票一样整齐的表格。\n"
        + "在命令行里排对齐表格，有三个特别省力的专业技巧：\n"
        + "第一，给左右两列定好固定总宽：左列文字标签用左对齐（如 f\"{'Item':<12}\"），右列数值或文本用右对齐（如 f\"{total:>16.2f}\"），两列宽度相加正好等于分隔线长度。\n"
        + "第二，用「字符串乘法」生成边框线：\"=\" * 28 会直接生成 28 个等号，既不会手数出错，改宽度时也只需改一个数字。\n"
        + "第三，先用完整精度的浮点数算完所有中间结果，**只在最终 f-string 输出时控制 .2f 或 .1f 精度**，避免过早截断引入累计误差。\n"
        + "还有一个非常隐蔽的 Python 小细节：在 f-string 里给 bool 值加宽度对齐时（如 f\"{True:>16}\"），因为 bool 在底层继承自 int，Python 会默认按整数把 True 格式化成右对齐的 1！想让它原样显示 True 或 False 并右对齐，务必写成 **f\"{str(is_hot):>16}\"**（或 f\"{is_hot!s:>16}\"）。\n"
        + "核心：写综合脚本时按「读入清洗 → 计算换算 → 格式化输出」三段分段并留空行，哪怕十几行代码也能一眼看透逻辑。",
      beginner: {
        idea: "按「收原料 → 算账换算 → 打小票」三段写程序：每行输入拆干净，中间变量起好名，最后统一按 12 + 16 = 28 格对齐输出。",
        read: [
          "第 1–6 行是输入段：第一行清洗商品名并转标题格式，第二行一次拆出数量、单价和克重三个数字并转换类型。",
          "第 9–12 行是计算段：算出总价、整千克与余克数，以及精确千克小数。",
          "第 15–21 行是输出段：\"-\" * 24 画出上下边框，中间四行左右各占 12 格拼满 24 格，所有数字右对齐。"
        ],
        steps: [
          "第 1 行读入商品名并用 .strip().replace(\"_\", \" \").title() 清洗成 item。",
          "第 2 行用 input().split() 拆出四个字符串，再转成 qty（int）、unit_price、discount、celsius（均为 float）。",
          "依次计算 subtotal、payable、saved、fahrenheit（celsius * 9 / 5 + 32）和 is_hot（celsius >= 50），并先拼好 temp_text = f\"{celsius:.1f}C / {fahrenheit:.1f}F\"。",
          "用 border = \"=\" * 28 作边框，中间七行全部按左列 <12、右列 >16 输出，布尔值记得先用 str(is_hot) 转字符串再右对齐。"
        ],
        pitfall: "最隐蔽的坑是把 f\"{is_hot:>16}\" 直接写出来——Python 会输出右对齐的 1 而不是 True！务必写成 f\"{str(is_hot):>16}\"。"
      },
      example: {
        code: "# 输入阶段\n"
          + "item = input().strip().title()\n"
          + "qty_s, price_s, grams_s = input().split()\n"
          + "qty = int(qty_s)\n"
          + "unit_price = float(price_s)\n"
          + "grams = int(grams_s)\n\n"
          + "# 计算与换算阶段\n"
          + "subtotal = qty * unit_price\n"
          + "kg_whole = grams // 1000\n"
          + "g_rem = grams % 1000\n"
          + "kg_exact = grams / 1000\n\n"
          + "# 表格化输出阶段\n"
          + "line = \"-\" * 24\n"
          + "print(line)\n"
          + "print(f\"{'Item':<12}{item:>12}\")\n"
          + "print(f\"{'Total':<12}{subtotal:>12.2f}\")\n"
          + "print(f\"{'Weight':<12}{kg_exact:>9.2f} kg\")\n"
          + "print(f\"{'Split':<12}{kg_whole:>5}kg {g_rem:>3}g\")\n"
          + "print(line)",
        input: "  apple  \n3 4.5 1250",
        output: "------------------------\nItem               Apple\nTotal              13.50\nWeight           1.25 kg\nSplit           1kg 250g\n------------------------",
        explain: "程序清晰分为三段：输入段清洗商品名称并把一行三个数字解包转换；计算段同时用到乘法、地板除、取余和真除法完成总价和重量换算；输出段用 \"-\" * 24 生成 24 格边框，每行左右两栏精确凑满 24 个字符宽度，呈现整齐的小票效果。"
      },
      pitfalls: [
        "在 f-string 里直接对 bool 加宽度对齐：f\"{True:>16}\" 会因为 bool 继承自 int 而输出 1，必须写成 f\"{str(is_hot):>16}\" 或 f\"{is_hot!s:>16}\"。",
        "温度公式漏掉括号或写错乘除顺序：摄氏转华氏是 celsius * 9 / 5 + 32，不要误写成 5 / 9。",
        "在单引号 f-string 里又嵌套同款单引号：f'{'Item':<12}' 在 Python 3.11 及更早版本会报 SyntaxError，推荐外双内单 f\"{'Item':<12}\"。",
        "折扣后金额直接对字符串做乘法：忘了把 disc_s 用 float() 转换，会让程序报 TypeError。",
        "把边框线手打一长串等号数错个数：用 \"=\" * 28 既直观又绝对精准。"
      ],
      takeaways: [
        "综合脚本推荐按「输入清洗 → 计算换算 → 格式化输出」三段结构组织",
        "用字符串乘法（如 \"=\" * 28）生成固定宽度分隔线，左右列宽相加对齐总宽",
        "中间计算保留完整浮点精度，输出时再统一用 .2f / .1f 控制小数位",
        "对 bool 做宽度对齐时先用 str(flag) 或 !s 转换，避免被格式化为 1 / 0"
      ],
      questions: [
        {
          q: "在 Python 3 中，表达式 `f\"{True:>5}\"` 会得到什么结果（用 ␣ 表示空格）？",
          options: [
            "\"␣True\"",
            "\"True␣\"",
            "\"␣␣␣␣1\"",
            "抛出 ValueError"
          ],
          answer: 2,
          explain: "Python 的 bool 是 int 的子类，一旦给 bool 加上宽度或对齐格式符而没有指定字符串转换，它会按整数格式化成 1（False 格式化成 0），因此得到 \"    1\"。想输出 \" True\" 应写 f\"{str(True):>5}\" 或 f\"{True!s:>5}\"。"
        },
        {
          q: "要把摄氏温度 `c = 65` 换算成华氏温度，下面哪个表达式正确？",
          options: [
            "c * 5 / 9 + 32",
            "c * 9 / 5 + 32",
            "(c + 32) * 9 / 5",
            "c * 9 // 5 + 32"
          ],
          answer: 1,
          explain: "摄氏转华氏的数学公式是 F = C × 9/5 + 32，65 * 9 / 5 + 32 = 149.0。A 把分子分母写反了；C 错误地先加了 32；D 用 // 整除会在非 5 的倍数温度下丢掉小数部分。"
        },
        {
          q: "表达式 `\"=\" * 4 + \"ok\"` 的运行结果是？",
          options: [
            "\"====ok\"",
            "\"=4ok\"",
            "抛出 TypeError",
            "\"==== ok\""
          ],
          answer: 0,
          explain: "字符串乘以正整数会重复拼接该字符串，\"=\" * 4 得到 \"====\"，再用 + 拼上 \"ok\" 得 \"====ok\"，中间不会自动加空格（所以 D 错）。B 错把乘法当拼接；C 字符串乘整数在 Python 中完全合法。"
        }
      ],
      passRatio: 0.8,
      mission: "编写一个「命令行账单与温度换算器」，从标准输入读取两行数据（使用无参 input()）：\n"
        + "- 第 1 行：原始商品名称（例如 `  green_tea  `）\n"
        + "- 第 2 行：4 个空格分隔的数值，依次为数量 qty（整数）、单价 unit_price（小数）、折扣 discount（小数，0.9 表示九折）、摄氏温度 celsius（小数）\n"
        + "处理与输出要求：\n"
        + "1) 对商品名称依次 .strip()、.replace(\"_\", \" \")、.title() 得到 item。\n"
        + "2) 计算原价 subtotal = qty * unit_price、应付 payable = subtotal * discount、节省 saved = subtotal - payable、华氏温度 fahrenheit = celsius * 9 / 5 + 32、以及热饮标志 is_hot = celsius >= 50。\n"
        + "3) 用 \"=\" * 28 做上下边框，中间 7 行用 f-string 按左列宽 12 左对齐、右列宽 16 右对齐输出（金额保留 2 位小数，温度拼成 `65.0C / 149.0F` 保留 1 位小数，布尔值用 str(is_hot) 右对齐）：\n"
        + "============================\n"
        + "Item               Green Tea\n"
        + "Qty                        4\n"
        + "Subtotal               30.00\n"
        + "Payable                27.00\n"
        + "Saved                   3.00\n"
        + "Temp          65.0C / 149.0F\n"
        + "HotDrink                True\n"
        + "============================",
      input: "  green_tea  \n4 7.5 0.9 65",
      starter: "# 1. 读取第 1 行商品名称，用 .strip().replace(\"_\", \" \").title() 清洗\n"
        + "# 2. 读取第 2 行并用 .split() 拆成 qty, unit_price, discount, celsius（分别转 int / float）\n"
        + "# 3. 计算 subtotal, payable, saved, fahrenheit, is_hot，并组合 temp_text\n"
        + "# 4. 用 \"=\" * 28 做边框，用 f-string（左列 <12，右列 >16）输出完整账单\n",
      hint: "把温度先拼成 temp_text = f\"{celsius:.1f}C / {fahrenheit:.1f}F\"，再放进 f\"{'Temp':<12}{temp_text:>16}\"；热饮标志记得写成 f\"{'HotDrink':<12}{str(is_hot):>16}\" 才能显示 True 而不是 1。",
      check: {
        calls: ["input", ".strip", ".split", "int", "float", "print"],
        callCounts: [["input", 2, 4], ["print", 6, 12]],
        require: { fstring: true },
        patternsRaw: [
          ["\\.2f", "金额输出需要用 .2f 保留两位小数。"],
          ["\\.1f", "温度输出需要用 .1f 保留一位小数。"]
        ],
        minLines: 12,
        message: "需要读取两行输入、完成字符串清洗与数值换算，并用 f-string（含 .2f 和 .1f）输出整齐的账单表格。",
        ok: "模块 0 综合实战顺利通关，你已经打下了扎实的 Python 起步功底！"
      },
      expectedOutput: "============================\nItem               Green Tea\nQty                        4\nSubtotal               30.00\nPayable                27.00\nSaved                   3.00\nTemp          65.0C / 149.0F\nHotDrink                True\n============================",
      solution: "item = input().strip().replace(\"_\", \" \").title()\n"
        + "qty_s, price_s, disc_s, temp_s = input().split()\n"
        + "qty = int(qty_s)\n"
        + "unit_price = float(price_s)\n"
        + "discount = float(disc_s)\n"
        + "celsius = float(temp_s)\n\n"
        + "subtotal = qty * unit_price\n"
        + "payable = subtotal * discount\n"
        + "saved = subtotal - payable\n"
        + "fahrenheit = celsius * 9 / 5 + 32\n"
        + "is_hot = celsius >= 50\n"
        + "temp_text = f\"{celsius:.1f}C / {fahrenheit:.1f}F\"\n\n"
        + "border = \"=\" * 28\n"
        + "print(border)\n"
        + "print(f\"{'Item':<12}{item:>16}\")\n"
        + "print(f\"{'Qty':<12}{qty:>16}\")\n"
        + "print(f\"{'Subtotal':<12}{subtotal:>16.2f}\")\n"
        + "print(f\"{'Payable':<12}{payable:>16.2f}\")\n"
        + "print(f\"{'Saved':<12}{saved:>16.2f}\")\n"
        + "print(f\"{'Temp':<12}{temp_text:>16}\")\n"
        + "print(f\"{'HotDrink':<12}{str(is_hot):>16}\")\n"
        + "print(border)",
      mastery: [
        "能独立搭建「输入解析 → 数据计算 → 表格化输出」的完整命令行脚本",
        "能组合使用字符串清洗方法、多种算术运算符与 f-string 宽度对齐",
        "避开 bool 宽度格式化输出 1/0 等隐藏细节，输出专业整齐的结果"
      ]
    }
  ]
});
