/* ============================================================================
 * HT Lab · Python 课程 · 模块 6 · Pythonic 进阶与元编程
 * 关卡 id：48–55
 * 每关示例代码与标准答案均在 Python 3（3.10+）标准库环境下真实运行验证，
 * example.output 与 expectedOutput 均为确定性真实输出。
 * ==========================================================================*/
window.PYTHON_MODULES = window.PYTHON_MODULES || [];
window.PYTHON_MODULES.push({
  id: "p6",
  name: "模块 6 · Pythonic 进阶与元编程",
  levels: [
    {
      id: 48,
      title: "迭代器协议：__iter__ 与 __next__",
      minutes: 18,
      gist: "彻底分清「可迭代对象」与「迭代器」，用 __iter__ 和 __next__ 亲手写出可驱动 for 循环的分页迭代器。",
      lesson: "在 Python 里，for x in obj: 之所以能遍历列表、字符串、字典、文件甚至你自己写的类，靠的不是针对每种类型的硬编码，而是一套统一的**迭代器协议**。\n"
        + "很多人容易把「可迭代对象（Iterable）」和「迭代器（Iterator）」混为一谈，其实判别标准非常清晰：只实现 __iter__（返回迭代器）的对象是「可迭代对象」，比如 list、str、range；而同时实现 __iter__（通常返回 self）和 __next__（每次吐出下一个元素，耗尽时抛出 StopIteration）的对象才是「迭代器」。\n"
        + "当你写下 for x in data: 时，Python 解释器背后只做三步：第一步，调用 iter(data) 触发 data.__iter__() 拿到一个迭代器 it；第二步，在循环里不断调用 next(it) 触发 it.__next__() 取下一个值；第三步，一旦捕获到 StopIteration 异常，循环就干净地退出，绝不会把 StopIteration 暴露给你。\n"
        + "核心：==迭代器是一次性消耗品==。每调一次 next(it)，内部游标就往前走一步且无法倒退；遍历完以后再次 for 循环它，__next__ 会立刻抛出 StopIteration，看起来就像「空了」。而列表这类「可迭代容器」每次被 iter() 调用都会新建一个从 0 开始的独立迭代器，所以可以反复遍历无数次。\n"
        + "这也决定了自定义类时的两种设计模式：如果希望对象像数据流一样「按需消费一次」，让类本身实现 __iter__(返回 self) 和 __next__ 即可；如果希望像 range 一样「多次从头遍历」，就让容器类的 __iter__ 每次返回一个**新的迭代器实例**（把游标状态隔离到迭代器对象里）。\n"
        + "注意：!!不要在 __next__ 里返回 None 来表示结束!! —— None 可能是合法的数据元素，Python 协议规定必须主动 raise StopIteration 才能通知循环终止。同样，迭代器对象也必须实现 __iter__ 返回 self，这样它本身才能直接放进 for 循环或 sum()、list() 等接收可迭代对象的内置函数里。",
      example: {
        code: "class Countdown:\n"
          + "    \"\"\"一次性倒计时迭代器：同时实现 __iter__ 与 __next__。\"\"\"\n"
          + "    def __init__(self, start):\n"
          + "        self.current = start\n\n"
          + "    def __iter__(self):\n"
          + "        return self\n\n"
          + "    def __next__(self):\n"
          + "        if self.current <= 0:\n"
          + "            raise StopIteration\n"
          + "        value = self.current\n"
          + "        self.current -= 1\n"
          + "        return value\n\n"
          + "class StepCollection:\n"
          + "    \"\"\"可重复遍历的可迭代对象：每次 __iter__ 都返回全新迭代器。\"\"\"\n"
          + "    def __init__(self, start):\n"
          + "        self.start = start\n\n"
          + "    def __iter__(self):\n"
          + "        return Countdown(self.start)\n\n"
          + "cd = Countdown(3)\n"
          + "print(\"cd is iterator:\", iter(cd) is cd)\n"
          + "print(\"manual next:\", next(cd))\n"
          + "print(\"remaining:\", list(cd))\n"
          + "print(\"after exhausted:\", list(cd))\n\n"
          + "col = StepCollection(3)\n"
          + "print(\"col is iterator:\", iter(col) is col)\n"
          + "print(\"pass 1:\", list(col))\n"
          + "print(\"pass 2:\", list(col))",
        output: "cd is iterator: True\n"
          + "manual next: 3\n"
          + "remaining: [2, 1]\n"
          + "after exhausted: []\n"
          + "col is iterator: False\n"
          + "pass 1: [3, 2, 1]\n"
          + "pass 2: [3, 2, 1]",
        explain: "Countdown 同时实现了 __iter__（返回 self）和 __next__，因此 iter(cd) is cd 为 True，它是真正的「迭代器」。先手动调用一次 next(cd) 消耗掉 3，再调用 list(cd) 只会拿到剩下的 [2, 1]；耗尽之后再调 list(cd)，__next__ 立刻抛出 StopIteration，得到空列表 []。\n"
          + "反观 StepCollection，它只实现了 __iter__，每次被遍历都会创建一个新的 Countdown(self.start)，所以 iter(col) is col 为 False，它是可重复使用的「可迭代对象」，pass 1 和 pass 2 都能完整产出 [3, 2, 1]。"
      },
      pitfalls: [
        "把迭代器当列表重复遍历：对同一个迭代器做两次 for 循环或先 max(it) 再 min(it)，第二次会直接为空或报错。",
        "只写 __next__ 不写 __iter__：手动调用 next(obj) 可以，但放进 for x in obj: 会报 TypeError: object is not iterable。",
        "忘记 raise StopIteration：在耗尽条件处写 return None 会导致 for 循环永远不会停，陷入死循环打印一连串 None。",
        "在可迭代容器里把游标 self.index 存在容器自己身上且 __iter__ 返回 self：结果容器变成了一次性迭代器，外层嵌套循环遍历同一个对象时会互相干扰。",
        "混淆 range 与迭代器：range(10) 是惰性的「可迭代对象」而非迭代器，iter(range(10)) is range(10) 为 False，因此它可以反复遍历和按索引取值。"
      ],
      takeaways: [
        "for 循环底层等价于：先 iter(obj) 拿迭代器，再反复 next(it) 直到捕获 StopIteration",
        "可迭代对象（Iterable）实现 __iter__；迭代器（Iterator）同时实现 __iter__（返回 self）和 __next__",
        "迭代器保存推进状态且一次性耗尽；需要重复遍历时应让 __iter__ 返回新迭代器",
        "__next__ 在没有更多元素时必须 raise StopIteration，不能靠返回 None 结束"
      ],
      questions: [
        {
          q: "判断一个对象 obj 是否为「迭代器（Iterator）」，下面哪条结论最准确？",
          options: [
            "只要能用 for 循环遍历，obj 就是迭代器",
            "obj 同时实现 __iter__（返回 self）和 __next__，通常满足 iter(obj) is obj",
            "只要 obj 支持下标索引 obj[0]，它就是迭代器",
            "只有内置类型才可能是迭代器，自定义类无法成为迭代器"
          ],
          answer: 1,
          explain: "迭代器的核心特征是同时实现 __iter__（返回自身）和 __next__（逐个产出并在结束时抛出 StopIteration），因此 iter(obj) is obj 通常为 True。A 错：list、str、range 都能用于 for 循环，但它们是「可迭代对象」而非迭代器（没有 __next__）。C 错：支持下标索引属于序列协议，迭代器一般不支持随机下标访问。D 错：任何自定义类只要实现 __iter__ 和 __next__ 就是合法迭代器。"
        },
        {
          q: "对迭代器 `it = iter([10, 20, 30])` 依次执行 `a = next(it)` 和 `b = list(it)` 后，变量 b 的值是？",
          options: [
            "[10, 20, 30]",
            "[20, 30]",
            "[10]",
            "抛出 StopIteration 异常"
          ],
          answer: 1,
          explain: "迭代器记录当前消费位置：next(it) 消耗并取出第一个元素 10 后，内部游标已移到 20；紧接着 list(it) 会从当前位置继续调用 next 直到耗尽，因此得到 [20, 30]。A 错：迭代器不会自动重置到开头。C 错：10 已经被第一次 next 取走了。D 错：list() 内部会自动捕获 StopIteration 来结束收集，不会把异常抛到外层。"
        },
        {
          q: "自定义迭代器的 __next__ 方法在数据全部产出完毕后应该怎么做？",
          options: [
            "返回 False",
            "返回 None",
            "主动执行 raise StopIteration",
            "调用 del self"
          ],
          answer: 2,
          explain: "Python 迭代器协议明确规定，当没有更多元素可返回时，__next__ 必须抛出 StopIteration 异常，for 循环和 list()/sum() 等消费端捕获它后会正常退出。A 和 B 错：False 和 None 都是普通返回值，for 循环会把它们当正常元素接收并陷入无限循环。D 错：del self 只是删掉局部变量引用，函数仍会隐式返回 None，照样死循环。"
        }
      ],
      passRatio: 0.8,
      mission: "实现一个自定义分页迭代器类 PageIterator(items, page_size)，把列表按每页固定条数分批产出：\n"
        + "1) __init__(self, items, page_size) 保存列表与每页大小，初始化游标 index = 0、当前页号 page = 0。\n"
        + "2) __iter__(self) 返回 self。\n"
        + "3) __next__(self) 若 self.index >= len(self.items) 则 raise StopIteration；否则切出当前页 chunk = self.items[self.index : self.index + self.page_size]，更新 self.index += self.page_size 与 self.page += 1，返回 (self.page, chunk)。\n"
        + "4) 用 data = [\"p1\", \"p2\", \"p3\", \"p4\", \"p5\"] 创建 pager = PageIterator(data, 2)，依次输出：\n"
        + "   - is_iterator: True（通过 iter(pager) is pager 计算）\n"
        + "   - 用 for page_no, chunk in pager: 逐页打印 page 1: ['p1', 'p2'] 等三行\n"
        + "   - 再打印 second_pass: []（通过 list(pager) 验证迭代器已耗尽）",
      starter: "class PageIterator:\n"
        + "    def __init__(self, items, page_size):\n"
        + "        # 保存 items、page_size，并初始化 index 和 page\n"
        + "        pass\n\n"
        + "    # 实现 __iter__ 和 __next__\n\n"
        + "data = [\"p1\", \"p2\", \"p3\", \"p4\", \"p5\"]\n"
        + "# 创建 pager，验证 iter(pager) is pager，遍历各页并验证二次遍历为空\n",
      hint: "在 __next__ 里先判断 if self.index >= len(self.items): raise StopIteration，再用切片 self.items[self.index : self.index + self.page_size] 取出当前页，递增 index 和 page 后返回 (self.page, chunk)。",
      check: {
        require: {
          class: "PageIterator",
          methods: ["__init__", "__iter__", "__next__"],
          raise: true,
          for: true,
          slice: true
        },
        patterns: [
          ["\\bStopIteration\\b", "需要在 __next__ 数据耗尽时抛出 StopIteration。"]
        ],
        patternsRaw: [
          ["\\biter\\s*\\(", "需要调用 iter() 验证 iter(pager) is pager。"],
          ["\\blist\\s*\\(", "需要调用 list(pager) 验证迭代器二次遍历已耗尽。"]
        ],
        minLines: 14,
        message: "请完整实现 PageIterator 的 __init__、__iter__、__next__（含切片和 raise StopIteration），并验证 iter(pager) is pager 与遍历效果。",
        ok: "自定义分页迭代器协议实现完整，状态推进与终止条件清晰。"
      },
      expectedOutput: "is_iterator: True\n"
        + "page 1: ['p1', 'p2']\n"
        + "page 2: ['p3', 'p4']\n"
        + "page 3: ['p5']\n"
        + "second_pass: []",
      solution: "class PageIterator:\n"
        + "    def __init__(self, items, page_size):\n"
        + "        self.items = items\n"
        + "        self.page_size = page_size\n"
        + "        self.index = 0\n"
        + "        self.page = 0\n\n"
        + "    def __iter__(self):\n"
        + "        return self\n\n"
        + "    def __next__(self):\n"
        + "        if self.index >= len(self.items):\n"
        + "            raise StopIteration\n"
        + "        chunk = self.items[self.index : self.index + self.page_size]\n"
        + "        self.index += self.page_size\n"
        + "        self.page += 1\n"
        + "        return self.page, chunk\n\n"
        + "data = [\"p1\", \"p2\", \"p3\", \"p4\", \"p5\"]\n"
        + "pager = PageIterator(data, 2)\n"
        + "is_iter = iter(pager) is pager\n"
        + "print(f\"is_iterator: {is_iter}\")\n"
        + "for page_no, chunk in pager:\n"
        + "    print(f\"page {page_no}: {chunk}\")\n"
        + "second_pass = list(pager)\n"
        + "print(f\"second_pass: {second_pass}\")",
      mastery: [
        "能准确区分可迭代对象（Iterable）与迭代器（Iterator）以及两者的消费特性",
        "能说清 for 循环调用 iter()、next() 与捕获 StopIteration 的完整过程",
        "能独立实现自定义迭代器类并在耗尽时正确抛出 StopIteration"
      ]
    },
    {
      id: 49,
      title: "生成器函数 yield 与生成器表达式",
      minutes: 18,
      gist: "告别繁琐的 __iter__/__next__ 样板代码：用 yield、生成器表达式和 yield from 写出省内存的惰性数据流水线。",
      lesson: "上一关为了写一个简单的迭代器，我们不得不建一个类并手写 __init__、__iter__、__next__ 和 StopIteration。Python 提供了一个优雅得多的武器——**生成器函数**：只要函数体里出现了 yield 关键字，它就不再是普通函数，调用它不会立刻执行函数体，而是返回一个自动实现迭代器协议的「生成器对象」。\n"
        + "生成器的魔法在于==惰性求值（Lazy Evaluation）==：每次对生成器调用 next() 时，函数代码才从上次停住的地方继续往下跑，遇到 yield x 就把 x 交出去并「冻结」当前所有局部变量与执行行号；直到下一次 next() 到来才原地解冻继续运行。当函数自然执行完毕（或遇到 return），Python 会自动替你抛出 StopIteration。\n"
        + "这种按需生产的机制带来了巨大的内存优势：如果你要统计 1000 万行日志里错误行的总耗时，用列表推导式 [parse(line) for line in f] 会把 1000 万条记录全部塞进内存；换成**生成器表达式** (parse(line) for line in f)，同一时刻内存里只驻留「当前正在处理的那 1 条数据」，内存占用恒为 O(1)！而且在把生成器表达式直接作为函数唯一参数（如 sum(x * x for x in nums)）时，连外层括号都可以省掉。\n"
        + "多个生成器还能像工厂传送带一样串联成「数据处理流水线」：原始流 → 过滤生成器 → 转换生成器 → sum/max 聚合。数据像水流一样逐条穿过整条管道，哪怕源头是无限序列也能轻松处理。\n"
        + "当一个生成器需要把另一个子可迭代对象（或递归调用自身）产出的所有元素原样转发出去时，不必写 `for item in sub: yield item`，可以直接写 yield from sub。yield from 不仅更简洁，还会建立调用方与子生成器之间的直接通道，是写树形遍历、递归展平嵌套结构的利器。\n"
        + "记住：调用生成器函数 `g = gen()` 时函数体的第一行**尚未执行**；直到第一次 next(g) 或进入 for 循环，代码才真正开始运转。另外生成器本身也是迭代器，同样是一次性耗尽的。",
      example: {
        code: "import sys\n\n"
          + "def trace_squares(n):\n"
          + "    \"\"\"打印执行时机，直观演示惰性求值。\"\"\"\n"
          + "    for i in range(1, n + 1):\n"
          + "        print(f\"  computing {i}\")\n"
          + "        yield i * i\n\n"
          + "def chain_blocks(*blocks):\n"
          + "    \"\"\"用 yield from 依次委派多个子序列。\"\"\"\n"
          + "    for blk in blocks:\n"
          + "        yield from blk\n\n"
          + "gen = trace_squares(3)\n"
          + "print(\"generator created (nothing computed yet)\")\n"
          + "print(\"first:\", next(gen))\n"
          + "print(\"rest:\", list(gen))\n\n"
          + "big_list = [x * 2 for x in range(10000)]\n"
          + "big_gen = (x * 2 for x in range(10000))\n"
          + "print(\"gen uses less memory:\", sys.getsizeof(big_gen) < sys.getsizeof(big_list))\n"
          + "print(\"chained:\", list(chain_blocks([1, 2], (3, 4), range(5, 7))))",
        output: "generator created (nothing computed yet)\n"
          + "  computing 1\n"
          + "first: 1\n"
          + "  computing 2\n"
          + "  computing 3\n"
          + "rest: [4, 9]\n"
          + "gen uses less memory: True\n"
          + "chained: [1, 2, 3, 4, 5, 6]",
        explain: "调用 trace_squares(3) 后立刻打印了 generator created，此时一行 computing 都没有输出——证明函数体在创建生成器时完全挂起。\n"
          + "调用 next(gen) 只触发了 computing 1 并产出 1；随后的 list(gen) 才推动循环继续算出 2 和 3。sys.getsizeof 对比表明，保存 1 万个元素的列表占用远大于恒定体积的生成器对象；chain_blocks 则演示了 yield from 一行代码就能把列表、元组、range 多个子源无缝拼成一条流。"
      },
      pitfalls: [
        "以为调用 gen() 就会执行里面的校验逻辑或 print：其实必须等到第一次 next() 才会跑到函数体第一行。",
        "用生成器表达式做 len(g) 或 g[0]：生成器没有提前算完所有元素，不支持 len() 和下标切片，需要逐个消费或配合 itertools.islice。",
        "在递归生成器里忘了加 from：写成 `yield flatten(item)` 只会把「子生成器对象本身」产出来，而不是把里面的元素展平；正确写法是 `yield from flatten(item)`。",
        "重复消费同一个生成器变量：先 `total = sum(g)` 再 `top = max(g)`，第二次面对的是空生成器，会触发 ValueError: max() iterable argument is empty。",
        "把 return 当 yield 用：生成器里写 `return value` 会立刻终止迭代并把 value 塞进 StopIteration.value，for 循环看不到这个值。"
      ],
      takeaways: [
        "含 yield 的函数返回生成器对象，自动支持 __iter__ 和 __next__ 协议",
        "生成器按需计算（惰性求值），用 O(1) 内存处理海量甚至无限数据流",
        "生成器表达式 (expr for x in seq if cond) 语法与列表推导式一致，但只占用恒定内存",
        "yield from sub 可将迭代控制权直接委派给子可迭代对象或递归子生成器"
      ],
      questions: [
        {
          q: "执行以下两行代码后，屏幕会输出什么？\n`def demo(): print('start'); yield 1`\n`g = demo()`",
          options: [
            "输出 start",
            "输出 start 和 1",
            "什么都不输出，因为生成器函数在首次 next() 前不会执行函数体",
            "报错 SyntaxError"
          ],
          answer: 2,
          explain: "包含 yield 的函数在被调用时只构造并返回一个生成器对象，函数体一条语句都不会运行；只有当调用 next(g) 或用 for 遍历 g 时才会打印 start 并暂停在 yield 1。A 和 B 错：混淆了普通函数与生成器函数的执行时机。D 错：语法完全合法。"
        },
        {
          q: "在递归展平嵌套列表的生成器函数 `flatten(nested)` 中，遇到子列表 `item` 时应该怎么写？",
          options: [
            "yield flatten(item)",
            "return flatten(item)",
            "yield from flatten(item)",
            "next(flatten(item))"
          ],
          answer: 2,
          explain: "`yield from flatten(item)` 会把子生成器产出的每一个元素逐个转发给外层调用者，等价于 `for x in flatten(item): yield x`。A 错：直接 `yield flatten(item)` 会把生成器对象本身当成元素吐出来。B 错：return 会直接终止当前生成器且丢弃后续元素。D 错：next 只会取子生成器的第一个元素，且没有 yield 给外层。"
        },
        {
          q: "关于列表推导式 `[x*x for x in range(10**6)]` 与生成器表达式 `(x*x for x in range(10**6))`，说法正确的是？",
          options: [
            "两者占用的内存大小完全相同",
            "生成器表达式可以像列表一样用 g[5] 随机访问第 6 个元素",
            "生成器表达式按需逐个计算，内存占用极小，但只能顺序消费一次",
            "生成器表达式不能传给 sum() 或 max() 使用"
          ],
          answer: 2,
          explain: "生成器表达式只保存当前迭代状态与计算规则，不一次性在内存里构建百万长度的列表，因此内存占用近乎恒定，但它是一次性迭代器。A 错：百万元素的列表会占几十 MB 内存，而生成器仅几百字节。B 错：生成器不支持下标索引。D 错：sum()、max()、any()、all() 都直接支持生成器表达式作为参数。"
        }
      ],
      passRatio: 0.8,
      mission: "用 yield from 和生成器表达式搭建一条惰性数据处理流水线：\n"
        + "1) 定义递归生成器函数 flatten(nested)：遍历 nested 中每个元素，如果 isinstance(item, list) 就用 yield from flatten(item) 递归展平，否则 yield item。\n"
        + "2) 给定原始嵌套数据 raw = [[10, -5, 22], [0, [15, -3, 40]], 8]。\n"
        + "3) 用生成器表达式构建管道 doubled = (x * 2 for x in flatten(raw) if x > 0)（只保留正数并翻倍）。\n"
        + "4) 先用 next(doubled) 取出第一项打印 first: 20，再把剩余项转成列表打印 rest: [44, 30, 80, 16]。\n"
        + "5) 最后另起一条生成器表达式交给 sum(...)，计算所有正数之和并打印 positive_sum: 95。",
      starter: "def flatten(nested):\n"
        + "    # 遍历 nested：若元素是 list 则 yield from flatten(item)，否则 yield item\n"
        + "    pass\n\n"
        + "raw = [[10, -5, 22], [0, [15, -3, 40]], 8]\n"
        + "# 用生成器表达式构造 doubled，分别打印 first、rest 和 positive_sum\n",
      hint: "flatten 内用 isinstance(item, list) 判断是否继续递归，并用 yield from flatten(item) 转发结果；doubled 用圆括号 (x * 2 for x in flatten(raw) if x > 0)；最后一步用 sum(x for x in flatten(raw) if x > 0) 重新从 raw 流式求和。",
      check: {
        require: {
          funcs: ["flatten"],
          yield: true,
          comprehension: true,
          recursion: ["flatten"]
        },
        calls: ["isinstance"],
        patterns: [
          ["\\byield\\s+from\\b", "递归展平子列表时需要使用 yield from 委派子生成器。"]
        ],
        patternsRaw: [
          ["\\bnext\\s*\\(", "需要用 next() 取出第一个元素演示惰性消费。"],
          ["\\bsum\\s*\\(", "需要用 sum() 消费生成器表达式计算所有正数之和。"]
        ],
        minLines: 10,
        message: "需要定义递归生成器 flatten（含 yield from）、使用生成器表达式、并调用 next() 与 sum() 输出三行结果。",
        ok: "yield from 递归展平与惰性生成器流水线均符合要求。"
      },
      expectedOutput: "first: 20\n"
        + "rest: [44, 30, 80, 16]\n"
        + "positive_sum: 95",
      solution: "def flatten(nested):\n"
        + "    for item in nested:\n"
        + "        if isinstance(item, list):\n"
        + "            yield from flatten(item)\n"
        + "        else:\n"
        + "            yield item\n\n"
        + "raw = [[10, -5, 22], [0, [15, -3, 40]], 8]\n"
        + "doubled = (x * 2 for x in flatten(raw) if x > 0)\n"
        + "first = next(doubled)\n"
        + "rest = list(doubled)\n"
        + "print(f\"first: {first}\")\n"
        + "print(f\"rest: {rest}\")\n"
        + "total = sum(x for x in flatten(raw) if x > 0)\n"
        + "print(f\"positive_sum: {total}\")",
      mastery: [
        "能解释 yield 如何挂起与恢复函数栈帧实现惰性求值",
        "能根据内存与复用需求在列表推导式和生成器表达式之间做出正确选择",
        "能用 yield from 简洁实现嵌套结构的递归生成器"
      ]
    },
    {
      id: 50,
      title: "装饰器原理与 functools.wraps",
      minutes: 18,
      gist: "吃透 @ 语法糖背后的高阶函数与闭包机制，用 functools.wraps 保留原函数元信息，写出通用日志与计数装饰器。",
      lesson: "在真实 Python 项目里，你会频繁看到 @staticmethod、@property、@lru_cache、@app.route 这类以 @ 开头的写法，它们叫**装饰器（Decorator）**。它的核心目的很朴素：==在不改动原函数源码的前提下，给函数叠加通用横切能力==（如日志、耗时统计、权限检查、缓存、调用计数）。\n"
        + "剥开语法糖，装饰器的原理其实只有一行等式：\n"
        + "在 def greet(): 上方写 @my_dec，完全等价于定义完 greet 后立刻执行 `greet = my_dec(greet)`。也就是说，装饰器本质上是一个「接收函数作为参数，并返回一个新包装函数（wrapper）的高阶函数」，依靠闭包记住被包装的原函数 func。\n"
        + "为了让装饰器能套在任意参数签名的函数上，内层包装函数几乎总是写成 `def wrapper(*args, **kwargs):`，在内部执行前置逻辑后调用 `result = func(*args, **kwargs)`，再执行后置逻辑并**千万别忘了 return result**。\n"
        + "但这样直接返回 wrapper 会留下一个隐蔽的大坑：此时原来的 greet 名字已经指向了内层函数 wrapper，导致 `greet.__name__` 变成 `'wrapper'`，`greet.__doc__` 变成 None！调试堆栈、日志框架、文档工具（help）以及 pytest 都会因此认错函数名。\n"
        + "标准解法是导入标准库的 functools.wraps，在内层 wrapper 上方加上 `@functools.wraps(func)`。它会自动把原函数的 __name__、__doc__、__annotations__、__qualname__ 甚至底层引用 __wrapped__ 完整拷贝到 wrapper 上。\n"
        + "记住：写任何函数装饰器时，==给 wrapper 加 @wraps(func) 和 return result 是两条铁律==；另外函数对象本身也可以挂载自定义属性（例如 `wrapper.calls = 0`），这让我们不靠全局变量也能为每个被装饰函数独立记录调用次数。",
      example: {
        code: "from functools import wraps\n\n"
          + "def plain_dec(func):\n"
          + "    def wrapper(*args, **kwargs):\n"
          + "        return func(*args, **kwargs)\n"
          + "    return wrapper\n\n"
          + "def trace_call(func):\n"
          + "    @wraps(func)\n"
          + "    def wrapper(*args, **kwargs):\n"
          + "        result = func(*args, **kwargs)\n"
          + "        print(f\"[trace] {func.__name__}{args} => {result}\")\n"
          + "        return result\n"
          + "    return wrapper\n\n"
          + "@plain_dec\n"
          + "def bad_add(a, b):\n"
          + "    \"\"\"Add two numbers.\"\"\"\n"
          + "    return a + b\n\n"
          + "@trace_call\n"
          + "def good_add(a, b):\n"
          + "    \"\"\"Add two numbers safely.\"\"\"\n"
          + "    return a + b\n\n"
          + "print(\"without wraps:\", bad_add.__name__, bad_add.__doc__)\n"
          + "print(\"with wraps:\", good_add.__name__, \"|\", good_add.__doc__)\n"
          + "ans = good_add(7, 8)\n"
          + "print(\"returned:\", ans)",
        output: "without wraps: wrapper None\n"
          + "with wraps: good_add | Add two numbers safely.\n"
          + "[trace] good_add(7, 8) => 15\n"
          + "returned: 15",
        explain: "对比一目了然：没有 @wraps(func) 的 bad_add 失去了原本的身份，__name__ 变成了 wrapper，__doc__ 变成了 None；加上 @wraps(func) 后，good_add 完整保留了函数名和文档字符串。\n"
          + "在 trace_call 中，wrapper 通过 *args 和 **kwargs 透传任意参数，先调用原函数拿到 result，打印追踪信息后再把 result 返回给调用方，所以外部拿到的 ans 依然是 15。"
      },
      pitfalls: [
        "在 wrapper 里只调用了 func(*args, **kwargs) 却忘了 return result：导致所有被装饰函数的返回值都悄悄变成 None。",
        "在定义阶段误调用了原函数：在装饰器外层写 `return func()` 而不是 `return wrapper`，结果模块加载时函数就执行了一次，后续再调用直接报错。",
        "省略 @functools.wraps(func)：在排查报错堆栈、打日志或自动生成文档时，所有函数都显示成 wrapper，极难定位问题。",
        "把 wrapper 参数写死为 wrapper(x)：一旦拿去装饰双参数或带关键字参数的函数就会报 TypeError，通用装饰器应写 (*args, **kwargs)。",
        "在装饰器外部用同一个模块级计数器统计所有函数的调用次数：结果多个被装饰函数互相串数；应把计数器作为闭包局部变量或挂在 wrapper 属性上。"
      ],
      takeaways: [
        "@dec 语法糖在函数定义时执行，等价于 fn = dec(fn)",
        "通用包装函数使用 (*args, **kwargs) 接收任意参数，并必须返回原函数的执行结果",
        "始终在包装函数上使用 @functools.wraps(func) 保留 __name__、__doc__ 等元信息",
        "可以为 wrapper 挂载属性（如 wrapper.calls = 0）来为每个函数独立记录调用统计"
      ],
      questions: [
        {
          q: "在 Python 中，下面写法等价于哪一行赋值语句？\n`@logger`\n`def compute(x): return x + 1`",
          options: [
            "compute = logger(compute())",
            "compute = logger(compute)",
            "logger = compute(logger)",
            "compute = logger()(compute)"
          ],
          answer: 1,
          explain: "无参装饰器 @logger 会把刚定义好的函数对象 compute 作为实参传给 logger，并用返回值重新绑定名字 compute，即 compute = logger(compute)。A 错：compute() 会立刻调用函数并把返回值传进去，而非函数对象本身。C 错：调用方向反了。D 错：logger()(compute) 对应的是带括号的装饰器工厂 @logger()。"
        },
        {
          q: "在装饰器内部给 wrapper 加上 `@functools.wraps(func)` 的主要作用是？",
          options: [
            "加快原函数的运行速度",
            "自动捕获原函数抛出的所有异常",
            "把原函数的 __name__、__doc__ 等元信息复制到 wrapper 上",
            "让原函数自动支持多线程并发"
          ],
          answer: 2,
          explain: "functools.wraps 底层调用 update_wrapper，把被装饰函数 func 的 __name__、__doc__、__module__、__annotations__ 及 __wrapped__ 复制到 wrapper，避免伪装丢失身份。A、B、D 都不是 wraps 的功能。"
        },
        {
          q: "如果装饰器的 wrapper 写成 `def wrapper(*args, **kwargs): print('call'); func(*args, **kwargs)`（没有 return），调用被装饰函数后会怎样？",
          options: [
            "自动返回 func 的返回值",
            "总是返回 None，原函数的返回值丢失了",
            "直接抛出 SyntaxError",
            "func 根本不会被执行"
          ],
          answer: 1,
          explain: "Python 函数没有显式 return 语句时默认返回 None。wrapper 里虽然执行了 func(*args, **kwargs)，但没接住并返回其结果，调用方永远只能收到 None。A 错：Python 不会隐式返回最后一行表达式的值。C、D 错：语法合法且 func 确实执行了。"
        }
      ],
      passRatio: 0.8,
      mission: "编写一个调用计数与日志装饰器 count_calls(func)：\n"
        + "1) 从 functools 导入 wraps，在包装函数 wrapper(*args, **kwargs) 上使用 @wraps(func)。\n"
        + "2) 给 wrapper 初始化属性 wrapper.calls = 0；每次调用先自增 wrapper.calls += 1，调用 result = func(*args, **kwargs)，打印 f\"[#{wrapper.calls}] {func.__name__} -> {result}\"，再返回 result。\n"
        + "3) 用 @count_calls 装饰函数 multiply(a, b)，为其写上文档字符串 \"\"\"Return product of two numbers.\"\"\"，返回 a * b。\n"
        + "4) 依次调用 multiply(3, 4)、multiply(5, 6)、multiply(2, 9)，最后三行依次输出：\n"
        + "   name: multiply\n"
        + "   doc: Return product of two numbers.\n"
        + "   total_calls: 3",
      starter: "from functools import wraps\n\n"
        + "def count_calls(func):\n"
        + "    # 使用 @wraps(func) 定义 wrapper(*args, **kwargs)\n"
        + "    # 维护 wrapper.calls，打印日志并返回结果\n"
        + "    pass\n\n"
        + "# 用 @count_calls 装饰 multiply(a, b) 并调用三次，最后打印 name、doc、total_calls\n",
      hint: "在 return wrapper 之前写上 wrapper.calls = 0，这样外部既能在调用期间自增它，也能在最后通过 multiply.calls 读取总次数。",
      check: {
        imports: ["functools"],
        require: {
          funcs: ["count_calls", "multiply"],
          decorator: "count_calls",
          fstring: true
        },
        calls: ["wraps"],
        patterns: [
          ["\\*args", "包装函数 wrapper 需要接收 *args 以兼容任意位置参数。"],
          ["\\*\\*kwargs", "包装函数 wrapper 需要接收 **kwargs 以兼容任意关键字参数。"]
        ],
        patternsRaw: [
          ["__name__", "需要保留并输出函数的 __name__。"],
          ["__doc__", "需要保留并输出函数的 __doc__。"]
        ],
        minLines: 14,
        message: "请使用 @wraps(func) 实现 count_calls 装饰器（含 *args, **kwargs 和 wrapper.calls），装饰 multiply 并打印调用日志与元信息。",
        ok: "装饰器闭包、wraps 元信息保留与调用计数全部达标。"
      },
      expectedOutput: "[#1] multiply -> 12\n"
        + "[#2] multiply -> 30\n"
        + "[#3] multiply -> 18\n"
        + "name: multiply\n"
        + "doc: Return product of two numbers.\n"
        + "total_calls: 3",
      solution: "from functools import wraps\n\n"
        + "def count_calls(func):\n"
        + "    @wraps(func)\n"
        + "    def wrapper(*args, **kwargs):\n"
        + "        wrapper.calls += 1\n"
        + "        result = func(*args, **kwargs)\n"
        + "        print(f\"[#{wrapper.calls}] {func.__name__} -> {result}\")\n"
        + "        return result\n"
        + "    wrapper.calls = 0\n"
        + "    return wrapper\n\n"
        + "@count_calls\n"
        + "def multiply(a, b):\n"
        + "    \"\"\"Return product of two numbers.\"\"\"\n"
        + "    return a * b\n\n"
        + "multiply(3, 4)\n"
        + "multiply(5, 6)\n"
        + "multiply(2, 9)\n"
        + "print(f\"name: {multiply.__name__}\")\n"
        + "print(f\"doc: {multiply.__doc__}\")\n"
        + "print(f\"total_calls: {multiply.calls}\")",
      mastery: [
        "能徒手把 @decorator 还原成等价的函数赋值表达式",
        "能写出带 *args、**kwargs 和 @functools.wraps 的规范装饰器",
        "能利用函数属性或闭包在装饰器中维护独立调用状态"
      ]
    },
    {
      id: 51,
      title: "带参数的装饰器与类装饰器",
      minutes: 20,
      gist: "掌握三层嵌套「装饰器工厂」、基于 __call__ 的类装饰器，以及多层装饰器叠加时的包装与执行顺序。",
      lesson: "上一关的 @count_calls 不需要额外配置，但如果想写 `@retry(max_attempts=3)` 或 `@rate_limit(limit=5)` 这类**带参数的装饰器**，该怎么实现？\n"
        + "答案是再往外包一层，形成「三层嵌套的装饰器工厂」：第一层（外层工厂）接收配置参数（如 max_attempts），返回一个真正的装饰器；第二层（中层装饰器）接收被装饰的函数 func；第三层（内层 wrapper）接收实际调用参数 (*args, **kwargs) 并执行增强逻辑。写 `@retry(max_attempts=3)` 时，Python 先执行 `retry(max_attempts=3)` 得到中层装饰器，再把紧跟着的 def 函数喂给它。\n"
        + "当一个函数上方叠放多个装饰器时，记住口诀：==由下往上包装，由上往下执行==。如果写：\n"
        + "@outer\n"
        + "@inner\n"
        + "def task(): ...\n"
        + "它等价于 `task = outer(inner(task))`。调用 task() 时，最先进入的是外层的 outer 包装器，然后才进入内层的 inner 包装器，最后到达原始 task，返回时再按相反顺序逐层出来。\n"
        + "除了函数闭包，Python 的类只要实现了 __call__ 方法，实例就能像函数一样被调用——这就是**类装饰器**。最常见的无参类装饰器在 `__init__(self, func)` 里保存被装饰函数（并可用 `functools.update_wrapper(self, func)` 复制元信息），在 `__call__(self, *args, **kwargs)` 里拦截调用。相比嵌套闭包，类装饰器在需要维护多个状态字段或辅助方法时结构更清晰。\n"
        + "核心：在工程中，重试（retry）、参数校验、权限鉴权、结果格式化是最常写成带参装饰器的四大场景。写重试装饰器时，一定要在达到最大次数后把最后一次异常重新 raise 出去，绝不要静默吞掉失败！",
      example: {
        code: "from functools import wraps, update_wrapper\n\n"
          + "def validate_positive(param_name):\n"
          + "    \"\"\"三层嵌套装饰器工厂：校验第一个位置参数为正数。\"\"\"\n"
          + "    def decorator(func):\n"
          + "        @wraps(func)\n"
          + "        def wrapper(value, *args, **kwargs):\n"
          + "            if value <= 0:\n"
          + "                raise ValueError(f\"{param_name} must be > 0, got {value}\")\n"
          + "            return func(value, *args, **kwargs)\n"
          + "        return wrapper\n"
          + "    return decorator\n\n"
          + "class CallCounter:\n"
          + "    \"\"\"基于 __call__ 的类装饰器。\"\"\"\n"
          + "    def __init__(self, func):\n"
          + "        update_wrapper(self, func)\n"
          + "        self.func = func\n"
          + "        self.count = 0\n\n"
          + "    def __call__(self, *args, **kwargs):\n"
          + "        self.count += 1\n"
          + "        return self.func(*args, **kwargs)\n\n"
          + "@CallCounter\n"
          + "@validate_positive(\"amount\")\n"
          + "def calc_fee(amount):\n"
          + "    return round(amount * 0.1, 2)\n\n"
          + "print(\"fee 1:\", calc_fee(50))\n"
          + "try:\n"
          + "    calc_fee(-5)\n"
          + "except ValueError as err:\n"
          + "    print(\"error:\", err)\n"
          + "print(\"calls:\", calc_fee.count, \"name:\", calc_fee.__name__)",
        output: "fee 1: 5.0\n"
          + "error: amount must be > 0, got -5\n"
          + "calls: 2 name: calc_fee",
        explain: "validate_positive 是一个三层函数：外层收配置名 \"amount\"，中层收 func，内层 wrapper 校验 value <= 0 就抛 ValueError。CallCounter 是类装饰器，通过 __init__ 存住被包装对象并在 __call__ 里自增 self.count。\n"
          + "叠加顺序非常值得细看：@CallCounter 在外层、@validate_positive 在内层，所以第二次调用 calc_fee(-5) 时，先经过 CallCounter.__call__ 把 count 加到 2，再进入内层校验抛出异常。"
      },
      pitfalls: [
        "写带参装饰器时漏了一层嵌套：只写了 def retry(max_attempts) 直接包 wrapper，结果把 max_attempts 当成了 func，立刻报 TypeError。",
        "调用无参装饰器时多加了一对括号，或调用装饰器工厂时忘了加括号：@retry 写成 @retry() 或反之都会导致参数错位。",
        "搞反叠加装饰器的顺序：比如把 @cache 放在 @auth 下面还是上面，决定未登录用户能不能直接命中缓存，顺序一旦颠倒就会酿成严重 Bug。",
        "在重试装饰器里用裸 except 吞掉所有异常（包括 KeyboardInterrupt）或在耗尽重试次数后返回 None 而不是重新 raise。",
        "类装饰器直接装饰另一个类里的实例方法时没实现描述符 __get__：会导致 self 绑定丢失，装饰普通函数时则完全没问题。"
      ],
      takeaways: [
        "带参数的装饰器本质是三层嵌套工厂：配置参数 → decorator(func) → wrapper(*args, **kwargs)",
        "多层装饰器遵循「由下往上包装，由上往下执行」，@A @B def f 等价于 f = A(B(f))",
        "类只要实现 __init__(self, func) 和 __call__(self, *args, **kwargs) 即可作为类装饰器",
        "重试装饰器应在限定次数内捕获指定异常并重试，超过上限必须重新 raise"
      ],
      questions: [
        {
          q: "下面代码的输出顺序是什么？\n`@dec_a`\n`@dec_b`\n`def hello(): print('body')`\n（假设 dec_a 在调用前后分别打印 A1/A2，dec_b 在调用前后分别打印 B1/B2）",
          options: [
            "B1 → A1 → body → A2 → B2",
            "A1 → B1 → body → B2 → A2",
            "A1 → A2 → B1 → B2 → body",
            "body → B1 → A1 → B2 → A2"
          ],
          answer: 1,
          explain: "装饰器按由下往上包装，等价于 hello = dec_a(dec_b(hello))。真正调用 hello() 时由最外层的 dec_a 先执行（打印 A1），再进入内层 dec_b（打印 B1），接着执行原函数 body，返回时依次离开 dec_b（打印 B2）和 dec_a（打印 A2）。A 错：把包装顺序和执行顺序搞反了。C、D 错：不符合嵌套调用栈的进出顺序。"
        },
        {
          q: "要写一个用法为 `@retry(max_attempts=3)` 的函数装饰器，它通常需要几层 def 嵌套？",
          options: [
            "1 层：只接收 max_attempts",
            "2 层：外层收 func，内层收 *args",
            "3 层：外层工厂收 max_attempts → 中层收 func → 内层 wrapper 收 *args, **kwargs",
            "4 层：必须额外套一层 lambda"
          ],
          answer: 2,
          explain: "@retry(max_attempts=3) 会先调用 retry(max_attempts=3)，它的返回值必须是一个标准装饰器（接收 func），而该装饰器的返回值才是真正替代原函数的 wrapper，因此共 3 层嵌套。A 和 B 错：层级不够，无法同时接收配置参数、目标函数对象以及运行时参数。D 错：无需多余的第四层。"
        },
        {
          q: "用类实现装饰器时，类必须实现哪个特殊方法才能让装饰后的对象像函数一样被调用？",
          options: [
            "__iter__",
            "__call__",
            "__enter__",
            "__str__"
          ],
          answer: 1,
          explain: "实现 __call__(self, *args, **kwargs) 会让类实例成为可调用对象（callable），执行 obj(...) 时 Python 会自动分派到 __call__。A 用于迭代器协议，C 用于 with 上下文管理器，D 用于字符串展示，均不能使实例可调用。"
        }
      ],
      passRatio: 0.8,
      mission: "组合实现一个「带参数的重试装饰器工厂」和一个「类装饰器」，并按正确顺序叠加使用：\n"
        + "1) 定义三层嵌套装饰器工厂 retry(max_attempts)：内层 wrapper 使用 @wraps(func)，在 range(1, max_attempts + 1) 中尝试调用 func(*args, **kwargs)；若捕获 ValueError as err，如果 attempt < max_attempts 则打印 f\"retry {attempt}/{max_attempts}: {err}\" 并继续重试，否则重新 raise。\n"
        + "2) 定义类装饰器 UpperResult：__init__(self, func) 保存 self.func，__call__(self, *args, **kwargs) 调用 self.func(*args, **kwargs) 并返回结果的大写形式（.upper()）。\n"
        + "3) 用 @UpperResult（外层）和 @retry(max_attempts=3)（内层）叠加装饰函数 fetch_token(state)：\n"
        + "   每次调用先令 state[\"tries\"] += 1；若 state[\"tries\"] < 3 则 raise ValueError(\"temporary error\")，否则返回 \"ok-token\"。\n"
        + "4) 初始化 state = {\"tries\": 0}，调用 res = fetch_token(state)，打印 f\"final: {res}\"。",
      starter: "from functools import wraps\n\n"
        + "def retry(max_attempts):\n"
        + "    # 实现 decorator(func) 和带 @wraps(func) 的 wrapper(*args, **kwargs)\n"
        + "    pass\n\n"
        + "class UpperResult:\n"
        + "    # 实现 __init__ 和 __call__，把返回值转大写\n"
        + "    pass\n\n"
        + "# 按外层 @UpperResult、内层 @retry(max_attempts=3) 装饰 fetch_token(state)\n"
        + "# 运行并打印 final: OK-TOKEN\n",
      hint: "retry 里的循环是 for attempt in range(1, max_attempts + 1): try: return func(*args, **kwargs) except ValueError as err: ...；注意 @UpperResult 写在上面、@retry(max_attempts=3) 写在下面，这样重试都在内层完成，成功后由外层统一转成大写。",
      check: {
        imports: ["functools"],
        require: {
          funcs: ["retry", "fetch_token"],
          class: "UpperResult",
          methods: ["__init__", "__call__"],
          decorator: ["UpperResult", "retry"],
          try: true,
          except: true,
          raise: true
        },
        calls: ["wraps", ".upper"],
        minLines: 22,
        message: "需要实现三层 retry 装饰器工厂（含 @wraps 和 try/except/raise）、UpperResult 类装饰器（__init__/__call__），并叠加装饰 fetch_token。",
        ok: "带参装饰器工厂、类装饰器与叠加执行顺序全部正确。"
      },
      expectedOutput: "retry 1/3: temporary error\n"
        + "retry 2/3: temporary error\n"
        + "final: OK-TOKEN",
      solution: "from functools import wraps\n\n"
        + "def retry(max_attempts):\n"
        + "    def decorator(func):\n"
        + "        @wraps(func)\n"
        + "        def wrapper(*args, **kwargs):\n"
        + "            for attempt in range(1, max_attempts + 1):\n"
        + "                try:\n"
        + "                    return func(*args, **kwargs)\n"
        + "                except ValueError as err:\n"
        + "                    if attempt < max_attempts:\n"
        + "                        print(f\"retry {attempt}/{max_attempts}: {err}\")\n"
        + "                    else:\n"
        + "                        raise\n"
        + "        return wrapper\n"
        + "    return decorator\n\n"
        + "class UpperResult:\n"
        + "    def __init__(self, func):\n"
        + "        self.func = func\n\n"
        + "    def __call__(self, *args, **kwargs):\n"
        + "        return self.func(*args, **kwargs).upper()\n\n"
        + "@UpperResult\n"
        + "@retry(max_attempts=3)\n"
        + "def fetch_token(state):\n"
        + "    state[\"tries\"] += 1\n"
        + "    if state[\"tries\"] < 3:\n"
        + "        raise ValueError(\"temporary error\")\n"
        + "    return \"ok-token\"\n\n"
        + "state = {\"tries\": 0}\n"
        + "res = fetch_token(state)\n"
        + "print(f\"final: {res}\")",
      mastery: [
        "能清晰写出三层嵌套的带参装饰器工厂并准确解释每一层职责",
        "能用实现 __call__ 的类编写有状态的类装饰器",
        "能准确推演多层叠加装饰器的包装顺序与调用进出顺序"
      ]
    },
    {
      id: 52,
      title: "自定义上下文管理器：__enter__/__exit__ 与 @contextmanager",
      minutes: 18,
      gist: "把「获取资源 → 使用 → 无论成败必然释放」固化进 with 协议，掌握类实现与 contextlib.contextmanager 两种写法。",
      lesson: "打开文件、获取线程锁、连接数据库、临时修改配置或切换工作目录，这些操作都有一个共同结构：进入时做准备，退出时**必须清理**，哪怕中间抛出异常也不能漏掉。Python 的 with 语句正是为这种场景打造的「上下文管理器协议」。\n"
        + "方式一是用类实现两个魔术方法：进入 with 块时调用 `__enter__(self)`，它的返回值会被赋给 `as` 后面的变量；离开 with 块时（无论正常结束还是中途异常），Python 保证调用 `__exit__(self, exc_type, exc_val, exc_tb)`。正常退出时三个参数都是 None；若块内抛出了异常，三者分别是异常类型、异常实例和回溯对象。\n"
        + "核心：==__exit__ 的返回值决定了异常是否继续传播==。如果 __exit__ 返回假值（False 或不写 return 默认返回 None），异常会在清理完毕后继续向外抛出——这是大多数资源管理器的默认行为；如果 __exit__ 返回真值（True），Python 就会「抑制（吞掉）」该异常，程序从 with 语句的下一行平静继续（标准库的 `contextlib.suppress` 就是这么实现的）。\n"
        + "方式二更简洁轻巧：借助标准库 `contextlib.contextmanager` 装饰一个生成器函数。yield 之前的代码相当于 __enter__，yield 出去的值就是 `as` 绑定的对象，yield 之后的代码相当于 __exit__。\n"
        + "注意：!!用 @contextmanager 时，必须把 yield 放进 try...finally 块里!! 如果不写 try...finally，一旦 with 代码块内部抛出异常，异常会被抛进生成器里的 yield 处，导致 yield 后面的清理代码根本得不到执行！写上 try: yield ... finally: 清理，才能真正做到异常安全。",
      example: {
        code: "from contextlib import contextmanager\n\n"
          + "class ManagedResource:\n"
          + "    def __init__(self, name):\n"
          + "        self.name = name\n\n"
          + "    def __enter__(self):\n"
          + "        print(f\"[enter] open {self.name}\")\n"
          + "        return self\n\n"
          + "    def __exit__(self, exc_type, exc_val, exc_tb):\n"
          + "        status = \"ok\" if exc_type is None else f\"error({exc_type.__name__})\"\n"
          + "        print(f\"[exit] close {self.name} ({status})\")\n"
          + "        return False\n\n"
          + "@contextmanager\n"
          + "def temp_flag(flags, key, value):\n"
          + "    old = flags.get(key)\n"
          + "    flags[key] = value\n"
          + "    try:\n"
          + "        yield flags\n"
          + "    finally:\n"
          + "        flags[key] = old\n\n"
          + "with ManagedResource(\"db\") as res:\n"
          + "    print(\"using:\", res.name)\n\n"
          + "cfg = {\"verbose\": False}\n"
          + "try:\n"
          + "    with temp_flag(cfg, \"verbose\", True) as current:\n"
          + "        print(\"in block:\", current[\"verbose\"])\n"
          + "        raise RuntimeError(\"boom\")\n"
          + "except RuntimeError as e:\n"
          + "    print(\"propagated:\", e)\n"
          + "print(\"after exit:\", cfg[\"verbose\"])",
        output: "[enter] open db\n"
          + "using: db\n"
          + "[exit] close db (ok)\n"
          + "in block: True\n"
          + "propagated: boom\n"
          + "after exit: False",
        explain: "ManagedResource 通过 __enter__ 返回 self 供 as res 使用，离开时 __exit__ 打印状态并返回 False（表示不抑制异常）。\n"
          + "temp_flag 用 @contextmanager 临时把 cfg[\"verbose\"] 改成 True，即使块内故意抛出 RuntimeError(\"boom\")，finally 里的还原语句仍然抢在异常传播出去前执行完毕，所以最后 cfg[\"verbose\"] 安全恢复为 False。"
      },
      pitfalls: [
        "在 @contextmanager 函数里忘记用 try...finally 包裹 yield：正常流程能清理，一旦 with 块里出错，清理代码直接被跳过导致资源泄漏。",
        "在 @contextmanager 函数里 yield 了多次（或零次）：协议要求它必须精确 yield 一次，否则会抛 RuntimeError。",
        "无意中在 __exit__ 里返回了 True：把程序里本该暴露的真实 Bug（如 TypeError、KeyError）全部悄悄吞掉，排查起来宛如噩梦。",
        "把 __exit__ 的参数个数写错：它除了 self 必须接收 exc_type, exc_val, exc_tb 三个参数，少写一个退出时就会报 TypeError。",
        "在 __enter__ 里忘了 return：如果写 `with MyCtx() as obj:` 却没在 __enter__ 返回值，obj 会是 None。"
      ],
      takeaways: [
        "类上下文管理器实现 __enter__（绑定 as 变量）和 __exit__(exc_type, exc_val, exc_tb)（必定执行清理）",
        "__exit__ 返回 True 会抑制块内异常，返回 False 或 None 则让异常正常传播",
        "@contextlib.contextmanager 可用单次 yield 的生成器函数快速编写上下文管理器",
        "在 @contextmanager 中必须用 try: yield ... finally: 清理，确保异常发生时仍能释放资源"
      ],
      questions: [
        {
          q: "自定义上下文管理器的 `__exit__(self, exc_type, exc_val, exc_tb)` 返回 True 时，对 with 块内抛出的异常会产生什么效果？",
          options: [
            "把异常包装成 RuntimeError 重新抛出",
            "抑制（吞掉）该异常，程序继续执行 with 之后的语句",
            "立刻强制终止整个 Python 进程",
            "导致 __exit__ 被无限重复调用"
          ],
          answer: 1,
          explain: "Python 规范规定：当 __exit__ 返回真值（如 True）时，解释器认为异常已被妥善处理并加以抑制，控制流正常继续执行 with 块之后的代码；返回假值（False/None）时异常会继续向外传播。A、C、D 均不符合上下文管理协议。"
        },
        {
          q: "使用 `@contextlib.contextmanager` 编写上下文管理器时，为什么强烈要求把 `yield` 写在 `try...finally` 中？",
          options: [
            "不写 try...finally 会直接报语法错误 SyntaxError",
            "因为 yield 只能在 try 块中使用",
            "若 with 代码块内抛出异常，只有放在 finally 里的清理代码才保证一定会被执行",
            "try...finally 可以让生成器被重复使用多次"
          ],
          answer: 2,
          explain: "当 with 块内发生异常时，contextmanager 会通过 generator.throw() 把异常注入到 yield 暂停处；如果没用 try...finally 兜住，yield 后面的关闭/恢复代码会被跳过导致资源泄漏。A、B 错：语法上不强制，但逻辑不安全。D 错：生成器本身仍是一次性的。"
        },
        {
          q: "语句 `with MyManager() as m:` 中，变量 `m` 绑定的是什么对象？",
          options: [
            "永远是 MyManager() 实例本身",
            "是 MyManager.__enter__() 的返回值",
            "是 MyManager.__exit__() 的返回值",
            "是 MyManager 类对象本身"
          ],
          answer: 1,
          explain: "with 协议先把表达式的结果（上下文管理器对象）存起来，然后调用它的 __enter__()，并把 __enter__() 的返回值赋给 as 后的变量 m（很多管理器选择在 __enter__ 里 return self，但也可以返回其他对象如打开的句柄或连接）。A、C、D 均错。"
        }
      ],
      passRatio: 0.8,
      mission: "分别用「类协议」和「@contextmanager」各实现一个上下文管理器并验证异常安全：\n"
        + "1) 类 SuppressError(exc_cls)：\n"
        + "   - __init__(self, exc_cls) 保存 self.exc_cls 并初始化 self.caught = None。\n"
        + "   - __enter__(self) 返回 self。\n"
        + "   - __exit__(self, exc_type, exc_val, exc_tb)：若 exc_type is not None 且 issubclass(exc_type, self.exc_cls)，则设置 self.caught = str(exc_val) 并返回 True 抑制异常；否则返回 False。\n"
        + "2) 用 @contextmanager 编写 temp_setting(config, key, value)：记录旧值，把 config[key] 改为 value，在 try: yield 后用 finally: 恢复旧值。\n"
        + "3) 执行验证：\n"
        + "   - 初始化 cfg = {\"mode\": \"prod\"}。\n"
        + "   - 进入 with temp_setting(cfg, \"mode\", \"debug\"): 打印 f\"inside: {cfg['mode']}\"，并在内部用 with SuppressError(ZeroDivisionError) as guard: 执行 1 / 0。\n"
        + "   - 退出两个 with 块后，依次打印 f\"caught: {guard.caught}\" 和 f\"restored: {cfg['mode']}\"。",
      starter: "from contextlib import contextmanager\n\n"
        + "class SuppressError:\n"
        + "    # 实现 __init__、__enter__、__exit__\n"
        + "    pass\n\n"
        + "@contextmanager\n"
        + "def temp_setting(config, key, value):\n"
        + "    # 保存旧值、修改、try...yield...finally 恢复\n"
        + "    pass\n\n"
        + "cfg = {\"mode\": \"prod\"}\n"
        + "# 嵌套使用 temp_setting 与 SuppressError，并输出 inside / caught / restored 三行\n",
      hint: "在 SuppressError.__exit__ 里判断 if exc_type is not None and issubclass(exc_type, self.exc_cls): 记录 self.caught = str(exc_val) 并 return True。在 temp_setting 里先 old = config[key]，再修改并通过 try: yield finally: config[key] = old 还原。",
      check: {
        imports: ["contextlib"],
        require: {
          class: "SuppressError",
          methods: ["__init__", "__enter__", "__exit__"],
          funcs: ["temp_setting"],
          decorator: true,
          with: true,
          try: true,
          finally: true,
          yield: true
        },
        patterns: [
          ["@\\s*(?:contextlib\\.)?contextmanager\\b", "需要使用 @contextmanager 装饰 temp_setting。"],
          ["\\bZeroDivisionError\\b", "需要用 SuppressError(ZeroDivisionError) 捕获除零异常。"]
        ],
        minLines: 20,
        message: "请完整实现类上下文管理器 SuppressError 和 @contextmanager 版的 temp_setting（含 try...finally），并完成嵌套测试。",
        ok: "类上下文管理器异常抑制与 @contextmanager 资源恢复全部达标。"
      },
      expectedOutput: "inside: debug\n"
        + "caught: division by zero\n"
        + "restored: prod",
      solution: "from contextlib import contextmanager\n\n"
        + "class SuppressError:\n"
        + "    def __init__(self, exc_cls):\n"
        + "        self.exc_cls = exc_cls\n"
        + "        self.caught = None\n\n"
        + "    def __enter__(self):\n"
        + "        return self\n\n"
        + "    def __exit__(self, exc_type, exc_val, exc_tb):\n"
        + "        if exc_type is not None and issubclass(exc_type, self.exc_cls):\n"
        + "            self.caught = str(exc_val)\n"
        + "            return True\n"
        + "        return False\n\n"
        + "@contextmanager\n"
        + "def temp_setting(config, key, value):\n"
        + "    old = config[key]\n"
        + "    config[key] = value\n"
        + "    try:\n"
        + "        yield\n"
        + "    finally:\n"
        + "        config[key] = old\n\n"
        + "cfg = {\"mode\": \"prod\"}\n"
        + "with temp_setting(cfg, \"mode\", \"debug\"):\n"
        + "    print(f\"inside: {cfg['mode']}\")\n"
        + "    with SuppressError(ZeroDivisionError) as guard:\n"
        + "        _ = 1 / 0\n\n"
        + "print(f\"caught: {guard.caught}\")\n"
        + "print(f\"restored: {cfg['mode']}\")",
      mastery: [
        "能用 __enter__ / __exit__ 编写支持异常检查或抑制的类上下文管理器",
        "能用 @contextmanager 搭配 try...finally 编写异常安全的轻量管理器",
        "理解 __exit__ 返回 True 与 False 在异常传播行为上的本质区别"
      ]
    },
    {
      id: 53,
      title: "类型注解（Type Hints）与 typing / Protocol",
      minutes: 18,
      gist: "用现代 Python 3.10+ 类型注解与结构子类型 Protocol 给动态代码装上静态安全网，兼得灵活性与可维护性。",
      lesson: "Python 是动态类型语言，小脚本写起来飞快，但代码长到几千行、多人协作时，谁还记得 `process(data, opt)` 的 data 到底是字典还是列表、返回值会不会是 None？从 Python 3.5 引入、3.10 全面现代化的**类型注解（Type Hints）**正是为此而生。\n"
        + "核心：==类型注解在运行期不会强制校验类型，也不会拖慢程序==，它主要服务于三方：人类阅读者、IDE 智能补全，以及静态检查器（如 mypy、pyright）。静态检查器能在代码上线运行之前就把「忘了判 None」「传错参数类型」这类隐患揪出来。\n"
        + "在 Python 3.10+ 中，类型写法已经非常简洁干净，不必再从 typing 导入过时的 List、Dict、Optional、Union：直接用内置泛型容器 `list[str]`、`dict[str, int]`、`tuple[int, str]`，用竖线联合类型 `int | None` 表示「整数或空值」，函数签名形如 `def find_user(users: dict[int, str], uid: int) -> str | None:`。\n"
        + "更精彩的是 `typing.Protocol`，它把 Python 经典的「鸭子类型（Duck Typing）」带进了静态类型世界，称为**结构子类型（Structural Subtyping）**。传统抽象基类 ABC 要求子类必须显式写 `class Email(Base):` 才能被认可；而 Protocol 只关心「你有没有实现约定的方法与签名」——哪怕两个类彼此毫无继承关系、甚至来自第三方库，只要都实现了 `def send(self, msg: str) -> str`，静态检查器就认定它们都符合该协议！\n"
        + "记住：不要为了追求类型安全而到处强加死板的继承层次，优先用 Protocol 定义最小接口契约；对于返回 `T | None` 的函数，调用侧养成显式判空（`if x is not None:`）的习惯，静态检查器会自动做类型收窄（Type Narrowing）。",
      example: {
        code: "from typing import Protocol\n\n"
          + "class Summarizable(Protocol):\n"
          + "    def summarize(self) -> str:\n"
          + "        ...\n\n"
          + "class Order:\n"
          + "    def __init__(self, order_id: str, total: float) -> None:\n"
          + "        self.order_id = order_id\n"
          + "        self.total = total\n\n"
          + "    def summarize(self) -> str:\n"
          + "        return f\"Order#{self.order_id}: {self.total:.2f}\"\n\n"
          + "class Ticket:\n"
          + "    def __init__(self, title: str) -> None:\n"
          + "        self.title = title\n\n"
          + "    def summarize(self) -> str:\n"
          + "        return f\"Ticket: {self.title}\"\n\n"
          + "def format_batch(items: list[Summarizable], prefix: str | None = None) -> list[str]:\n"
          + "    result: list[str] = []\n"
          + "    for item in items:\n"
          + "        line = item.summarize()\n"
          + "        result.append(f\"{prefix}{line}\" if prefix is not None else line)\n"
          + "    return result\n\n"
          + "docs: list[Summarizable] = [Order(\"A01\", 88.5), Ticket(\"Fix login\")]\n"
          + "for row in format_batch(docs, prefix=\"- \"):\n"
          + "    print(row)\n"
          + "print(\"annotations:\", format_batch.__annotations__[\"return\"])",
        output: "- Order#A01: 88.50\n"
          + "- Ticket: Fix login\n"
          + "annotations: list[str]",
        explain: "Order 和 Ticket 都没有显式继承 Summarizable，但两者都实现了签名匹配的 summarize(self) -> str，因此都满足 Summarizable 协议——这就是「静态鸭子类型」。\n"
          + "format_batch 展示了现代 Python 3.10+ 注解：内置泛型 list[Summarizable] 与 list[str]、联合类型 str | None，以及使用 `if prefix is not None` 做清晰判空。函数签名中的注解会保存在 __annotations__ 字典中供工具读取。"
      },
      pitfalls: [
        "误以为加上 `x: int` 就会在运行时自动拦截字符串参数：Python 解释器默认不校验类型注解，运行期校验需要手动检查或借助专门校验库，静态排错要靠 mypy/pyright。",
        "还在用旧式 `from typing import List, Optional` 混写：在 Python 3.10+ 推荐统一使用内置泛型 `list[T]` 和联合类型 `T | None`，更简洁且符合现代规范。",
        "直接用 `if prefix:` 代替 `if prefix is not None:` 做空值收窄：如果合法输入包含空字符串 \"\" 或数字 0，布尔判断会把它们误判成缺失。",
        "试图直接实例化 Protocol 子类：Protocol 是用来描述接口契约的，不是给直接创建对象用的。",
        "对可变容器参数盲目写 `list[Base]` 却传入 `list[Sub]`：在静态类型系统中 list 是不变的（invariant），只读遍历时用 `Sequence[Base]` 更严谨。"
      ],
      takeaways: [
        "类型注解在运行期不强制报错，核心价值在于 IDE 补全、文档清晰度与静态检查（mypy/pyright）",
        "Python 3.10+ 优先用内置泛型 list[T]、dict[K, V] 与联合类型 T | None",
        "typing.Protocol 实现结构子类型：无需显式继承，只要方法签名匹配即满足协议",
        "处理 T | None 参数时应显式使用 is not None 完成类型收窄"
      ],
      questions: [
        {
          q: "在默认运行的 Python 3 解释器中，定义 `def double(x: int) -> int: return x * 2` 后直接调用 `double('hi')` 会发生什么？",
          options: [
            "解释器抛出 TypeError，因为传入了 str 而不是 int",
            "正常返回 'hihi'，Python 运行时默认不强制检查类型注解",
            "自动把 'hi' 转成整数 0",
            "抛出 SyntaxError"
          ],
          answer: 1,
          explain: "Python 的类型注解默认仅记录在 __annotations__ 中，解释器在运行时不会拦截类型不匹配，'hi' * 2 仍能正常执行并返回 'hihi'；静态检查工具（mypy/pyright）才会在运行前报出类型错误。A、C、D 均不符合 Python 运行时行为。"
        },
        {
          q: "Python 3.10+ 中，以下哪种写法最现代地表达「参数 tag 可以是字符串，也可以是 None，默认 None」？",
          options: [
            "tag: str | None = None",
            "tag: str or None = None",
            "tag: str? = None",
            "tag: [str, None] = None"
          ],
          answer: 0,
          explain: "PEP 604 在 Python 3.10 引入了联合类型运算符 |，`str | None = None` 是替代旧版 `Optional[str] = None` 的推荐现代写法。B 错：`str or None` 在求值时只得到 `str`。C 错：Python 没有 `?` 可空类型语法。D 错：方括号列表不是合法联合类型写法。"
        },
        {
          q: "与抽象基类 `abc.ABC` 相比，`typing.Protocol` 的核心特点是？",
          options: [
            "Protocol 要求所有实现类必须在括号里显式继承它",
            "Protocol 基于结构子类型，只要类实现了约定方法与签名即视为兼容，无需显式继承",
            "Protocol 会在运行期把 Python 编译成 C 语言机器码",
            "Protocol 只能用于标注整数和浮点数，不能用于类"
          ],
          answer: 1,
          explain: "ABC 采用名义子类型（需要显式继承或 register），而 Protocol 采用结构子类型（静态鸭子类型），只要对象具备协议所要求的方法与属性签名即可通过静态检查，极大降低模块间耦合。A 说反了；C、D 均无根据。"
        }
      ],
      passRatio: 0.8,
      mission: "使用现代类型注解（Python 3.10+）与 typing.Protocol 实现一个多渠道通知分发器：\n"
        + "1) 从 typing 导入 Protocol，定义协议类 Notifier(Protocol)，声明方法 `def send(self, message: str) -> str: ...`。\n"
        + "2) 定义两个不继承 Notifier 的实现类（均带完整参数与返回类型注解）：\n"
        + "   - EmailNotifier：send(self, message: str) -> str 返回 f\"[EMAIL] {message}\"\n"
        + "   - SmsNotifier：send(self, message: str) -> str 返回 f\"[SMS] {message}\"\n"
        + "3) 定义函数 `broadcast(notifiers: list[Notifier], message: str, tag: str | None = None) -> list[str]`：\n"
        + "   若 tag is not None，先将文本拼为 f\"[{tag}] {message}\"，否则保持原 message；返回每个通知器 send(text) 结果组成的列表。\n"
        + "4) 依次执行：\n"
        + "   - `broadcast([EmailNotifier(), SmsNotifier()], \"System ready\", tag=\"INFO\")`\n"
        + "   - `broadcast([EmailNotifier()], \"Ping\")`\n"
        + "   将两次返回的结果逐行打印。",
      starter: "from typing import Protocol\n\n"
        + "class Notifier(Protocol):\n"
        + "    # 声明 send(self, message: str) -> str\n"
        + "    ...\n\n"
        + "# 定义 EmailNotifier 与 SmsNotifier（不继承 Notifier，带类型注解）\n\n"
        + "# 定义带完整类型注解的 broadcast(notifiers, message, tag=None)\n\n"
        + "# 调用两次 broadcast 并逐行输出结果\n",
      hint: "在 broadcast 里先处理 body = f\"[{tag}] {message}\" if tag is not None else message，再用列表推导式 [n.send(body) for n in notifiers] 返回 list[str]。",
      check: {
        imports: ["typing"],
        require: {
          class: ["Notifier", "EmailNotifier", "SmsNotifier"],
          inheritance: ["Notifier", "Protocol"],
          funcs: ["broadcast"],
          methods: ["send"],
          typeHint: true
        },
        patterns: [
          ["\\|\\s*None\\b", "需要使用 Python 3.10+ 联合类型注解 str | None。"],
          ["list\\s*\\[", "需要使用内置泛型注解 list[Notifier] 或 list[str]。"]
        ],
        minLines: 14,
        message: "需要定义 Notifier(Protocol)、EmailNotifier、SmsNotifier 和带现代类型注解（list[...] 与 str | None）的 broadcast 函数。",
        ok: "Protocol 结构子类型与 Python 3.10+ 现代类型注解规范完整。"
      },
      expectedOutput: "[EMAIL] [INFO] System ready\n"
        + "[SMS] [INFO] System ready\n"
        + "[EMAIL] Ping",
      solution: "from typing import Protocol\n\n"
        + "class Notifier(Protocol):\n"
        + "    def send(self, message: str) -> str:\n"
        + "        ...\n\n"
        + "class EmailNotifier:\n"
        + "    def send(self, message: str) -> str:\n"
        + "        return f\"[EMAIL] {message}\"\n\n"
        + "class SmsNotifier:\n"
        + "    def send(self, message: str) -> str:\n"
        + "        return f\"[SMS] {message}\"\n\n"
        + "def broadcast(notifiers: list[Notifier], message: str, tag: str | None = None) -> list[str]:\n"
        + "    body = f\"[{tag}] {message}\" if tag is not None else message\n"
        + "    return [notifier.send(body) for notifier in notifiers]\n\n"
        + "for line in broadcast([EmailNotifier(), SmsNotifier()], \"System ready\", tag=\"INFO\"):\n"
        + "    print(line)\n"
        + "for line in broadcast([EmailNotifier()], \"Ping\"):\n"
        + "    print(line)",
      mastery: [
        "能熟练使用 list[T]、dict[K, V]、T | None 等 Python 3.10+ 现代类型注解",
        "能用 typing.Protocol 定义松耦合接口并理解其与 ABC 继承的区别",
        "清楚类型注解在运行期与静态检查期的分工边界"
      ]
    },
    {
      id: 54,
      title: "深入对象模型：属性查找、__slots__ 与描述符",
      minutes: 22,
      gist: "掀开 Python 对象访问 obj.attr 的底层盖子：理清属性查找优先级，用 __slots__ 省内存，用描述符复用属性校验。",
      lesson: "每次你写下 `obj.attr`，Python 并不是简单去字典里查一下就完事，而是严格遵循一条「属性查找优先级链」：第一顺位是类上的**数据描述符**（同时实现 __get__ 和 __set__/__delete__）；第二顺位是实例自己的 `__dict__`；第三顺位是类及父类上的非数据描述符（比如普通方法）和普通类属性；如果全都找不到，最后才会调用 `__getattr__(self, name)` 兜底（若未定义则抛 AttributeError）。\n"
        + "默认情况下，每个普通 Python 实例都会自带一个哈希字典 `__dict__` 来存属性，灵活但占内存。当你创建百万个小对象（如坐标点、订单明细）时，可以在类里定义 `__slots__ = (\"x\", \"y\")`：Python 会改为分配紧凑的固定槽位数组，不再创建实例 `__dict__`，既能显著**节省内存**、略微加快属性读取，又能防止拼写错误导致的意外动态加属性（给不在 __slots__ 里的属性赋值会立刻抛出 AttributeError）。\n"
        + "再来看 Python 面向对象最精妙的基石——**描述符协议（Descriptor Protocol）**。你用过的 @property、@staticmethod、@classmethod 甚至普通实例方法，底层全都是描述符！如果一个类定义了 __get__、__set__（以及 Python 3.6+ 自动回调的 `__set_name__(self, owner, name)`），把它的实例作为**类属性**挂在宿主类上，就能接管宿主实例对该属性的读写操作。\n"
        + "为什么有时描述符比 @property 更好？假设一个商品类有 price、stock、weight、discount 四个字段都要校验「必须为正数」，用 @property 得把 getter/setter 重复写四遍；而写一个 `PositiveNumber` 描述符类，在宿主类里只需四行声明 `price = PositiveNumber()`、`stock = PositiveNumber()` 即可彻底复用！\n"
        + "注意：!!描述符实例是挂在类上、被所有宿主实例共享的!!，绝对不要把值存在 `self.value`（描述符自己身上），否则修改商品 A 的价格会把商品 B 的价格一起改掉！正确做法是通过 `__set_name__` 记住私有属性名（如 `\"_\" + name`），用 `getattr(obj, self.private_name)` / `setattr(obj, self.private_name, value)` 把数据存回每个实例 obj 自己身上（如果宿主类用了 __slots__，记得把 `_price` 等私有槽位名写进 __slots__）。",
      example: {
        code: "class BoundedInt:\n"
          + "    \"\"\"可复用的范围校验数据描述符。\"\"\"\n"
          + "    def __init__(self, low, high):\n"
          + "        self.low = low\n"
          + "        self.high = high\n\n"
          + "    def __set_name__(self, owner, name):\n"
          + "        self.slot = \"_\" + name\n\n"
          + "    def __get__(self, obj, objtype=None):\n"
          + "        if obj is None:\n"
          + "            return self\n"
          + "        return getattr(obj, self.slot)\n\n"
          + "    def __set__(self, obj, value):\n"
          + "        if not (self.low <= value <= self.high):\n"
          + "            raise ValueError(f\"{self.slot[1:]} out of range [{self.low}, {self.high}]\")\n"
          + "        setattr(obj, self.slot, value)\n\n"
          + "class ServerConfig:\n"
          + "    __slots__ = (\"host\", \"_port\", \"_workers\")\n"
          + "    port = BoundedInt(1, 65535)\n"
          + "    workers = BoundedInt(1, 32)\n\n"
          + "    def __init__(self, host, port, workers):\n"
          + "        self.host = host\n"
          + "        self.port = port\n"
          + "        self.workers = workers\n\n"
          + "    def __getattr__(self, name):\n"
          + "        if name.startswith(\"__\") and name.endswith(\"__\"):\n"
          + "            raise AttributeError(name)\n"
          + "        return f\"<missing:{name}>\"\n\n"
          + "cfg = ServerConfig(\"127.0.0.1\", 8080, 4)\n"
          + "print(f\"{cfg.host}:{cfg.port} workers={cfg.workers}\")\n"
          + "print(\"has __dict__:\", hasattr(cfg, \"__dict__\"))\n"
          + "print(\"fallback:\", cfg.timeout)\n"
          + "try:\n"
          + "    cfg.workers = 100\n"
          + "except ValueError as e:\n"
          + "    print(\"validation:\", e)",
        output: "127.0.0.1:8080 workers=4\n"
          + "has __dict__: False\n"
          + "fallback: <missing:timeout>\n"
          + "validation: workers out of range [1, 32]",
        explain: "BoundedInt 实现了 __set_name__、__get__ 和 __set__，在 ServerConfig 类定义完成那一刻，Python 自动把属性名 \"port\" 和 \"workers\" 传给 __set_name__，生成槽位名 _port 和 _workers。\n"
          + "ServerConfig 同时定义了 __slots__，所以实例没有 __dict__（has __dict__: False）；注意 __getattr__ 里对双下划线协议属性主动抛出 AttributeError，避免干扰 hasattr / pickle 等内置机制。访问不存在的普通属性 cfg.timeout 会落到兜底的 __getattr__；而给 cfg.workers 赋非法值 100 时，数据描述符立刻拦截并抛出清晰的 ValueError。"
      },
      pitfalls: [
        "把值直接存在描述符实例 `self._val` 里：描述符对象在所有宿主实例之间共享，导致一个实例改值、全部实例串数据！必须存到 `obj` 上。",
        "在 `__get__` 里忘了处理 `obj is None`：当通过类本身访问 `ServerConfig.port` 时 obj 是 None，不判断直接 getattr(None, ...) 会报错；惯例是返回 self。",
        "在描述符的 `__set__` 里写 `setattr(obj, self.public_name, value)`：用公开名字再次赋值会无限递归触发 __set__，造成 RecursionError；底层存储名必须加前缀区分（如 `_price`）。",
        "宿主类定义了 `__slots__` 却忘了把描述符的私有存储名（如 `_price`）列进去：一赋值就触发 AttributeError。",
        "混淆 `__getattr__` 与 `__getattribute__`：前者只在常规查找失败后兜底触发；后者拦截**每一次**属性访问，稍不注意就会引发无限递归。"
      ],
      takeaways: [
        "属性查找顺序：数据描述符 > 实例 __dict__ > 非数据描述符/类属性 > __getattr__ 兜底",
        "__slots__ 取消实例 __dict__，节省海量小对象的内存并阻止动态添加未声明属性",
        "描述符通过 __set_name__、__get__、__set__ 把校验/计算逻辑抽离出来，在多属性间零重复复用",
        "描述符绝不能把实例数据存在 self 上，应借私有属性名存回每个宿主实例 obj"
      ],
      questions: [
        {
          q: "在 Python 的属性查找顺序中，若某属性在类上定义了「数据描述符（同时有 __get__ 和 __set__）」，且实例的 `__dict__` 里也恰好存在同名键，读取 `obj.attr` 时谁优先？",
          options: [
            "实例的 __dict__ 优先",
            "类上的数据描述符优先",
            "__getattr__ 优先",
            "随机决定，取决于 Python 版本"
          ],
          answer: 1,
          explain: "Python 对象模型明确规定：数据描述符（同时实现 __get__ 和 __set__/__delete__）拥有最高优先级，高于实例 __dict__；而非数据描述符（只实现 __get__，如普通方法）优先级低于实例 __dict__。A、C、D 均错。"
        },
        {
          q: "给类定义 `__slots__ = (\"name\", \"price\")` 之后，以下哪种说法正确？",
          options: [
            "该类实例不再拥有默认的 __dict__，尝试给未声明的 `obj.extra = 1` 赋值会抛出 AttributeError",
            "该类的属性全部变成只读常量，无法再修改 `obj.price`",
            "该类不能再定义任何方法",
            "该类自动变为线程安全类"
          ],
          answer: 0,
          explain: "__slots__ 告诉解释器只为列出的字段预留固定槽位，去掉实例的动态字典 __dict__，因此可以正常读写 name 和 price，但动态新增不在槽位列表中的属性会触发 AttributeError。B 错：槽位属性依然可修改。C、D 错：方法存在类上不受影响，__slots__ 也与线程安全无关。"
        },
        {
          q: "编写校验描述符时，为什么不能把值直接存成 `self.value = value`（存在描述符对象自身）？",
          options: [
            "描述符对象不支持拥有自己的属性",
            "描述符对象作为类属性被该类所有实例共享，存在 self 上会导致所有实例互相覆盖数据",
            "Python 语法禁止在 __set__ 里使用 self",
            "存在 self 上会导致 __get__ 永远返回 None"
          ],
          answer: 1,
          explain: "描述符实例是在定义宿主类时创建一次的，挂载在宿主类字典里，所有宿主实例（如 p1、p2）访问的都是同一个描述符实例。如果把数值存在描述符的 self 上，改 p2.price 就会把 p1.price 也改掉；正确做法是通过 setattr(obj, private_name, value) 存到各自的宿主实例 obj 中。A、C、D 均错。"
        }
      ],
      passRatio: 0.8,
      mission: "实现一个正数校验描述符 PositiveNumber，并与使用 __slots__ 的 Product 类配合使用：\n"
        + "1) 定义描述符类 PositiveNumber：\n"
        + "   - __set_name__(self, owner, name) 记录 self.private_name = \"_\" + name。\n"
        + "   - __get__(self, obj, objtype=None)：若 obj is None 返回 self，否则返回 getattr(obj, self.private_name)。\n"
        + "   - __set__(self, obj, value)：若 value <= 0 则 raise ValueError(f\"{self.private_name[1:]} must be positive\")，否则 setattr(obj, self.private_name, value)。\n"
        + "2) 定义类 Product：\n"
        + "   - 声明 __slots__ = (\"name\", \"_price\", \"_stock\")。\n"
        + "   - 声明类属性 price = PositiveNumber()、stock = PositiveNumber()。\n"
        + "   - __init__(self, name, price, stock) 依次赋值给 self.name、self.price、self.stock。\n"
        + "3) 创建 p = Product(\"Keyboard\", 299, 15)，依次输出：\n"
        + "   - f\"{p.name}: price={p.price}, stock={p.stock}\"\n"
        + "   - f\"has_dict: {hasattr(p, '__dict__')}\"\n"
        + "   - 用 try...except ValueError 捕获 p.price = -10，打印 f\"price_err: {e}\"\n"
        + "   - 用 try...except AttributeError 捕获 p.extra = 1，打印 \"slot_blocked: True\"",
      starter: "class PositiveNumber:\n"
        + "    # 实现 __set_name__、__get__、__set__\n"
        + "    pass\n\n"
        + "class Product:\n"
        + "    # 定义 __slots__、price 与 stock 描述符、__init__\n"
        + "    pass\n\n"
        + "# 创建 Product(\"Keyboard\", 299, 15) 并验证四行输出\n",
      hint: "Product 的 __slots__ 必须包含 \"_price\" 和 \"_stock\" 两个私有槽位名，这样 PositiveNumber.__set__ 调用 setattr(obj, self.private_name, value) 时才能成功写入；而 p.extra = 1 不在 __slots__ 内，会触发 AttributeError。",
      check: {
        require: {
          class: ["PositiveNumber", "Product"],
          methods: ["__set_name__", "__get__", "__set__", "__init__"],
          try: true,
          except: true,
          raise: true
        },
        patterns: [
          ["__slots__\\s*=", "需要在 Product 类中定义 __slots__。"],
          ["\\bValueError\\b", "需要在描述符校验失败时抛出并捕获 ValueError。"],
          ["\\bAttributeError\\b", "需要捕获给 __slots__ 外属性赋值触发的 AttributeError。"]
        ],
        minLines: 22,
        message: "请完整实现 PositiveNumber 描述符（__set_name__/__get__/__set__）和带 __slots__ 的 Product 类，并测试正数校验与槽位限制。",
        ok: "数据描述符与 __slots__ 协同工作完全正确，已吃透 Python 对象模型核心。"
      },
      expectedOutput: "Keyboard: price=299, stock=15\n"
        + "has_dict: False\n"
        + "price_err: price must be positive\n"
        + "slot_blocked: True",
      solution: "class PositiveNumber:\n"
        + "    def __set_name__(self, owner, name):\n"
        + "        self.private_name = \"_\" + name\n\n"
        + "    def __get__(self, obj, objtype=None):\n"
        + "        if obj is None:\n"
        + "            return self\n"
        + "        return getattr(obj, self.private_name)\n\n"
        + "    def __set__(self, obj, value):\n"
        + "        if value <= 0:\n"
        + "            raise ValueError(f\"{self.private_name[1:]} must be positive\")\n"
        + "        setattr(obj, self.private_name, value)\n\n"
        + "class Product:\n"
        + "    __slots__ = (\"name\", \"_price\", \"_stock\")\n"
        + "    price = PositiveNumber()\n"
        + "    stock = PositiveNumber()\n\n"
        + "    def __init__(self, name, price, stock):\n"
        + "        self.name = name\n"
        + "        self.price = price\n"
        + "        self.stock = stock\n\n"
        + "p = Product(\"Keyboard\", 299, 15)\n"
        + "print(f\"{p.name}: price={p.price}, stock={p.stock}\")\n"
        + "print(f\"has_dict: {hasattr(p, '__dict__')}\")\n"
        + "try:\n"
        + "    p.price = -10\n"
        + "except ValueError as e:\n"
        + "    print(f\"price_err: {e}\")\n"
        + "try:\n"
        + "    p.extra = 1\n"
        + "except AttributeError:\n"
        + "    print(\"slot_blocked: True\")",
      mastery: [
        "能画出 Python 属性查找的完整优先级链并解释数据/非数据描述符的区别",
        "能合理使用 __slots__ 优化大量小对象的内存占用",
        "能编写带 __set_name__/__get__/__set__ 的可复用校验描述符"
      ]
    },
    {
      id: 55,
      title: "模块 6 实战：流式日志分析与通用装饰器工具箱",
      minutes: 25,
      gist: "把生成器管道、带参数的 @wraps 装饰器与 @contextmanager 资源管理融为一体，打造一套可扩展的流式日志分析引擎。",
      lesson: "学完迭代器、生成器、装饰器、上下文管理器、类型注解和对象模型之后，这一关我们把它们拼装成一个真正贴近生产环境的迷你工程：**流式日志分析管道**。\n"
        + "设想线上服务器每天产出数 GB 的访问日志，每行记录日志级别、接口路径与响应毫秒数（如 `ERROR|/pay|320`）。如果一次性 `read().splitlines()` 全读进列表，内存可能瞬间吃爆；而且业务方常常希望在不改分析逻辑的前提下，给每个分析阶段加上统一的审计标签、日志追踪和资源自动关闭。\n"
        + "用 Pythonic 思维拆解，整套架构优雅得只有三层：\n"
        + "第一层是**上下文管理器（Resource Layer）**：用 `@contextmanager` 封装日志流的打开与关闭，无论分析过程是否中途异常，`finally` 都保证关闭流对象。在单元测试与本地演示中，用标准库的 `io.StringIO` 模拟文件流，既有真实文件对象的逐行迭代接口，又不依赖磁盘临时文件。\n"
        + "第二层是**生成器流水线（Stream Layer）**：用 `yield` 逐行解析并过滤符合条件的日志记录（例如只挑出 `ERROR` 且耗时达到阈值的慢请求），内存中始终只有当前一行，轻松扩展到任意大文件。\n"
        + "第三层是**带参装饰器工具箱（Cross-cutting Layer）**：用三层装饰器工厂搭配 `@functools.wraps` 给聚合函数挂载阶段标识、参数校验或耗时统计，既保持业务逻辑纯粹，又完好保留函数元信息。\n"
        + "核心：==把「资源生命周期」「数据流处理」「横切增强」彻底解耦==，正是高级 Python 工程代码读起来像散文一样清爽的秘诀。",
      example: {
        code: "import io\n"
          + "from contextlib import contextmanager\n"
          + "from functools import wraps\n\n"
          + "def audit_stage(label: str):\n"
          + "    def decorator(func):\n"
          + "        @wraps(func)\n"
          + "        def wrapper(*args, **kwargs):\n"
          + "            print(f\"[audit] enter {label} ({func.__name__})\")\n"
          + "            res = func(*args, **kwargs)\n"
          + "            print(f\"[audit] leave {label}\")\n"
          + "            return res\n"
          + "        return wrapper\n"
          + "    return decorator\n\n"
          + "@contextmanager\n"
          + "def log_source(raw_text: str):\n"
          + "    buf = io.StringIO(raw_text)\n"
          + "    try:\n"
          + "        yield buf\n"
          + "    finally:\n"
          + "        buf.close()\n\n"
          + "def parse_records(stream):\n"
          + "    for line in stream:\n"
          + "        line = line.strip()\n"
          + "        if not line:\n"
          + "            continue\n"
          + "        level, path, ms = line.split(\"|\")\n"
          + "        yield level, path, int(ms)\n\n"
          + "@audit_stage(\"level-count\")\n"
          + "def count_by_level(stream) -> dict[str, int]:\n"
          + "    counts: dict[str, int] = {}\n"
          + "    for level, _, _ in parse_records(stream):\n"
          + "        counts[level] = counts.get(level, 0) + 1\n"
          + "    return counts\n\n"
          + "SAMPLE = \"INFO|/ok|15\\nWARN|/slow|210\\nERROR|/pay|400\\nINFO|/ping|5\\n\"\n"
          + "with log_source(SAMPLE) as src:\n"
          + "    summary = count_by_level(src)\n"
          + "print(\"summary:\", summary)",
        output: "[audit] enter level-count (count_by_level)\n"
          + "[audit] leave level-count\n"
          + "summary: {'INFO': 2, 'WARN': 1, 'ERROR': 1}",
        explain: "整个程序清晰分成三块：audit_stage 负责阶段审计并靠 @wraps 保留函数名；log_source 用 @contextmanager 和 try...finally 管理 io.StringIO 生命周期；parse_records 作为生成器逐行切分并转换类型，交给 count_by_level 流式聚合，全程无需构造完整中间列表。"
      },
      pitfalls: [
        "在流式管道中间顺手写了一个 `list(stream)`：把整个大文件一下子拉进内存，前面写生成器的内存优化立刻功亏一篑。",
        "忘记在 `for line in stream:` 中先 `.strip()` 去掉末尾换行符和空行：导致 `int(ms)` 报错或空行解包时报 ValueError: not enough values to unpack。",
        "上下文管理器里用 `with` 返回了已经关闭的流，或在 `with` 块外再尝试消费依赖该流的生成器：会触发 ValueError: I/O operation on closed file。",
        "带参装饰器漏写 `@wraps(func)` 导致监控/日志打印出的函数名全变成 `wrapper`。",
        "在生成器函数内部直接 print 结果而不 yield：破坏了管道的可组合性，下游无法再做二次过滤或聚合。"
      ],
      takeaways: [
        "用 @contextmanager + try...finally 封装数据源打开与关闭，保证异常安全",
        "用生成器逐行解析与过滤日志，在恒定内存下处理任意规模文本流",
        "用带参数的 @wraps 装饰器抽离审计、日志、重试等横切关注点",
        "io.StringIO 可无缝替代真实文件对象，是编写无副作用流式测试的利器"
      ],
      questions: [
        {
          q: "如果在 `with open_log_stream(text) as stream:` 内部只创建了一个生成器对象 `g = filter_errors(stream, 200)`，直到离开 `with` 块之后才执行 `list(g)`，会发生什么？",
          options: [
            "生成器已经自动把整个流缓存好了，正常运行",
            "离开 with 时 stream 已被关闭，后续迭代 g 读取 stream 会抛出 ValueError（操作已关闭的文件流）",
            "stream 会自动重新打开",
            "只返回空列表 [] 且不报错"
          ],
          answer: 1,
          explain: "生成器是惰性求值的，创建 g 时根本没有读取 stream；离开 with 块时 finally 已经执行了 stream.close()，等外部再执行 list(g) 驱动生成器读取已关闭的流时，会立刻触发 ValueError: I/O operation on closed file。因此必须把消费管道的动作放在 with 块内部。A、C、D 均错。"
        },
        {
          q: "在本关的流式架构中，为什么推荐先用 `parse_lines` 生成器解析，再交给 `filter_errors` 过滤，最后汇总，而不是全塞进一个大函数？",
          options: [
            "因为 Python 限制单个函数不能超过 10 行",
            "拆成小生成器可像积木一样按需组合、单独测试，且全程保持惰性 O(1) 内存流转",
            "生成器比普通函数运行速度永远快 100 倍",
            "因为装饰器不能装饰包含循环的函数"
          ],
          answer: 1,
          explain: "单一职责的小生成器易于复用、组合和单元测试，串联后依然按需逐条拉取数据，不会产生庞大的中间列表。A、C、D 均为错误说法。"
        },
        {
          q: "关于测试流式文本处理代码时使用 `io.StringIO(text)` 的说法，正确的是？",
          options: [
            "StringIO 会在硬盘当前目录创建一个临时 txt 文件",
            "StringIO 是内存中的类文件对象，支持逐行迭代和 close()，无需触碰磁盘即可测试文件处理逻辑",
            "StringIO 只能读取二进制 bytes，不能读取 str",
            "StringIO 属于第三方库，必须先 pip install"
          ],
          answer: 1,
          explain: "标准库 io.StringIO 提供与文本文件对象一致的接口（迭代行、read、close），完全在内存中运行且零外部依赖，非常适合编写可复现的流式代码与单元测试。A 错：不写磁盘。C 错：处理二进制要用 io.BytesIO。D 错：io 是 Python 内置标准库。"
        }
      ],
      passRatio: 0.8,
      mission: "综合运用生成器管道、带参 @wraps 装饰器与 @contextmanager，完成一个「慢错误日志分析器」：\n"
        + "1) 带参装饰器工厂 tag_stage(stage_name)：使用 @wraps(func)，在调用被装饰函数前打印 f\"[stage] {stage_name}\"，并返回原函数执行结果。\n"
        + "2) 上下文管理器 open_log_stream(text)：用 @contextmanager 装饰，创建 stream = io.StringIO(text)，打印 \"stream: open\"，在 try: yield stream 后于 finally: 中调用 stream.close() 并打印 \"stream: closed\"。\n"
        + "3) 生成器函数 filter_errors(stream, min_ms)：逐行读取形如 \"LEVEL|ENDPOINT|MS\" 的非空行，若 level == \"ERROR\" 且 int(ms) >= min_ms，则 yield (endpoint, int(ms))。\n"
        + "4) 用 @tag_stage(\"slow-errors\") 装饰函数 summarize_errors(stream, min_ms)：消费 filter_errors(stream, min_ms)，统计命中条数 count、总耗时 total_ms 和接口列表 endpoints，返回 (count, total_ms, endpoints)。\n"
        + "5) 用给定的 5 行 RAW_LOGS，在 with open_log_stream(RAW_LOGS) as stream: 中调用 summarize_errors(stream, 200)，依次打印 count、total_ms、endpoints 以及 fn_name（summarize_errors.__name__）。",
      starter: "import io\n"
        + "from contextlib import contextmanager\n"
        + "from functools import wraps\n\n"
        + "RAW_LOGS = (\n"
        + "    \"INFO|/health|12\\n\"\n"
        + "    \"ERROR|/pay|320\\n\"\n"
        + "    \"WARN|/search|180\\n\"\n"
        + "    \"ERROR|/login|95\\n\"\n"
        + "    \"ERROR|/checkout|450\\n\"\n"
        + ")\n\n"
        + "# 1) 实现带参装饰器工厂 tag_stage(stage_name)（含 @wraps）\n"
        + "# 2) 实现 @contextmanager 上下文管理器 open_log_stream(text)\n"
        + "# 3) 实现生成器函数 filter_errors(stream, min_ms)\n"
        + "# 4) 用 @tag_stage(\"slow-errors\") 装饰 summarize_errors(stream, min_ms)\n"
        + "# 5) 在 with 块内运行并按预期格式输出\n",
      hint: "注意输出顺序：进入 with 先打印 stream: open；调用 summarize_errors 时装饰器先打印 [stage] slow-errors；随后在 with 块内打印 count / total_ms / endpoints / fn_name；最后离开 with 时 finally 打印 stream: closed。",
      check: {
        imports: ["io", "functools", "contextlib"],
        require: {
          funcs: ["tag_stage", "open_log_stream", "filter_errors", "summarize_errors"],
          yield: true,
          with: true,
          try: true,
          finally: true,
          decorator: ["tag_stage"]
        },
        calls: ["wraps", "StringIO"],
        patterns: [
          ["@\\s*(?:contextlib\\.)?contextmanager\\b", "需要用 @contextmanager 装饰 open_log_stream。"]
        ],
        patternsRaw: [
          ["__name__", "需要验证并输出被装饰函数的 __name__。"]
        ],
        minLines: 25,
        message: "需要完整实现 tag_stage（带 @wraps）、open_log_stream（@contextmanager + try/finally + StringIO）、filter_errors（yield 生成器）与 @tag_stage 装饰的 summarize_errors。",
        ok: "生成器管道、带参装饰器与上下文管理器协同出色，模块 6 圆满收官！"
      },
      expectedOutput: "stream: open\n"
        + "[stage] slow-errors\n"
        + "count: 2\n"
        + "total_ms: 770\n"
        + "endpoints: ['/pay', '/checkout']\n"
        + "fn_name: summarize_errors\n"
        + "stream: closed",
      solution: "import io\n"
        + "from contextlib import contextmanager\n"
        + "from functools import wraps\n\n"
        + "RAW_LOGS = (\n"
        + "    \"INFO|/health|12\\n\"\n"
        + "    \"ERROR|/pay|320\\n\"\n"
        + "    \"WARN|/search|180\\n\"\n"
        + "    \"ERROR|/login|95\\n\"\n"
        + "    \"ERROR|/checkout|450\\n\"\n"
        + ")\n\n"
        + "def tag_stage(stage_name):\n"
        + "    def decorator(func):\n"
        + "        @wraps(func)\n"
        + "        def wrapper(*args, **kwargs):\n"
        + "            print(f\"[stage] {stage_name}\")\n"
        + "            return func(*args, **kwargs)\n"
        + "        return wrapper\n"
        + "    return decorator\n\n"
        + "@contextmanager\n"
        + "def open_log_stream(text):\n"
        + "    stream = io.StringIO(text)\n"
        + "    print(\"stream: open\")\n"
        + "    try:\n"
        + "        yield stream\n"
        + "    finally:\n"
        + "        stream.close()\n"
        + "        print(\"stream: closed\")\n\n"
        + "def filter_errors(stream, min_ms):\n"
        + "    for raw in stream:\n"
        + "        line = raw.strip()\n"
        + "        if not line:\n"
        + "            continue\n"
        + "        level, endpoint, ms_str = line.split(\"|\")\n"
        + "        ms = int(ms_str)\n"
        + "        if level == \"ERROR\" and ms >= min_ms:\n"
        + "            yield endpoint, ms\n\n"
        + "@tag_stage(\"slow-errors\")\n"
        + "def summarize_errors(stream, min_ms):\n"
        + "    count = 0\n"
        + "    total_ms = 0\n"
        + "    endpoints = []\n"
        + "    for endpoint, ms in filter_errors(stream, min_ms):\n"
        + "        count += 1\n"
        + "        total_ms += ms\n"
        + "        endpoints.append(endpoint)\n"
        + "    return count, total_ms, endpoints\n\n"
        + "with open_log_stream(RAW_LOGS) as stream:\n"
        + "    count, total_ms, endpoints = summarize_errors(stream, 200)\n"
        + "    print(f\"count: {count}\")\n"
        + "    print(f\"total_ms: {total_ms}\")\n"
        + "    print(f\"endpoints: {endpoints}\")\n"
        + "    print(f\"fn_name: {summarize_errors.__name__}\")",
      mastery: [
        "能将资源管理、流式处理与横切增强拆分为低耦合模块协同工作",
        "能把控上下文生命周期与惰性生成器的消费时机，避免关闭后读取",
        "能借助 io.StringIO 写出确定、无磁盘副作用的流式处理代码"
      ]
    }
  ]
});
