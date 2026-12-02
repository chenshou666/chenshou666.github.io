/* ============================================================================
 * HT Lab · Python 课程 · 模块 3 · 函数与作用域
 * 关卡 id：25–32（每关内置零基础拆解卡 beginner）
 * 每关示例代码与标准答案均在 Python 3 标准库环境下真实运行验证。
 * ==========================================================================*/
window.PYTHON_MODULES = window.PYTHON_MODULES || [];
window.PYTHON_MODULES.push({
  id: "p3",
  name: "模块 3 · 函数与作用域",
  levels: [
    {
      id: 25,
      title: "定义函数 def、文档字符串与返回值",
      minutes: 14,
      gist: "用 def 封装可复用逻辑：分清形参与实参、写出清晰的文档字符串 docstring，理解多值返回元组与隐式返回 None。",
      lesson: "当同一段逻辑需要在多处重复使用，或者你想把复杂流程拆成清晰的小步骤时，就需要用 def 定义「函数」。函数像一台封装好的加工机：写好一次名字、输入口和内部步骤，以后随时按名字呼叫即可，不必到处复制粘贴代码。\n"
        + "读懂函数定义要分清一对核心概念：def calc(width, height): 括号里的 width、height 是「形参」（Parameter），相当于设计图纸上的占位槽；真正调用 calc(3, 5) 时传进去的 3 和 5 则是「实参」（Argument），是送进机器的真实原料。\n"
        + "专业 Python 函数通常会在函数体第一行写上三引号「文档字符串」（Docstring），例如 \"\"\"计算矩形面积与周长。\"\"\"。它不只是给队友看的注释，Python 会把它保存进函数的 ==__doc__== 属性里，用 help(calc) 或 calc.__doc__ 随时能查到。\n"
        + "函数执行到 return 语句时会**立刻结束**并把结果交回给调用方。想一次返回多个结果？直接写 ==return area, perimeter== 就行！Python 会自动把它们打包成一个**元组**，调用端用 area, peri = calc(3, 5) 一行就能解包接住。\n"
        + "注意：如果函数体里没有写 return，或者写了不带值的空 return，Python 会!!隐式返回 None!!。\n"
        + "记住：print() 只是把文字显示到屏幕，并不会把结果交回给调用者；需要参与后续计算的数值一定要用 return 交出去！",
      beginner: {
        idea: "把函数想成一台榨汁机：形参是投料口，实参是放进去的水果，docstring 是机身说明书，return 则是杯子里接到的果汁；不写 return 的函数就像只响不倒汁的机器，杯子里接到的是 None。",
        read: [
          "先看 rect_stats(width, height)：第一行三引号是它的说明书，最后用 return area, perimeter 一次返回两个数（打包成元组）。",
          "再看调用端 a, p = rect_stats(4, 5)：利用序列解包，把返回的元组直接拆进变量 a 和 p。",
          "接着看 announce(msg)：函数里只有 print 没有 return，所以拿 ret = announce('ready') 去接时，ret 的值其实是 None。",
          "最后看 rect_stats.__doc__：程序运行时也能把说明书文本读出来打印。"
        ],
        steps: [
          "先用 def min_max(nums): 定义函数，第一行写三引号文档字符串 \"\"\"返回序列中的最小值和最大值。\"\"\"，再用 return min(nums), max(nums) 返回元组。",
          "再定义 def greet(name):，内部只写 print(f\"Hello, {name}!\")，不写 return。",
          "依次调用 res = greet(\"Py\") 和 lo, hi = min_max([7, 2, 9, 4])。",
          "按题目要求的 4 行格式打印输出，核对 greet_ret 是否为 None 以及 __doc__ 内容是否完全一致。"
        ],
        pitfall: "新手最常犯的错是在函数里写了 print(min(nums), max(nums)) 却忘了写 return，导致调用端做 lo, hi = min_max(...) 时因为接到 None 而报 TypeError: cannot unpack non-iterable NoneType object。"
      },
      example: {
        code: "def rect_stats(width, height):\n"
          + "    \"\"\"计算并返回矩形的面积和周长。\"\"\"\n"
          + "    area = width * height\n"
          + "    perimeter = 2 * (width + height)\n"
          + "    return area, perimeter\n\n"
          + "def announce(msg):\n"
          + "    print(\"[LOG]\", msg)\n\n"
          + "a, p = rect_stats(4, 5)\n"
          + "print(\"area:\", a, \"perimeter:\", p)\n"
          + "print(\"doc:\", rect_stats.__doc__)\n"
          + "ret = announce(\"ready\")\n"
          + "print(\"announce returned:\", ret)",
        output: "area: 20 perimeter: 18\ndoc: 计算并返回矩形的面积和周长。\n[LOG] ready\nannounce returned: None",
        explain: "第 1–5 行定义了 rect_stats，函数体首行的三引号字符串自动成为 __doc__，第 5 行 return area, perimeter 实际返回一个二元组 (20, 18)。\n"
          + "第 7–8 行定义了只做打印副作用的 announce，没有写 return。\n"
          + "第 10–14 行演示了三种常见用法：解包多值返回、读取 __doc__ 属性，以及验证无 return 函数默认返回 None。"
      },
      pitfalls: [
        "把 print 当成 return：函数里只打印结果却不 return，外面用变量去接时拿到的全是 None。",
        "在 return 后面还写代码：函数遇到 return 会立刻退出，同一分支下写在 return 后面的语句永远不会被执行。",
        "文档字符串写错位置：docstring 必须是函数体的第一条语句；如果前面先写了赋值语句，再写三引号字符串，__doc__ 会变成 None。",
        "忘记函数名后的括号：写 f = greet 只是把函数对象赋给变量，并不会执行函数；调用必须加括号 greet('Py')。",
        "误以为多值返回是特殊语法：return a, b 本质就是返回一个元组 (a, b)，用单个变量接时拿到的就是一个 tuple。"
      ],
      takeaways: [
        "def 定义函数时括号里是形参，调用时传入的具体值是实参",
        "函数体首行的三引号字符串会自动存为 __doc__，是函数的标准文档说明",
        "return a, b 实质返回元组，可在调用端直接解包接收",
        "函数没有 return（或空 return）时默认隐式返回 None，切勿把 print 当作 return"
      ],
      questions: [
        {
          q: "定义函数 def add(a, b): print(a + b)，然后执行 total = add(3, 4)，变量 total 的值是？",
          options: [
            "7",
            "\"7\"",
            "None",
            "报错，因为函数没有 return"
          ],
          answer: 2,
          explain: "add 函数只执行了 print(7) 把 7 显示在屏幕上，函数体里没有 return 语句，因此 Python 自动隐式返回 None，total 接到的是 None。A 和 B 误把屏幕打印输出当成了返回值；D 错，不写 return 在 Python 中完全合法。"
        },
        {
          q: "定义 def pair(): return 10, 20，执行 x = pair() 后，x 的类型和值是？",
          options: [
            "list，[10, 20]",
            "tuple，(10, 20)",
            "int，10（只保留第一个值）",
            "报错：必须用两个变量接收"
          ],
          answer: 1,
          explain: "return 10, 20 实际返回的是一个二元组 (10, 20)。用单个变量 x 去接，x 拿到的就是这个 tuple；当然也可以写成 a, b = pair() 直接解包。A 错，不是列表；C 和 D 都不符合 Python 的元组打包机制。"
        },
        {
          q: "关于函数文档字符串（docstring），下面哪种说法正确？",
          options: [
            "必须写在 def 这一行的正上方，否则无法被 __doc__ 读取",
            "写在函数体第一行的三引号字符串，运行时可通过 函数名.__doc__ 读取",
            "docstring 会被 Python 解释器在运行前当作普通 # 注释完全丢弃",
            "写了 docstring 就必须多返回一个字符串值"
          ],
          answer: 1,
          explain: "函数体第一条语句若是字符串字面量（通常用三引号），Python 会将其绑定到该函数的 __doc__ 属性，方便 help() 与文档工具读取。A 错，写在 def 上方只是普通注释或独立字符串；C 错，# 注释会被丢弃，而 docstring 保留在 __doc__ 里；D 错，docstring 不影响返回值。"
        }
      ],
      passRatio: 0.8,
      mission: "完成以下两个函数的定义与调用：\n"
        + "1) 定义函数 min_max(nums)：\n"
        + "   - 函数体第一行写文档字符串 \"\"\"返回序列中的最小值和最大值。\"\"\"\n"
        + "   - 用 return min(nums), max(nums) 同时返回最小值和最大值；\n"
        + "2) 定义函数 greet(name)：\n"
        + "   - 仅打印 f\"Hello, {name}!\"，不写 return（体现隐式返回 None）；\n"
        + "3) 先调用 res = greet(\"Py\")，再调用 lo, hi = min_max([7, 2, 9, 4])；\n"
        + "4) 按以下 4 行格式输出：\n"
        + "Hello, Py!\n"
        + "range: 2..9\n"
        + "doc: 返回序列中的最小值和最大值。\n"
        + "greet_ret: None",
      starter: "# 1. 定义带 docstring 的函数 min_max(nums)\n\n"
        + "# 2. 定义不写 return 的函数 greet(name)\n\n"
        + "# 3. 调用两个函数并按要求打印 4 行\n",
      hint: "min_max 里第一行放 \"\"\"返回序列中的最小值和最大值。\"\"\"，第二行写 return min(nums), max(nums)；打印 doc 时用 min_max.__doc__；打印范围用 f\"range: {lo}..{hi}\"。",
      check: {
        require: { def: true, funcs: ["min_max", "greet"], return: true, tuple: true },
        calls: ["min_max", "greet", "print"],
        patternsRaw: [
          ["\"\"\"[^\"\\n]+\"\"\"|'''[^'\\n]+'''", "需要在 min_max 函数体第一行写三引号文档字符串 docstring。"]
        ],
        patterns: [
          ["__doc__", "需要读取 min_max.__doc__ 并打印。"]
        ],
        minLines: 8,
        message: "需要定义 min_max（含 docstring 和多值返回）和 greet，并打印 __doc__ 与返回值。",
        ok: "函数定义、文档字符串、多值返回与隐式 None 全都掌握到位。"
      },
      expectedOutput: "Hello, Py!\nrange: 2..9\ndoc: 返回序列中的最小值和最大值。\ngreet_ret: None",
      solution: "def min_max(nums):\n"
        + "    \"\"\"返回序列中的最小值和最大值。\"\"\"\n"
        + "    return min(nums), max(nums)\n\n"
        + "def greet(name):\n"
        + "    print(f\"Hello, {name}!\")\n\n"
        + "res = greet(\"Py\")\n"
        + "lo, hi = min_max([7, 2, 9, 4])\n"
        + "print(f\"range: {lo}..{hi}\")\n"
        + "print(\"doc:\", min_max.__doc__)\n"
        + "print(\"greet_ret:\", res)",
      mastery: [
        "能规范编写带 docstring 的 Python 函数并分清形参与实参",
        "能利用多值返回元组与序列解包简化函数接口",
        "清楚无 return 函数隐式返回 None，不会再把 print 误当成 return"
      ]
    },
    {
      id: 26,
      title: "参数进阶：默认参数、关键字参数与可变默认参数陷阱",
      minutes: 16,
      gist: "灵活使用默认参数与关键字参数提升可读性，彻底根除 Python 头号经典坑：可变对象作默认参数。",
      lesson: "给形参设置「默认值」，比如 def power(x, exp=2):，能让调用者在常见情况下少写参数，只在特殊需求时覆盖它。语法上有一条硬规定：**带默认值的参数必须排在无默认值参数之后**，否则直接报 SyntaxError。\n"
        + "调用函数时，除了按位置依次传参，还可以按形参名写「关键字参数」，例如 format_price(19.5, currency='USD')。参数较多或包含布尔开关时，关键字参数能让调用代码自解释，而且可以跳过中间的默认参数直接改最后一个（注意：混用时位置参数必须在关键字参数之前）。\n"
        + "接下来是整个 Python 语言中最著名、连老手都踩过的「可变默认参数陷阱」：!!绝对不要写 def add_item(item, box=[]):!! 或把空字典 {} 当默认参数！原因在于 Python 的执行模型：函数签名里的默认值表达式**只在 def 定义函数的那一刻求值一次**，而不是每次调用函数时重新创建。于是所有省略 box 的调用都会偷偷共用同一个列表，前一次塞进去的数据会幽灵般出现在下一次调用里！\n"
        + "核心：面对列表、字典、集合等可变默认参数，唯一标准解法是「None 哨兵模式」——在签名里写 **box=None**，再在函数体开头写 **if box is None: box = []**。因为 None 不可变，每次省略实参都会进入 if 分支，现造一个崭新、独立的空列表。\n"
        + "记住：默认值只写不可变对象（如数字、字符串、元组、None）；凡是可变容器，一律用 None 哨兵在函数体内新建！",
      beginner: {
        idea: "把 def 定义函数想成建一间咖啡馆：写在 def 括号里的默认列表就像放在柜台上的唯一一个公用杯子，每个不自带杯子的客人都往里倒；写成 None 哨兵则是「没带杯子？现场拿一只全新一次性纸杯」。",
        read: [
          "先看 format_price：前两次调用省掉了默认参数或只用关键字改 currency，调用起来清晰又省事。",
          "再看 append_tag(tag, tags=None)：用 if tags is None: tags = [] 确保每次不传 tags 都拿到崭新列表。",
          "留意末尾的 t1 is t2 为 False：证明两次默认调用得到的列表完全独立，互不污染。"
        ],
        steps: [
          "定义函数 add_log(msg, logs=None, prefix=\"INFO\")，千万不要写成 logs=[]。",
          "函数体第一行写 if logs is None: logs = []，接着把 f\"[{prefix}] {msg}\" 追加进 logs 并 return logs。",
          "按题目顺序执行三次调用：a 用默认参数，b 用关键字参数 prefix=\"WARN\"，c 显式传入 logs=b 和 prefix=\"WARN\"。",
          "打印 a、b 以及 a is b 和 b is c，确认 a 和 b 互相独立、b 和 c 指向同一列表。"
        ],
        pitfall: "别把 if logs is None: 简写成 if not logs:！如果调用者故意传进一个空列表 my_logs = [] 想让你往里填数据，if not logs: 会误以为没传参而新建一个列表，导致外面的 my_logs 依然是空的！"
      },
      example: {
        code: "def format_price(amount, currency=\"CNY\", decimals=2):\n"
          + "    return f\"{currency} {amount:.{decimals}f}\"\n\n"
          + "def append_tag(tag, tags=None):\n"
          + "    if tags is None:\n"
          + "        tags = []\n"
          + "    tags.append(tag)\n"
          + "    return tags\n\n"
          + "print(format_price(19.5))\n"
          + "print(format_price(9.8, decimals=1, currency=\"USD\"))\n\n"
          + "t1 = append_tag(\"py\")\n"
          + "t2 = append_tag(\"web\")\n"
          + "t3 = append_tag(\"api\", tags=t2)\n"
          + "print(\"t1:\", t1)\n"
          + "print(\"t2:\", t2, \"same_12:\", t1 is t2, \"same_23:\", t2 is t3)",
        output: "CNY 19.50\nUSD 9.8\nt1: ['py']\nt2: ['web', 'api'] same_12: False same_23: True",
        explain: "第 1–2 行和第 10–11 行演示了默认参数和关键字参数：第二次调用时可以按任意顺序写出 decimals=1 和 currency='USD'。\n"
          + "第 4–8 行演示了标准的 None 哨兵模式：调用 t1 和 t2 时都没传 tags，它们各自触发 if tags is None: 新建了独立列表，因此 t1 is t2 为 False；而 t3 显式传入了 tags=t2，所以原地追加到了 t2 里，t2 is t3 为 True。"
      },
      pitfalls: [
        "把可变容器当默认参数：def f(x, items=[]) 或 def f(x, cache={}) 会让多次调用共享并互相污染同一个对象。",
        "用 if not logs: 代替 if logs is None:：当调用方显式传入一个空列表 [] 时，not [] 为 True，会悄悄丢弃调用方传入的列表。",
        "默认参数写在必填参数前面：def f(a=1, b): 直接报 SyntaxError。",
        "调用时把位置参数写在关键字参数后面：f(a=1, 2) 直接报 SyntaxError。",
        "在默认参数里写动态计算（如 timestamp=datetime.now()）：它也只在定义函数时算一次，应该同样用 None 哨兵在函数体内实时获取。"
      ],
      takeaways: [
        "默认参数须排在普通参数之后；调用时位置参数须排在关键字参数之前",
        "默认参数表达式仅在 def 定义函数时求值一次，绝不要用 []、{}、set() 作默认值",
        "可变默认参数的标准写法是 param=None 配合 if param is None: param = []",
        "判断哨兵必须用 is None 而不是 if not param，避免误伤调用者传入的空容器"
      ],
      questions: [
        {
          q: "如果误写成 def push(x, box=[]): box.append(x); return box，连续执行 a = push(1); b = push(2) 后，a 和 b 的值分别是？",
          options: [
            "a 为 [1]，b 为 [2]",
            "a 为 [1, 2]，b 为 [1, 2]",
            "a 为 [1]，b 为 [1, 2]",
            "第二次调用会报 RuntimeError"
          ],
          answer: 1,
          explain: "默认值 [] 只在 def 定义时创建了一次，a 和 b 其实指向内存里的同一个默认列表对象！第一次 push(1) 后列表变成 [1]，第二次 push(2) 又往同一个列表里追加 2，于是列表变成 [1, 2]，a 和 b 看到的都是 [1, 2]！A 和 C 是新手常误以为的结果；D 错，Python 不会报错，这正是它作为隐蔽 Bug 最危险的地方。"
        },
        {
          q: "为什么 None 哨兵模式推荐写 if items is None: items = []，而不是 if not items: items = []？",
          options: [
            "因为 if not items 语法不合法",
            "因为当调用者主动传入一个空列表 [] 期望被原地填充时，if not items 会误新建列表导致原空列表没被修改",
            "因为 is None 运行速度慢一点但更安全",
            "因为空列表在 Python 中布尔值是 True"
          ],
          answer: 1,
          explain: "空列表 [] 的布尔值是 False。如果调用者写 my_box = []; add('a', my_box)，期望 my_box 变成 ['a']，那么 if not items: 会把 [] 当成「没传参数」而重绑成新列表，外面的 my_box 依然是空的！用 is None 则精确区分「未传参（None）」和「传了空列表（[]）」。A、C、D 说法均错误。"
        },
        {
          q: "下面四个函数定义或调用中，哪一个会触发 SyntaxError？",
          options: [
            "def f(a, b=2, c=3): return a + b + c",
            "f(1, c=10, b=20)",
            "def f(a=1, b): return a + b",
            "f(c=3, b=2, a=1)"
          ],
          answer: 2,
          explain: "Python 规定函数签名中带默认值的参数不能出现在无默认值参数之前，所以 def f(a=1, b): 直接报 SyntaxError。A、B、D 均完全合法：调用时只要位置参数在关键字参数之前，关键字参数可以任意调换顺序。"
        }
      ],
      passRatio: 0.8,
      mission: "用 None 哨兵模式实现一个安全的日志追加函数，验证默认参数与关键字参数行为：\n"
        + "1) 定义函数 add_log(msg, logs=None, prefix=\"INFO\")：\n"
        + "   - 用 if logs is None: logs = [] 避免可变默认参数陷阱；\n"
        + "   - 把 f\"[{prefix}] {msg}\" 追加进 logs 并返回 logs；\n"
        + "2) 依次执行三次调用：\n"
        + "   - a = add_log(\"boot\")\n"
        + "   - b = add_log(\"disk full\", prefix=\"WARN\")\n"
        + "   - c = add_log(\"retry\", logs=b, prefix=\"WARN\")\n"
        + "3) 按以下 4 行格式打印（后两行用 a is b 和 b is c 验证对象身份）：\n"
        + "a: ['[INFO] boot']\n"
        + "b: ['[WARN] disk full', '[WARN] retry']\n"
        + "same_ab: False\n"
        + "same_bc: True",
      starter: "# 1. 定义 add_log(msg, logs=None, prefix=\"INFO\")，使用 is None 哨兵\n\n"
        + "# 2. 执行题目要求的三次调用，得到 a、b、c\n\n"
        + "# 3. 打印 a、b、same_ab 与 same_bc 共 4 行\n",
      hint: "函数体内写 if logs is None: logs = []，再 logs.append(f\"[{prefix}] {msg}\") 并 return logs。最后打印 print(\"same_ab:\", a is b) 和 print(\"same_bc:\", b is c)。",
      check: {
        require: { def: true, funcs: ["add_log"], return: true, if: true },
        forbidPattern: [
          ["def\\s+add_log\\s*\\([^)]*=\\s*\\[\\s*\\]", "不要把可变空列表 [] 直接写成默认参数！请改用 logs=None 并在函数体内初始化。"]
        ],
        patterns: [
          ["def\\s+add_log\\s*\\([^)]*=\\s*None", "add_log 的默认参数应使用 None 哨兵（logs=None）。"],
          ["\\bis\\s+None\\b", "请用 is None 判断默认参数是否未传入。"],
          ["\\bprefix\\s*=", "请用关键字参数 prefix=... 传入日志前缀。"]
        ],
        calls: ["add_log", ".append", "print"],
        minLines: 9,
        message: "需要定义使用 None 哨兵的 add_log 函数，并用关键字参数调用和验证对象独立性。",
        ok: "彻底避开可变默认参数陷阱，哨兵模式写得非常标准。"
      },
      expectedOutput: "a: ['[INFO] boot']\nb: ['[WARN] disk full', '[WARN] retry']\nsame_ab: False\nsame_bc: True",
      solution: "def add_log(msg, logs=None, prefix=\"INFO\"):\n"
        + "    if logs is None:\n"
        + "        logs = []\n"
        + "    logs.append(f\"[{prefix}] {msg}\")\n"
        + "    return logs\n\n"
        + "a = add_log(\"boot\")\n"
        + "b = add_log(\"disk full\", prefix=\"WARN\")\n"
        + "c = add_log(\"retry\", logs=b, prefix=\"WARN\")\n\n"
        + "print(\"a:\", a)\n"
        + "print(\"b:\", b)\n"
        + "print(\"same_ab:\", a is b)\n"
        + "print(\"same_bc:\", b is c)",
      mastery: [
        "能清晰解释为何 def f(x=[]): 会导致跨调用数据污染",
        "能条件反射般地用 param=None 与 if param is None: 安全初始化可变默认参数",
        "能合理组合位置参数、默认参数与关键字参数设计易读的函数接口"
      ]
    },
    {
      id: 27,
      title: "*args、**kwargs 与解包调用",
      minutes: 16,
      gist: "掌握不定长位置参数 *args 与双星号关键字收集参数，学会调用端解包传参，以及用 / 和 * 严格限定传参方式。",
      lesson: "当你希望函数能像 print() 一样接收「任意多个」实参时，Python 提供了两把万能收集器：定义函数时，在形参前加单星号 ==*args== 会把所有多余的位置参数打包成一个「元组」（tuple）；在形参前加双星号（习惯命名为 **kwargs ）则会把所有多余的关键字参数打包成一个「字典」（dict）。\n"
        + "其实名字不一定非叫 args 和 kwargs，真正起作用的是前面的单星号和双星号，比如 *nums、*paths 往往比泛泛的 *args 更直观。\n"
        + "Python 还提供了两个专门规范接口的符号标记：斜杠 ==/== 左边的参数「仅限位置传参」（不能写成 name=val，方便作者以后自由改内部形参名而不破坏调用方）；单独一个星号 ==*==（或 *args）右边的参数则是「仅限关键字传参」，强制调用者写出参数名（如 scale=2），极大提升可读性。\n"
        + "记住这条从左到右的参数签名顺序铁律：仅限位置参数 → / → 普通参数 → *args（或 *）→ 仅限关键字参数 → 双星号关键字收集参数。\n"
        + "反过来，在「调用函数」时，星号扮演的是**解包拆箱**角色：传 *seq 会把列表或元组拆成一个个位置实参，传双星号加字典名（例如 **params ）会把字典里的键值对拆成一个个关键字实参传给函数。\n"
        + "注意：解包字典传参时，字典的键必须都是合法字符串，而且不能与前面已经传过的同名关键字参数冲突，否则会报 TypeError。",
      beginner: {
        idea: "把定义函数时的星号想成「打包收快递」（把零散参数收进元组或字典），把调用函数时的星号想成「拆箱递过去」（把现成的列表或字典拆开塞进函数口）；斜杠 / 左边只认顺序，星号 * 右边只认名字。",
        read: [
          "先看 build_url(host, /, *paths, scheme='https', **query)：host 在 / 左边只能按位置传，*paths 收集任意段路径，scheme 在 *paths 后只能按关键字传，最后双星号收集查询参数。",
          "再看第一次直接调用：'api.demo.com' 进 host，'v1' 和 'users' 打包成元组 paths，page=2 和 sort='asc' 收进字典 query。",
          "最后看第二次解包调用：*segs 把列表拆成位置实参，字典前加双星号把 opts 拆成关键字实参传进去。"
        ],
        steps: [
          "按要求写好函数签名 def summarize(title, /, *nums, scale=1, **meta):。",
          "在函数内算出 total = sum(nums) * scale，再用 sorted(meta.items()) 按字母序拼出 k=v 逗号串 meta_str。",
          "返回 f\"{title}: total={total} ({meta_str})\"。",
          "准备好 data 列表和 info 字典，第一次用 *data 与双星号解包 info 并传 scale=2 调用，第二次直接传位置与关键字参数调用，打印两行结果。"
        ],
        pitfall: "斜杠 / 本身不是参数，只是签名里的分隔符；一旦把 title 放在 / 左边，调用时就不能写 summarize(title='API', ...)，必须直接把 'API' 放第一个位置。"
      },
      example: {
        code: "def build_url(host, /, *paths, scheme=\"https\", **query):\n"
          + "    path_str = \"/\".join(paths)\n"
          + "    q_str = \"&\".join(f\"{k}={v}\" for k, v in sorted(query.items()))\n"
          + "    url = f\"{scheme}://{host}/{path_str}\"\n"
          + "    return f\"{url}?{q_str}\" if q_str else url\n\n"
          + "print(build_url(\"api.demo.com\", \"v1\", \"users\", page=2, sort=\"asc\"))\n\n"
          + "segs = [\"v2\", \"orders\"]\n"
          + "opts = {\"limit\": 10, \"status\": \"open\"}\n"
          + "print(build_url(\"shop.demo.com\", *segs, scheme=\"http\", **opts))",
        output: "https://api.demo.com/v1/users?page=2&sort=asc\nhttp://shop.demo.com/v2/orders?limit=10&status=open",
        explain: "第 1 行展示了完整的现代 Python 参数签名：host 位于 / 左侧仅限位置传参，*paths 打包所有位置路径为元组，scheme 位于 *paths 之后自动成为仅限关键字参数，末尾双星号把剩余关键字参数收集成字典 query。\n"
          + "第 3 行先对 query.items() 排序再拼接，保证输出顺序确定。\n"
          + "第 9–11 行演示了调用端解包：*segs 展开列表为两个位置参数，双星号展开字典 opts 为两个关键字参数。"
      },
      pitfalls: [
        "误以为 *args 收集到的是列表：实际上 *args 永远打包成元组 tuple，只有字典收集参数才是 dict。",
        "给位于 / 左侧的仅限位置参数传关键字名：例如 summarize(title='API', 1, 2) 会直接报 TypeError。",
        "给位于 * 或 *args 右侧的仅限关键字参数按位置传参：多传的位置值会被 *args 吞掉（或直接报 TypeError），必须写明参数名如 scale=2。",
        "调用时忘了写星号直接传列表：summarize('API', data) 会把整个列表当成一个元素塞进元组 ([10, 20, 30],)，导致 sum(nums) 报 TypeError。",
        "解包字典时键不是字符串或与已有关键字参数重名：都会立刻触发 TypeError。"
      ],
      takeaways: [
        "定义函数时，*args 打包多余位置参数为 tuple，双星号参数打包多余关键字参数为 dict",
        "斜杠 / 左侧仅限位置传参，单独 *（或 *args）右侧仅限关键字传参",
        "调用函数时，*seq 把序列解包为位置实参，双星号把字典解包为关键字实参",
        "参数顺序须遵循：仅限位置 → / → 普通参数 → *args/* → 仅限关键字 → 关键字收集"
      ],
      questions: [
        {
          q: "定义 def show(*items, sep=\"-\"): return sep.join(items)，下面哪个调用是合法的？",
          options: [
            "show(\"a\", \"b\", \"/\")  # 想让 sep 变成 '/'",
            "show(\"a\", \"b\", sep=\"/\")",
            "show(items=[\"a\", \"b\"])",
            "show([\"a\", \"b\"], sep=\"/\")"
          ],
          answer: 1,
          explain: "sep 位于 *items 之后，因此它是「仅限关键字参数」，必须通过 sep=\"/\" 传入，选 B。A 中第三个实参 '/' 会被 *items 吸收，结果得到 'a-b-/' 而不是以 '/' 分隔；C 错，不能用关键字名给 *items 传参；D 没加 * 解包，会把整个列表放进 items 元组导致 join 报错。"
        },
        {
          q: "在 Python 3.8+ 中，函数签名 def calc(x, y, /, *, mode=\"add\"): 的含义是？",
          options: [
            "x 和 y 只能按关键字传，mode 只能按位置传",
            "x 和 y 只能按位置传，mode 只能按关键字传",
            "x 和 y 做除法运算，mode 做乘法运算",
            "三个参数既能按位置又能按关键字传"
          ],
          answer: 1,
          explain: "斜杠 / 左侧的参数（x、y）仅限按位置传入；单独星号 * 右侧的参数（mode）仅限按关键字传入，比如 calc(3, 4, mode=\"mul\")。A 说反了；C 误把参数标记当算术运算符；D 忽略了 / 和 * 的约束作用。"
        },
        {
          q: "已知 def add(a, b, c): return a + b + c 和 d = {\"a\": 1, \"b\": 2, \"c\": 3}，调用 add(**d) 的结果是？",
          options: [
            "6",
            "\"abc\"",
            "报错：add 没定义可变关键字参数",
            "返回字典 {'a': 1, 'b': 2, 'c': 3}"
          ],
          answer: 0,
          explain: "调用端用双星号解包字典，等价于写出 add(a=1, b=2, c=3)，正好匹配 add 的三个形参名，因此返回 1 + 2 + 3 = 6。C 错，即使函数签名里没有关键字收集参数，只要字典的键与形参名一一对应，照样可以解包调用；B 和 D 均不对。"
        }
      ],
      passRatio: 0.8,
      mission: "实现一个带严格参数规范与解包调用的汇总函数：\n"
        + "1) 定义函数 summarize(title, /, *nums, scale=1, **meta)：\n"
        + "   - title 为仅限位置参数（利用 /）；\n"
        + "   - *nums 收集任意个数字，计算 total = sum(nums) * scale；\n"
        + "   - 把 meta 按键字母序（sorted(meta.items())）拼成 \"k=v\" 用逗号连接的字符串 meta_str；\n"
        + "   - 返回 f\"{title}: total={total} ({meta_str})\"；\n"
        + "2) 定义 data = [10, 20, 30] 和 info = {\"unit\": \"ms\", \"env\": \"prod\"}；\n"
        + "3) 进行两次调用并打印返回值：\n"
        + "   - r1 = summarize(\"API\", *data, scale=2, **info)\n"
        + "   - r2 = summarize(\"DB\", 5, 15, env=\"dev\")\n"
        + "4) 预期输出 2 行：\n"
        + "API: total=120 (env=prod,unit=ms)\n"
        + "DB: total=20 (env=dev)",
      starter: "# 1. 定义 summarize(title, /, *nums, scale=1, **meta)\n\n"
        + "data = [10, 20, 30]\n"
        + "info = {\"unit\": \"ms\", \"env\": \"prod\"}\n\n"
        + "# 2. 用解包方式调用两次并打印 r1、r2\n",
      hint: "meta_str 可以写成 \",\".join(f\"{k}={v}\" for k, v in sorted(meta.items()))；调用 r1 时别忘了在 data 前写 *、在 info 前写双星号，且 scale=2 必须用关键字传。",
      check: {
        require: { def: true, funcs: ["summarize"], return: true, fstring: true },
        calls: ["summarize", "sum", "sorted", ".items", ".join", "print"],
        patterns: [
          ["def\\s+summarize\\s*\\([^)]*,\\s*/\\s*,", "summarize 的签名需要包含 / 来声明仅限位置参数。"],
          ["\\*[A-Za-z_]\\w*", "需要用到单星号 * 收集并解包位置参数。"],
          ["\\*\\*[A-Za-z_]\\w*", "需要用到双星号收集并解包关键字参数。"]
        ],
        minLines: 8,
        message: "需要按签名定义 summarize(title, /, *nums, scale=1, **meta)，并用解包语法调用。",
        ok: "参数签名规范与双向星号解包写得非常地道。"
      },
      expectedOutput: "API: total=120 (env=prod,unit=ms)\nDB: total=20 (env=dev)",
      solution: "def summarize(title, /, *nums, scale=1, **meta):\n"
        + "    total = sum(nums) * scale\n"
        + "    meta_str = \",\".join(f\"{k}={v}\" for k, v in sorted(meta.items()))\n"
        + "    return f\"{title}: total={total} ({meta_str})\"\n\n"
        + "data = [10, 20, 30]\n"
        + "info = {\"unit\": \"ms\", \"env\": \"prod\"}\n"
        + "r1 = summarize(\"API\", *data, scale=2, **info)\n"
        + "r2 = summarize(\"DB\", 5, 15, env=\"dev\")\n\n"
        + "print(r1)\n"
        + "print(r2)",
      mastery: [
        "能灵活设计带 *args、关键字收集参数、/ 和 * 的现代 Python 函数签名",
        "能在调用端熟练用 * 与双星号把列表、元组和字典拆箱传给函数",
        "清楚参数排列顺序及各类传参违规会触发的错误"
      ]
    },
    {
      id: 28,
      title: "作用域与 LEGB 规则",
      minutes: 15,
      gist: "吃透 Python 变量查找的 LEGB 顺序，看懂 UnboundLocalError 的真正成因，明确 global 与 nonlocal 的使用边界。",
      lesson: "当你在函数里写下一个变量名时，Python 怎么知道它指向哪里的变量？答案就是著名的「LEGB 规则」——按从内到外四个层级依次查找：\n"
        + "**L（Local）** 当前函数内部的局部变量 → **E（Enclosing）** 嵌套函数外层函数的局部变量 → **G（Global）** 模块顶层的全局变量 → **B（Built-in）** Python 内置名称（如 len、sum、print）。找到第一个就停，四层都找不到才报 NameError。\n"
        + "只「读取」外层变量完全不需要任何特殊声明；但一旦想在函数内「给外层变量重新赋值」，就会撞上新手最困惑的报错 ==UnboundLocalError==！原因是 Python 在**编译函数体时**会扫描所有赋值语句（包括 count += 1）：只要函数里给 count 赋了值，Python 就提前认定 count 是整段函数的局部变量；运行时若先读再赋值，就立刻报「局部变量赋值前被引用」。\n"
        + "要真正修改外层绑定，必须显式声明：==global x== 表示要重绑定模块级**全局**变量 x；==nonlocal x== 表示在内层嵌套函数里重绑定最近一层**外层函数**的局部变量 x（不能用来绑定全局变量）。\n"
        + "注意：如果变量指向的是可变容器（如全局列表 logs），只调 logs.append(1) 并没有给名字 logs 重新赋值，因此不写 global 也能改内容——但随意到处修改全局状态会让程序极难排查 Bug！\n"
        + "记住：工程里尽量!!少用 global!!，优先靠「传参 + return」传递数据；同时绝不要把变量起名叫 list、dict、len、sum，否则会遮蔽 Built-in 内置函数。",
      beginner: {
        idea: "把 LEGB 想成找剪刀的顺序：先翻自己书桌（Local），没有再去隔壁哥哥桌上找（Enclosing），再没有去客厅公共抽屉找（Global），最后才去买超市标配（Built-in）；但如果你在自己桌上贴了张「剪刀放这」的标签却还没放剪刀，伸手去拿就会报 UnboundLocalError。",
        read: [
          "先看 show_rate()：函数内只读取全局 rate，完全不需要 global，顺着 L → G 就能直接拿到 0.2。",
          "再看 bump_global()：因为要对模块顶层的 counter 执行 += 1（重新赋值），必须先声明 global counter。",
          "最后看 make_stepper()：外层函数有局部变量 step，内层函数 next_val 要改 step 时用的是 nonlocal step，而不是 global！"
        ],
        steps: [
          "在顶层定义 tax_rate = 0.1 和 global_hits = 0。",
          "写 record_hit()：内部声明 global global_hits，递增 1 后返回它。",
          "写外层函数 make_accumulator(start=0)：初始化 total = start，内部定义 add(delta) 并用 nonlocal total 累加后返回 total，外层返回 add。",
          "写 calc_total(price)：直接读取只读全局变量 tax_rate，返回 round(price * (1 + tax_rate), 2)，最后按题目顺序调用并打印 4 行。"
        ],
        pitfall: "别把 global 和 nonlocal 用反！修改模块顶层变量用 global；修改外层函数里的局部变量（嵌套函数内）必须用 nonlocal。"
      },
      example: {
        code: "rate = 0.2\n"
          + "counter = 0\n\n"
          + "def show_rate():\n"
          + "    return rate\n\n"
          + "def bump_global():\n"
          + "    global counter\n"
          + "    counter += 1\n"
          + "    return counter\n\n"
          + "def make_stepper(start):\n"
          + "    cur = start\n"
          + "    def next_val():\n"
          + "        nonlocal cur\n"
          + "        cur += 2\n"
          + "        return cur\n"
          + "    return next_val\n\n"
          + "print(\"rate:\", show_rate())\n"
          + "print(\"bumps:\", bump_global(), bump_global())\n"
          + "stepper = make_stepper(10)\n"
          + "print(\"steps:\", stepper(), stepper())",
        output: "rate: 0.2\nbumps: 1 2\nsteps: 12 14",
        explain: "第 4–5 行演示了只读访问全局变量：按 LEGB 顺序自动在 G 层找到 rate，无需 global。\n"
          + "第 7–10 行演示了用 global counter 修改模块级全局变量，连续调用两次分别返回 1 和 2。\n"
          + "第 12–18 行演示了嵌套函数用 nonlocal cur 修改外层局部状态，每次调用 stepper() 都会记住并递增 cur。"
      },
      pitfalls: [
        "在函数内写 x = x + 1 或 x += 1 却没声明 global/nonlocal：编译期即认定 x 是局部变量，运行时报 UnboundLocalError。",
        "用 nonlocal 去声明模块顶层的全局变量：会直接报 SyntaxError: no binding for nonlocal ... found，顶层变量只能用 global。",
        "用内置函数名当变量名（如 list = [1, 2]、sum = 10）：会在局部或全局层遮蔽 Built-in 的 list() 和 sum()，后面调用它们时立刻报 TypeError。",
        "滥用 global 在多个函数间隐式传值：导致函数结果依赖隐蔽的调用顺序，极难测试和复用。",
        "以为只读全局变量也要写 global：只读取完全不需要写 global，乱写反而让人误以为函数会修改全局状态。"
      ],
      takeaways: [
        "变量查找严格按 Local → Enclosing → Global → Built-in（LEGB）四层由内向外进行",
        "函数内凡出现对变量的赋值，该名即被静态判定为局部变量，先读后赋会报 UnboundLocalError",
        "重绑定模块级变量用 global，重绑定外层嵌套函数变量用 nonlocal；只读无需声明",
        "尽量避免 global 可变状态，也绝不要用 len/list/dict/sum 等内置名当变量名"
      ],
      questions: [
        {
          q: "执行代码 x = 10; def f(): x += 1; return x; f() 会发生什么？",
          options: [
            "返回 11，全局 x 变成 11",
            "返回 11，但全局 x 仍是 10",
            "抛出 UnboundLocalError",
            "抛出 NameError"
          ],
          answer: 2,
          explain: "因为函数体内有 x += 1（即对 x 重新赋值），Python 在编译 f 时就把 x 视作局部变量；运行时尝试先读取局部 x 的值去加 1，发现它还没绑定过任何值，于是抛出 UnboundLocalError。只有加上 global x 才会得到 A。"
        },
        {
          q: "关于 global 和 nonlocal 的区别，哪一项表述完全准确？",
          options: [
            "两者完全等价，可以随意互换",
            "global 绑定模块级全局变量；nonlocal 绑定外层嵌套函数的局部变量，不能指向全局变量",
            "nonlocal 只能用于只读访问，global 才能修改变量",
            "global 可以在函数外顶层使用，nonlocal 只能用于类方法"
          ],
          answer: 1,
          explain: "global 专门用于在函数内重绑定模块顶层（G 层）的变量；nonlocal 专门用于在内层函数中重绑定外层函数（E 层）的局部变量，若外层函数不存在该变量（即使模块顶层有）也会报 SyntaxError。A、C、D 均错误。"
        },
        {
          q: "如果在脚本顶层不小心写了 sum = 100，后面再执行 sum([1, 2, 3]) 会报什么错、为什么？",
          options: [
            "不会报错，Python 能自动区分变量和内置函数",
            "报 TypeError: 'int' object is not callable，因为 G 层的 sum 遮蔽了 B 层的内置 sum()",
            "报 SyntaxError，不允许给内置名赋值",
            "报 NameError"
          ],
          answer: 1,
          explain: "按照 LEGB 顺序，G（Global）层排在 B（Built-in）层前面。一旦在全局定义了整数 sum = 100，后面写 sum([1, 2, 3]) 时会先找到整数 100 并试图调用 100([1, 2, 3])，从而触发 TypeError。Python 语法并不阻止你遮蔽内置名，所以更要自己主动避开。"
        }
      ],
      passRatio: 0.8,
      mission: "通过三个小函数体验 LEGB、只读全局、global 与 nonlocal 的正确边界：\n"
        + "1) 在模块顶层定义 tax_rate = 0.1 和 global_hits = 0；\n"
        + "2) 定义 record_hit()：用 global global_hits 将 global_hits 加 1 并返回最新值；\n"
        + "3) 定义外层函数 make_accumulator(start=0)：\n"
        + "   - 内部初始化 total = start；\n"
        + "   - 定义内层函数 add(delta)，用 nonlocal total 把 total += delta 并返回最新的 total；\n"
        + "   - 返回内层函数 add；\n"
        + "4) 定义 calc_total(price)：直接读取顶层 tax_rate（不要写 global），返回 round(price * (1 + tax_rate), 2)；\n"
        + "5) 依次执行并按以下 4 行格式打印：\n"
        + "   - 调用两次 record_hit()，打印最新值 hits: 2\n"
        + "   - 创建 acc = make_accumulator(10)，依次调用 acc(5) 和 acc(3)，打印 acc: 15 18\n"
        + "   - 打印 taxed: 110.0（来自 calc_total(100)）\n"
        + "   - 打印 outer_rate: 0.1",
      starter: "tax_rate = 0.1\n"
        + "global_hits = 0\n\n"
        + "# 1. 定义 record_hit()（使用 global）\n\n"
        + "# 2. 定义 make_accumulator(start=0)（内部用 nonlocal）\n\n"
        + "# 3. 定义 calc_total(price)（只读全局 tax_rate）\n\n"
        + "# 4. 调用并按要求打印 4 行\n",
      hint: "record_hit 里写 global global_hits; global_hits += 1; return global_hits；make_accumulator 里写 total = start，内层 def add(delta): nonlocal total; total += delta; return total，外层 return add。",
      check: {
        require: { def: true, funcs: ["record_hit", "make_accumulator", "calc_total"], return: true },
        patterns: [
          ["\\bglobal\\s+global_hits\\b", "record_hit 里需要用 global global_hits 声明修改全局变量。"],
          ["\\bnonlocal\\s+total\\b", "内层函数里需要用 nonlocal total 声明修改外层局部变量。"]
        ],
        calls: ["record_hit", "make_accumulator", "calc_total", "print"],
        minLines: 14,
        message: "需要定义 record_hit（含 global）、make_accumulator（含 nonlocal）和 calc_total，并完成 4 行输出。",
        ok: "LEGB 规则与 global/nonlocal 边界掌握得很扎实。"
      },
      expectedOutput: "hits: 2\nacc: 15 18\ntaxed: 110.0\nouter_rate: 0.1",
      solution: "tax_rate = 0.1\n"
        + "global_hits = 0\n\n"
        + "def record_hit():\n"
        + "    global global_hits\n"
        + "    global_hits += 1\n"
        + "    return global_hits\n\n"
        + "def make_accumulator(start=0):\n"
        + "    total = start\n"
        + "    def add(delta):\n"
        + "        nonlocal total\n"
        + "        total += delta\n"
        + "        return total\n"
        + "    return add\n\n"
        + "def calc_total(price):\n"
        + "    return round(price * (1 + tax_rate), 2)\n\n"
        + "record_hit()\n"
        + "print(\"hits:\", record_hit())\n"
        + "acc = make_accumulator(10)\n"
        + "print(\"acc:\", acc(5), acc(3))\n"
        + "print(\"taxed:\", calc_total(100))\n"
        + "print(\"outer_rate:\", tax_rate)",
      mastery: [
        "能按 LEGB 顺序准确追踪任意变量名实际绑定到哪一层作用域",
        "看到 UnboundLocalError 时能立刻定位函数体内隐蔽的局部变量赋值",
        "能正确区分并克制使用 global 与 nonlocal，不遮蔽内置名称"
      ]
    },
    {
      id: 29,
      title: "一等函数、lambda 与高阶函数",
      minutes: 16,
      gist: "把函数当普通数据传递与返回，掌握 lambda 匿名函数与 sorted/map/filter 的配合，明白高阶函数与推导式的取舍。",
      lesson: "在 Python 里，函数并不是高高在上的特殊代码段，它和整数、字符串一样是「一等公民」（First-class object）：你可以把函数赋给另一个变量、存进列表或字典做成策略路由表，还能把它作为实参传给别的函数，或者作为返回值交出去。\n"
        + "能够**接收函数作参数**或**返回函数**的函数，称为「高阶函数」（Higher-order function）。你早已用过的 sorted(..., key=len) 就是典型代表，内置家族里还有 min、max、map 和 filter。\n"
        + "当需要临时递给高阶函数一个极其简短的单行规则时，专门起名写 def 显得太啰嗦，这时就可以用「匿名函数」==lambda 参数: 单行表达式==。它没有名字，也不写 return——冒号后面表达式的计算结果会自动返回，最常见于 sorted(students, key=lambda s: s['score'])。\n"
        + "内置的 ==map(fn, seq)== 会把 fn 依次作用到每个元素上，==filter(pred, seq)== 会保留让 pred 返回真值的元素。两者返回的都是惰性迭代器，展示前通常套一层 list(...)。工程取舍很清晰：手头已有现成函数名时（如 map(str.strip, lines)）非常清爽；一旦必须写 lambda，往往**列表推导式更易读**。\n"
        + "注意：PEP 8 明确反对写 !!f = lambda x: x + 1!!——既然要给函数起名字复用，直接用 def，调试报错时还能看到清晰的函数名，而不是一堆 <lambda>！",
      beginner: {
        idea: "把函数当成「可装进包裹寄出的工具」：高阶函数像一条流水线支架，你往支架上插什么工具（普通函数或一次性的 lambda 小零件），它就按什么规则加工数据。",
        read: [
          "先看 ops 字典：把 double 和 square 两个函数直接当成字典的值存起来，按名字动态取出调用，省去长串 if/elif。",
          "再看 sorted(..., key=lambda p: p['price'])：用一行 lambda 告诉 sorted 按商品字典里的 price 排序。",
          "接着看 filter 和 map 组合：先筛出价格不低于 20 的商品，再把商品名抽出来，最后用 list(...) 展开成列表。",
          "最后看 apply_twice(fn, x)：把函数 fn 当参数传进去连用两次，展示自定义高阶函数的简洁威力。"
        ],
        steps: [
          "先定义高阶函数 apply_pipeline(value, funcs)：用 for fn in funcs: value = fn(value) 依次加工并返回 value。",
          "对给定 students 列表，用 sorted(..., key=lambda s: (-s[\"score\"], s[\"name\"])) 按成绩降序、同分姓名升序排成 ranked。",
          "用 filter(lambda s: s[\"score\"] >= 80, ranked) 筛出 80 分及以上学生，再套 map(lambda s: s[\"name\"], ...) 和 list(...) 得到 passed。",
          "把 3 送进 apply_pipeline(3, [lambda x: x + 2, lambda x: x * 4, lambda x: x - 1]) 得到 out，按格式打印 3 行。"
        ],
        pitfall: "别忘了 map() 和 filter() 返回的是惰性迭代器！直接 print(filter(...)) 只会打印出 <filter object at 0x...>，必须包一层 list(...) 才能看到元素列表。"
      },
      example: {
        code: "def double(x):\n"
          + "    return x * 2\n\n"
          + "def square(x):\n"
          + "    return x * x\n\n"
          + "ops = {\"double\": double, \"square\": square}\n"
          + "print(\"dispatch:\", ops[\"double\"](6), ops[\"square\"](6))\n\n"
          + "items = [\n"
          + "    {\"name\": \"pen\", \"price\": 8},\n"
          + "    {\"name\": \"book\", \"price\": 35},\n"
          + "    {\"name\": \"lamp\", \"price\": 60},\n"
          + "]\n"
          + "ordered = sorted(items, key=lambda it: it[\"price\"], reverse=True)\n"
          + "names = list(map(lambda it: it[\"name\"], filter(lambda it: it[\"price\"] >= 20, ordered)))\n"
          + "print(\"ordered top:\", ordered[0][\"name\"])\n"
          + "print(\"ge20:\", names)\n\n"
          + "def apply_twice(fn, x):\n"
          + "    return fn(fn(x))\n\n"
          + "print(\"twice:\", apply_twice(lambda n: n + 3, 4))",
        output: "dispatch: 12 36\nordered top: lamp\nge20: ['lamp', 'book']\ntwice: 10",
        explain: "第 7–8 行把函数放进字典 ops 作为值，体现了「一等函数」能像普通数据一样存储和分发。\n"
          + "第 15–16 行配合 lambda、sorted、filter 和 map 完成排序、过滤与字段提取，注意最外层用 list() 把惰性迭代器转为列表。\n"
          + "第 20–23 行手写了一个自定义高阶函数 apply_twice，接收任意单参函数 fn 并连续调用两次。"
      },
      pitfalls: [
        "把 lambda 赋值给变量命名：f = lambda x: x + 1 违背 PEP 8，报错堆栈里只会显示 <lambda>，应直接用 def f(x)。",
        "在 lambda 里写 return 或多条语句：lambda 只能包含单个表达式，写 return 或赋值语句会报 SyntaxError。",
        "忘记把 map/filter 的返回值转成 list：直接打印只会看到内存地址描述 <map object at ...>，且迭代器消费一次就会耗尽。",
        "往高阶函数传参时多写了括号：sorted(words, key=len()) 会先调用 len() 报错，正确是传函数对象 key=len。",
        "滥用多层嵌套的 map(filter(map(...)))：可读性很差，遇到复杂链式转换优先用列表推导式或拆步骤写清晰。"
      ],
      takeaways: [
        "函数是一等对象，可赋值、存入容器、作为实参传递或作为返回值返回",
        "lambda 参数: 表达式 只适合一次性简短规则，需命名复用时一律用 def",
        "高阶函数 sorted/map/filter 可与 lambda 配合；map/filter 返回惰性迭代器",
        "有现成函数名时 map/filter 很清爽，涉及 lambda 变换过滤时通常列表推导式更易读"
      ],
      questions: [
        {
          q: "执行 res = list(map(lambda x: x * 2, filter(lambda x: x > 2, [1, 2, 3, 4]))) 后，res 的值是？",
          options: [
            "[2, 4, 6, 8]",
            "[6, 8]",
            "[3, 4]",
            "[4, 6, 8]"
          ],
          answer: 1,
          explain: "先执行内层 filter(lambda x: x > 2, [1, 2, 3, 4])，严格大于 2 的元素只有 3 和 4；再由外层 map 将它们各自乘以 2，得到 [6, 8]。A 没过滤；C 忘了乘 2；D 把 > 2 误算成 >= 2。"
        },
        {
          q: "关于 lambda 匿名函数，以下哪一项说法是错误的？",
          options: [
            "lambda 主体只能是一个表达式，自动返回该表达式的值",
            "lambda 可以有零个、一个或多个参数，甚至带默认参数",
            "可以在 lambda 里写多行语句并用 return 返回结果",
            "lambda 常用于 sorted、min、max 的 key 参数"
          ],
          answer: 2,
          explain: "lambda 语法强制要求主体只能是「单个表达式」，绝不能写 return、for 语句块或赋值语句（否则直接报 SyntaxError），所以 C 是错误的。A、B、D 均完全正确。"
        },
        {
          q: "已有列表 lines = ['  hi  ', '  py  ']，想去掉每项首尾空格，下面哪一种写法既地道又避免了多余的 lambda？",
          options: [
            "list(map(str.strip, lines))",
            "list(map(str.strip(), lines))",
            "filter(str.strip, lines)",
            "sorted(lines, key=str.strip)"
          ],
          answer: 0,
          explain: "直接把现成的方法函数对象 str.strip 传给 map，等价于对每项执行 str.strip(s)，既干净又高效，选 A（当然 [s.strip() for s in lines] 也同样优雅）。B 多加了括号会立刻报错；C 的 filter 只决定去留不会去掉字符串里的空格；D 的 sorted 只改变顺序不修改元素内容。"
        }
      ],
      passRatio: 0.8,
      mission: "综合练习自定义高阶函数、lambda、sorted、filter 与 map：\n"
        + "1) 定义高阶函数 apply_pipeline(value, funcs)：用 for 循环依次把 funcs 里的每个函数作用到 value 上（value = fn(value)），返回最终结果；\n"
        + "2) 给定学生列表 students：\n"
        + "   [{\"name\": \"Li\", \"score\": 82}, {\"name\": \"Ada\", \"score\": 95}, {\"name\": \"Chen\", \"score\": 95}, {\"name\": \"Bo\", \"score\": 74}]\n"
        + "   - 用 sorted(..., key=lambda s: (-s[\"score\"], s[\"name\"])) 按成绩降序、同分姓名升序排成 ranked；\n"
        + "   - 用 filter 与 map（配合 lambda）从 ranked 中筛出 score >= 80 的学生并提取姓名列表，存入 passed；\n"
        + "3) 调用 out = apply_pipeline(3, [lambda x: x + 2, lambda x: x * 4, lambda x: x - 1])；\n"
        + "4) 按以下 3 行格式打印：\n"
        + "top: Ada 95\n"
        + "passed: ['Ada', 'Chen', 'Li']\n"
        + "pipe: 19",
      starter: "# 1. 定义高阶函数 apply_pipeline(value, funcs)\n\n"
        + "students = [\n"
        + "    {\"name\": \"Li\", \"score\": 82},\n"
        + "    {\"name\": \"Ada\", \"score\": 95},\n"
        + "    {\"name\": \"Chen\", \"score\": 95},\n"
        + "    {\"name\": \"Bo\", \"score\": 74},\n"
        + "]\n\n"
        + "# 2. 用 sorted + lambda 排序得到 ranked，用 filter + map 提取 passed\n\n"
        + "# 3. 调用 apply_pipeline 并按格式打印 3 行\n",
      hint: "passed 可以写成 list(map(lambda s: s[\"name\"], filter(lambda s: s[\"score\"] >= 80, ranked)))；第一名信息从 ranked[0][\"name\"] 和 ranked[0][\"score\"] 取出。",
      check: {
        require: { def: true, funcs: ["apply_pipeline"], return: true, lambda: true, for: true },
        calls: ["sorted", "filter", "map", "apply_pipeline", "print"],
        minLines: 10,
        message: "需要定义 apply_pipeline，并组合使用 lambda、sorted、filter 和 map。",
        ok: "一等函数、lambda 与高阶流水线组合得很顺手。"
      },
      expectedOutput: "top: Ada 95\npassed: ['Ada', 'Chen', 'Li']\npipe: 19",
      solution: "def apply_pipeline(value, funcs):\n"
        + "    for fn in funcs:\n"
        + "        value = fn(value)\n"
        + "    return value\n\n"
        + "students = [\n"
        + "    {\"name\": \"Li\", \"score\": 82},\n"
        + "    {\"name\": \"Ada\", \"score\": 95},\n"
        + "    {\"name\": \"Chen\", \"score\": 95},\n"
        + "    {\"name\": \"Bo\", \"score\": 74},\n"
        + "]\n"
        + "ranked = sorted(students, key=lambda s: (-s[\"score\"], s[\"name\"]))\n"
        + "passed = list(map(lambda s: s[\"name\"], filter(lambda s: s[\"score\"] >= 80, ranked)))\n"
        + "out = apply_pipeline(3, [lambda x: x + 2, lambda x: x * 4, lambda x: x - 1])\n\n"
        + "print(\"top:\", ranked[0][\"name\"], ranked[0][\"score\"])\n"
        + "print(\"passed:\", passed)\n"
        + "print(\"pipe:\", out)",
      mastery: [
        "能把函数像普通值一样存进容器并编写接收函数列表的高阶函数",
        "能熟练用 lambda 编写 sorted/filter/map 的简短规则而不违背 PEP 8",
        "清楚 map/filter 的惰性特点，并能合理在它们与列表推导式之间取舍"
      ]
    },
    {
      id: 30,
      title: "递归思维与记忆化缓存",
      minutes: 18,
      gist: "学会用「基准条件 + 递归拆解」解决自相似问题，看清重复计算的性能灾难，并用 @lru_cache 一行实现记忆化加速。",
      lesson: "「递归」（Recursion）是指函数在内部直接或间接调用自己，把一个大问题拆成结构完全相同、但规模更小的子问题。写对任何递归函数都要死守两条铁律：**第一，必须有「基准条件」（Base case）**，让最小子问题直接返回答案不再往下拆；**第二，每次递归推进都必须严格靠近基准条件**，否则函数会永无止境地套娃，直到撞破 Python 默认约 1000 层的「调用栈深度」上限，抛出 ==RecursionError==。\n"
        + "递归表达力极强，但朴素递归潜藏着一头性能猛兽——「重叠子问题」。以经典的斐波那契数列 fib(n) = fib(n-1) + fib(n-2) 为例：算 fib(35) 时，fib(5) 会被傻傻地反复重算几十万次，时间复杂度飙升到指数级 O(2^n)，程序瞬间卡死。\n"
        + "破解之道叫做「记忆化缓存」（Memoization）：把算过的「输入参数 → 返回结果」记进缓存表里，下次再遇到同样参数直接 O(1) 查表返回！在 Python 标准库 functools 中，只要在函数头顶加一行装饰器 **@lru_cache(maxsize=None)**，无需改动函数内部一行逻辑，就能瞬间把 O(2^n) 压成线性 O(n)！\n"
        + "记住：@lru_cache 内部靠字典做缓存键，因此被缓存函数的!!实参必须全部可哈希!!（如 int、str、tuple，不能直接传 list）；调用 fn.cache_info() 还能查看缓存命中次数（hits）和未命中次数（misses），直观验证加速效果。",
      beginner: {
        idea: "把递归想成「查家谱问年纪」：想知道大儿子多大，先问小一辈，问到刚出生的婴儿（基准条件）就能直接答出 0 岁，然后一层层往回推；@lru_cache 就像随手记在本子上，问过一次的人下次翻本子秒答，绝不重问。",
        read: [
          "先看阶乘 factorial(n)：n <= 1 直接返回 1（刹车），否则返回 n * factorial(n - 1)（每次把问题缩小 1）。",
          "再看加了 @lru_cache(maxsize=None) 的 fib(n)：依然是极简的三行数学定义，却能毫秒级算出 fib(30)。",
          "留意 fib.cache_info().hits > 0：这一行实打实证明了缓存确实发生了大量命中。"
        ],
        steps: [
          "在顶部写 from functools import lru_cache 导入缓存装饰器。",
          "在 def climb(n): 正上方贴上 @lru_cache(maxsize=None)；写好基准条件（n <= 1 返回 1）和递归式 return climb(n - 1) + climb(n - 2)。",
          "再写递归函数 digit_sum(n)：基准条件 n < 10 返回 n，否则返回 n % 10 + digit_sum(n // 10)。",
          "依次打印 climb(5)、climb(35)、climb.cache_info().hits > 0 和 digit_sum(9875)，核对 4 行输出。"
        ],
        pitfall: "千万别把 @lru_cache 漏写括号或者拼错位置！写 @lru_cache(maxsize=None) 时必须紧贴在 def climb(n): 的正上方一行；而且 climb(35) 必须真的在函数体里调用 climb(...)，不要偷换成循环。"
      },
      example: {
        code: "from functools import lru_cache\n\n"
          + "def factorial(n):\n"
          + "    if n <= 1:\n"
          + "        return 1\n"
          + "    return n * factorial(n - 1)\n\n"
          + "@lru_cache(maxsize=None)\n"
          + "def fib(n):\n"
          + "    if n <= 1:\n"
          + "        return n\n"
          + "    return fib(n - 1) + fib(n - 2)\n\n"
          + "print(\"5! =\", factorial(5))\n"
          + "print(\"fib(30) =\", fib(30))\n"
          + "info = fib.cache_info()\n"
          + "print(\"misses:\", info.misses, \"hits > 0:\", info.hits > 0)",
        output: "5! = 120\nfib(30) = 832040\nmisses: 31 hits > 0: True",
        explain: "第 3–6 行是最直观的单路递归 factorial，每次把 n 减 1 逼近基准条件 n <= 1。\n"
          + "第 8–12 行是带记忆化缓存的双路递归 fib：计算 fib(30) 时，0 到 30 共 31 个不同输入每个只真正计算了 1 次（misses 恰好为 31），其余重复子问题全部直接命中缓存，瞬间完成。"
      },
      pitfalls: [
        "漏写基准条件或条件永远达不到：例如求阶乘传了负数而只判 n == 0，会一路减下去直到触发 RecursionError。",
        "不加缓存直接跑 fib(40) 或 climb(40)：指数级重复调用会让程序卡顿几十秒甚至数分钟。",
        "给 @lru_cache 装饰的函数传列表或字典实参：因为缓存键要求可哈希，传 list 会直接报 TypeError: unhashable type: 'list'（可先转成 tuple）。",
        "递归深度超过 1000 层（如对 5000 个元素线性递归）：Python 不做尾递归优化，过深线性问题应改用循环迭代。",
        "在递归函数里漏写 return：只写了 climb(n - 1) + climb(n - 2) 却没 return，结果返回 None 并在上一层做加法时报 TypeError。"
      ],
      takeaways: [
        "正确递归 = 明确的基准条件（终止）+ 向基准条件严格收敛的递归拆解",
        "Python 默认调用栈上限约 1000 层，无限或过深递归会抛 RecursionError",
        "面对重叠子问题，用 @lru_cache(maxsize=None) 一行即可将 O(2^n) 优化到 O(n)",
        "@lru_cache 要求实参可哈希，可通过 fn.cache_info() 观察缓存命中统计"
      ],
      questions: [
        {
          q: "写出 def countdown(n): print(n); countdown(n - 1) 并调用 countdown(5)，最终会发生什么？",
          options: [
            "打印 5 4 3 2 1 0 后自动停止",
            "一直递归到调用栈溢出，抛出 RecursionError",
            "只打印一次 5 就返回 None",
            "Python 自动启用尾递归优化，不会报错"
          ],
          answer: 1,
          explain: "这个函数缺少「基准条件」，n 变成 0 后还会继续减到 -1、-2……不断压入新的调用栈帧，直到超过 Python 默认递归深度上限（约 1000 层）抛出 RecursionError。D 也错，CPython 并不做尾递归消除优化。"
        },
        {
          q: "为什么在 @lru_cache(maxsize=None) 装饰的递归函数 fib(n) 中，把 n=35 的计算时间从数秒缩短到了微秒级？",
          options: [
            "因为 @lru_cache 把递归代码自动改写成了 C 语言循环",
            "因为缓存把每个算过的 fib(k) 存了下来，重复遇到相同参数时直接查表返回，避免指数级重复计算",
            "因为 @lru_cache 开启了多线程并行计算",
            "因为 @lru_cache 跳过了所有奇数项的计算"
          ],
          answer: 1,
          explain: "朴素 fib(35) 慢是因为同一个子问题被反复计算了成千上万次。@lru_cache 维护了一张「参数 → 结果」字典，0 到 35 每个子问题只需真算一次，后续调用全部 O(1) 命中缓存，总计算量从指数级降为线性级。A、C、D 均不是 lru_cache 的原理。"
        },
        {
          q: "下面哪种参数传给被 @lru_cache 装饰的函数时会直接报 TypeError？",
          options: [
            "整数 35",
            "字符串 \"hello\"",
            "元组 (1, 2, 3)",
            "列表 [1, 2, 3]"
          ],
          answer: 3,
          explain: "@lru_cache 底层用字典保存参数组合作为键，因此所有实参都必须「可哈希」。整数、字符串、纯不可变元素元组都是可哈希的，而列表 list 是可变且不可哈希的，传入会直接报 TypeError: unhashable type: 'list'。"
        }
      ],
      passRatio: 0.8,
      mission: "用真正的递归实现两个函数，并体验 @lru_cache 的记忆化威力：\n"
        + "1) 从 functools 导入 lru_cache；\n"
        + "2) 实现爬楼梯递归函数 climb(n)（每次可爬 1 级或 2 级台阶，求走到第 n 级的方法数）：\n"
        + "   - 使用 @lru_cache(maxsize=None) 装饰；\n"
        + "   - 基准条件：n <= 1 时返回 1；\n"
        + "   - 递归推进：返回 climb(n - 1) + climb(n - 2)；\n"
        + "3) 实现各位数字求和递归函数 digit_sum(n)（n 为非负整数）：\n"
        + "   - 基准条件：n < 10 时返回 n；\n"
        + "   - 递归推进：返回 n % 10 + digit_sum(n // 10)；\n"
        + "4) 按以下 4 行格式打印（第 3 行用 climb.cache_info().hits > 0 验证缓存生效）：\n"
        + "climb(5): 8\n"
        + "climb(35): 14930352\n"
        + "cache_used: True\n"
        + "digit_sum(9875): 29",
      starter: "from functools import lru_cache\n\n"
        + "# 1. 使用 @lru_cache(maxsize=None) 装饰并递归实现 climb(n)\n\n"
        + "# 2. 递归实现 digit_sum(n)\n\n"
        + "# 3. 调用并按要求打印 4 行\n",
      hint: "climb(n) 里写 if n <= 1: return 1 和 return climb(n - 1) + climb(n - 2)；digit_sum(n) 里写 if n < 10: return n 和 return n % 10 + digit_sum(n // 10)；第三行打印 climb.cache_info().hits > 0。",
      check: {
        imports: ["functools"],
        require: {
          def: true,
          funcs: ["climb", "digit_sum"],
          recursion: ["climb", "digit_sum"],
          decorator: true,
          return: true,
          if: true
        },
        patterns: [
          ["@.*lru_cache", "需要用 @lru_cache 装饰器给 climb 加记忆化缓存。"]
        ],
        calls: ["climb", "digit_sum", ".cache_info", "print"],
        minLines: 11,
        message: "需要用真正的递归实现 climb 和 digit_sum，并用 @lru_cache 缓存与 cache_info() 验证命中。",
        ok: "真递归与记忆化缓存全部通过校验！"
      },
      expectedOutput: "climb(5): 8\nclimb(35): 14930352\ncache_used: True\ndigit_sum(9875): 29",
      solution: "from functools import lru_cache\n\n"
        + "@lru_cache(maxsize=None)\n"
        + "def climb(n):\n"
        + "    if n <= 1:\n"
        + "        return 1\n"
        + "    return climb(n - 1) + climb(n - 2)\n\n"
        + "def digit_sum(n):\n"
        + "    if n < 10:\n"
        + "        return n\n"
        + "    return n % 10 + digit_sum(n // 10)\n\n"
        + "print(\"climb(5):\", climb(5))\n"
        + "print(\"climb(35):\", climb(35))\n"
        + "print(\"cache_used:\", climb.cache_info().hits > 0)\n"
        + "print(\"digit_sum(9875):\", digit_sum(9875))",
      mastery: [
        "能独立拆解自相似问题，写出带正确基准条件与收敛步的递归函数",
        "能识别重叠子问题引发的指数级性能退化，并用 @lru_cache 瞬间加速",
        "清楚递归深度限制及缓存参数必须可哈希的约束条件"
      ]
    },
    {
      id: 31,
      title: "闭包（Closure）与 functools.partial",
      minutes: 16,
      gist: "理解闭包如何捕获外层自由变量，识别并修复循环中的晚绑定陷阱，学会用 functools.partial 固定参数生成特化函数。",
      lesson: "当一个外层函数返回了一个内层函数，而这个内层函数又引用了外层函数的局部变量（称为「自由变量」）时，就构成了「闭包」（Closure）。神奇之处在于：**即使外层函数已经执行完毕，内层函数依然把那些自由变量装在随身背包（__closure__）里带走了**，以后每次调用都能继续读取甚至用 nonlocal 更新它们。\n"
        + "闭包最经典的用途是「函数工厂」：比如写一个 make_power(exp)，传入 2 就生产出求平方函数，传入 3 就生产出求立方函数，把配置参数优雅地封装在函数内部。\n"
        + "使用闭包时有一个必知大坑——「循环晚绑定」（Late Binding）：如果你写 **[lambda x: x + i for i in range(3)]**，闭包捕获的是**循环变量 i 这个名字本身**，而不是循环每一轮当时 i 的值！等循环结束，i 停在了 2，于是三个函数调用时全都会加上 2！\n"
        + "核心：修复循环晚绑定非常简单——利用默认参数在定义时立刻求值的特性，把当前值「拍快照」冻结下来：**[lambda x, k=i: x + k for i in range(3)]**（或者改用独立工厂函数 / partial）。\n"
        + "如果你只是想把一个**已有函数**的几个参数提前固定住，其实连闭包都不用手写，直接用标准库的 ==functools.partial(func, 固定参数...)==（偏函数）！比如 int_base2 = partial(int, base=2)，可读性比 lambda 高得多，还自带原函数的调试信息。",
      beginner: {
        idea: "把闭包想成「带着随身便签出门的函数」：外层函数把配置抄在便签上交给内层函数，哪怕外层办公室关门了，内层函数照样能看便签做事；partial 则是把多按钮家电的几个常用档位用胶带粘死，变成一键专用机。",
        read: [
          "先看 make_power(exp)：square 和 cube 都是它造出来的闭包，各自记住了 exp=2 和 exp=3。",
          "再看循环晚绑定对比：bad_fns 里的三个 lambda 全共享最后变成 2 的 i，所以结果全是 12；fixed_fns 用默认参数 k=i 在每轮定格当前值，结果正确变成 10、11、12。",
          "最后看 partial(int, base=2)：把内置函数 int 的进制参数提前锁成 2，以后只传二进制字符串就能直接转十进制。"
        ],
        steps: [
          "顶部写 from functools import partial。",
          "写闭包工厂 make_discount(rate)：内层 def apply(price): return round(price * rate, 2)，外层返回 apply；用它生成 vip_price = make_discount(0.8)。",
          "用默认参数快照写 adders = [lambda x, k=i: x + k for i in range(1, 4)]，避免循环晚绑定。",
          "定义 tag_text(text, prefix='[INFO]', upper=False) 并用 partial(tag_text, prefix='[ERR]', upper=True) 生成 err_tag，按要求打印 3 行。"
        ],
        pitfall: "写 adders 时如果漏掉 k=i 直接写 [lambda x: x + i for i in range(1, 4)]，调用 [fn(10) for fn in adders] 会打印出 [13, 13, 13] 而不是 [11, 12, 13]！"
      },
      example: {
        code: "from functools import partial\n\n"
          + "def make_power(exp):\n"
          + "    def power(base):\n"
          + "        return base ** exp\n"
          + "    return power\n\n"
          + "square = make_power(2)\n"
          + "cube = make_power(3)\n"
          + "print(\"powers:\", square(5), cube(3))\n\n"
          + "bad_fns = [lambda x: x + i for i in range(3)]\n"
          + "fixed_fns = [lambda x, k=i: x + k for i in range(3)]\n"
          + "print(\"bad:\", [f(10) for f in bad_fns])\n"
          + "print(\"fixed:\", [f(10) for f in fixed_fns])\n\n"
          + "from_bin = partial(int, base=2)\n"
          + "print(\"bin 10110 ->\", from_bin(\"10110\"))",
        output: "powers: 25 27\nbad: [12, 12, 12]\nfixed: [10, 11, 12]\nbin 10110 -> 22",
        explain: "第 3–10 行演示闭包工厂：make_power 返回的内层函数 power 捕获了自由变量 exp，两次调用分别创建了互不干扰的 square 和 cube。\n"
          + "第 12–15 行直观对比了循环晚绑定及其修复：bad_fns 全部读到循环结束后的 i=2，而 fixed_fns 借默认参数 k=i 在每轮冻结了当时值。\n"
          + "第 17–18 行用 functools.partial 把内置函数 int 的关键字参数 base 固定为 2，一行造出二进制解析器。"
      },
      pitfalls: [
        "踩中循环晚绑定坑：在 for 循环或列表推导式里创建闭包/lambda 直接引用循环变量 i，结果所有函数都用了最后一轮的值。",
        "以为外层函数返回后自由变量就销毁了：只要闭包函数对象还存活，它引用的自由变量就会被 cell 对象保活在 __closure__ 中。",
        "为了固定一两个参数手写多层嵌套闭包：直接用 functools.partial 更简洁、语义更直白。",
        "给 partial 传位置参数时弄错参数位置：partial(f, 10) 永远固定的是第一个位置参数，若想固定后面的参数应使用关键字形式（如 partial(int, base=2)）。",
        "在内层闭包里直接给自由变量重新赋值却忘写 nonlocal：会像上一关那样立刻触发 UnboundLocalError。"
      ],
      takeaways: [
        "闭包 = 嵌套函数 + 引用外层自由变量 + 返回内层函数，适合构建函数工厂",
        "闭包捕获的是变量引用而非创建瞬间的快照，循环中创建闭包容易触发晚绑定",
        "修复循环晚绑定可用默认参数定格（lambda x, k=i: ...）或独立工厂函数",
        "只想为已有函数预先绑定部分参数时，优先使用 functools.partial"
      ],
      questions: [
        {
          q: "执行 funcs = [lambda x: x * i for i in range(1, 4)]; print([f(10) for f in funcs]) 的输出是？",
          options: [
            "[10, 20, 30]",
            "[30, 30, 30]",
            "[0, 10, 20]",
            "报错 NameError: i 未定义"
          ],
          answer: 1,
          explain: "这就是经典的「循环晚绑定」：三个 lambda 共享同一个自由变量 i，直到真正调用 f(10) 时才去查 i 的值；此时循环早已结束，i 停在最后一个值 3，因此三个函数都算了 10 * 3 = 30，输出 [30, 30, 30]。想得到 A 必须写成 lambda x, k=i: x * k。"
        },
        {
          q: "下面哪种做法能正确修复上面的循环晚绑定问题，让输出变成 [10, 20, 30]？",
          options: [
            "把 range(1, 4) 改成 [1, 2, 3]",
            "写成 [lambda x, k=i: x * k for i in range(1, 4)]",
            "在 lambda 外面多套一层圆括号",
            "把变量名 i 改成 n"
          ],
          answer: 1,
          explain: "函数默认参数是在「定义那一刻」求值的！写 k=i 会在循环第 1、2、3 轮分别把 1、2、3 固定进各自 lambda 的默认参数 k 里，彻底解除对循环变量 i 的晚绑定依赖。A、C、D 都完全没有改变闭包捕获变量引用的事实。"
        },
        {
          q: "已知 from functools import partial; round2 = partial(round, ndigits=2)，调用 round2(3.14159) 的结果是？",
          options: [
            "3.14",
            "3",
            "报错：round 不能传给 partial",
            "返回 (3.14, 2)"
          ],
          answer: 0,
          explain: "partial(round, ndigits=2) 生成了一个新可调用对象，等价于提前锁定了关键字参数 ndigits=2；调用 round2(3.14159) 就相当于调用 round(3.14159, ndigits=2)，返回 3.14。内置函数和自定义函数都可以传给 partial，故 B、C、D 均错。"
        }
      ],
      passRatio: 0.8,
      mission: "综合练习闭包工厂、修复循环晚绑定与 functools.partial：\n"
        + "1) 从 functools 导入 partial；\n"
        + "2) 编写闭包工厂 make_discount(rate)：内层函数接收 price 并返回 round(price * rate, 2)，用它生成 vip_price = make_discount(0.8)；\n"
        + "3) 用默认参数快照修复循环晚绑定，创建 adders = [lambda x, k=i: x + k for i in range(1, 4)]，确保 [fn(10) for fn in adders] 为 [11, 12, 13]；\n"
        + "4) 定义函数 tag_text(text, prefix=\"[INFO]\", upper=False)：若 upper 为真则把 text 转大写，返回 f\"{prefix} {text}\"；再用 partial 固定 prefix=\"[ERR]\" 和 upper=True 生成 err_tag；\n"
        + "5) 按以下 3 行格式打印：\n"
        + "vip: 160.0\n"
        + "adders: [11, 12, 13]\n"
        + "tagged: [ERR] TIMEOUT",
      starter: "from functools import partial\n\n"
        + "# 1. 定义闭包工厂 make_discount(rate) 并生成 vip_price\n\n"
        + "# 2. 用默认参数修复晚绑定构造 adders\n\n"
        + "# 3. 定义 tag_text 并用 partial 生成 err_tag，最后打印 3 行\n",
      hint: "make_discount 里定义内层 def apply(price): return round(price * rate, 2) 并 return apply；err_tag = partial(tag_text, prefix=\"[ERR]\", upper=True)；调用 vip_price(200) 和 err_tag(\"timeout\")。",
      check: {
        imports: ["functools"],
        require: { def: true, funcs: ["make_discount", "tag_text"], return: true },
        calls: ["make_discount", "partial", "print"],
        patterns: [
          ["^[ \\t]+def\\s+[A-Za-z_]\\w*\\s*\\(", "make_discount 内部需要定义并返回嵌套函数构成闭包。"]
        ],
        minLines: 12,
        message: "需要定义闭包工厂 make_discount、修复晚绑定的 adders，以及使用 functools.partial 的 tag_text。",
        ok: "闭包工厂、晚绑定修复与偏函数全部写得干脆利落！"
      },
      expectedOutput: "vip: 160.0\nadders: [11, 12, 13]\ntagged: [ERR] TIMEOUT",
      solution: "from functools import partial\n\n"
        + "def make_discount(rate):\n"
        + "    def apply(price):\n"
        + "        return round(price * rate, 2)\n"
        + "    return apply\n\n"
        + "vip_price = make_discount(0.8)\n"
        + "adders = [lambda x, k=i: x + k for i in range(1, 4)]\n\n"
        + "def tag_text(text, prefix=\"[INFO]\", upper=False):\n"
        + "    body = text.upper() if upper else text\n"
        + "    return f\"{prefix} {body}\"\n\n"
        + "err_tag = partial(tag_text, prefix=\"[ERR]\", upper=True)\n\n"
        + "print(\"vip:\", vip_price(200))\n"
        + "print(\"adders:\", [fn(10) for fn in adders])\n"
        + "print(\"tagged:\", err_tag(\"timeout\"))",
      mastery: [
        "能写出结构清晰的闭包函数工厂并理解自由变量的生命周期",
        "能一眼识破循环晚绑定 Bug，并用默认参数快照或工厂函数彻底修复",
        "能灵活运用 functools.partial 固定常用参数，简化函数特化代码"
      ]
    },
    {
      id: 32,
      title: "模块 3 实战：可组合的数据清洗管道",
      minutes: 20,
      gist: "综合运用递归、闭包工厂与高阶函数流水线，打造一套可复用、可自由拼装的数据清洗与汇总引擎。",
      lesson: "模块 3 收官实战，我们把「递归」「闭包工厂」「*args 不定长参数」和「高阶函数」组装成一套真实工程里极其好用的**可组合数据清洗管道**。\n"
        + "为什么专业数据脚本喜欢「管道模式」？因为把清洗逻辑全挤进一个 100 行的大 for 循环里，改一步就容易牵连全盘；拆成一个个短小、无副作用的「纯函数」步骤后，每个步骤只接收一个值、返回一个新值，随时可以单独测试、复用和自由调换顺序！\n"
        + "整条管道由三大核心积木拼成：\n"
        + "1) **递归扁平化** ==flatten(nested)==：真实采集的数据往往是深浅不一的嵌套列表（如 [12, [-5, 48], [105, [30, 82]]]）。用 isinstance(x, list) 判断：如果是子列表就递归调 flatten(x) 再 extend 进结果，否则直接 append，任意深度一层拍平！\n"
        + "2) **闭包规则工厂** ==make_clamp(lo, hi)==：把上下界配置封装进闭包里，生产出统一接口「吃一个数、吐一个数」的裁剪函数，无需为了不同阈值写一堆重复函数。\n"
        + "3) **高阶流水线引擎** ==run_pipeline(values, *steps)==：利用 *steps 接收任意数量的处理函数（既可以传闭包工厂造的函数，也可以直接插 lambda），按顺序流过每个元素并产出新列表，绝不偷改原输入列表。\n"
        + "核心：设计可组合管道的秘诀在于「统一接口 + 纯函数」——只要每个小步骤都遵循相同的输入输出约定，就能像乐高积木一样无限拼装！",
      beginner: {
        idea: "把数据清洗管道想成洗车流水线：先用递归把打包成大箱套小箱的零件全拆散摊平，再让每个零件依次通过「裁剪门」「缩放门」等插拔式工位，每道工位互不干扰，想加减步骤只要改参数列表就行。",
        read: [
          "先看 flatten_texts(nested)：遇到子列表就递归调用自己并 extend 展开，遇到字符串就直接 append，轻轻松松拍平三层嵌套。",
          "再看闭包工厂 make_prefixer(tag)：记住前缀 tag，返回单参转换函数，正好匹配流水线接口。",
          "最后看 transform_all(items, *steps)：外层遍历每个元素，内层依次把 *steps 里的函数套到元素上，返回全新结果列表。"
        ],
        steps: [
          "先写递归函数 flatten(nested)：建 result = []，遍历元素，若 isinstance(x, list) 则 result.extend(flatten(x))，否则 result.append(x)，最后 return result。",
          "再写闭包工厂 make_clamp(lo, hi)：内层函数 clamp(x) 返回 max(lo, min(hi, x))，外层 return clamp。",
          "接着写高阶函数 run_pipeline(values, *steps)：对 values 的每个元素依次过一遍 steps 里的所有函数，收集成新列表返回。",
          "把 raw 拍平得 flat，过滤保留 >= 0 得 valid，送进 run_pipeline(valid, make_clamp(0, 100), lambda x: round(x / 100, 2)) 得 cleaned，打印 3 行并核对输出。"
        ],
        pitfall: "写 flatten 时如果把 result.extend(flatten(x)) 错写成 result.append(flatten(x))，子列表根本没有被拍平，只是换了层壳原样套了回去！"
      },
      example: {
        code: "def flatten_texts(nested):\n"
          + "    out = []\n"
          + "    for item in nested:\n"
          + "        if isinstance(item, list):\n"
          + "            out.extend(flatten_texts(item))\n"
          + "        else:\n"
          + "            out.append(item)\n"
          + "    return out\n\n"
          + "def make_prefixer(tag):\n"
          + "    def add_tag(text):\n"
          + "        return f\"[{tag}] {text}\"\n"
          + "    return add_tag\n\n"
          + "def transform_all(items, *steps):\n"
          + "    result = []\n"
          + "    for v in items:\n"
          + "        for fn in steps:\n"
          + "            v = fn(v)\n"
          + "        result.append(v)\n"
          + "    return result\n\n"
          + "raw = [\"  py \", [\"  go\", [\"rust  \"]]]\n"
          + "flat = flatten_texts(raw)\n"
          + "done = transform_all(flat, str.strip, str.upper, make_prefixer(\"LANG\"))\n"
          + "print(\"flat:\", flat)\n"
          + "print(\"done:\", done)",
        output: "flat: ['  py ', '  go', 'rust  ']\ndone: ['[LANG] PY', '[LANG] GO', '[LANG] RUST']",
        explain: "第 1–8 行用递归扁平化函数把任意深度的嵌套文本列表拍平成一维列表。\n"
          + "第 10–13 行用闭包工厂生成带固定前缀的转换器。\n"
          + "第 15–21 行的高阶函数 transform_all 用 *steps 接收任意个单值函数，把内置方法 str.strip、str.upper 和闭包 make_prefixer('LANG') 无缝串联成一条声明式清洗管道。"
      },
      pitfalls: [
        "扁平化递归里误用 append 而不是 extend：out.append(flatten(item)) 会保留嵌套结构，必须用 extend 把子列表元素逐个摊进 out。",
        "直接原地修改传入列表 values：破坏了管道纯函数原则，应构建新列表返回，保证上游数据完整可追溯。",
        "用 type(x) == list 代替 isinstance(x, list)：Python 推荐用 isinstance 做类型检查，既规范又兼容子类。",
        "在 make_clamp 里把 min 和 max 写反：写成 min(lo, max(hi, x)) 会把所有值都错卡在区间外，记住先跟上限取 min，再跟下限取 max：max(lo, min(hi, x))。",
        "往 run_pipeline 传闭包工厂本身而不是调用结果：传 make_clamp 而不是 make_clamp(0, 100) 会因参数数量不匹配立刻报 TypeError。"
      ],
      takeaways: [
        "递归配合 isinstance(x, list) 与 extend() 是扁平化任意深度嵌套列表的经典解法",
        "闭包工厂可把配置参数冻结起来，批量产出接口统一的单值转换函数",
        "高阶函数 + *steps 能把多个纯函数自由串接成易读、易扩展的数据处理管道",
        "保持每个步骤函数无副作用、不改输入，是大型 Python 项目易维护的核心习惯"
      ],
      questions: [
        {
          q: "在递归扁平化函数 flatten(nested) 中，遇到子列表 item 时必须写 out.extend(flatten(item))，如果错写成 out.append(flatten(item)) 会怎样？",
          options: [
            "效果完全一样，都能拍成一维列表",
            "会报 TypeError",
            "子列表并没有被展开，结果仍然保持原来的多层嵌套结构",
            "会触发无限递归 RecursionError"
          ],
          answer: 2,
          explain: "flatten(item) 返回一个一维子列表；extend() 会把这个子列表里的元素逐个摊开放入 out，从而消除嵌套；而 append() 会把整个子列表当作单个元素塞进 out，嵌套层级原封不动！它既不会报错也不会无限递归，故 A、B、D 均错。"
        },
        {
          q: "想把数值 x 裁剪到区间 [0, 100] 内（小于 0 取 0，大于 100 取 100），下面哪条表达式正确？",
          options: [
            "min(0, max(100, x))",
            "max(0, min(100, x))",
            "min(0, min(100, x))",
            "max(0, max(100, x))"
          ],
          answer: 1,
          explain: "代入极端值检验最可靠：当 x = 150 时，min(100, 150) = 100，max(0, 100) = 100；当 x = -5 时，min(100, -5) = -5，max(0, -5) = 0；当 x = 42 时得 42，完全正确！A 无论 x 是多少都永远返回 0；C 最多返回 0；D 至少返回 100。"
        },
        {
          q: "把清洗步骤拆成 make_clamp(0, 100) 和 lambda x: round(x / 100, 2) 再传给 run_pipeline，相比全部硬编码进一个大函数，最大的工程收益是什么？",
          options: [
            "代码一定比单循环快 100 倍",
            "每个步骤都是接口统一的纯函数，可单独测试、复用，且增删或调整步骤顺序只需改管道参数",
            "可以完全避免使用任何内存",
            "不再需要写 return 语句"
          ],
          answer: 1,
          explain: "可组合管道的核心价值是模块化与可维护性：每个小步骤职责单一、无副作用、接口一致，便于单元测试与按需拼装。A 错，函数调用甚至会带来极小开销，优势在于架构清晰；C 和 D 明显不成立。"
        }
      ],
      passRatio: 0.8,
      mission: "综合运用递归、闭包工厂、*args 与高阶函数，打造一套可组合的传感器数据清洗管道：\n"
        + "1) 实现递归函数 flatten(nested)：用 isinstance(x, list) 判断嵌套，在函数体内部递归调用 flatten，把任意深度嵌套列表拍平成新的一维列表并返回；\n"
        + "2) 实现闭包工厂 make_clamp(lo, hi)：返回内层函数，把数值 x 裁剪到 [lo, hi] 区间内（低于 lo 取 lo，高于 hi 取 hi）；\n"
        + "3) 实现高阶函数 run_pipeline(values, *steps)：接收数值列表和任意个单值转换函数 *steps，对每个元素依次执行全部步骤，返回全新列表；\n"
        + "4) 对嵌套原始读数 raw = [12, [-5, 48], [105, [30, 82]], 60] 执行清洗：\n"
        + "   - flat = flatten(raw)\n"
        + "   - 过滤掉负数（保留 >= 0）得到 valid\n"
        + "   - cleaned = run_pipeline(valid, make_clamp(0, 100), lambda x: round(x / 100, 2))\n"
        + "5) 按以下 3 行格式打印：\n"
        + "flat: [12, -5, 48, 105, 30, 82, 60]\n"
        + "valid: [12, 48, 105, 30, 82, 60]\n"
        + "cleaned: [0.12, 0.48, 1.0, 0.3, 0.82, 0.6]",
      starter: "# 1. 实现递归扁平化函数 flatten(nested)\n\n"
        + "# 2. 实现闭包工厂 make_clamp(lo, hi)\n\n"
        + "# 3. 实现高阶流水线函数 run_pipeline(values, *steps)\n\n"
        + "raw = [12, [-5, 48], [105, [30, 82]], 60]\n"
        + "# 4. 依次完成拍平、过滤非负数、运行管道并按格式打印 3 行\n",
      hint: "flatten 里若 isinstance(item, list) 就 out.extend(flatten(item))；make_clamp 里内层函数写 return max(lo, min(hi, x))；valid 可以用 [x for x in flat if x >= 0]；最后调用 run_pipeline(valid, make_clamp(0, 100), lambda x: round(x / 100, 2))。",
      check: {
        require: {
          def: true,
          funcs: ["flatten", "make_clamp", "run_pipeline"],
          recursion: ["flatten"],
          lambda: true,
          return: true,
          for: true
        },
        calls: ["isinstance", "flatten", "make_clamp", "run_pipeline", "print"],
        patterns: [
          ["def\\s+run_pipeline\\s*\\([^)]*\\*[A-Za-z_]\\w*", "run_pipeline 需要用 *steps 接收任意数量的处理函数。"],
          ["^[ \\t]+def\\s+[A-Za-z_]\\w*\\s*\\(", "make_clamp 内部需要定义并返回嵌套函数构成闭包。"]
        ],
        minLines: 16,
        message: "需要实现真递归 flatten、闭包工厂 make_clamp、高阶流水线 run_pipeline(*steps)，并结合 lambda 完成清洗输出。",
        ok: "模块 3 实战完美通关！你已经能用函数式与闭包思想搭建可组合的数据管道。"
      },
      expectedOutput: "flat: [12, -5, 48, 105, 30, 82, 60]\nvalid: [12, 48, 105, 30, 82, 60]\ncleaned: [0.12, 0.48, 1.0, 0.3, 0.82, 0.6]",
      solution: "def flatten(nested):\n"
        + "    out = []\n"
        + "    for item in nested:\n"
        + "        if isinstance(item, list):\n"
        + "            out.extend(flatten(item))\n"
        + "        else:\n"
        + "            out.append(item)\n"
        + "    return out\n\n"
        + "def make_clamp(lo, hi):\n"
        + "    def clamp(x):\n"
        + "        return max(lo, min(hi, x))\n"
        + "    return clamp\n\n"
        + "def run_pipeline(values, *steps):\n"
        + "    result = []\n"
        + "    for v in values:\n"
        + "        for fn in steps:\n"
        + "            v = fn(v)\n"
        + "        result.append(v)\n"
        + "    return result\n\n"
        + "raw = [12, [-5, 48], [105, [30, 82]], 60]\n"
        + "flat = flatten(raw)\n"
        + "valid = [x for x in flat if x >= 0]\n"
        + "cleaned = run_pipeline(valid, make_clamp(0, 100), lambda x: round(x / 100, 2))\n\n"
        + "print(\"flat:\", flat)\n"
        + "print(\"valid:\", valid)\n"
        + "print(\"cleaned:\", cleaned)",
      mastery: [
        "能独立编写处理任意深度嵌套列表的递归扁平化函数",
        "能结合闭包工厂、*args 与高阶函数构建可自由拼装的数据处理管道",
        "养成编写纯函数与统一接口的良好工程习惯"
      ]
    }
  ]
});
