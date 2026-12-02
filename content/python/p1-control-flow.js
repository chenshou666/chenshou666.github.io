/* ============================================================================
 * HT Lab · Python 3 课程 · 模块 1 · 流程控制
 * 关卡 id：9–16（全部内置零基础四栏拆解；每关示例与标准答案均在 Python 3.10+ 实跑验证）
 * ==========================================================================*/
window.PYTHON_MODULES = window.PYTHON_MODULES || [];
window.PYTHON_MODULES.push({
  id: "p1",
  name: "模块 1 · 流程控制",
  levels: [
    {
      id: 9,
      title: "条件分支：if / elif / else 与缩进规则",
      minutes: 15,
      gist: "用 if / elif / else 让程序根据条件走不同分支，吃透 Python 独有的冒号与 4 空格缩进语法，学会优雅的链式比较。",
      lesson: "在 C 或 Java 里，代码块靠花括号 { } 圈起来；Python 则把「排版即结构」做到极致：用**英文冒号 : 加上统一向右缩进 4 个空格**来划定哪几行属于某个分支。一旦下一行退回到外层缩进，这个代码块就自动结束了。\n"
        + "缩进在 Python 里不是可有可无的美化，而是==硬性语法规则==。同一个代码块里的每一行左边空格数必须完全一致，并且!!绝对不要混用 Tab 键和空格键!!，否则解释器会直接抛出 IndentationError 或 TabError（PEP 8 统一规定每层缩进用 4 个空格）。\n"
        + "多路条件判断的结构是 if → 零个或多个 elif（注意 Python 简写成 elif，不是 else if）→ 可选的兜底 else。Python 会**从上到下依次判断条件，一旦遇到第一条为真的分支，就执行它的代码块并直接跳过后面所有 elif 与 else**。因此写区间判断时，务必先过滤非法输入或按清晰的边界顺序排列。\n"
        + "表达数值落在某个区间时，Python 原生支持接近数学书写的「链式比较」：例如 0 <= score <= 100 等价于 0 <= score and score <= 100，既少敲一遍变量名，读起来又一目了然，而且中间变量只求值一次。\n"
        + "注意：条件头部末尾别漏掉英文冒号 :，也不要把比较相等误写成单个赋值等号 =；另外如果写了多条并列的独立 if，它们会**逐一检查互不排斥**，而 if / elif / else 则是**多选一互斥分支**。",
      beginner: {
        idea: "把 if / elif / else 想成一路往下走的岔路口：每个路口牌后面必须带冒号 :，拐进去要做的事统一向右缩进 4 格，只走第一个命中的路口。",
        read: [
          "第 1 行读入整数 score。",
          "第 3 行用链式比较 not (0 <= score <= 100) 先拦住越界分数，紧跟冒号 :，第 4 行缩进 4 格给 level 赋值。",
          "第 5–11 行依次用 elif 和 else 划分 A、B、C、D 档；当 score 是 86 时，前两条为假，第 7 行 score >= 80 命中，后面的 elif 和 else 全部跳过。",
          "第 13 行退回顶格（0 缩进），表示条件结构结束，无论走哪条分支最终都会执行打印。"
        ],
        steps: [
          "框架已经帮你读好了整数 age 和小数 bmi。",
          "先写第一组 if / elif / else 判断 ticket：用链式比较 not (0 <= age <= 120)、0 <= age <= 12、13 <= age <= 59 和 else 分别赋值为 Invalid、Child、Adult、Senior。",
          "再写第二组 if / elif / else 判断 status：按 bmi < 18.5、18.5 <= bmi < 24.0、24.0 <= bmi < 28.0 和 else 分别赋值为 Underweight、Normal、Overweight、Obese。",
          "退回顶格用两次 print() 按格式输出 ticket 和 status。"
        ],
        pitfall: "最常踩的两个坑：忘记在 if / elif / else 末尾写英文冒号 :，以及把 elif 错写成 C 风格的 else if。"
      },
      example: {
        code: "score = int(input())\n\n"
          + "if not (0 <= score <= 100):\n"
          + "    level = \"Invalid\"\n"
          + "elif score >= 90:\n"
          + "    level = \"A\"\n"
          + "elif score >= 80:\n"
          + "    level = \"B\"\n"
          + "elif score >= 60:\n"
          + "    level = \"C\"\n"
          + "else:\n"
          + "    level = \"D\"\n\n"
          + "print(f\"score={score} -> {level}\")",
        input: "86",
        output: "score=86 -> B",
        explain: "输入 86 后，程序从上往下逐条检查条件：not (0 <= 86 <= 100) 为 False，86 >= 90 为 False，86 >= 80 为 True——于是执行 level = \"B\" 并立刻跳出整个 if / elif / else 结构，不会再检查后面的 >= 60。最后顶格的 print() 输出结果。"
      },
      pitfalls: [
        "漏写英文冒号 :：if x > 0 后面忘加冒号会直接报 SyntaxError: expected ':'。",
        "写成 else if：Python 的关键词是 elif，写 else if 会语法报错。",
        "混用 Tab 和空格缩进：肉眼看起来对齐了，Python 3 会严格报 TabError，编辑器请开启「Tab 转 4 空格」。",
        "把互斥多选一错写成多个独立 if：比如先写 if score >= 60: level = 'C'，下面又写 if score >= 80: level = 'B'，不仅多做无用判断，顺序一反还会把高档位覆盖成低档位。",
        "把条件判断的区间顺序排倒：如果把 elif score >= 60 写在 elif score >= 90 前面，95 分也会先命中 >= 60 而永远到不了 A 档。"
      ],
      takeaways: [
        "Python 用英文冒号 : 和统一 4 空格缩进划分代码块，不用花括号",
        "if / elif / else 从上到下只执行第一条条件为真的分支",
        "链式比较如 0 <= score <= 100 既简洁又贴近数学直觉",
        "切忌混用 Tab 与空格，也不要把 elif 写成 else if"
      ],
      questions: [
        {
          q: "给定 `score = 95`，执行下面代码后 `grade` 的值是什么？\n`if score >= 60:`\n`    grade = \"C\"`\n`elif score >= 90:`\n`    grade = \"A\"`\n`else:`\n`    grade = \"D\"`",
          options: [
            "\"A\"",
            "\"C\"",
            "\"D\"",
            "抛出 SyntaxError"
          ],
          answer: 1,
          explain: "if / elif / else 从上到下只执行第一条为真的分支。95 >= 60 已经为 True，所以立刻进入第一个分支把 grade 设为 \"C\" 并跳过后面的 elif score >= 90。写阶梯分数档位必须把更严格的条件（>= 90）放前面。"
        },
        {
          q: "关于 Python 的链式比较 `10 <= x < 20`，正确的说法是？",
          options: [
            "语法错误，必须拆成 and",
            "先算出 10 <= x 得 True/False，再把布尔值和 20 比较",
            "等价于 10 <= x and x < 20，且 x 只求值一次",
            "只对整数生效，不能用于浮点数"
          ],
          answer: 2,
          explain: "Python 原生支持链式比较，10 <= x < 20 的语义就是 10 <= x and x < 20，并且中间表达式 x 只计算一次，对 int、float、str 等可比较类型都通用。B 是 C 语言里 10 <= x < 20 踩坑的机制，Python 专门修复了这一痛点。"
        },
        {
          q: "在 Python 代码中，什么情况会直接触发 `IndentationError`？",
          options: [
            "在两段逻辑之间多空了两个空行",
            "if 语句冒号后的下一行没有向右缩进，或同级语句缩进空格数不一致",
            "没有在文件开头写 import 语句",
            "在 if 条件两侧加了圆括号"
          ],
          answer: 1,
          explain: "Python 依赖缩进识别代码块边界，冒号后缺缩进、莫名多缩进、或同一块内缩进不对齐都会触发 IndentationError。A 空行数量不影响语法；C import 按需使用；D if 条件加括号合法（虽非必需）。"
        }
      ],
      passRatio: 0.8,
      mission: "写一个年龄票价与 BMI 状态判别程序，从标准输入读取两行（无参 input()）：\n"
        + "- 第 1 行：整数年龄 age\n"
        + "- 第 2 行：小数体质指数 bmi\n"
        + "要求使用 if / elif / else 以及 Python 链式比较完成两次分级：\n"
        + "1) ticket 规则：不在 0 <= age <= 120 为 \"Invalid\"；0 <= age <= 12 为 \"Child\"；13 <= age <= 59 为 \"Adult\"；其余为 \"Senior\"。\n"
        + "2) status 规则：bmi < 18.5 为 \"Underweight\"；18.5 <= bmi < 24.0 为 \"Normal\"；24.0 <= bmi < 28.0 为 \"Overweight\"；其余为 \"Obese\"。\n"
        + "按顺序输出两行：\n"
        + "ticket: Adult\n"
        + "status: Normal",
      input: "28\n21.6",
      starter: "age = int(input())\n"
        + "bmi = float(input())\n\n"
        + "# 1. 用 if / elif / else 与链式比较（如 0 <= age <= 12）判断 ticket\n"
        + "# 2. 用 if / elif / else 与链式比较（如 18.5 <= bmi < 24.0）判断 status\n"
        + "# 3. 输出 ticket: ... 和 status: ... 两行\n",
      hint: "第一组可写 if not (0 <= age <= 120): ... elif 0 <= age <= 12: ... elif 13 <= age <= 59: ... else: ...；第二组同样按区间从低到高写，注意每个分支体缩进 4 个空格。",
      check: {
        calls: ["input", "int", "float", "print"],
        require: { if: true, elif: true, else: true },
        patterns: [
          ["<=\\s*[A-Za-z_]\\w*\\s*<=|<=\\s*[A-Za-z_]\\w*\\s*<|<\\s*[A-Za-z_]\\w*\\s*<=", "请使用 Python 链式比较写法（例如 0 <= age <= 12 或 18.5 <= bmi < 24.0）。"]
        ],
        minLines: 10,
        message: "需要完整使用 if / elif / else 和链式比较，读取 age 与 bmi 并输出两行判断结果。",
        ok: "条件分支、缩进结构与链式比较都写得非常规范！"
      },
      expectedOutput: "ticket: Adult\nstatus: Normal",
      solution: "age = int(input())\n"
        + "bmi = float(input())\n\n"
        + "if not (0 <= age <= 120):\n"
        + "    ticket = \"Invalid\"\n"
        + "elif 0 <= age <= 12:\n"
        + "    ticket = \"Child\"\n"
        + "elif 13 <= age <= 59:\n"
        + "    ticket = \"Adult\"\n"
        + "else:\n"
        + "    ticket = \"Senior\"\n\n"
        + "if bmi < 18.5:\n"
        + "    status = \"Underweight\"\n"
        + "elif 18.5 <= bmi < 24.0:\n"
        + "    status = \"Normal\"\n"
        + "elif 24.0 <= bmi < 28.0:\n"
        + "    status = \"Overweight\"\n"
        + "else:\n"
        + "    status = \"Obese\"\n\n"
        + "print(f\"ticket: {ticket}\")\n"
        + "print(f\"status: {status}\")",
      mastery: [
        "能写出冒号齐全、4 空格缩进严谨的 if / elif / else 分支结构",
        "能合理安排分支顺序并用链式比较优雅表达数值区间",
        "能一眼区分多路互斥分支（if/elif）与多条独立判断（多个 if）"
      ]
    },
    {
      id: 10,
      title: "条件表达式与结构模式匹配 match / case",
      minutes: 16,
      gist: "用单行条件表达式精简二选一赋值，并用 Python 3.10+ 引入的 match / case 优雅分发多值与结构化命令。",
      lesson: "当逻辑只是简单的「满足条件就选 A，否则选 B」给变量赋值时，写四行 if / else 会显得略长。Python 提供了读起来像英语句子的==条件表达式==（俗称三元表达式）：`value = A if condition else B`。它同样支持短路——先算中间的 condition，为真只算 A，为假只算 B。不过要克制使用：一旦需要多层嵌套三元表达式，代码立刻变得晦涩难读，这时请果断改回标准 if / elif / else。\n"
        + "从 Python 3.10 起，语言新增了强大的「结构模式匹配」match / case。它绝不只是 C 语言 switch 的翻版，不仅能按固定值分发，还能做到：\n"
        + "第一，**多值或匹配**：用竖线 | 把多个候选合并到同一分支，如 case 200 | 201:；\n"
        + "第二，**序列拆包匹配**：直接按列表形状匹配并顺手把参数绑定到变量，如 case [\"add\", a, b]: 既检查了列表长度为 3 且首项是 \"add\"，又同时拿到了 a 和 b；\n"
        + "第三，**通配符兜底**：case _:（单个下划线）匹配任何剩余情况，相当于默认分支。\n"
        + "和 C 的 switch 最大的区别是：**Python 的 match / case 命中一条分支执行完后自动退出，不需要写 break，永远不会发生贯穿（fall-through）**。\n"
        + "注意：match / case 需要 Python 3.10 及以上版本运行；另外通配符 case _: !!必须写在所有 case 的最后!!，因为它是「无条件兜底」，放在前面会让后面的分支永远无法到达（甚至直接报 SyntaxError）。",
      beginner: {
        idea: "简单的二选一赋值用「结果A if 条件 else 结果B」一行搞定；复杂的命令分发交给 match / case，它能一边核对格式一边把参数直接拆出来。",
        read: [
          "第 1 行把输入 \"add 12 8\" 拆成列表 [\"add\", \"12\", \"8\"]。",
          "第 3–11 行用 match parts 依次比对列表的形状：命中 case [\"add\", a, b]: 时，自动把 \"12\" 赋给 a、\"8\" 赋给 b，算出 20 后直接结束整个 match，不需要写 break。",
          "第 13 行是一条条件表达式：result >= 0 为真就选 \"non-negative\"，否则选 \"negative\"。"
        ],
        steps: [
          "框架已经读取了整数 code 和拆分后的命令列表 cmd。",
          "第 1 步用一行条件表达式算出 state：200 <= code < 300 为 \"OK\"，否则 \"ERR\"。",
          "第 2 步写 match code，用 | 组合 200 | 201、400 | 404、500 | 503 和通配符 case _: 得出 category。",
          "第 3 步写 match cmd，分别匹配 [\"move\", steps]、[\"stop\"]、[\"help\"] 和 case _: 得出 action，最后打印三行。"
        ],
        pitfall: "最常踩的两个坑：把三元表达式错写成 C 风格的 cond ? A : B（Python 不支持问号冒号），以及在 case [\"move\", steps] 里忘了 steps 还是字符串，直接拿它乘以 2 会把 \"5\" 变成 \"55\" 而不是 10！"
      },
      example: {
        code: "parts = input().split()\n\n"
          + "match parts:\n"
          + "    case [\"add\", a, b]:\n"
          + "        result = int(a) + int(b)\n"
          + "    case [\"sub\", a, b]:\n"
          + "        result = int(a) - int(b)\n"
          + "    case [\"neg\", a]:\n"
          + "        result = -int(a)\n"
          + "    case _:\n"
          + "        result = 0\n\n"
          + "sign = \"non-negative\" if result >= 0 else \"negative\"\n"
          + "print(f\"result={result} ({sign})\")",
        input: "add 12 8",
        output: "result=20 (non-negative)",
        explain: "输入 \"add 12 8\" 经 .split() 变成三元素列表 [\"add\", \"12\", \"8\"]。match 按顺序比对，立刻命中第一条模式 [\"add\", a, b]，同时绑定 a = \"12\"、b = \"8\"，转为整数相加得 20。"
          + "随后第 13 行的条件表达式根据 result >= 0 选出 \"non-negative\"，最后拼成一行整洁的输出。"
      },
      pitfalls: [
        "在 Python 里写 C 风格三元运算 cond ? a : b：Python 不支持 ? :，必须写成 a if cond else b。",
        "条件表达式里漏写 else：写成 x = 1 if ok 会直接报 SyntaxError，条件表达式必须同时给出真值分支和假值分支。",
        "在 match 序列拆包后忘了转换数字类型：input().split() 拆出的每个元素都是 str，case [\"move\", steps] 拿到的 steps 仍是字符串，做数值乘法前必须写 int(steps)。",
        "把通配符 case _: 写在中间：Python 规定通配符分支只能放在最后一个 case，否则直接报 SyntaxError。",
        "在 case 里写变量名以为在比对常量：单独写 case status:（没有点号）在模式匹配里是「捕获变量」，会像 _ 一样匹配任何值！要匹配字面量或带点号的枚举属性（如 Color.RED）。"
      ],
      takeaways: [
        "条件表达式写成 value = A if cond else B，适合简短清晰的二选一赋值",
        "Python 3.10+ 的 match / case 支持多值或匹配（|）与序列结构拆包（[\"move\", steps]）",
        "match 命中分支后自动退出，无需 break，绝不贯穿",
        "兜底分支用 case _:，必须放在整个 match 的末尾"
      ],
      questions: [
        {
          q: "表达式 `\"even\" if 9 % 2 == 0 else \"odd\"` 的求值结果是？",
          options: [
            "\"even\"",
            "\"odd\"",
            "True",
            "语法错误，条件必须写在最前面"
          ],
          answer: 1,
          explain: "Python 条件表达式的语法是「真值结果 if 条件 else 假值结果」。9 % 2 == 0 为 False，因此返回 else 右侧的 \"odd\"。D 误以为必须按 C 语言把条件写最前。"
        },
        {
          q: "在 Python 3.10+ 的 `match / case` 语句中，如果某个 `case` 分支末尾没有写 `break`，会发生什么？",
          options: [
            "会像 C 的 switch 一样继续贯穿执行下一个 case",
            "会抛出 SyntaxError，强制要求写 break",
            "执行完当前匹配的 case 后自动结束整个 match，不会贯穿",
            "会重新回到 match 开头陷入死循环"
          ],
          answer: 2,
          explain: "Python 设计 match / case 时彻底消除了 C 语言 switch 的贯穿陷阱：一旦某条 case 匹配并执行完毕，整个 match 结构就立即结束，根本不需要也不应该加 break（在非循环内的 match 里写 break 反而会报语法错）。"
        },
        {
          q: "当 `cmd = [\"move\", \"5\"]` 时，命中 `case [\"move\", steps]:` 后，`steps * 2` 的结果是？",
          options: [
            "10",
            "\"55\"",
            "\"10\"",
            "抛出 TypeError"
          ],
          answer: 1,
          explain: "模式匹配只负责按结构提取元素，不会自动改类型。cmd 里的 \"5\" 是字符串，所以绑定给 steps 的仍是 \"5\"；字符串乘以整数 2 是重复拼接，结果是 \"55\"！要想得到 10 必须写成 int(steps) * 2。"
        }
      ],
      passRatio: 0.8,
      mission: "编写一个状态码与命令分发器，从标准输入读取两行（无参 input()）：\n"
        + "- 第 1 行：HTTP 状态码整数 code（例如 404）\n"
        + "- 第 2 行：命令文本，经 .split() 拆成列表 cmd（例如 move 5）\n"
        + "请依次完成三件事：\n"
        + "1) 用单行条件表达式（... if ... else ...）计算 state：200 <= code < 300 时为 \"OK\"，否则为 \"ERR\"。\n"
        + "2) 用 match code / case 分类得到 category：200 | 201 -> \"Success\"，400 | 404 -> \"ClientError\"，500 | 503 -> \"ServerError\"，_ -> \"Other\"。\n"
        + "3) 用 match cmd / case 做序列模式匹配得到 action：[\"move\", steps] -> f\"walk {int(steps) * 2}m\"，[\"stop\"] -> \"halted\"，[\"help\"] -> \"usage\"，_ -> \"unknown\"。\n"
        + "按顺序输出三行：\n"
        + "state: ERR\n"
        + "category: ClientError\n"
        + "action: walk 10m",
      input: "404\nmove 5",
      starter: "code = int(input())\n"
        + "cmd = input().split()\n\n"
        + "# 1. 用条件表达式（A if cond else B）得到 state\n"
        + "# 2. 用 match code / case ...（含 case _:）得到 category\n"
        + "# 3. 用 match cmd / case ... 序列拆包得到 action\n"
        + "# 4. 用 f-string 输出 state / category / action 三行\n",
      hint: "条件表达式写成 state = \"OK\" if 200 <= code < 300 else \"ERR\"；匹配 move 命令时写成 case [\"move\", steps]: 并记得对 steps 调用 int(steps) 再乘以 2。",
      check: {
        calls: ["input", "int", ".split", "print"],
        require: { match: true, fstring: true },
        patterns: [
          ["=[^\\n]+\\bif\\b[^\\n]+\\belse\\b", "请使用单行条件表达式（A if cond else B）给变量赋值。"],
          ["\\bcase\\s+_\\s*:", "请在 match 语句中使用兜底通配符 case _: 。"]
        ],
        minLines: 14,
        message: "需要同时用到单行条件表达式、match / case（含兜底 case _:）和 f-string，按格式输出三行。",
        ok: "三元条件表达式和 Python 3.10+ 结构模式匹配都用得非常地道！"
      },
      expectedOutput: "state: ERR\ncategory: ClientError\naction: walk 10m",
      solution: "code = int(input())\n"
        + "cmd = input().split()\n\n"
        + "state = \"OK\" if 200 <= code < 300 else \"ERR\"\n\n"
        + "match code:\n"
        + "    case 200 | 201:\n"
        + "        category = \"Success\"\n"
        + "    case 400 | 404:\n"
        + "        category = \"ClientError\"\n"
        + "    case 500 | 503:\n"
        + "        category = \"ServerError\"\n"
        + "    case _:\n"
        + "        category = \"Other\"\n\n"
        + "match cmd:\n"
        + "    case [\"move\", steps]:\n"
        + "        action = f\"walk {int(steps) * 2}m\"\n"
        + "    case [\"stop\"]:\n"
        + "        action = \"halted\"\n"
        + "    case [\"help\"]:\n"
        + "        action = \"usage\"\n"
        + "    case _:\n"
        + "        action = \"unknown\"\n\n"
        + "print(f\"state: {state}\")\n"
        + "print(f\"category: {category}\")\n"
        + "print(f\"action: {action}\")",
      mastery: [
        "能用简洁的 A if cond else B 替代简单的四行二选一赋值",
        "能使用 match / case 完成多值或匹配（|）、列表拆包匹配与通配符兜底",
        "知道 match 不会贯穿、且序列模式拆出的文本参数仍需按需转类型"
      ]
    },
    {
      id: 11,
      title: "for 循环与 range()",
      minutes: 15,
      gist: "掌握 Python 直接遍历元素的 for 哲学与 range() 三种形态，轻松完成步长遍历、倒序计数、累加与累乘。",
      lesson: "和 C 语言手动写 i = 0; i < n; i++ 不同，Python 的 for 循环天生是==按元素直接遍历==：写 for ch in \"Python\": 会依次把每个字符交给 ch，写 for x in [10, 20, 30]: 会依次取出每个元素，既干净又彻底告别下标越界。\n"
        + "当需要按数字序列循环指定次数时，请出最佳拍档 range()。它有三种常见调用形式，全部严格遵守**左闭右开（包含起点，不包含终点）**原则：\n"
        + "1) range(n)：生成 0 到 n - 1，总共 n 个整数，最常用于重复执行 n 次；\n"
        + "2) range(start, stop)：从 start 递增到 stop - 1；\n"
        + "3) range(start, stop, step)：每次增加步长 step。把 step 设为负数就能轻松**倒序遍历**，例如 range(5, 0, -1) 会依次产出 5, 4, 3, 2, 1。\n"
        + "循环累加和累乘有一个百试百灵的「三步曲」：先在**循环外面**初始化结果变量（求和初始化为 0，求积初始化为 1，收集列表初始化为 []）→ 在**循环里面**用 +=、*= 或 .append() 不断更新 → **循环结束后**再打印最终汇总结果。\n"
        + "值得一提的是，range() 是「惰性序列」，哪怕写 range(1_000_000) 也只占极少固定内存，每轮循环按需算出下一个数。\n"
        + "注意：range(1, 10) 只到 9 不含 10；倒序时同样不含终点，!!range(5, 1, -1) 只会到 2 就停下来!!，想包含 1 必须把终点多往外推一格写成 range(5, 0, -1)。",
      beginner: {
        idea: "把 for 想成「逐个点名」：给它一个字符串或列表就按个点名，给它 range(起, 止, 步长) 就按报数规则依次点名，记住报数永远「含头不含尾」。",
        read: [
          "第 1–4 行先在循环外准备累加器 total = 0，再用 range(1, 6) 依次取出 1、2、3、4、5 加进 total，循环结束后打印 15。",
          "第 6–9 行用步长 2 的 range(2, 11, 2) 直接跳着取出 2 到 10 的偶数并装进列表 evens。",
          "第 11–14 行用负步长 range(5, 0, -1) 倒序收集 5 到 1，注意终点写的是 0 而不是 1。"
        ],
        steps: [
          "任务 1：初始化 odd_sum = 0，用 for n in range(1, 101, 2): 累加所有奇数。",
          "任务 2：初始化空列表 desc = []，用 for n in range(10, 0, -2): 依次 .append(n)。",
          "任务 3：初始化 fact = 1（千万别初始化成 0！），用 for n in range(1, 7): 累乘 fact *= n。",
          "任务 4：直接 for ch in \"python310\": 配合 ch.isdigit() 统计数字字符个数，最后按顺序输出 4 行。"
        ],
        pitfall: "最常踩的两个坑：算阶乘累乘时把初始值错设为 0（任何数乘 0 永远是 0！），以及倒序写成 range(10, 2, -2) 结果漏掉了最后的 2。"
      },
      example: {
        code: "total = 0\n"
          + "for n in range(1, 6):\n"
          + "    total += n\n"
          + "print(\"sum_1_to_5:\", total)\n\n"
          + "evens = []\n"
          + "for n in range(2, 11, 2):\n"
          + "    evens.append(n)\n"
          + "print(\"evens:\", evens)\n\n"
          + "countdown = []\n"
          + "for n in range(5, 0, -1):\n"
          + "    countdown.append(n)\n"
          + "print(\"countdown:\", countdown)",
        output: "sum_1_to_5: 15\nevens: [2, 4, 6, 8, 10]\ncountdown: [5, 4, 3, 2, 1]",
        explain: "三段小循环分别演练了 range() 的默认步长、正步长和负步长三种形态。留意每段的初始化（total = 0、evens = []、countdown = []）都写在 for 外面，print() 则退回顶格写在循环结束之后，确保只输出最终汇总结果而不是每轮都刷屏。"
      },
      pitfalls: [
        "忘了 range 左闭右开：想累加 1 到 100 却写成 range(1, 100)，结果少加了 100。",
        "倒序循环忘了把步长设成负数：写 range(10, 0) 默认步长是 +1，起点已经大于终点，循环一次都不会执行（空序列）！",
        "累乘器的初始值错写成 0：求阶乘或连乘时初始值必须是 1，设为 0 会让结果永远锁死在 0。",
        "把初始化语句错写进循环体里面：把 total = 0 缩进放进 for 内部，会导致每轮都把之前的累加结果清零。",
        "给 range 传浮点数步长：range(0, 1, 0.2) 会直接抛出 TypeError，range 只接受整数参数。"
      ],
      takeaways: [
        "Python 的 for 直接遍历字符串、列表、range 等任意可迭代对象",
        "range(start, stop, step) 左闭右开，只接受整数，负步长用于倒序",
        "累加器初值设 0、累乘器初值设 1、收集列表初值设 []，都要放在循环外面",
        "range() 是惰性对象，大范围遍历也几乎不消耗额外内存"
      ],
      questions: [
        {
          q: "`list(range(5, 1, -2))` 的结果是什么？",
          options: [
            "[5, 3, 1]",
            "[5, 3]",
            "[5, 4, 3, 2]",
            "[]"
          ],
          answer: 1,
          explain: "起点是 5，步长 -2，依次生成 5、3；下一个数是 1，但终点 stop = 1 不被包含（左闭右开），所以停在 3，结果是 [5, 3]。想包含 1 必须把终点设成 0（range(5, 0, -2)）。"
        },
        {
          q: "执行 `for i in range(5, 0): print(i)` 会输出几行？",
          options: [
            "5 行（5 到 1）",
            "6 行（5 到 0）",
            "0 行（什么都不输出）",
            "抛出 ValueError"
          ],
          answer: 2,
          explain: "省略第三个参数时默认步长是 +1。起点 5 已经大于等于终点 0，正向走一步也走不了，因此 range(5, 0) 是空序列，循环体一次都不会执行，也不会报错。倒序必须显式写步长 -1。"
        },
        {
          q: "为了用 for 循环计算 1 到 6 的连乘积（6 的阶乘），循环前应该把 `fact` 初始化为多少？",
          options: [
            "0",
            "1",
            "6",
            "None"
          ],
          answer: 1,
          explain: "乘法单位元是 1，初始化 fact = 1 后依次乘 1、2、3、4、5、6 得到 720。初始化为 0 会让所有乘积都归零；初始化为 6 会多乘一次 6；None 参与乘法会触发 TypeError。"
        }
      ],
      passRatio: 0.8,
      mission: "编写程序使用 for 循环和 range() 完成以下四项任务，并按顺序输出 4 行：\n"
        + "1) 用 for 和 range(1, 101, 2) 计算 1 到 100（含）之间所有奇数的和 odd_sum，输出：odd_sum: 2500\n"
        + "2) 用 for 和负步长 range(10, 0, -2) 收集倒序偶数到列表 desc，输出：desc: [10, 8, 6, 4, 2]\n"
        + "3) 用 for 和 range(1, 7) 计算 6 的阶乘 fact，输出：fact_6: 720\n"
        + "4) 直接用 for ch in \"python310\": 统计数字字符个数 digits（可用 ch.isdigit()），输出：digits: 3",
      starter: "# 1. 用 for + range(1, 101, 2) 累加 1..100 的奇数和 odd_sum\n"
        + "# 2. 用 for + range(10, 0, -2) 构建倒序偶数列表 desc\n"
        + "# 3. 用 for + range(1, 7) 累乘计算 6 的阶乘 fact\n"
        + "# 4. 直接遍历 \"python310\" 统计数字字符个数 digits，并按顺序输出 4 行\n",
      hint: "四段循环各自独立：odd_sum 从 0 起加，desc 从 [] 起 .append()，fact 从 1 起 *= n，digits 用 if ch.isdigit(): digits += 1。检查倒序终点是 0 而不是 2。",
      check: {
        calls: ["range", "print"],
        callCounts: [["range", 3, 6], ["print", 4, 6]],
        require: { for: true, list: true },
        patterns: [
          ["range\\s*\\([^)]*-\\s*2", "倒序偶数列表请使用负步长 range(10, 0, -2)。"]
        ],
        minLines: 14,
        message: "需要用到 3 次 range()（含负步长 -2）、列表收集和直接字符串遍历，并按格式输出 4 行。",
        ok: "正序步长、倒序 range、累乘和字符遍历全部精准达成！"
      },
      expectedOutput: "odd_sum: 2500\ndesc: [10, 8, 6, 4, 2]\nfact_6: 720\ndigits: 3",
      solution: "odd_sum = 0\n"
        + "for n in range(1, 101, 2):\n"
        + "    odd_sum += n\n\n"
        + "desc = []\n"
        + "for n in range(10, 0, -2):\n"
        + "    desc.append(n)\n\n"
        + "fact = 1\n"
        + "for n in range(1, 7):\n"
        + "    fact *= n\n\n"
        + "digits = 0\n"
        + "for ch in \"python310\":\n"
        + "    if ch.isdigit():\n"
        + "        digits += 1\n\n"
        + "print(\"odd_sum:\", odd_sum)\n"
        + "print(\"desc:\", desc)\n"
        + "print(\"fact_6:\", fact)\n"
        + "print(\"digits:\", digits)",
      mastery: [
        "能根据需求正确选择 range 的一参、两参、三参及负步长写法",
        "能规范编写累加、累乘和列表收集的「初始化 → 更新 → 汇总」结构",
        "会直接用 for 遍历字符串或列表元素，避免不必要的下标操作"
      ]
    },
    {
      id: 12,
      title: "while 循环与哨兵退出",
      minutes: 15,
      gist: "当迭代次数事先未知时用 while 驱动循环，掌握「哨兵值退出」输入模式与防死循环三要素。",
      lesson: "当你提前知道要遍历哪个列表或跑固定次数时，首选 for 循环；但现实中很多任务事先**不知道会重复多少次**——例如一直读取用户输入直到出现结束信号，或者把一个数反复除以 2 直到小于某个阈值。这时就该请出「条件循环」while。\n"
        + "while 条件: 的执行节奏很直白：每轮开始先检查条件，只要为真就执行一遍缩进块，执行完再回到顶部重查条件，直到条件变成假才退出。\n"
        + "写对 while 循环、彻底远离死循环，必须牢记==防死循环三要素==：\n"
        + "1) **循环前有初值**：条件里涉及的变量在进入 while 之前必须先赋值；\n"
        + "2) **循环体里有推进**：每轮循环都要让状态切实朝着「使条件变假」的方向前进（比如读取下一条输入、让数字不断缩小、让计数器递增）；\n"
        + "3) **终止条件可达**：确保推进步长不会完美「跨过」停止条件（例如想用 x != 0 停止，初值是奇数却每次减 2，就会从 1 跳到 -1 永远停不下来！）。\n"
        + "处理不定长输入流时，最经典的是「哨兵值（sentinel）」模式：双方约定一个不可能作为正常数据的结束标记（如 0、-1 或 \"quit\"），一读到它就立刻停止，且**绝不把哨兵值计入有效统计**。经典写法是在循环外「先预读第一个值」，进入 while 处理完后，在循环体末尾「再读下一个值」。\n"
        + "注意：如果在终端运行时不小心写出死循环导致程序停不下来，按快捷键 Ctrl + C 可以立刻强制终止脚本，然后回来检查循环变量是否在每一条分支里都有更新！",
      beginner: {
        idea: "把 while 想成「只要没看见结束旗子就继续干活」：先在循环前拿第一份活，干完一份在循环末尾拿下一份，看见哨兵旗子（如 -1）立刻收工。",
        read: [
          "第 1–3 行初始化计数器与累加器，并「预读」第一个整数 num。",
          "第 5 行检查 num != 0：只要不是哨兵 0 就把 num 累加进去、count 加 1。",
          "关键在第 8 行：循环体末尾再次调用 int(input()) 读入下一个数字，推动循环向前走，直到读到 0 让条件变假退出。"
        ],
        steps: [
          "任务 1：初始化 count = 0、total = 0、best = None，预读 num = int(input())。",
          "写 while num != -1:，循环内累计 total 和 count，若 best is None or num > best 则更新 best，末尾再读下一行 num = int(input())。",
          "任务 2：令 val = total、steps = 0，写 while val >= 10:，每轮执行 val //= 2 和 steps += 1。",
          "用三次 f-string 输出 count、total 与 max、halves 与 final。"
        ],
        pitfall: "最常踩的两个坑：忘了在 while 末尾再读一次 input() 造成死循环，以及把结束哨兵 -1 也误算进 count、total 或最大值里。"
      },
      example: {
        code: "total = 0\n"
          + "count = 0\n"
          + "num = int(input())\n\n"
          + "while num != 0:\n"
          + "    total += num\n"
          + "    count += 1\n"
          + "    num = int(input())\n\n"
          + "print(f\"count={count} total={total}\")",
        input: "12\n8\n15\n0",
        output: "count=3 total=35",
        explain: "程序采用经典的「预读 + 尾读」哨兵模式：先读入 12 进入循环累加，再依次读入 8 和 15 累加，最后读入 0 回到 while 头部时 0 != 0 为 False，循环立即结束。哨兵 0 既没有被加进 total，也没有让 count 多加 1，最终准确输出 3 个数、总和 35。"
      },
      pitfalls: [
        "忘了更新循环变量导致死循环：在 while body 末尾忘了写 num = int(input()) 或 val //= 2，条件永远为真，程序卡死直到按 Ctrl + C。",
        "把哨兵值计入统计：先累加再判断是不是 -1，会导致有效个数多 1、总和少 1，务必在统计之前拦截哨兵。",
        "用 != 判断可能导致跨过终点：如果 x = 5 且写 while x != 0: x -= 2，x 会变成 3、1、-1、-3 永远不等于 0；范围收敛应优先用 > 或 >=。",
        "把最大值初值硬设为 0：如果输入全是负数，初始 best = 0 会错误地把 0 当成最大值！初始化为 best = None 再写 if best is None or num > best: 对正负数都绝对正确。",
        "用真除法 / 替代整除 // 做整数折半：92 / 2 变成浮点 46.0，若目标需要整数折半收敛请使用 //= 2。"
      ],
      takeaways: [
        "循环次数未知、依赖状态变化或停止信号时使用 while 循环",
        "防死循环三要素：循环前有初值、循环内有推进、终止条件可达",
        "哨兵退出常用「循环前预读 + 循环末续读」，且绝不把哨兵计入有效统计",
        "求动态最大值时初值设为 None，对正负数全兼容"
      ],
      questions: [
        {
          q: "执行下面代码会发生什么？\n`x = 5`\n`while x != 0:`\n`    x -= 2`",
          options: [
            "循环执行 2 次后正常结束",
            "循环执行 3 次后正常结束",
            "变成死循环，x 会依次经过 3、1、-1、-3 永远不会等于 0",
            "触发 ValueError"
          ],
          answer: 2,
          explain: "x 是奇数 5，每次减 2 只能经过奇数 3、1、-1、-3……完美跨过了 0，导致 x != 0 永远为 True，陷入死循环。改成 while x > 0: 就能安全停止。"
        },
        {
          q: "用哨兵值 `-1` 结束读取一组整数并统计平均值时，下面哪条原则最重要？",
          options: [
            "把 -1 也加进总和，最后再手动加 1 抵消",
            "必须先判断读取到的值不是哨兵 -1，再纳入个数和总和统计",
            "哨兵值只能是字符串，不能是数字",
            "每次读入前必须重新把 total 设为 0"
          ],
          answer: 1,
          explain: "哨兵值只是「停止信号」，不属于真实业务数据，必须在进入累加或计数前判断拦截。A 既脏又容易忘；C 哨兵可以是约定好的任意不在有效范围内的值；D 把 total 清零会丢掉前面所有输入。"
        },
        {
          q: "初始值 `val = 92`，执行 `while val >= 10: val //= 2` 结束后，`val` 的值和循环次数分别是？",
          options: [
            "val = 5，循环 4 次",
            "val = 11，循环 3 次",
            "val = 2，循环 5 次",
            "val = 5.75，循环 4 次"
          ],
          answer: 0,
          explain: "第 1 次 92 // 2 = 46（>=10）；第 2 次 46 // 2 = 23（>=10）；第 3 次 23 // 2 = 11（>=10）；第 4 次 11 // 2 = 5（<10，退出）。共循环 4 次，最终 val = 5。D 误把 // 当成了真除法 /。"
        }
      ],
      passRatio: 0.8,
      mission: "编写程序使用两个 while 循环解决两个未知次数的迭代任务：\n"
        + "1) 哨兵输入统计：不断用无参 input() 读取整数，遇到哨兵值 -1 立即停止（不要把 -1 算进去），统计有效数字的个数 count、总和 total 与最大值 best。\n"
        + "2) 递推折半收敛：令 val = total，用 while val >= 10: 反复执行整除折半 val //= 2，记录折半次数 steps。\n"
        + "按顺序输出三行：\n"
        + "count: 4\n"
        + "total: 92 max: 35\n"
        + "halves: 4 final: 5",
      input: "18\n35\n14\n25\n-1",
      starter: "# 任务 1：用 while 读取整数直到遇到哨兵 -1（不计入 -1），统计 count, total, best\n\n"
        + "# 任务 2：令 val = total，用 while val >= 10: 反复 val //= 2 并统计次数 steps\n\n"
        + "# 按格式输出三行结果\n",
      hint: "第一个循环采用预读 num = int(input()) + while num != -1: + 末尾续读 num = int(input())；best 初始设为 None，每轮用 if best is None or num > best: best = num 更新。",
      check: {
        calls: ["input", "int", "print"],
        require: { while: true, fstring: true },
        patterns: [
          ["while[\\s\\S]*while", "本题需要两个 while 循环，分别负责哨兵读取与折半收敛。"],
          ["//", "折半收敛请使用整除 // 或 //= 。"]
        ],
        minLines: 14,
        message: "需要写出两个 while 循环（哨兵读取 + 整除折半），并用 f-string 按格式输出三行。",
        ok: "哨兵退出和递推收敛两个 while 循环都写得干净稳健！"
      },
      expectedOutput: "count: 4\ntotal: 92 max: 35\nhalves: 4 final: 5",
      solution: "count = 0\n"
        + "total = 0\n"
        + "best = None\n\n"
        + "num = int(input())\n"
        + "while num != -1:\n"
        + "    total += num\n"
        + "    count += 1\n"
        + "    if best is None or num > best:\n"
        + "        best = num\n"
        + "    num = int(input())\n\n"
        + "val = total\n"
        + "steps = 0\n"
        + "while val >= 10:\n"
        + "    val //= 2\n"
        + "    steps += 1\n\n"
        + "print(f\"count: {count}\")\n"
        + "print(f\"total: {total} max: {best}\")\n"
        + "print(f\"halves: {steps} final: {val}\")",
      mastery: [
        "能判断何时该用 while 而非 for，并自觉核对防死循环三要素",
        "能熟练写出不污染统计数据的「哨兵退出」循环结构",
        "会用 None 初始化最值变量并用整除完成递推收敛"
      ]
    },
    {
      id: 13,
      title: "break、continue 与循环的 else 子句",
      minutes: 15,
      gist: "用 break 和 continue 精细控制循环节奏，并掌握 Python 独有的 for / while ... else 搜索利器。",
      lesson: "循环开始跑起来以后，我们常常需要在半路微调流程，Python 为此准备了两条跳转语句：\n"
        + "第一，break：**立刻终止当前所在的这一层循环**，直接跳出循环体执行后面的代码。比如在列表里找目标元素，找到后立刻 break 就能省掉后面无意义的扫描。\n"
        + "第二，continue：**跳过本轮循环体里剩下的语句**，立刻开启下一轮判断与迭代。它非常适合把「跳过无效数据」写在循环最开头，避免把主逻辑包进一层又一层的 if 缩进里。\n"
        + "Python 还有一项非常独特且优雅的语法：==循环可以带 else 子句==（for ... else: 和 while ... else:）。很多初学者第一次见到它容易猜错触发时机——记住一个口诀，把循环后面的 else 在心里读成**「nobreak（从未中断）」**就一秒通透：\n"
        + "当循环**自然跑完、全程没有被 break 打断**时，就会执行 else 里的代码块；只要循环中途执行过一次 break，else 块就**绝对不会执行**。\n"
        + "这使得「查找是否命中」或「验证是否存在反例（如素数判定）」写起来极其清爽：在循环里一旦发现目标或因子就立刻处理并 break，如果从头查到尾都没触发 break，就在 else 里直接宣布「未找到 / 确认是素数」，完全省去额外声明 found = False 标志变量。\n"
        + "注意：在 while 循环里写 continue 时，!!千万别把更新循环变量的那行代码放在 continue 后面!!，否则变量停止更新就会瞬间变成死循环！",
      beginner: {
        idea: "break 是「直接提前下班」，continue 是「跳过这一单去做下一单」，循环末尾的 else 则是「如果整趟班次一次都没提前下班，就执行收尾动作」。",
        read: [
          "第 1–7 行用 continue 过滤掉所有 <= 0 的元素，只把正数加进 pos_sum。",
          "第 9–16 行在列表里依次查找 11 和 9：找 11 时命中并触发 break，所以跳过 else；找 9 时遍历完整张表都没触发 break，于是执行 else 打印 missing 9。",
          "留意 else 和内层 for 左边严格对齐——它配对的是 for 而不是 if！"
        ],
        steps: [
          "第一段遍历 records：先 if x <= 0: continue 过滤非正数，再 if x >= 25: break 熔断退出，其余才计入 valid_count 和 valid_sum。",
          "第二段外层遍历 (29, 35)，内层用 for d in range(2, n): 试除。",
          "如果 n % d == 0，打印 composite (by {d}) 并立刻 break；与内层 for 对齐写 else:，在未触发 break 时打印 prime。"
        ],
        pitfall: "最常踩的两个坑：把循环的 else 缩进错了位置误和 if 对齐（结果每试除一次不整除就打印一遍 prime！），以及把熔断判断 >= 25 错写在累加之后导致把 25 也算了进去。"
      },
      example: {
        code: "nums = [4, -2, 7, 0, 11, 15]\n"
          + "pos_sum = 0\n"
          + "for x in nums:\n"
          + "    if x <= 0:\n"
          + "        continue\n"
          + "    pos_sum += x\n"
          + "print(\"pos_sum:\", pos_sum)\n\n"
          + "for target in (11, 9):\n"
          + "    for x in nums:\n"
          + "        if x == target:\n"
          + "            print(f\"found {target}\")\n"
          + "            break\n"
          + "    else:\n"
          + "        print(f\"missing {target}\")",
        output: "pos_sum: 37\nfound 11\nmissing 9",
        explain: "第一段用 continue 跳过了 -2 和 0，只累加了 4 + 7 + 11 + 15 = 37。"
          + "第二段清晰对比了 for ... else 的两种走向：搜索 11 时在内层循环命中并执行 break，因此与内层 for 对齐的 else 不会运行；搜索 9 时跑完整个 nums 都没遇到 break，于是自然进入 else 打印 missing 9。"
      },
      pitfalls: [
        "把 for ... else 的 else 缩进对齐到了内部的 if：那样就变成了普通 if / else，每一轮不满足都会执行，彻底破坏了「全部查完无反例」的逻辑。",
        "以为循环次数为 0（空序列）时不会执行 else：其实空序列同样「没有触发过 break」，所以 for x in []: ... else: 的 else 会照常执行！",
        "以为 break 能一次跳出所有嵌套循环：break 永远只跳出**离它最近的那一层循环**，外层循环仍会继续走下一轮。",
        "在 while 中使用 continue 跳过了变量递增语句：例如 i = 0; while i < 5: if i == 2: continue; i += 1 会永远卡死在 i == 2。",
        "在过滤和熔断共存时放错顺序：应该先用 continue / break 拦截特殊元素，再做累加和计数。"
      ],
      takeaways: [
        "break 立即结束当前这一层循环，continue 跳过本轮剩余代码进入下一轮",
        "for / while 的 else 子句在「循环未触发 break」时执行（记作 nobreak）",
        "写 for ... else 时务必让 else 与对应的 for 左对齐，而不是与内部的 if 对齐",
        "在 while 循环里用 continue 前，确保循环状态更新不会被跳过"
      ],
      questions: [
        {
          q: "执行下面代码会输出什么？\n`for x in [1, 3, 5]:`\n`    if x % 2 == 0:`\n`        print(\"hit\")`\n`        break`\n`else:`\n`    print(\"all odd\")`",
          options: [
            "hit",
            "all odd",
            "hit 和 all odd 都会输出",
            "什么都不输出"
          ],
          answer: 1,
          explain: "列表中 1、3、5 全是奇数，if x % 2 == 0 从未成立，因此从未触发 break；循环自然结束后就会执行与 for 对齐的 else 分支，输出 all odd。"
        },
        {
          q: "如果把 `for` 遍历对象换成空列表 `[]`，带 `else:` 的 `for x in []: ... else: print(\"done\")` 会怎样？",
          options: [
            "输出 done，因为循环期间从未触发过 break",
            "什么都不输出，因为循环体一次都没进",
            "抛出 IndexError",
            "抛出 SyntaxError"
          ],
          answer: 0,
          explain: "循环的 else 规则严格等价于「没有因 break 中断」：遍历空列表虽然 0 轮，但也确实没有执行 break，因此 else 会正常执行并输出 done。"
        },
        {
          q: "在双层嵌套循环中，如果内层循环执行了 `break`，会发生什么？",
          options: [
            "同时跳出内层和外层循环",
            "只跳出内层循环，外层循环继续执行下一轮",
            "跳过内层当前这一轮，继续内层下一轮",
            "直接结束整个 Python 程序"
          ],
          answer: 1,
          explain: "break 永远只终止包含它的最内层循环，不会影响外层循环继续推进。C 描述的是 continue 的行为；D 是 sys.exit() 的行为。"
        }
      ],
      passRatio: 0.8,
      mission: "给定列表 records = [12, -5, 0, 18, 7, 25, -3, 30]，编写程序完成两项任务并按顺序输出 3 行：\n"
        + "1) 遍历 records：遇到 <= 0 的无效数用 continue 跳过；遇到 >= 25 的熔断值立刻 break 退出；累计在此之前所有有效正数的个数 valid_count 与总和 valid_sum，输出：valid_count: 3 valid_sum: 37\n"
        + "2) 用 for ... else 检查 targets = (29, 35) 中的每个数 n 是否为素数：内层用 for d in range(2, n): 试除，若 n % d == 0 则输出 f\"{n}: composite (by {d})\" 并 break；若整个内层循环未触发 break，则在与内层 for 对齐的 else: 中输出 f\"{n}: prime\"。\n"
        + "精确输出三行：\n"
        + "valid_count: 3 valid_sum: 37\n"
        + "29: prime\n"
        + "35: composite (by 5)",
      starter: "records = [12, -5, 0, 18, 7, 25, -3, 30]\n\n"
        + "# 1. 遍历 records：<= 0 用 continue 跳过，>= 25 用 break 停止，累计 valid_count 和 valid_sum\n\n"
        + "# 2. 遍历 (29, 35)，用内层 for d in range(2, n) 搭配 break 与 else 判断素数\n",
      hint: "第一段里 12、18、7 累计完后遇到 25 立刻 break，所以 30 不会被算进去（总和 12 + 18 + 7 = 37）。第二段切记 else: 缩进 4 格与内层 for d 对齐，不要缩进 8 格对齐 if。",
      check: {
        calls: ["range", "print"],
        require: { for: true, if: true, else: true, break: true, continue: true, fstring: true },
        minLines: 14,
        message: "需要完整使用 for、if、continue、break、for ... else 和 f-string，按格式输出三行。",
        ok: "continue 过滤、break 熔断与 for ... else 素数检测全部运用自如！"
      },
      expectedOutput: "valid_count: 3 valid_sum: 37\n29: prime\n35: composite (by 5)",
      solution: "records = [12, -5, 0, 18, 7, 25, -3, 30]\n"
        + "valid_count = 0\n"
        + "valid_sum = 0\n\n"
        + "for x in records:\n"
        + "    if x <= 0:\n"
        + "        continue\n"
        + "    if x >= 25:\n"
        + "        break\n"
        + "    valid_count += 1\n"
        + "    valid_sum += x\n\n"
        + "print(f\"valid_count: {valid_count} valid_sum: {valid_sum}\")\n\n"
        + "for n in (29, 35):\n"
        + "    for d in range(2, n):\n"
        + "        if n % d == 0:\n"
        + "            print(f\"{n}: composite (by {d})\")\n"
        + "            break\n"
        + "    else:\n"
        + "        print(f\"{n}: prime\")",
      mastery: [
        "能用 continue 在循环头部过滤无效数据，保持代码扁平易读",
        "能用 break 在命中目标或触发熔断阈值时果断退出当前循环",
        "能熟练编写对齐准确的 for ... else 结构处理查找与素数检验"
      ]
    },
    {
      id: 14,
      title: "enumerate() 与 zip()：地道的 Pythonic 遍历",
      minutes: 15,
      gist: "告别生硬的 range(len(xs)) 下标套路，学会用 enumerate() 同时获取序号与元素，用 zip() 并行遍历多条序列。",
      lesson: "刚从 C 或 Java 转学 Python 时，很多人会本能地写出 `for i in range(len(names)): print(i, names[i])`。它虽然能运行，但既啰嗦又满眼方括号下标，显得不够「Pythonic（地道 Python 风格）」。\n"
        + "当你既想要元素本身、又想要它的编号时，请使用内置函数==enumerate()==：`for idx, name in enumerate(names, start=1):`。它会按顺序把 `(编号, 元素)` 打包递给你，配合解包赋值一次拿齐；更贴心的是关键字参数 start=1 可以直接从 1 开始编号，彻底告别满屏的 i + 1。\n"
        + "当你需要**同时并行遍历两条或多条对应的序列**（例如商品名列表、单价列表和销量列表）时，请使用内置函数==zip()==：`for name, price, qty in zip(items, prices, sold):`。它像拉链一样把每条序列同一位置的元素配成一组。\n"
        + "更妙的是，enumerate() 和 zip() 可以优雅嵌套组合：`for idx, (name, score) in enumerate(zip(names, scores), start=1):`。注意内层 (name, score) 的圆括号**不能省**——因为 enumerate() 吐出的是二元组 `(序号, zip出来的那一组)`，加括号才能一次把两层嵌套解包干净。\n"
        + "关于不等长序列：zip() 默认以**最短的那条序列为准自动截断**，多余元素会被忽略；在 Python 3.10+ 中，如果你希望序列长度必须严格一致、不等长就立即报错提醒，可以传参数 zip(a, b, strict=True)。\n"
        + "记住：以后只要发现自己正准备敲 range(len(...))，先停一秒想想——换用 enumerate() 或 zip() 往往更短、更清晰、也更不容易出错！",
      beginner: {
        idea: "enumerate() 是「自带叫号器的遍历」，zip() 是「把多条列表对齐拉上的拉链」，两者套一起就能同时拿到序号和每条列表对应的元素。",
        read: [
          "第 4 行把 zip(names, scores) 放进 enumerate(..., start=1) 里，外层拿序号 idx，内层带括号的 (name, score) 同步拆出姓名和分数。",
          "第 7–12 行演示不等长序列的 zip()：short 只有 2 个元素、long_seq 有 4 个元素，zip() 自动在 2 对之后停下，得到 [11, 22]。"
        ],
        steps: [
          "框架已经给了 items、prices、sold 三条等长列表。",
          "在循环外初始化 total_rev = 0.0、top_item = \"\"、top_rev = -1.0。",
          "写 for idx, (name, price, qty) in enumerate(zip(items, prices, sold), start=1):，循环内算出 rev = price * qty，更新总销售额与最高销售额记录，并用 f-string 按格式打印每行。",
          "循环结束后再打印最后一行汇总 top 与 total。"
        ],
        pitfall: "最常踩的两个坑：把 enumerate(zip(...)) 的解包写成 for idx, name, price, qty in ...（忘了给内层三个变量加圆括号，会立刻报 ValueError），以及忘了 start=1 导致编号从 0 开始。"
      },
      example: {
        code: "names = [\"Alice\", \"Bob\", \"Cara\"]\n"
          + "scores = [92, 85, 96]\n\n"
          + "for idx, (name, score) in enumerate(zip(names, scores), start=1):\n"
          + "    print(f\"#{idx} {name}: {score}\")\n\n"
          + "short = [1, 2]\n"
          + "long_seq = [10, 20, 30, 40]\n"
          + "pairs = []\n"
          + "for a, b in zip(short, long_seq):\n"
          + "    pairs.append(a + b)\n"
          + "print(\"pair_sums:\", pairs)",
        output: "#1 Alice: 92\n#2 Bob: 85\n#3 Cara: 96\npair_sums: [11, 22]",
        explain: "第一段把 zip() 放进 enumerate(..., start=1)，一行循环头同时完成了编号生成和双序列对齐解包，读起来极其干净。"
          + "第二段展示了 zip() 在序列长度不同时的默认行为：到达最短序列末尾就自动停止，不会像手工下标那样抛出 IndexError。"
      },
      pitfalls: [
        "嵌套解包漏掉括号：写 for idx, name, price in enumerate(zip(names, prices)) 会报 ValueError: not enough values to unpack，必须写成 for idx, (name, price) in ...。",
        "仍然惯性写 range(len(items))：不仅代码长、可读性差，多条列表不等长时还容易触发 IndexError。",
        "以为 enumerate(xs, start=1) 会跳过第一个元素：start=1 只改变「起始编号」为 1，依然是从列表的第一个元素（下标 0）开始遍历，一个元素都不会漏！",
        "没留意 zip() 静默截断数据：如果两条业务列表理应等长却不小心漏了一项，默认 zip() 不会报警，关键业务请加上 Python 3.10+ 的 strict=True。",
        "对已经耗尽的 zip/enumerate 迭代器重复遍历：它们是惰性迭代器，遍历一遍就空了，需要重复用请转成 list(...) 或重新调用。"
      ],
      takeaways: [
        "需要索引与元素时优先用 enumerate(seq, start=...)，避免 range(len(seq))",
        "并行遍历多条序列用 zip(a, b, ...)，可与 enumerate 嵌套配合括号解包",
        "enumerate 的 start=1 只改变起始序号，不会跳过原序列开头元素",
        "zip 默认按最短序列截断；Python 3.10+ 可用 strict=True 强制等长校验"
      ],
      questions: [
        {
          q: "执行 `list(enumerate([\"a\", \"b\", \"c\"], start=1))` 会得到什么？",
          options: [
            "[(1, \"b\"), (2, \"c\")]",
            "[(1, \"a\"), (2, \"b\"), (3, \"c\")]",
            "[(0, \"a\"), (1, \"b\"), (2, \"c\")]",
            "[(\"a\", 1), (\"b\", 2), (\"c\", 3)]"
          ],
          answer: 1,
          explain: "start=1 只决定编号从 1 开始计数，不会跳过列表里下标 0 的 \"a\"，而且 enumerate 产出的是 (序号, 元素) 的二元组，因此结果是 [(1, \"a\"), (2, \"b\"), (3, \"c\")]。A 误以为会跳过首元素；C 忽略了 start=1；D 把序号和元素顺序搞反了。"
        },
        {
          q: "给定 `a = [1, 2, 3]` 和 `b = [10, 20]`，关于 `zip(a, b)` 与 `zip(a, b, strict=True)` 的说法正确的是？",
          options: [
            "两者都会补 None 产出 3 对",
            "前者产出 2 对 [(1, 10), (2, 20)]，后者在遍历发现长度不等时抛出 ValueError",
            "前者抛出 IndexError，后者正常产出 2 对",
            "两者都只产出 2 对，不会报错"
          ],
          answer: 1,
          explain: "默认 zip(a, b) 按较短序列截断，产出 (1, 10) 和 (2, 20)；Python 3.10+ 新增的 strict=True 在检测到某条序列提前耗尽而另一条还有剩余时会立即抛出 ValueError，避免静默丢数据。"
        },
        {
          q: "同时用 `enumerate` 和 `zip` 遍历 `names` 与 `scores` 时，哪种循环头写法是正确的？",
          options: [
            "for i, name, score in enumerate(zip(names, scores)):",
            "for i, (name, score) in enumerate(zip(names, scores)):",
            "for (i, name), score in enumerate(zip(names, scores)):",
            "for i, name, score in zip(enumerate(names), scores):"
          ],
          answer: 1,
          explain: "zip(names, scores) 产出 (name, score)，外层再包一层 enumerate 后产出 (i, (name, score))，所以左侧解包模式必须严格匹配成 i, (name, score)。A 左侧是 3 元组而右侧只有 2 项会报 ValueError；C 括号位置配错；D 同样没给 (i, name) 加括号。"
        }
      ],
      passRatio: 0.8,
      mission: "给定三条对应列表：items = [\"Pen\", \"Book\", \"Lamp\", \"Cup\"]、prices = [3.5, 24.0, 45.0, 12.0]、sold = [10, 4, 2, 5]。\n"
        + "请编写地道的 Pythonic 遍历代码（禁止使用 range(len(...))）：\n"
        + "1) 用 enumerate(zip(items, prices, sold), start=1) 同时拿到从 1 开始的序号与每件商品的名称、单价、销量。\n"
        + "2) 计算每件商品销售额 rev = price * qty，按格式 f\"{idx}. {name:<5} rev={rev:>6.2f}\" 逐行打印。\n"
        + "3) 同步统计总销售额 total_rev，并找出销售额最高的商品 top_item 与金额 top_rev，最后输出第 5 行：\n"
        + "1. Pen   rev= 35.00\n"
        + "2. Book  rev= 96.00\n"
        + "3. Lamp  rev= 90.00\n"
        + "4. Cup   rev= 60.00\n"
        + "top: Book (96.00) | total: 281.00",
      starter: "items = [\"Pen\", \"Book\", \"Lamp\", \"Cup\"]\n"
        + "prices = [3.5, 24.0, 45.0, 12.0]\n"
        + "sold = [10, 4, 2, 5]\n\n"
        + "# 请使用 enumerate(zip(items, prices, sold), start=1) 遍历（禁用 range(len(...))）\n"
        + "# 计算每项销售额 rev，按格式打印 4 行并统计最高销售额商品与总销售额\n",
      hint: "循环头写成 for idx, (name, price, qty) in enumerate(zip(items, prices, sold), start=1):；注意括号包住 (name, price, qty)，每行格式化为 print(f\"{idx}. {name:<5} rev={rev:>6.2f}\")。",
      check: {
        calls: ["enumerate", "zip", "print"],
        forbidPattern: [
          ["\\brange\\s*\\(\\s*len\\s*\\(", "本关请改用 enumerate() 和 zip()，不要使用 range(len(...))。"]
        ],
        require: { for: true, fstring: true },
        minLines: 10,
        message: "需要同时使用 enumerate()、zip() 和 f-string（禁止 range(len(...))），按要求输出 5 行。",
        ok: "完全告别了下标套路，enumerate + zip 的嵌套解包非常 Pythonic！"
      },
      expectedOutput: "1. Pen   rev= 35.00\n2. Book  rev= 96.00\n3. Lamp  rev= 90.00\n4. Cup   rev= 60.00\ntop: Book (96.00) | total: 281.00",
      solution: "items = [\"Pen\", \"Book\", \"Lamp\", \"Cup\"]\n"
        + "prices = [3.5, 24.0, 45.0, 12.0]\n"
        + "sold = [10, 4, 2, 5]\n\n"
        + "total_rev = 0.0\n"
        + "top_item = \"\"\n"
        + "top_rev = -1.0\n\n"
        + "for idx, (name, price, qty) in enumerate(zip(items, prices, sold), start=1):\n"
        + "    rev = price * qty\n"
        + "    total_rev += rev\n"
        + "    if rev > top_rev:\n"
        + "        top_rev = rev\n"
        + "        top_item = name\n"
        + "    print(f\"{idx}. {name:<5} rev={rev:>6.2f}\")\n\n"
        + "print(f\"top: {top_item} ({top_rev:.2f}) | total: {total_rev:.2f}\")",
      mastery: [
        "能用 enumerate(seq, start=1) 优雅获取序号与值，摆脱 range(len(...))",
        "能用 zip() 并行遍历多条序列，并写出准确的嵌套括号解包",
        "理解 zip 默认短截断规则，知道 Python 3.10+ 的 strict=True 校验"
      ]
    },
    {
      id: 15,
      title: "嵌套循环与二维网格打印",
      minutes: 16,
      gist: "吃透「外层控制行、内层控制列」的嵌套循环协作节奏，灵活运用 print(..., end=...) 排出乘法表与二维网格。",
      lesson: "现实中大量问题天生是二维的——乘法口诀表、座位表、棋盘格、图像像素矩阵、以及两两配对组合。解决这类问题的核心工具就是==嵌套循环==：把一个循环放进另一个循环的缩进体里。\n"
        + "读懂和写对嵌套循环只需牢记一句口诀：**外层走一步，内层跑一圈**。通常外层循环负责「第几行（row）」，内层循环负责「这一行的第几列（col）」。如果外层跑 R 轮、内层每次跑 C 轮，最内层的语句一共会执行 R * C 次。\n"
        + "打印二维表格时，同一行的多个格子不能每打一格就换行，需要用到 print() 的关键字参数 end：内层打印每个格子时写 print(cell, end=\" \") 或 print(cell, end=\"\") 压住换行，等**内层循环整圈结束后**，再写一条与内层 for 左对齐的空 print() 换到下一行！如果不想在行尾留下多余空格，还可以用条件表达式控制最后一列不加空格（tail = \" \" if j < i else \"\"）。\n"
        + "打印三角形图案或下三角乘法表时，秘诀在于让**内层循环的上限依赖外层变量**：外层 for i in range(1, 5): 控制行号 1 到 4，内层 for j in range(1, i + 1): 让第 i 行恰好只打印 i 项。\n"
        + "注意：嵌套循环里!!内外层绝对不要共用同一个循环变量名!!（例如两层都叫 i），内层会覆盖外层的 i 导致逻辑彻底混乱；习惯上用 i / j 或语义更清晰的 r / c 分别命名行列变量。",
      beginner: {
        idea: "把嵌套循环想成老式打字机：内层循环负责在同一行从左到右一格一格打字（用 end 阻止换行），内层跑完一行，外层末尾的空 print() 负责「叮」一声回车换行。",
        read: [
          "外层 for r in range(1, 4): 依次走第 1、2、3 行。",
          "内层 for c in range(1, 4): 在当前行里依次走第 1、2、3 列，最后一列用空串 end=\"\"，其余列用空格 end=\" \"。",
          "第 5 行空 print() 缩进 4 格，处于外层循环末尾、内层循环外面——每打完一整行就换一次行。"
        ],
        steps: [
          "任务 1：外层 for i in range(1, 5):，内层 for j in range(1, i + 1):，用 tail = \" \" if j < i else \"\" 传给 print(f\"{j}x{i}={i * j}\", end=tail)，内层结束后写 print()。",
          "任务 2：外层 for r in range(3):，内层 for c in range(3):，当 (r + c) % 2 == 0 打印 \"#\" 否则 \".\"，全部用 end=\"\" 不加空格。",
          "同样在内层循环结束、与内层 for 对齐的位置写一行空 print() 换行。"
        ],
        pitfall: "最常踩的两个坑：把换行的空 print() 缩进太深写进了内层循环里（结果每个格子占一整行！），或者忘了写最后的空 print()（结果所有行挤成一条长龙）。"
      },
      example: {
        code: "# 3x3 坐标网格（使用 end 控制同行分隔，空 print() 换行）\n"
          + "for r in range(1, 4):\n"
          + "    for c in range(1, 4):\n"
          + "        sep = \" \" if c < 3 else \"\"\n"
          + "        print(f\"({r},{c})\", end=sep)\n"
          + "    print()",
        output: "(1,1) (1,2) (1,3)\n(2,1) (2,2) (2,3)\n(3,1) (3,2) (3,3)",
        explain: "外层 r 取 1 时，内层 c 依次取 1、2、3，在同一行里打印出 (1,1) (1,2) (1,3)——因为 c < 3 时结尾是空格、c 等于 3 时结尾是空字符串，所以行尾不留多余空格。内层跑完后第 6 行的空 print() 输出一个换行符，接着外层 r 进入第 2 行，如此重复三行。"
      },
      pitfalls: [
        "把换行的空 print() 放错缩进层级：缩进到内层循环里会导致每打一格就换行；退回到外层循环外面会导致所有行连成一行，正确位置是与内层 for 对齐。",
        "内外层共用循环变量名 i：内层循环会改写外层变量 i，如果内层结束后还用 i 做计算就会拿到错误值。",
        "下三角内层上限忘了 + 1：想让第 i 行输出 1 到 i，写成 range(1, i) 会少打最后一列（且第 1 行直接空白），必须写 range(1, i + 1)。",
        "忘了 print() 默认自带换行：写网格字符时不传 end=\"\"，就会把棋盘的 9 个字符竖着打印成 9 行。",
        "在嵌套循环中误算执行总次数：3 层各 1000 次的嵌套循环就会达到 10 亿次运算，写嵌套时心里要估算 R * C 的规模。"
      ],
      takeaways: [
        "嵌套循环遵循「外层走一步（行），内层跑一圈（列）」的协作节奏",
        "内层用 print(..., end=...) 抑制自动换行，内层结束后写空 print() 换行",
        "下三角图案通过让内层 range 上限依赖外层变量（如 range(1, i + 1)）实现",
        "内外层循环变量务必起不同名字（如 i / j 或 r / c），绝不重名覆盖"
      ],
      questions: [
        {
          q: "执行下面代码，屏幕上总共会打印出多少个 `*` 号？\n`for i in range(1, 5):`\n`    for j in range(1, i + 1):`\n`        print(\"*\", end=\"\")`",
          options: [
            "4 个",
            "10 个",
            "16 个",
            "20 个"
          ],
          answer: 1,
          explain: "外层 i 依次取 1、2、3、4，内层 range(1, i + 1) 分别循环 1、2、3、4 次，总共打印 1 + 2 + 3 + 4 = 10 个星号（并且因为没有写空 print()，它们会连在同一行里）。A 只算了行数；C 是 4x4 满矩形；D 多算了 i = 5。"
        },
        {
          q: "打印 3 行 4 列的网格时，负责「每打完一行就换行」的空 `print()` 应该放在哪里？",
          options: [
            "放在最内层循环体里面，紧跟在格子打印后面",
            "放在外层循环体里面、内层循环结束之后（与内层 for 左对齐）",
            "放在两层循环全部结束之后（顶格 0 缩进）",
            "放在外层循环开始之前"
          ],
          answer: 1,
          explain: "每跑完一整圈内层循环就对应网格里的一整行，因此把空 print() 放在内层 for 结束之后、且与内层 for 对齐（仍属于外层循环），就能精准做到每行末尾换一次行。A 会每个格子都换行；C 和 D 都只会换一次行，导致三行挤在一起。"
        },
        {
          q: "在 3x3 棋盘格（行列索引 r、c 从 0 到 2）中，条件 `(r + c) % 2 == 0` 打印 `#`、否则打印 `.`，第 2 行（`r = 1`）打印出的内容是？",
          options: [
            "#.#",
            ".#.",
            "###",
            "..."
          ],
          answer: 1,
          explain: "当 r = 1 时，c 依次取 0、1、2，r + c 依次为 1（奇 -> .）、2（偶 -> #）、3（奇 -> .），因此第 2 行输出 .#.。正是奇偶交替的规律造出了黑白相间的棋盘格。"
        }
      ],
      passRatio: 0.8,
      mission: "使用嵌套 for 循环与 print(..., end=...) 连续完成两个二维打印任务，共输出 7 行：\n"
        + "1) 打印 1 到 4 的下三角乘法表（4 行）：外层 i 从 1 到 4，内层 j 从 1 到 i，每项格式为 f\"{j}x{i}={i * j}\"，同行各项用单个空格分隔。\n"
        + "2) 打印 3x3 棋盘格（3 行）：外层 r 从 0 到 2，内层 c 从 0 到 2，当 (r + c) % 2 == 0 打印 \"#\"，否则打印 \".\"，同行字符紧挨无空格。\n"
        + "精确输出 7 行：\n"
        + "1x1=1\n"
        + "1x2=2 2x2=4\n"
        + "1x3=3 2x3=6 3x3=9\n"
        + "1x4=4 2x4=8 3x4=12 4x4=16\n"
        + "#.#\n"
        + ".#.\n"
        + "#.#",
      starter: "# 任务 1：嵌套 for 循环打印 1..4 下三角乘法表（使用 print(..., end=...)）\n\n"
        + "# 任务 2：嵌套 for 循环打印 3x3 棋盘格（(r + c) % 2 == 0 打印 \"#\" 否则 \".\"）\n",
      hint: "乘法表内层写 for j in range(1, i + 1):，配合 tail = \" \" if j < i else \"\" 和 print(f\"{j}x{i}={i * j}\", end=tail)；棋盘格内层用 print(ch, end=\"\")。别忘了两段的内层循环后各有一行与内层 for 对齐的空 print()。",
      check: {
        calls: ["range", ["print", "end"]],
        require: { for: true, fstring: true },
        patterns: [
          ["for[^\\n]+:[\\s\\S]*?^[ \\t]+for\\b", "需要用到嵌套 for 循环（在 for 循环体内部缩进再写一层 for）。"]
        ],
        minLines: 10,
        message: "需要写出嵌套 for 循环、使用 print(..., end=...) 和 f-string，按格式输出 7 行。",
        ok: "内外层循环协作、end 参数和换行缩进全部拿捏到位！"
      },
      expectedOutput: "1x1=1\n1x2=2 2x2=4\n1x3=3 2x3=6 3x3=9\n1x4=4 2x4=8 3x4=12 4x4=16\n#.#\n.#.\n#.#",
      solution: "for i in range(1, 5):\n"
        + "    for j in range(1, i + 1):\n"
        + "        tail = \" \" if j < i else \"\"\n"
        + "        print(f\"{j}x{i}={i * j}\", end=tail)\n"
        + "    print()\n\n"
        + "for r in range(3):\n"
        + "    for c in range(3):\n"
        + "        ch = \"#\" if (r + c) % 2 == 0 else \".\"\n"
        + "        print(ch, end=\"\")\n"
        + "    print()",
      mastery: [
        "能用外层行、内层列的嵌套循环打印矩形网格与下三角乘法表",
        "能准确放置 end=... 参数和行尾空 print()，不出错乱缩进",
        "能借助行列坐标奇偶关系生成规律化的二维字符图案"
      ]
    },
    {
      id: 16,
      title: "模块 1 实战：成绩等级统计与素数筛查器",
      minutes: 20,
      gist: "综合运用分支、哨兵 while、continue 过滤、嵌套 for、break 与 for-else 以及 enumerate，写出完整的统计与素数筛查程序。",
      lesson: "欢迎来到模块 1「流程控制」的收官实战！这关我们不再写孤立的小片段，而是把第 9 到 15 关学过的全部控制流利器编织成一个结构严谨的数据处理工具。\n"
        + "写稍长一点的综合程序时，防止逻辑打结的秘诀是**把不同职责的控制流划成独立阶段**：\n"
        + "第一阶段「哨兵采集与脏数据过滤」：用 while True: 持续读入成绩，一旦读到哨兵值 -1 立刻 break；遇到越界成绩（不在 0 <= score <= 100 范围内），先把 invalid 加 1 再用 continue 跳过。把脏数据拦在循环最前面，后面的分级统计代码就完全不用再操心边界异常！\n"
        + "第二阶段「等级分布与安全均值」：用 if / elif / else 把有效成绩分入 A/B/C/D 四个计数器并累加总分；算平均分时记得用条件表达式守住除零底线：`avg = valid_sum / valid_count if valid_count > 0 else 0.0`。\n"
        + "第三阶段「区间素数筛查与编号输出」：外层 for 枚举区间内的候选整数（小于 2 的直接 continue 跳过），内层试除只需检查到平方根：==for d in range(2, int(n ** 0.5) + 1):==——因为如果合数 n 有大于平方根的因子，必然配对一个小于等于平方根的因子！一旦整除就 break，整圈未被 break 就在与内层 for 对齐的 else: 里把 n 收进 primes 列表。最后用 enumerate(primes, start=1) 优雅拼出带序号的素数清单。\n"
        + "核心：入口处用 continue 清洗脏数据、计算均分前保护除数为 0、试除上限缩到平方根，这三处细节正是「能跑的代码」迈向「专业工程代码」的起点。",
      beginner: {
        idea: "把综合题拆成三块积木拼起来：第 1 块 while 负责读成绩过滤脏数据并统计 A/B/C/D，第 2 块嵌套 for-else 负责筛区间素数，第 3 块 enumerate + f-string 负责整齐打印 4 行报告。",
        read: [
          "前 10 行用 while 循环读分数直到 -1，把不在 0..100 的数记作 invalid_count，合法的装进 valid 列表。",
          "第 12 行用条件表达式安全算均分：就算一条有效成绩都没有，也不会触发 ZeroDivisionError。",
          "第 15–21 行用平方根优化的嵌套 for-else 筛出 2 到 14 的全部素数并打印。"
        ],
        steps: [
          "先初始化 count_a、count_b、count_c、count_d、valid_count、valid_sum、invalid 全部为 0。",
          "写 while True: 读入整数 score：若 score == -1 则 break；若 not (0 <= score <= 100) 则 invalid += 1 后 continue；否则累计有效数、总分并用 if/elif/else 更新 A/B/C/D。",
          "接着读取最后一行 low_s, high_s = input().split() 转成 low 和 high，用嵌套 for + break + else 筛出闭区间 [low, high] 的素数放进 primes（小于 2 用 continue 跳过）。",
          "用条件表达式算 avg，用 enumerate(primes, start=1) 拼出 #1:11 #2:13 ...，最后按格式输出 4 行。"
        ],
        pitfall: "最常踩的三个坑：range(low, high) 忘了 + 1 漏掉右端点 high；试除写成 range(2, int(n ** 0.5)) 忘了 + 1 导致完全平方数（如 9、25）被误判成素数；以及把 else: 对齐到了内层 if。"
      },
      example: {
        code: "valid = []\n"
          + "invalid_count = 0\n\n"
          + "raw = int(input())\n"
          + "while raw != -1:\n"
          + "    if not (0 <= raw <= 100):\n"
          + "        invalid_count += 1\n"
          + "    else:\n"
          + "        valid.append(raw)\n"
          + "    raw = int(input())\n\n"
          + "avg = sum(valid) / len(valid) if valid else 0.0\n"
          + "print(f\"valid={len(valid)} invalid={invalid_count} avg={avg:.2f}\")\n\n"
          + "primes = []\n"
          + "for n in range(2, 15):\n"
          + "    for d in range(2, int(n ** 0.5) + 1):\n"
          + "        if n % d == 0:\n"
          + "            break\n"
          + "    else:\n"
          + "        primes.append(n)\n"
          + "print(\"primes_under_15:\", primes)",
        input: "95\n-5\n72\n108\n84\n-1",
        output: "valid=3 invalid=2 avg=83.67\nprimes_under_15: [2, 3, 5, 7, 11, 13]",
        explain: "上半段读取到 95、-5、72、108、84 后遇到哨兵 -1 退出，其中 -5 和 108 被判为无效，合法的 3 个数均值 83.67。"
          + "下半段演示平方根试除法：以 n = 9 为例，int(9 ** 0.5) + 1 是 4，range(2, 4) 会试除 2 和 3，在 d = 3 时整除触发 break；而 n = 13 试除 2 和 3 都不整除，自然触发 else 被加入 primes。"
      },
      pitfalls: [
        "平方根试除上限漏掉 + 1：写成 range(2, int(n ** 0.5)) 时，n = 25 的上限是 5（不含 5），只试除到 4 就会把 25 误判成素数！必须加 1 写成 int(n ** 0.5) + 1。",
        "没过滤小于 2 的数：若区间包含 0 或 1，不写 if n < 2: continue 会让内层 range(2, 2) 为空直接触发 else，把 0 和 1 误当成素数！",
        "闭区间 [low, high] 忘写 high + 1：range(low, high) 不包含 high，万一 high 本身是素数就会漏掉。",
        "有效条数为 0 时直接写 valid_sum / valid_count：若测试输入全是无效成绩，程序会立刻 ZeroDivisionError 崩溃，加上三元防护更稳健。",
        "while True 里忘了先判断哨兵再判断范围：-1 也满足 not (0 <= score <= 100)，如果把范围检查写在 == -1 前面，哨兵会被当成无效成绩并 continue 跳过，程序会继续读 input() 报错！"
      ],
      takeaways: [
        "多阶段程序按「清洗采集 → 分类统计 → 算法筛查 → 格式化汇总」分层最清晰",
        "while True 中必须先拦截哨兵 break，再拦截越界数据 continue",
        "素数试除只需到 int(n ** 0.5) + 1，且务必排除 n < 2",
        "用条件表达式防止空样本除零，用 enumerate(primes, start=1) 编号展示结果"
      ],
      questions: [
        {
          q: "在 `while True:` 读取成绩（哨兵为 `-1`，有效范围为 `0..100`）的循环里，两条判断应该按什么顺序写？",
          options: [
            "顺序无所谓，先判范围还是先判 -1 结果完全一样",
            "必须先判 score == -1 并 break，再判 not (0 <= score <= 100) 并 continue",
            "必须先判 not (0 <= score <= 100) 并 continue，再判 score == -1",
            "把两条合并成一个 and 条件"
          ],
          answer: 1,
          explain: "-1 本身就不在 0..100 范围内！如果先把越界拦截放前面，读到哨兵 -1 时就会命中越界分支并执行 continue，彻底绕过 break，不仅把哨兵误计为无效成绩，还会继续往下读导致 EOFError。"
        },
        {
          q: "用 `for d in range(2, int(n ** 0.5))`（漏写了 `+ 1`）来判断素数时，下面哪个合数会被错误地判成素数？",
          options: [
            "12",
            "15",
            "25",
            "21"
          ],
          answer: 2,
          explain: "25 是完全平方数（5 × 5），int(25 ** 0.5) 是 5；range(2, 5) 只检查 2、3、4 而不包含 5，所以找不到任何因子，25 被误判为素数！12、15、21 分别有小于平方根的因子 2、3、3，会碰巧被拦住，这种只对平方数出错的隐蔽 bug 最容易漏测。"
        },
        {
          q: "当 `n = 1` 时，如果忘记写 `if n < 2: continue`，内层 `for d in range(2, int(n ** 0.5) + 1): ... else: primes.append(n)` 会把 `1` 加入 `primes` 吗？",
          options: [
            "会，因为 range(2, 2) 是空的，没有触发 break，所以执行了 else",
            "不会，因为空循环不会执行 else",
            "不会，因为 range(2, 2) 会抛出 ValueError",
            "会触发无限循环"
          ],
          answer: 0,
          explain: "当 n = 1 时，int(1 ** 0.5) + 1 = 2，range(2, 2) 是空序列；前面第 13 关刚学过，循环没触发 break 就会执行 else，于是 1 会被误判成素数！因此素数筛查前务必显式排除 n < 2。"
        }
      ],
      passRatio: 0.8,
      mission: "编写「成绩等级统计与素数筛查器」综合程序，从标准输入读取若干行（全部使用无参 input()）：\n"
        + "- 前若干行每行一个整数成绩，遇到哨兵值 -1 结束成绩读取；不在 0 <= score <= 100 范围内的成绩记入 invalid 并用 continue 跳过。\n"
        + "- 最后一行是两个空格隔开的整数 low high（如 10 30），表示筛查素数的闭区间 [low, high]。\n"
        + "要求：\n"
        + "1) 对有效成绩按区间统计等级人数：90..100 为 A，80..89 为 B，60..79 为 C，0..59 为 D，并算出有效平均分 avg（保留 2 位小数）。\n"
        + "2) 用嵌套 for + break + for-else 筛出闭区间 [low, high] 内的全部素数（排除 < 2）存入 primes。\n"
        + "3) 用 enumerate(primes, start=1) 格式化每个素数为 #序号:素数，按顺序输出以下 4 行：\n"
        + "valid: 5 invalid: 2 avg: 78.60\n"
        + "grades: A=1 B=2 C=1 D=1\n"
        + "prime_count: 6\n"
        + "primes: #1:11 #2:13 #3:17 #4:19 #5:23 #6:29",
      input: "92\n-10\n85\n105\n76\n82\n58\n-1\n10 30",
      starter: "# 1. 用 while 循环读取成绩直到遇到哨兵 -1，越界成绩计数 invalid 后用 continue 跳过\n"
        + "# 2. 用 if / elif / else 统计 A/B/C/D 人数与有效成绩总分、个数\n"
        + "# 3. 读取最后一行 low high，用嵌套 for + break + for-else 筛出 [low, high] 的素数 primes\n"
        + "# 4. 用 enumerate(primes, start=1) 格式化输出全部 4 行结果\n",
      hint: "在 while True: 中先判断 if score == -1: break，再判断 if not (0 <= score <= 100): invalid += 1; continue。素数内层循环写 for d in range(2, int(n ** 0.5) + 1):，并让 else: 与内层 for 对齐。最后用 tags 列表收集 f\"#{idx}:{p}\" 再 \" \".join(tags) 输出。",
      check: {
        calls: ["input", ".split", "int", "range", "enumerate", "print"],
        require: { while: true, for: true, if: true, elif: true, else: true, break: true, continue: true, fstring: true, list: true },
        minLines: 18,
        message: "需要综合运用 while、if/elif/else、continue、break、嵌套 for-else、range、enumerate 和 f-string，按格式输出 4 行。",
        ok: "模块 1 综合实战完美通关！你已经彻底掌握 Python 流程控制全家桶！"
      },
      expectedOutput: "valid: 5 invalid: 2 avg: 78.60\ngrades: A=1 B=2 C=1 D=1\nprime_count: 6\nprimes: #1:11 #2:13 #3:17 #4:19 #5:23 #6:29",
      solution: "count_a = 0\n"
        + "count_b = 0\n"
        + "count_c = 0\n"
        + "count_d = 0\n"
        + "valid_count = 0\n"
        + "valid_sum = 0\n"
        + "invalid = 0\n\n"
        + "while True:\n"
        + "    score = int(input())\n"
        + "    if score == -1:\n"
        + "        break\n"
        + "    if not (0 <= score <= 100):\n"
        + "        invalid += 1\n"
        + "        continue\n"
        + "    valid_count += 1\n"
        + "    valid_sum += score\n"
        + "    if score >= 90:\n"
        + "        count_a += 1\n"
        + "    elif score >= 80:\n"
        + "        count_b += 1\n"
        + "    elif score >= 60:\n"
        + "        count_c += 1\n"
        + "    else:\n"
        + "        count_d += 1\n\n"
        + "low_s, high_s = input().split()\n"
        + "low = int(low_s)\n"
        + "high = int(high_s)\n\n"
        + "primes = []\n"
        + "for n in range(low, high + 1):\n"
        + "    if n < 2:\n"
        + "        continue\n"
        + "    for d in range(2, int(n ** 0.5) + 1):\n"
        + "        if n % d == 0:\n"
        + "            break\n"
        + "    else:\n"
        + "        primes.append(n)\n\n"
        + "avg = valid_sum / valid_count if valid_count > 0 else 0.0\n"
        + "tags = []\n"
        + "for idx, p in enumerate(primes, start=1):\n"
        + "    tags.append(f\"#{idx}:{p}\")\n\n"
        + "print(f\"valid: {valid_count} invalid: {invalid} avg: {avg:.2f}\")\n"
        + "print(f\"grades: A={count_a} B={count_b} C={count_c} D={count_d}\")\n"
        + "print(f\"prime_count: {len(primes)}\")\n"
        + "print(\"primes:\", \" \".join(tags))",
      mastery: [
        "能综合组织哨兵 while、continue 清洗、if/elif/else 分级与嵌套 for-else",
        "能编写平方根优化的素数筛查，正确处理 n < 2 和完全平方数边界",
        "能写出无除零风险、格式整洁的多阶段命令行统计程序"
      ]
    }
  ]
});
