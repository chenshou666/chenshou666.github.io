/* ============================================================================
 * HT Lab · Python 课程 · 模块 7 · 标准库、算法与并发
 * 关卡 id：56–63
 * 每关示例代码与标准答案均在 Python 3（3.10+）标准库环境下真实运行验证，
 * example.output 与 expectedOutput 均为确定性真实输出（含 Windows 多进程验证）。
 * ==========================================================================*/
window.PYTHON_MODULES = window.PYTHON_MODULES || [];
window.PYTHON_MODULES.push({
  id: "p7",
  name: "模块 7 · 标准库、算法与并发",
  levels: [
    {
      id: 56,
      title: "collections 与 itertools 宝库",
      minutes: 18,
      gist: "告别手写计数和分组样板循环：熟练驾驭 Counter、defaultdict、deque 与 itertools.groupby / islice / accumulate。",
      lesson: "Python 号称「自带电池（Batteries Included）」，其中日常出镜率最高的两块电池就是 collections 和 itertools。很多新手会写十行 if-else 去统计频次或按类分组，而熟手用这两个标准库只需一两行，还更少出错、速度更快（底层大量由 C 实现）。\n"
        + "先看 collections 三剑客：\n"
        + "1) Counter：专门做频次统计的字典子类。传入任何可迭代对象就能瞬间数清每个元素出现几次，`most_common(k)` 直接返回频次最高的 k 项，还支持两个 Counter 直接相加减。\n"
        + "2) defaultdict(工厂函数)：访问不存在的键时不会抛 KeyError，而是自动调用工厂函数（如 list、int、set）生成默认值。写分组代码时再也不用反复写 `if k not in d: d[k] = []`，直接 `groups[k].append(v)` 一气呵成。\n"
        + "3) deque（双端队列）：两端 `append` / `appendleft` / `pop` / `popleft` 全是 O(1) 时间复杂度（而 list.pop(0) 是 O(n)）。传参数 `maxlen=k` 时，它还会化身「固定容量滑动窗口」，新元素从右边进、最老的元素自动从左边挤掉，极适合记录最近 N 条日志或历史。\n"
        + "再看 itertools 三大流式利器（全都是惰性迭代器，省内存）：\n"
        + "1) `itertools.accumulate(iterable)`：计算前缀和（也可传 `func=max` 算前缀最大值）。\n"
        + "2) `itertools.islice(iterable, stop)`：给任意迭代器做切片——普通切片 `g[:5]` 对生成器会报 TypeError，但 `islice(g, 5)` 游刃有余。\n"
        + "3) `itertools.groupby(iterable, key=...)`：把**相邻的相同键**归成一组。注意：!!groupby 不会自动帮你排序!! 如果相同键在原序列里分散在各处，不先按同一 key 排序直接调用 groupby，同一个键会被拆成好几段零碎的组；另外每个 group 子迭代器会随外层推进立刻失效，需要在本轮循环里立刻消费掉。",
      example: {
        code: "from collections import Counter, defaultdict, deque\n"
          + "import itertools\n\n"
          + "events = [(\"api\", 30), (\"db\", 50), (\"api\", 20), (\"cache\", 10), (\"db\", 40)]\n\n"
          + "# 1) Counter 统计各类事件出现次数\n"
          + "freq = Counter(kind for kind, _ in events)\n"
          + "print(\"most_common:\", freq.most_common(2))\n\n"
          + "# 2) defaultdict 自动按类型收集耗时\n"
          + "by_kind = defaultdict(list)\n"
          + "for kind, ms in events:\n"
          + "    by_kind[kind].append(ms)\n"
          + "print(\"grouped:\", dict(sorted(by_kind.items())))\n\n"
          + "# 3) deque(maxlen=3) 只保留最近 3 次耗时\n"
          + "recent = deque(maxlen=3)\n"
          + "for _, ms in events:\n"
          + "    recent.append(ms)\n"
          + "print(\"recent3:\", list(recent))\n\n"
          + "# 4) itertools.groupby 必须先按同一个 key 排序\n"
          + "sorted_events = sorted(events, key=lambda x: x[0])\n"
          + "sums = {\n"
          + "    k: sum(ms for _, ms in grp)\n"
          + "    for k, grp in itertools.groupby(sorted_events, key=lambda x: x[0])\n"
          + "}\n"
          + "print(\"sums:\", sums)\n\n"
          + "# 5) accumulate 计算前缀和 + islice 取前 3 个\n"
          + "running = itertools.accumulate(ms for _, ms in events)\n"
          + "print(\"first3_acc:\", list(itertools.islice(running, 3)))",
        output: "most_common: [('api', 2), ('db', 2)]\n"
          + "grouped: {'api': [30, 20], 'cache': [10], 'db': [50, 40]}\n"
          + "recent3: [20, 10, 40]\n"
          + "sums: {'api': 50, 'cache': 10, 'db': 90}\n"
          + "first3_acc: [30, 80, 100]",
        explain: "短短二十余行把六个常用工具全部串了起来：Counter 用生成器表达式直接计数；defaultdict(list) 免去判空初始化；deque(maxlen=3) 在压入 5 个元素后自动只留下最后 3 个；groupby 前先执行 sorted(..., key=lambda x: x[0]) 确保同类相邻，再在字典推导式里立刻用 sum 消费掉每组子迭代器；最后 accumulate + islice 惰性取出前 3 项前缀和。"
      },
      pitfalls: [
        "调用 `itertools.groupby` 前忘记先按同一 `key` 排序：序列 `['a', 'b', 'a']` 会被切成 3 组（a、b、a）而不是 2 组！",
        "把 `groupby` 产出的子迭代器 `grp` 存进列表等循环结束后再读：外层一往前走，旧的 `grp` 就被清空，必须当场 `list(grp)` 或 `sum(grp)` 消费掉。",
        "给 `defaultdict` 传了 `list()` 而不是 `list`：写成 `defaultdict(list())` 会报 TypeError: first argument must be callable，必须传可调用工厂函数本身（不带括号）。",
        "在读取 `defaultdict` 做查询时无意插入了空键：只要执行 `if d['missing']:` 就会把 `'missing': []` 写入字典；只读探测请用 `d.get('missing')` 或 `key in d`。",
        "对生成器直接用 `gen[:4]` 切片：生成器不支持方括号切片，必须改用 `itertools.islice(gen, 4)`。"
      ],
      takeaways: [
        "Counter.most_common(k) 一行搞定 Top-K 频次统计，defaultdict(list) 一行搞定分组",
        "deque 两端增删均为 O(1)，设置 maxlen 可自动维护定长滑动窗口",
        "itertools.groupby 仅合并相邻同键，使用前务必先按同一 key 排序并当场消费每组",
        "itertools.accumulate 与 islice 均返回惰性迭代器，可与任意生成器无缝组合"
      ],
      questions: [
        {
          q: "对未排序的列表 `data = ['a', 'b', 'a', 'a']` 直接执行 `[k for k, _ in itertools.groupby(data)]`，结果是什么？",
          options: [
            "['a', 'b']",
            "['a', 'b', 'a']",
            "['b', 'a']",
            "抛出 ValueError 提示输入未排序"
          ],
          answer: 1,
          explain: "itertools.groupby 只合并连续相邻的相同键，不会自动全局排序也不会报错：'a'、'b'、连续两个 'a' 会分成三段，因此键序列是 ['a', 'b', 'a']。若想全局按相同键合并，必须先 sorted(data)。A、C、D 均错。"
        },
        {
          q: "以下哪行代码能正确创建一个「缺失键自动初始化为空列表」的 defaultdict？",
          options: [
            "defaultdict([])",
            "defaultdict(list())",
            "defaultdict(list)",
            "defaultdict('list')"
          ],
          answer: 2,
          explain: "defaultdict 的第一个参数必须是「无参可调用对象（工厂函数）」，传入类对象 `list` 时每次缺键都会调用 `list()` 生成一个全新的空列表。A、B、D 传入的是列表实例或字符串，均不可调用，会立刻抛出 TypeError。"
        },
        {
          q: "创建 `q = deque([1, 2, 3], maxlen=3)` 后依次执行 `q.append(4)` 和 `q.append(5)`，`list(q)` 的结果是？",
          options: [
            "[1, 2, 3, 4, 5]",
            "[1, 2, 3]",
            "[3, 4, 5]",
            "抛出 IndexError 提示队列已满"
          ],
          answer: 2,
          explain: "带 maxlen=3 的 deque 是定长循环队列：右侧 append(4) 会自动挤出左侧最老的 1 变成 [2, 3, 4]，再 append(5) 挤出 2 变成 [3, 4, 5]，不会报错也不会扩容。A、B、D 均错。"
        }
      ],
      passRatio: 0.8,
      mission: "使用 collections 与 itertools 处理如下订单列表 `orders = [(\"book\", 45), (\"tech\", 120), (\"book\", 35), (\"food\", 20), (\"tech\", 80), (\"book\", 50)]`，按顺序输出 5 行结果：\n"
        + "1) 用 Counter 统计各类别订单数，打印 top2（most_common(2)）：`top2: [('book', 3), ('tech', 2)]`\n"
        + "2) 用 defaultdict(list) 按类别收集每笔金额，按键排序转为普通 dict 打印：`groups: {'book': [45, 35, 50], 'food': [20], 'tech': [120, 80]}`\n"
        + "3) 先按类别排序再用 itertools.groupby 计算各类别总金额，打印：`totals: {'book': 130, 'food': 20, 'tech': 200}`\n"
        + "4) 用 itertools.accumulate 计算原顺序的累计金额，再用 itertools.islice 取前 4 项打印：`prefix4: [45, 165, 200, 220]`\n"
        + "5) 用 deque(maxlen=3) 依次压入所有订单金额，打印最后保留的 3 笔：`recent3: [20, 80, 50]`",
      starter: "from collections import Counter, defaultdict, deque\n"
        + "import itertools\n\n"
        + "orders = [\n"
        + "    (\"book\", 45),\n"
        + "    (\"tech\", 120),\n"
        + "    (\"book\", 35),\n"
        + "    (\"food\", 20),\n"
        + "    (\"tech\", 80),\n"
        + "    (\"book\", 50),\n"
        + "]\n\n"
        + "# 分别使用 Counter、defaultdict、groupby、accumulate、islice、deque 完成 5 行输出\n",
      hint: "groupby 之前别忘了先 `sorted(orders, key=lambda x: x[0])`；`accumulate(amt for _, amt in orders)` 配合 `islice(..., 4)` 即可惰性取得前 4 项累计金额；`deque((amt for _, amt in orders), maxlen=3)` 可直接传入生成器构造。",
      check: {
        imports: ["collections", "itertools"],
        calls: ["Counter", "defaultdict", "deque", "groupby", "accumulate", "islice"],
        minLines: 14,
        message: "请使用 collections（Counter、defaultdict、deque）和 itertools（groupby、accumulate、islice）完成全部 5 项统计并输出。",
        ok: "collections 与 itertools 六大核心工具运用纯熟。"
      },
      expectedOutput: "top2: [('book', 3), ('tech', 2)]\n"
        + "groups: {'book': [45, 35, 50], 'food': [20], 'tech': [120, 80]}\n"
        + "totals: {'book': 130, 'food': 20, 'tech': 200}\n"
        + "prefix4: [45, 165, 200, 220]\n"
        + "recent3: [20, 80, 50]",
      solution: "from collections import Counter, defaultdict, deque\n"
        + "import itertools\n\n"
        + "orders = [\n"
        + "    (\"book\", 45),\n"
        + "    (\"tech\", 120),\n"
        + "    (\"book\", 35),\n"
        + "    (\"food\", 20),\n"
        + "    (\"tech\", 80),\n"
        + "    (\"book\", 50),\n"
        + "]\n\n"
        + "counts = Counter(cat for cat, _ in orders)\n"
        + "print(f\"top2: {counts.most_common(2)}\")\n\n"
        + "groups = defaultdict(list)\n"
        + "for cat, amt in orders:\n"
        + "    groups[cat].append(amt)\n"
        + "print(f\"groups: {dict(sorted(groups.items()))}\")\n\n"
        + "ordered = sorted(orders, key=lambda x: x[0])\n"
        + "totals = {\n"
        + "    cat: sum(amt for _, amt in grp)\n"
        + "    for cat, grp in itertools.groupby(ordered, key=lambda x: x[0])\n"
        + "}\n"
        + "print(f\"totals: {totals}\")\n\n"
        + "prefix4 = list(itertools.islice(itertools.accumulate(amt for _, amt in orders), 4))\n"
        + "print(f\"prefix4: {prefix4}\")\n\n"
        + "recent = deque((amt for _, amt in orders), maxlen=3)\n"
        + "print(f\"recent3: {list(recent)}\")",
      mastery: [
        "能用 Counter、defaultdict、deque 替代冗长的手工统计与队列代码",
        "牢记 itertools.groupby 先排序后分组、当场消费的原则",
        "能组合 accumulate 与 islice 对惰性数据流进行增量计算与切片"
      ]
    },
    {
      id: 57,
      title: "时间、随机数与命令行参数",
      minutes: 18,
      gist: "掌握 datetime/timedelta 日期推算、random.Random(seed) 可复现抽样，以及 argparse 打造可测试的命令行工具。",
      lesson: "写工程脚本、自动化报表或数据实验时，有三件基础设施几乎天天用到：**日期时间处理**、**可复现随机数**和**命令行参数解析**。\n"
        + "第一件：`datetime` 与 `timedelta`。千万不要自己手算「大月 31 天、闰年 29 天」来做日期加减！用 `datetime.strptime(\"2026-05-01\", \"%Y-%m-%d\")` 把文本解析为日期对象，加上 `timedelta(days=14)` 就能自动跨月、跨年、算闰年，再用 `strftime(\"%Y-%m-%d\")` 格式化输出。记住口诀：**strptime 是 parse（字符串 → 对象），strftime 是 format（对象 → 字符串）**。若涉及跨时区业务，应使用带 `timezone.utc` 的 aware datetime，避免本地时区漂移。\n"
        + "第二件：`random.Random(seed)`。做抽奖、算法模拟或划分训练/测试集时，你往往希望「结果看似随机，但别人复跑时能得到**完全一模一样**的结果」。不要直接调用全局 `random.seed(42)`——那样会污染整个进程里其他模块的随机状态；更专业的做法是创建独立实例 `rng = random.Random(42)`，再调用 `rng.sample(seq, k)`（不放回抽样，绝无重复）或 `rng.choices(seq, k=k)`（有放回抽样，支持权重）。\n"
        + "注意：!!random 模块属于伪随机数，仅适合模拟、抽样与游戏，绝不能用于生成密码或安全令牌!!（安全令牌请用标准库 `secrets`）。\n"
        + "第三件：`argparse.ArgumentParser`。写命令行工具时不要手写 `sys.argv[1]` 脆弱地切下标，用 `add_argument(\"--days\", type=int, default=7)` 就能自动完成类型转换、默认值填充、非法参数报错和 `--help` 帮助文档生成。更棒的是：`parser.parse_args(argv)` 允许传入一个显式字符串列表（例如 `[\"--days\", \"15\"]`），让你在单元测试和本关脚本中不敲命令行也能 100% 确定地验证解析逻辑！",
      example: {
        code: "import argparse\n"
          + "from datetime import datetime, timedelta\n"
          + "import random\n\n"
          + "parser = argparse.ArgumentParser(description=\"Sprint planner\")\n"
          + "parser.add_argument(\"--date\", default=\"2026-05-01\")\n"
          + "parser.add_argument(\"--days\", type=int, default=7)\n"
          + "parser.add_argument(\"--seed\", type=int, default=42)\n\n"
          + "# 显式传入模拟命令行列表，便于确定性运行与测试\n"
          + "args = parser.parse_args([\"--date\", \"2026-05-01\", \"--days\", \"14\", \"--seed\", \"42\"])\n\n"
          + "base = datetime.strptime(args.date, \"%Y-%m-%d\")\n"
          + "due = base + timedelta(days=args.days)\n\n"
          + "rng = random.Random(args.seed)\n"
          + "reviewers = rng.sample([\"A\", \"B\", \"C\", \"D\", \"E\"], 3)\n\n"
          + "print(\"start:\", base.strftime(\"%Y-%m-%d\"))\n"
          + "print(\"due:\", due.strftime(\"%Y-%m-%d\"))\n"
          + "print(\"reviewers:\", reviewers)",
        output: "start: 2026-05-01\n"
          + "due: 2026-05-15\n"
          + "reviewers: ['A', 'E', 'C']",
        explain: "argparse.ArgumentParser 通过 add_argument 自动把字符串 \"14\" 和 \"42\" 转成 int；parse_args 接收模拟参数列表而不是读 sys.argv，因此无论从哪里运行结果都恒定。\n"
          + "datetime.strptime 解析日期后加上 timedelta(days=14) 自动算出 2026-05-15；独立的 random.Random(42) 实例保证每次抽样严格复现 ['A', 'E', 'C']，且不干扰全局 random 状态。"
      },
      pitfalls: [
        "把 `strptime` 和 `strftime` 的大小写格式符搞混：`%m` 是月份、`%M` 是分钟；写成 `%Y-%M-%d` 会把月份当分钟解析导致诡异结果。",
        "忘记在 `add_argument` 里写 `type=int`：命令行传入的参数默认全是 `str`，把 `args.days`（字符串）传给 `timedelta(days=...)` 会直接抛 TypeError。",
        "混淆 `sample` 和 `choices`：`sample(seq, k)` 是不放回抽样（元素不重复，且 `k > len(seq)` 会报错）；`choices(seq, k=k)` 是有放回抽样（可能抽到重复元素）。",
        "直接用全局 `random.seed()` 而非独立的 `random.Random(seed)`：大型项目里别的库也可能调用全局 random，导致你的复现序列悄悄跑偏。",
        "在可复用函数里直接调用不带参数的 `parser.parse_args()`：在 pytest 等测试框架下运行会意外去解析 pytest 自己的命令行选项而报错；应把 `argv=None` 作为可选参数传入 `parse_args(argv)`。"
      ],
      takeaways: [
        "strptime 把字符串解析成 datetime，strftime 把 datetime 格式化成字符串，偏移计算交给 timedelta",
        "用独立实例 random.Random(seed) 保证实验与抽样 100% 可复现且不污染全局状态",
        "sample 不放回无重复，choices 有放回可加权；安全场景应使用 secrets 模块",
        "argparse.ArgumentParser 配合 parse_args(argv) 让 CLI 工具既专业又易于自动化测试"
      ],
      questions: [
        {
          q: "关于 `datetime.strptime` 与 `datetime.strftime` 以及格式符的说法，正确的是？",
          options: [
            "strftime 用来把字符串解析成 datetime，strptime 用来格式化输出",
            "`%Y-%M-%d` 表示 年-月-日",
            "strptime 把字符串解析成 datetime 对象，strftime 把对象格式化成字符串，且月份是 `%m`（小写）",
            "timedelta 只能加减秒数，不能按天（days）偏移"
          ],
          answer: 2,
          explain: "p 代表 parse（解析），f 代表 format（格式化）；日期格式中 `%m` 是两位月份，`%M` 是分钟，因此 `%Y-%m-%d` 才是年-月-日。A 说反了；B 错把分钟当月份；D 错：timedelta 直接支持 days、hours、minutes、seconds、weeks。"
        },
        {
          q: "想从 6 位候选人里随机抽出 3 位互不重复的获奖者，并且要求每次使用相同 seed=42 时结果完全一致、不干扰其他模块的随机数，最佳写法是？",
          options: [
            "random.choices(candidates, k=3)",
            "random.Random(42).sample(candidates, 3)",
            "random.seed(42); random.choices(candidates, k=3)",
            "random.randint(0, 5)"
          ],
          answer: 1,
          explain: "random.Random(42) 创建独立的伪随机数生成器避免污染全局状态，`.sample(candidates, 3)` 执行不放回抽样保证 3 位获奖者绝不重复。A 和 C 错：choices 是有放回抽样，可能抽到同一个人，且 C 污染全局种子。D 错：只能生成一个整数下标。"
        },
        {
          q: "为什么编写带 `argparse` 的 CLI 函数时，推荐写成 `def parse_cli(argv=None): return parser.parse_args(argv)`？",
          options: [
            "因为 Python 3.10 禁止不传参数调用 parse_args()",
            "当 argv 为 None 时默认读取 sys.argv[1:]，而在测试时可直接传入自定义列表如 `['--days', '5']`",
            "这样能让参数解析速度提升 10 倍",
            "不传 argv 参数就无法使用 type=int"
          ],
          answer: 1,
          explain: "argparse.ArgumentParser.parse_args(None) 会自动回退到读取命令行真实的 sys.argv[1:]，而传入显式字符串列表时直接解析该列表，既满足命令行直接运行又方便单元测试。A、C、D 均不正确。"
        }
      ],
      passRatio: 0.8,
      mission: "编写一个可复现的「截止日与抽签配置解析器」：\n"
        + "1) 定义函数 parse_cli(argv=None)：创建 argparse.ArgumentParser，添加四个选项参数：\n"
        + "   - --start（默认 \"2026-03-10\"）\n"
        + "   - --days（type=int，默认 10）\n"
        + "   - --pick（type=int，默认 3）\n"
        + "   - --seed（type=int，默认 42）\n"
        + "   返回 parser.parse_args(argv)。\n"
        + "2) 调用 `args = parse_cli([\"--start\", \"2026-06-01\", \"--days\", \"15\", \"--pick\", \"3\", \"--seed\", \"42\"])`。\n"
        + "3) 用 datetime.strptime(args.start, \"%Y-%m-%d\") 加上 timedelta(days=args.days)，格式化成 \"%Y-%m-%d\" 得到 deadline。\n"
        + "4) 用 `rng = random.Random(args.seed)` 从 `candidates = [\"Alice\", \"Bob\", \"Cara\", \"Dan\", \"Eva\", \"Frank\"]` 中不放回抽取 `args.pick` 人（`rng.sample(...)`）。\n"
        + "5) 按顺序输出三行：deadline、winners 和 seed。",
      starter: "import argparse\n"
        + "from datetime import datetime, timedelta\n"
        + "import random\n\n"
        + "def parse_cli(argv=None):\n"
        + "    # 创建 ArgumentParser 并添加 --start / --days / --pick / --seed\n"
        + "    pass\n\n"
        + "candidates = [\"Alice\", \"Bob\", \"Cara\", \"Dan\", \"Eva\", \"Frank\"]\n"
        + "# 解析指定参数列表，计算 deadline 并用 Random(args.seed).sample 抽样输出\n",
      hint: "注意 --days、--pick、--seed 都要加 type=int，否则会保持 str 类型；deadline 用 `(datetime.strptime(args.start, \"%Y-%m-%d\") + timedelta(days=args.days)).strftime(\"%Y-%m-%d\")` 计算。",
      check: {
        imports: ["datetime", "random", "argparse"],
        require: {
          funcs: ["parse_cli"]
        },
        calls: ["ArgumentParser", ".add_argument", ".parse_args", "timedelta", "Random", ".sample"],
        minLines: 14,
        message: "需要定义 parse_cli 使用 ArgumentParser/add_argument/parse_args，并用 datetime+timedelta 与 random.Random(seed).sample 计算并输出三行结果。",
        ok: "datetime、可复现 Random 与可测试 argparse 全部掌握到位。"
      },
      expectedOutput: "deadline: 2026-06-16\n"
        + "winners: ['Frank', 'Alice', 'Eva']\n"
        + "seed: 42",
      solution: "import argparse\n"
        + "from datetime import datetime, timedelta\n"
        + "import random\n\n"
        + "def parse_cli(argv=None):\n"
        + "    parser = argparse.ArgumentParser(description=\"Draw and deadline CLI\")\n"
        + "    parser.add_argument(\"--start\", default=\"2026-03-10\")\n"
        + "    parser.add_argument(\"--days\", type=int, default=10)\n"
        + "    parser.add_argument(\"--pick\", type=int, default=3)\n"
        + "    parser.add_argument(\"--seed\", type=int, default=42)\n"
        + "    return parser.parse_args(argv)\n\n"
        + "candidates = [\"Alice\", \"Bob\", \"Cara\", \"Dan\", \"Eva\", \"Frank\"]\n"
        + "args = parse_cli([\"--start\", \"2026-06-01\", \"--days\", \"15\", \"--pick\", \"3\", \"--seed\", \"42\"])\n"
        + "start_dt = datetime.strptime(args.start, \"%Y-%m-%d\")\n"
        + "deadline = (start_dt + timedelta(days=args.days)).strftime(\"%Y-%m-%d\")\n"
        + "rng = random.Random(args.seed)\n"
        + "winners = rng.sample(candidates, args.pick)\n\n"
        + "print(f\"deadline: {deadline}\")\n"
        + "print(f\"winners: {winners}\")\n"
        + "print(f\"seed: {args.seed}\")",
      mastery: [
        "能用 datetime.strptime / strftime 与 timedelta 安全处理日期解析与偏移",
        "能用 random.Random(seed) 编写可复现、不污染全局状态的随机抽样代码",
        "能用 argparse.ArgumentParser 与 parse_args(argv) 构建规范且可测试的 CLI"
      ]
    },
    {
      id: 58,
      title: "算法复杂度与双指针/哈希表实战",
      minutes: 20,
      gist: "认清 Python 容器操作的时间复杂度，用「哈希表空间换时间」与「滑动窗口双指针」把 O(n^2) 暴力降维成 O(n)。",
      lesson: "在 Python 里写算法，首先要刻进骨子里的是一张**内置容器复杂度表**：\n"
        + "对 `list` 而言，按下标取值 `a[i]` 和尾部 `append`/`pop()` 是均摊 O(1)，但 `x in a`、`a.index(x)`、`a.pop(0)` 和 `a.insert(0, x)` 全都是 O(n)！如果在循环里套一个 `if x in seen_list:`，代码看着只有一层 for，实际已经悄悄退化成 O(n^2)。\n"
        + "而对基于哈希表的 `dict` 和 `set` 而言，查找 `x in d`、插入、删除全都是均摊 **O(1)**！这就是优化算法的第一把利剑——**哈希表（以空间换时间）**。\n"
        + "以最经典的「两数之和（Two Sum）」为例：暴力写法用两层循环枚举所有 (i, j)，时间复杂度 O(n^2)。换成哈希表 `seen = {}`（记录 `数值 -> 下标`），只遍历一次数组：每看到 `num`，立刻算差值 `need = target - num`，去 `seen` 里 O(1) 查询 `need` 是否已经出现过——命中就直接返回 `(seen[need], i)`，没命中再把当前 `seen[num] = i` 存进去。总时间直接从 O(n^2) 降为 ==O(n)==。\n"
        + "第二把利剑是**双指针与滑动窗口（Sliding Window）**，专治「连续子数组 / 连续子串」问题。以「最长无重复字符子串」为例：右指针 `right` 一路向右扩张吞入新字符 `ch`，同时用字典 `last_pos` 记录每个字符最近一次出现的下标；如果发现 `ch` 之前出现过且下标落在当前窗口内（`last_pos[ch] >= left`），就立刻把左指针 `left` 直接跳到 `last_pos[ch] + 1` 把重复字符甩出窗口！\n"
        + "核心：==滑动窗口里左右指针都只向右走、绝不回头==，因此每个字符最多进窗口一次、出窗口一次，整个算法严格保持 O(n) 时间复杂度！注意更新 left 时必须判断 `last_pos[ch] >= left`（或写 `left = max(left, last_pos[ch] + 1)`），否则碰到窗口左侧早已淘汰的旧字符会让 left 倒退回去！",
      example: {
        code: "def two_sum_bruteforce_steps(nums, target):\n"
          + "    steps = 0\n"
          + "    for i in range(len(nums)):\n"
          + "        for j in range(i + 1, len(nums)):\n"
          + "            steps += 1\n"
          + "            if nums[i] + nums[j] == target:\n"
          + "                return (i, j), steps\n"
          + "    return None, steps\n\n"
          + "def two_sum_hash_steps(nums, target):\n"
          + "    seen = {}\n"
          + "    steps = 0\n"
          + "    for i, num in enumerate(nums):\n"
          + "        steps += 1\n"
          + "        need = target - num\n"
          + "        if need in seen:\n"
          + "            return (seen[need], i), steps\n"
          + "        seen[num] = i\n"
          + "    return None, steps\n\n"
          + "def sorted_pair_sum(sorted_nums, target):\n"
          + "    \"\"\"有序数组对撞双指针：O(n) 时间、O(1) 额外空间。\"\"\"\n"
          + "    left, right = 0, len(sorted_nums) - 1\n"
          + "    while left < right:\n"
          + "        total = sorted_nums[left] + sorted_nums[right]\n"
          + "        if total == target:\n"
          + "            return left, right\n"
          + "        if total < target:\n"
          + "            left += 1\n"
          + "        else:\n"
          + "            right -= 1\n"
          + "    return None\n\n"
          + "arr = [1, 3, 5, 7, 9, 11, 13, 15]\n"
          + "pair_b, steps_b = two_sum_bruteforce_steps(arr, 28)\n"
          + "pair_h, steps_h = two_sum_hash_steps(arr, 28)\n"
          + "print(f\"bruteforce: {pair_b} in {steps_b} steps\")\n"
          + "print(f\"hash_table: {pair_h} in {steps_h} steps\")\n"
          + "print(f\"two_pointers: {sorted_pair_sum(arr, 20)}\")",
        output: "bruteforce: (6, 7) in 28 steps\n"
          + "hash_table: (6, 7) in 8 steps\n"
          + "two_pointers: (2, 7)",
        explain: "在长度仅 8 的数组上找最后两个数之和 28，暴力两层循环跑了 28 步，而哈希表一次遍历只用了 8 步——当数组长到 10 万时，两者差距会拉大到 50 亿步 vs 10 万步。\n"
          + "sorted_pair_sum 展示了双指针的另一种常见形态「对撞指针」：数组有序时，和偏小就把 left 右移、和偏大就把 right 左移，连哈希表的 O(n) 空间都省掉了。"
      },
      pitfalls: [
        "在滑动窗口里漏判 `last_pos[ch] >= left`：遇到窗口左边界之外早已过期字符（例如处理 \"abba\" 的最后一个 'a' 时），如果直接 `left = last_pos['a'] + 1`，left 会从 2 倒退回 1，把重复的 'b' 又圈回窗口！",
        "两数之和先一次性把所有元素放进字典再去查，却没排除 `i == j`：目标为 6 且数组含单个 3 时，会错误把下标 (0, 0) 自己和自己配对；一边查一边存入 `seen` 天然避免自我配对。",
        "在 for 循环内部反复做 `if x in my_list:` 或 `my_list.pop(0)`：表面一层循环，实际隐含 O(n) 扫描或搬移，整体退化成 O(n^2)。",
        "在滑动窗口里每次都用切片 `s[left:right+1]` 做 `ch in s[left:right+1]` 检查重复：切片和线性查找都是 O(窗口长度)，导致整体退化为 O(n^2)，应该用 dict/set O(1) 判重。",
        "计算窗口长度时漏掉 `+ 1`：闭区间 `[left, right]` 的元素个数是 `right - left + 1`，不是 `right - left`。"
      ],
      takeaways: [
        "dict/set 查找均摊 O(1)，list 查找与头部 pop(0) 为 O(n)，选对容器决定数量级",
        "两数之和一边遍历一边查 `target - num in seen`，严格 O(n) 且不会自己配自己",
        "滑动窗口用 left/right 双指针单向推进，配合 `last_pos` 字典在 O(n) 内定位最长无重复子串",
        "移动左指针时务必保证不回退：`if ch in last_pos and last_pos[ch] >= left: left = last_pos[ch] + 1`"
      ],
      questions: [
        {
          q: "对长度为 n 的列表 `a` 与集合 `s`，以下哪组操作的时间复杂度均为 O(1)（均摊）？",
          options: [
            "`x in a` 和 `a.pop(0)`",
            "`x in s` 和 `a.append(x)`",
            "`a.insert(0, x)` 和 `s.add(x)`",
            "`x in a` 和 `x in s`"
          ],
          answer: 1,
          explain: "集合 `s` 基于哈希表，`x in s` 均摊 O(1)；列表 `a` 是动态数组，尾部 `a.append(x)` 均摊 O(1)。A、C、D 中的 `x in a`、`a.pop(0)`、`a.insert(0, x)` 都需要线性扫描或整体挪动元素，均为 O(n)。"
        },
        {
          q: "用滑动窗口求 `\"abba\"` 的最长无重复字符子串时，当右指针走到最后一个 `'a'`（下标 3），此时 `left = 2`，`last_pos['a'] = 0`。如果错误写成 `left = last_pos['a'] + 1` 而没判断 `>= left`，会发生什么？",
          options: [
            "不会有任何影响，答案依然正确",
            "left 会从 2 倒退回 1，导致窗口变成 `\"bba\"` 反而包含了重复字符 'b'",
            "程序直接抛出 IndexError",
            "窗口长度变成负数"
          ],
          answer: 1,
          explain: "下标 0 处的旧 'a' 早就落在当前左边界 left=2 之外了，不构成重复；若不加 `last_pos[ch] >= left`（或 `max(left, last_pos[ch] + 1)`），left 会倒退到 1，重新把两个 'b' 包进窗口，算出错误长度 3（正确最长无重复子串长度应为 2）。A、C、D 均错。"
        },
        {
          q: "在 O(n) 两数之和算法中，为什么推荐「先查 `need in seen`，没找到再 `seen[num] = i`」而不是先把整个数组全写入字典？",
          options: [
            "边查边存天然避免同一个元素和自己配对（如 target=6、数组只有一个 3），还能正确处理重复数值（如 [3, 3], target=6）",
            "因为 Python 字典不允许事先用循环填充",
            "先建字典会导致时间复杂度变成 O(n^2)",
            "边查边存可以节省掉字典内存，变成 O(1) 空间"
          ],
          answer: 0,
          explain: "先查后存有两个绝佳好处：当遇到单个 3（target=6）时字典里还没有自己，不会误返 (i, i)；当遇到第二个 3 时字典里正好存着第一个 3 的下标，立刻正确返回 (0, 1)，而预先建字典会把第一个 3 的下标覆盖掉！B、C、D 均错。"
        }
      ],
      passRatio: 0.8,
      mission: "实现两个经典 O(n) 算法函数并运行验证：\n"
        + "1) `two_sum(nums, target)`：使用哈希字典 `seen = {}` 和 `enumerate(nums)` 一次遍历找出两数之和等于 target 的下标元组 `(i, j)`（满足 `i < j`），找不到返回 None。\n"
        + "2) `longest_unique_substring(s)`：使用滑动窗口（`left = 0` + `last_pos = {}` + `enumerate(s)`）一次遍历找出最长无重复字符子串，返回 `(best_len, best_sub)`（长度相同时保留最早出现的一个）。\n"
        + "3) 运行以下 5 组测试并按格式打印：\n"
        + "   - `two_sum([2, 7, 11, 15], 9)`\n"
        + "   - `two_sum([3, 2, 4], 6)`\n"
        + "   - `longest_unique_substring(\"abcabcbb\")`\n"
        + "   - `longest_unique_substring(\"pwwkew\")`\n"
        + "   - `longest_unique_substring(\"dvdf\")`",
      starter: "def two_sum(nums, target):\n"
        + "    # 用哈希字典 seen 和 enumerate 一次遍历实现 O(n) 两数之和\n"
        + "    pass\n\n"
        + "def longest_unique_substring(s):\n"
        + "    # 用滑动窗口 left + last_pos 字典实现 O(n) 最长无重复子串\n"
        + "    # 返回 (max_len, best_sub)\n"
        + "    pass\n\n"
        + "# 运行 5 组测试并按预期格式输出\n",
      hint: "在 longest_unique_substring 里遍历 `for right, ch in enumerate(s):`，若 `ch in last_pos and last_pos[ch] >= left:` 则 `left = last_pos[ch] + 1`，然后更新 `last_pos[ch] = right`，若 `right - left + 1 > best_len:`（严格大于保证并列时保留最先出现的）就更新 `best_len` 与 `best_start = left`，最后切片返回 `(best_len, s[best_start : best_start + best_len])`。",
      check: {
        require: {
          funcs: ["two_sum", "longest_unique_substring"],
          dict: true,
          for: true,
          return: true
        },
        calls: ["enumerate"],
        minLines: 18,
        message: "需要定义 two_sum 和 longest_unique_substring，使用字典与 enumerate 实现 O(n) 算法并输出 5 组测试结果。",
        ok: "哈希表两数之和与滑动窗口最长无重复子串结构清晰、复杂度达标。"
      },
      expectedOutput: "two_sum_1: (0, 1)\n"
        + "two_sum_2: (1, 2)\n"
        + "window_1: (3, 'abc')\n"
        + "window_2: (3, 'wke')\n"
        + "window_3: (3, 'vdf')",
      solution: "def two_sum(nums, target):\n"
        + "    seen = {}\n"
        + "    for i, num in enumerate(nums):\n"
        + "        need = target - num\n"
        + "        if need in seen:\n"
        + "            return seen[need], i\n"
        + "        seen[num] = i\n"
        + "    return None\n\n"
        + "def longest_unique_substring(s):\n"
        + "    last_pos = {}\n"
        + "    left = 0\n"
        + "    best_len = 0\n"
        + "    best_start = 0\n"
        + "    for right, ch in enumerate(s):\n"
        + "        if ch in last_pos and last_pos[ch] >= left:\n"
        + "            left = last_pos[ch] + 1\n"
        + "        last_pos[ch] = right\n"
        + "        cur_len = right - left + 1\n"
        + "        if cur_len > best_len:\n"
        + "            best_len = cur_len\n"
        + "            best_start = left\n"
        + "    return best_len, s[best_start : best_start + best_len]\n\n"
        + "print(f\"two_sum_1: {two_sum([2, 7, 11, 15], 9)}\")\n"
        + "print(f\"two_sum_2: {two_sum([3, 2, 4], 6)}\")\n"
        + "print(f\"window_1: {longest_unique_substring('abcabcbb')}\")\n"
        + "print(f\"window_2: {longest_unique_substring('pwwkew')}\")\n"
        + "print(f\"window_3: {longest_unique_substring('dvdf')}\")",
      mastery: [
        "能快速估算 Python 列表、字典、集合常见操作的时间复杂度",
        "能用哈希字典把两数之和从 O(n^2) 优化至 O(n)",
        "能写出无指针回退 Bug 的滑动窗口算法解决连续子串问题"
      ]
    },
    {
      id: 59,
      title: "栈、队列、堆与二分查找",
      minutes: 20,
      gist: "把四大高频数据结构直接映射到 Python 标准库：list 作栈、deque 做 BFS 队列、heapq 解 Top-K 优先队列、bisect 做 O(log n) 二分定位。",
      lesson: "在算法题和后台服务里，栈、队列、堆和二分查找几乎覆盖了大半核心场景。Python 并不需要你每次都从零手写指针链表或手搓堆调整，标准库已经准备好了久经考验的高效实现：\n"
        + "1) **栈（LIFO 后进先出）**：直接用普通 `list` 的 `append()` 入栈、`pop()` 出栈，均为 O(1)，适合括号匹配、撤销重做、深度优先搜索（DFS）。\n"
        + "2) **队列（FIFO 先进先出）与 BFS**：务必使用 `collections.deque`，右端 `append()` 入队、左端 `popleft()` 出队（均 O(1)）。在无权图或迷宫里寻找「最少步数 / 最短路径」时，广度优先搜索（BFS）按层扩张，第一次到达目标节点时的步数一定是最短距离；注意一定要用 `visited` 集合在**入队瞬间**就标记已访问，防止同一节点被重复入队导致爆炸或死循环。\n"
        + "3) **优先队列 / 堆（`heapq`）**：Python 的 `heapq` 提供的是**最小堆**（堆顶 `heap[0]` 永远是最小元素，`heappush` 与 `heappop` 均为 O(log n)）。求海量数据中「最大的 k 个元素（Top-K）」的经典技巧非常巧妙：==维护一个大小不超过 k 的最小堆==！每来一个新数就 `heappush` 进去，只要 `len(heap) > k` 就立刻 `heappop` 踢掉当前最小的那一个——遍历结束后，留在堆里的恰好就是全局最大的 k 个数！总复杂度仅 O(n log k)，远优于全量排序 O(n log n)（如果想把最小堆当最大堆用，则可将数值取负号存入）。\n"
        + "4) **二分查找（`bisect`）**：对**已排序**列表，`bisect_left(a, x)` 返回第一个 `>= x` 的插入下标，`bisect_right(a, x)` 返回第一个 `> x` 的插入下标，均为 O(log n)。它不仅能极速查找元素，还能优雅实现「分数分档」「区间阶梯计费」；配合 `bisect.insort(a, x)` 可直接按序插入（注意插入搬移元素仍是 O(n)）。",
      example: {
        code: "import bisect\n"
          + "from collections import deque\n"
          + "import heapq\n\n"
          + "# 1) 栈：括号匹配\n"
          + "def is_balanced(expr):\n"
          + "    pairs = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}\n"
          + "    stack = []\n"
          + "    for ch in expr:\n"
          + "        if ch in \"([{\":\n"
          + "            stack.append(ch)\n"
          + "        elif ch in pairs:\n"
          + "            if not stack or stack.pop() != pairs[ch]:\n"
          + "                return False\n"
          + "    return not stack\n\n"
          + "# 2) 优先队列（最小堆）按优先级出队\n"
          + "tasks = []\n"
          + "for prio, name in [(3, \"backup\"), (1, \"alert\"), (2, \"sync\")]:\n"
          + "    heapq.heappush(tasks, (prio, name))\n"
          + "order = [heapq.heappop(tasks)[1] for _ in range(len(tasks))]\n\n"
          + "# 3) bisect 有序插入与定位\n"
          + "sorted_ids = [10, 20, 20, 35]\n"
          + "pos_l = bisect.bisect_left(sorted_ids, 20)\n"
          + "pos_r = bisect.bisect_right(sorted_ids, 20)\n"
          + "bisect.insort(sorted_ids, 25)\n\n"
          + "# 4) deque 实现无权图 BFS 遍历顺序\n"
          + "graph = {\"S\": [\"A\", \"B\"], \"A\": [\"C\"], \"B\": [\"C\", \"D\"], \"C\": [], \"D\": []}\n"
          + "q = deque([\"S\"])\n"
          + "visited = {\"S\"}\n"
          + "bfs_order = []\n"
          + "while q:\n"
          + "    node = q.popleft()\n"
          + "    bfs_order.append(node)\n"
          + "    for nxt in graph[node]:\n"
          + "        if nxt not in visited:\n"
          + "            visited.add(nxt)\n"
          + "            q.append(nxt)\n\n"
          + "print(\"balanced:\", is_balanced(\"{[()]}\"), is_balanced(\"([)]\")) \n"
          + "print(\"prio_order:\", order)\n"
          + "print(f\"bisect 20: left={pos_l}, right={pos_r}, after_insort={sorted_ids}\")\n"
          + "print(\"bfs_order:\", bfs_order)",
        output: "balanced: True False\n"
          + "prio_order: ['alert', 'sync', 'backup']\n"
          + "bisect 20: left=1, right=3, after_insort=[10, 20, 20, 25, 35]\n"
          + "bfs_order: ['S', 'A', 'B', 'C', 'D']",
        explain: "四个经典结构一网打尽：栈用 list 匹配嵌套括号；heapq 把 (优先级, 任务名) 压入最小堆后自然按优先级 1→2→3 弹出；bisect_left 与 bisect_right 精准定位了重复元素 20 的左右边界（下标 1 和 3）；BFS 则在把邻居压入 deque 的同时立刻加入 visited，避免节点 C 被 A 和 B 重复入队。"
      },
      pitfalls: [
        "在 BFS 里等到「出队时」才加入 `visited`：会导致同一层的多个父节点把同一个子节点重复压入队列多次，在大图上性能雪崩。",
        "用 `list.pop(0)` 写 BFS 队列：每次出队都搬移整个列表，把 O(V+E) 的 BFS 拖慢成 O(V^2)，必须改用 `deque.popleft()`。",
        "以为 `heapq` 维护的是完全排序的列表：堆只保证 `heap[0]` 是最小值，其余元素仅满足堆序性质，直接打印 `heap` 并不是有序列表；要按序取出需反复 `heappop` 或最后 `sorted(heap)`。",
        "对未排序的列表调用 `bisect_left` / `bisect_right`：二分查找的前提是序列单调递增，列表无序时 bisect 不会报错但结果完全错误。",
        "用 `bisect_left` 还是 `bisect_right` 划分区间边界搞反：如分界点 `[60, 70, 80, 90]`，考 60 分应归入 D 档（下标 1）而不是 F 档（下标 0），因此正好踩在边界上要向右落，必须用 `bisect_right`！"
      ],
      takeaways: [
        "list 做栈（append/pop）、deque 做队列与 BFS（append/popleft），两端操作均 O(1)",
        "BFS 务必在「入队时」就标记 visited，保证每个节点只进队一次",
        "heapq 是最小堆，维护容量为 k 的最小堆可在 O(n log k) 内求最大 Top-K",
        "bisect_left 找第一个 >= x 的位置，bisect_right 找第一个 > x 的位置，适合有序定位与区间分档"
      ],
      questions: [
        {
          q: "想从 100 万条分数流里只挑出最大的 5 个分数（Top-5），用 `heapq` 应该维护什么样的堆？",
          options: [
            "维护一个大小不超过 5 的最小堆：每来一个数就压入，超过 5 个时弹出堆顶最小值",
            "把 100 万个数全部压进最小堆再弹出 999995 次",
            "维护一个大小不超过 5 的最大堆，超过 5 个时弹出最大值",
            "必须先把 100 万个数存入集合再去排序"
          ],
          answer: 0,
          explain: "求最大 Top-K 时维护容量为 k 的最小堆，堆顶正好是当前「前 k 名里的守门员（最小值）」，一旦超过 k 个就踢掉最小的，最终留下的就是全局最大的 k 个，空间仅 O(k)、时间 O(n log k)。B 错：空间 O(n) 且耗时 O(n log n)。C 错：弹出最大值会把真正的大数扔掉！D 错：集合还会去重且需要 O(n) 空间与全排序。"
        },
        {
          q: "使用分数阈值 `cutoffs = [60, 70, 80, 90]` 与等级 `\"FDCBA\"` 做成绩映射，要求 60 分正好属于 `'D'`、90 分正好属于 `'A'`，应该调用？",
          options: [
            "bisect.bisect_left(cutoffs, score)",
            "bisect.bisect_right(cutoffs, score)",
            "bisect.insort(cutoffs, score)",
            "heapq.heappush(cutoffs, score)"
          ],
          answer: 1,
          explain: "对于 score=60，bisect_left 返回 0（对应 'F'，错了），而 bisect_right 返回第一个严格大于 60 的下标 1（对应 'D'）；对于 score=90，bisect_right 返回 4（对应 'A'），完全匹配「大于等于阈值即晋级」的规则。C 和 D 会破坏性地修改 cutoffs 列表。"
        },
        {
          q: "在无权图 BFS 求起点到终点的最短步数时，为什么推荐在「把邻居加入队列时」就立刻加入 `visited` 集合，而不是「从队列弹出时」再加入？",
          options: [
            "因为出队时集合不支持 add() 方法",
            "提前标记可避免同一节点在尚未出队前被多个前驱节点重复压入队列，防止队列膨胀和重复计算",
            "出队时标记会导致最短距离算错",
            "只有入队时标记才能使用 deque"
          ],
          answer: 1,
          explain: "在网状图/网格中，节点 C 可能同时是 A 和 B 的邻居；如果等出队才标记 visited，A 和 B 都会把 C 压进队列，最坏情况会导致队列呈指数级重复膨胀。入队瞬间即加入 visited 可保证每个节点最多入队一次。A、C、D 均错。"
        }
      ],
      passRatio: 0.8,
      mission: "综合运用 heapq、bisect 和 deque 实现三个高频算法函数：\n"
        + "1) `top_k_scores(scores, k)`：维护一个长度不超过 k 的最小堆（使用 `heapq.heappush` 和 `heapq.heappop`），找出最大的 k 个分数并按**降序**列表返回。\n"
        + "2) `grade_score(score)`：用 `bisect.bisect_right([60, 70, 80, 90], score)` 作为下标从 `\"FDCBA\"` 返回对应等级字母。\n"
        + "3) `bfs_shortest(graph, start, target)`：用 `deque([(start, 0)])` 和 `visited = {start}` 在无权有向图邻接表上做 BFS，返回从 start 到 target 的最少边数（不可达返回 -1）。\n"
        + "4) 用固定测试数据运行并按格式输出 4 行：\n"
        + "   - `top_k_scores([72, 95, 88, 61, 99, 84, 91], 3)`\n"
        + "   - `[grade_score(s) for s in [55, 60, 79, 80, 92]]`\n"
        + "   - 图 `graph = {\"A\": [\"B\", \"C\"], \"B\": [\"D\"], \"C\": [\"D\", \"E\"], \"D\": [\"F\"], \"E\": [\"F\"], \"F\": []}` 上分别调用 `bfs_shortest(graph, \"A\", \"F\")` 与 `bfs_shortest(graph, \"D\", \"A\")`。",
      starter: "import bisect\n"
        + "from collections import deque\n"
        + "import heapq\n\n"
        + "def top_k_scores(scores, k):\n"
        + "    # 维护大小不超过 k 的最小堆，最后降序返回\n"
        + "    pass\n\n"
        + "def grade_score(score):\n"
        + "    # 使用 bisect.bisect_right([60, 70, 80, 90], score) 映射到 \"FDCBA\"\n"
        + "    pass\n\n"
        + "def bfs_shortest(graph, start, target):\n"
        + "    # 使用 deque 与 visited 集合实现无权图最短路径\n"
        + "    pass\n\n"
        + "# 按题目要求运行测试并打印 4 行输出\n",
      hint: "top_k_scores 里对每个 s 执行 heapq.heappush(heap, s)，若 len(heap) > k 就 heapq.heappop(heap)，最后返回 sorted(heap, reverse=True)。bfs_shortest 里每次 node, dist = q.popleft()，若 node == target 直接返回 dist，遍历邻居时先判断 nxt not in visited 再标记并压入 (nxt, dist + 1)。",
      check: {
        imports: ["heapq", "bisect", "collections"],
        require: {
          funcs: ["top_k_scores", "grade_score", "bfs_shortest"],
          while: true,
          set: true
        },
        calls: ["heappush", "heappop", "bisect_right", "deque", ".popleft"],
        minLines: 24,
        message: "需要实现 top_k_scores（heappush/heappop）、grade_score（bisect_right）和 bfs_shortest（deque/popleft + while + visited set）。",
        ok: "最小堆 Top-K、二分分档与 deque BFS 全部实现规范！"
      },
      expectedOutput: "top3: [99, 95, 91]\n"
        + "grades: ['F', 'D', 'C', 'B', 'A']\n"
        + "dist_A_F: 3\n"
        + "dist_D_A: -1",
      solution: "import bisect\n"
        + "from collections import deque\n"
        + "import heapq\n\n"
        + "def top_k_scores(scores, k):\n"
        + "    heap = []\n"
        + "    for s in scores:\n"
        + "        heapq.heappush(heap, s)\n"
        + "        if len(heap) > k:\n"
        + "            heapq.heappop(heap)\n"
        + "    return sorted(heap, reverse=True)\n\n"
        + "def grade_score(score):\n"
        + "    idx = bisect.bisect_right([60, 70, 80, 90], score)\n"
        + "    return \"FDCBA\"[idx]\n\n"
        + "def bfs_shortest(graph, start, target):\n"
        + "    q = deque([(start, 0)])\n"
        + "    visited = {start}\n"
        + "    while q:\n"
        + "        node, dist = q.popleft()\n"
        + "        if node == target:\n"
        + "            return dist\n"
        + "        for nxt in graph.get(node, []):\n"
        + "            if nxt not in visited:\n"
        + "                visited.add(nxt)\n"
        + "                q.append((nxt, dist + 1))\n"
        + "    return -1\n\n"
        + "scores = [72, 95, 88, 61, 99, 84, 91]\n"
        + "graph = {\n"
        + "    \"A\": [\"B\", \"C\"],\n"
        + "    \"B\": [\"D\"],\n"
        + "    \"C\": [\"D\", \"E\"],\n"
        + "    \"D\": [\"F\"],\n"
        + "    \"E\": [\"F\"],\n"
        + "    \"F\": [],\n"
        + "}\n"
        + "print(f\"top3: {top_k_scores(scores, 3)}\")\n"
        + "print(f\"grades: {[grade_score(s) for s in [55, 60, 79, 80, 92]]}\")\n"
        + "print(f\"dist_A_F: {bfs_shortest(graph, 'A', 'F')}\")\n"
        + "print(f\"dist_D_A: {bfs_shortest(graph, 'D', 'A')}\")",
      mastery: [
        "能用容量为 k 的最小堆在 O(n log k) 内求解 Top-K 问题",
        "能准确分辨 bisect_left 与 bisect_right 并用于有序定位与区间映射",
        "能用 deque + visited 集合写出标准的无权图 BFS 最短路径算法"
      ]
    },
    {
      id: 60,
      title: "排序、分治与动态规划入门",
      minutes: 22,
      gist: "善用 Timsort 多字段 key 排序，理清分治递归为何会超时，用记忆化搜索与自底向上 DP 攻克背包与最长递增子序列。",
      lesson: "Python 内置的 `sorted()` 和 `list.sort()` 使用的是工业级**Timsort**算法：最坏也是 O(n log n)，并且是**稳定排序**（键值相等的元素保持原有相对顺序）。做多字段混合升降序排序时，最简洁的技巧是让 `key=lambda x: (-x[1], x[2], x[0])`——数值型字段前面加个负号 `-` 就自然变成降序，其余字段保持升序，一行搞定！\n"
        + "再来看算法进阶的分水岭——从「分治递归」迈向「动态规划（Dynamic Programming, DP）」。分治法（如归并排序）把问题切成互不重叠的子问题；但像爬楼梯、0-1 背包、最长递增子序列（LIS）这类问题存在大量**重叠子问题**和**最优子结构**——如果直接暴力递归，同一个状态会被反复算上百万次，复杂度爆炸成指数级 O(2^n)。\n"
        + "动态规划用一张表记住算过的子问题答案，把指数时间压成多项式时间，主要有两种写法：\n"
        + "1) **自顶向下记忆化搜索（Top-Down Memoization）**：保持直觉的递归写法，只在函数上贴一行 `@functools.lru_cache(maxsize=None)`（Python 3.9+ 可直接用 `@functools.cache`），相同参数的递归调用瞬间查表返回。\n"
        + "2) **自底向上制表 DP（Bottom-Up Tabulation）**：先定义 `dp` 数组含义和初始边界，再用循环从小问题推到大问题，没有递归栈深度限制，且常常能做空间压缩。\n"
        + "来看两个最经典的 DP 状态转移方程：\n"
        + "核心：**0-1 背包**（每件物品最多选一次）用一维数组 `dp[c]` 表示「容量为 c 时的最大价值」，遍历每件物品 `(w, v)` 时，容量 `c` 必须**从大到小倒序遍历** `range(capacity, w - 1, -1)`，转移方程为 `dp[c] = max(dp[c], dp[c - w] + v)`。注意：!!一维 0-1 背包如果正序遍历容量，会把同一件物品重复塞进背包多次（变成完全背包）!! 倒序遍历才能保证用到的是「上一件物品」留下的旧状态。\n"
        + "核心：**最长严格递增子序列（LIS）**：定义 `dp[i]` 表示「以 `nums[i]` 结尾的最长严格递增子序列长度」，初始全为 1；对每个 `i` 检查所有 `j < i`，若 `nums[j] < nums[i]`，就尝试更新 `dp[i] = max(dp[i], dp[j] + 1)`，最终答案是 `max(dp)`（空列表返回 0）。",
      example: {
        code: "from functools import lru_cache\n\n"
          + "# 1) 多字段混合升降序排序：按总分降序，再按名字升序\n"
          + "players = [(\"Mia\", 92), (\"Leo\", 95), (\"Ada\", 92)]\n"
          + "ranked = sorted(players, key=lambda item: (-item[1], item[0]))\n"
          + "print(\"ranked:\", ranked)\n\n"
          + "# 2) 爬楼梯：记忆化搜索 vs 自底向上 DP（每次可爬 1 或 2 阶）\n"
          + "@lru_cache(maxsize=None)\n"
          + "def climb_memo(n):\n"
          + "    if n <= 2:\n"
          + "        return n\n"
          + "    return climb_memo(n - 1) + climb_memo(n - 2)\n\n"
          + "def climb_tab(n):\n"
          + "    if n <= 2:\n"
          + "        return n\n"
          + "    dp = [0] * (n + 1)\n"
          + "    dp[1], dp[2] = 1, 2\n"
          + "    for i in range(3, n + 1):\n"
          + "        dp[i] = dp[i - 1] + dp[i - 2]\n"
          + "    return dp[n]\n\n"
          + "print(f\"climb(10): memo={climb_memo(10)}, tab={climb_tab(10)}\")\n\n"
          + "# 3) 一维倒序 0-1 背包示例\n"
          + "def knapsack_demo(weights, values, cap):\n"
          + "    dp = [0] * (cap + 1)\n"
          + "    for w, v in zip(weights, values):\n"
          + "        for c in range(cap, w - 1, -1):\n"
          + "            dp[c] = max(dp[c], dp[c - w] + v)\n"
          + "    return dp[cap]\n\n"
          + "print(\"knapsack_demo:\", knapsack_demo([1, 3, 4], [15, 20, 30], 4))",
        output: "ranked: [('Leo', 95), ('Ada', 92), ('Mia', 92)]\n"
          + "climb(10): memo=89, tab=89\n"
          + "knapsack_demo: 35",
        explain: "ranked 中 Leo(95) 排第一，同为 92 分的 Ada 和 Mia 按姓名字母序排成 Ada 在前。\n"
          + "climb_memo 和 climb_tab 分别演示了动态规划的两种等价实现，都得到 89。knapsack_demo 中容量为 4 时选重 1(价值 15) 和重 3(价值 20) 得到总价值 35，优于单选重 4(价值 30)；内层 `range(cap, w - 1, -1)` 倒序循环确保每件物品只被选一次。"
      },
      pitfalls: [
        "一维 0-1 背包把内层容量循环写成正序 `range(w, cap + 1)`：结果一件物品会在同一轮被重复选中多次，算出来的是完全背包答案！",
        "对非数字字段（如字符串姓名）想降序时误写 `-name`：字符串不能取负号会报 TypeError，多字段混合字符串降序可利用 Timsort 稳定性分两次排序（先按次关键字排，再按主关键字排）。",
        "LIS 返回了 `dp[-1]` 而不是 `max(dp)`：最长递增子序列不一定非要以数组最后一个元素结尾！",
        "LIS 的 `dp` 数组初始化成全 0 而不是全 1：单个元素自身就是长度为 1 的递增子序列，初始值必须全为 1；且要单独处理空列表返回 0（否则 `max([])` 报错）。",
        "用 `@lru_cache` 装饰的函数传入了 `list` 或 `dict` 等不可哈希参数：会立刻触发 TypeError: unhashable type，需要改传下标或元组。"
      ],
      takeaways: [
        "Python 的 sorted() 是 O(n log n) 稳定排序，多字段排序可用元组 key，数字降序取负号",
        "重叠子问题 + 最优子结构适合用 DP：可写 @lru_cache 记忆化搜索，也可写自底向上制表 DP",
        "0-1 背包一维空间优化必须「物品在外、容量倒序在内」，避免同件物品被重复选取",
        "LIS 状态 dp[i] 表示以 nums[i] 结尾的最长长度，初始全 1，最终取 max(dp)"
      ],
      questions: [
        {
          q: "用一维数组 `dp[0..capacity]` 实现 0-1 背包（每件物品最多选 1 次）时，内层容量循环为什么必须从 `capacity` 倒序遍历到 `w`？",
          options: [
            "因为 Python 的 range 倒序比正序执行得更快",
            "倒序遍历保证计算 dp[c] 时读取的 dp[c - w] 仍是上一件物品的旧状态，防止当前物品被重复放入多次",
            "正序遍历会导致数组下标越界 IndexError",
            "倒序遍历可以让空间复杂度降为 O(1)"
          ],
          answer: 1,
          explain: "如果正序更新，较小的 `dp[c - w]` 在本轮已经装入过当前物品，后面较大的 `dp[c]` 再引用 `dp[c - w]` 就会把同一件物品又装一遍（变成无限件的完全背包）。倒序遍历从大到小覆盖，引用的 `dp[c - w]` 尚未被本轮修改，严格保证每件物品最多选一次。A、C、D 均错。"
        },
        {
          q: "求 `nums = [10, 9, 2, 5, 3, 7, 101, 18]` 的最长严格递增子序列（LIS）长度，用 `dp[i]` 表示以 `nums[i]` 结尾的最长长度，循环结束后最终答案应返回？",
          options: [
            "dp[0]",
            "dp[-1]",
            "sum(dp)",
            "max(dp)（若 nums 为空则返回 0）"
          ],
          answer: 3,
          explain: "最长递增子序列可能结束在数组的任意位置（比如上例中 [2, 3, 7, 101] 结束在倒数第二个元素，也可能是 [2, 3, 7, 18] 结束在末尾；若数组是 [1, 2, 3, 0]，dp[-1] 只是 1，而全局最长是 3），因此必须取 max(dp) 并特判空列表。A、B、C 均错。"
        },
        {
          q: "对 `(name, score, age)` 记录列表按「score 降序、age 升序、name 升序」排序，哪条 `sorted` 调用最准确？",
          options: [
            "sorted(records, key=lambda r: (r[1], r[2], r[0]), reverse=True)",
            "sorted(records, key=lambda r: (-r[1], r[2], r[0]))",
            "sorted(records, key=lambda r: (r[1], -r[2], r[0]))",
            "sorted(records, key=lambda r: (-r[0], r[1], r[2]))"
          ],
          answer: 1,
          explain: "元组比较从左到右逐项进行：`-r[1]` 使数值 score 降序，接着 `r[2]` 使 age 升序，`r[0]` 使 name 升序。A 错：`reverse=True` 会把三个字段全都反转成降序。C 错：分数变成升序、年龄变成降序，全反了。D 错：字符串 `r[0]` 不能取负号 `-`，会报 TypeError。"
        }
      ],
      passRatio: 0.8,
      mission: "实现以下三个排序与动态规划函数并输出结果：\n"
        + "1) `rank_students(records)`：输入 `(name, score, age)` 列表，用 `sorted` 和 `key=lambda` 按「score 降序、age 升序、name 升序」排序并返回新列表。\n"
        + "2) `knapsack_01(weights, values, capacity)`：用自底向上 DP 求解 0-1 背包最大价值（每件物品最多选一次）。\n"
        + "3) `lis_length(nums)`：用动态规划求严格递增最长子序列（LIS）的长度（空列表返回 0）。\n"
        + "4) 用以下测试数据运行并按格式输出 3 行：\n"
        + "   - `records = [(\"Bob\", 90, 21), (\"Alice\", 90, 20), (\"Cara\", 95, 22), (\"Aaron\", 90, 20)]`\n"
        + "   - `knapsack_01([2, 3, 4, 5], [3, 4, 5, 8], 8)`\n"
        + "   - `lis_length([10, 9, 2, 5, 3, 7, 101, 18])`",
      starter: "def rank_students(records):\n"
        + "    # 按 score 降序、age 升序、name 升序排序\n"
        + "    pass\n\n"
        + "def knapsack_01(weights, values, capacity):\n"
        + "    # 一维倒序 DP 求 0-1 背包最大价值\n"
        + "    pass\n\n"
        + "def lis_length(nums):\n"
        + "    # DP 求最长严格递增子序列长度\n"
        + "    pass\n\n"
        + "# 运行三组测试并按预期格式输出\n",
      hint: "rank_students 写 `sorted(records, key=lambda r: (-r[1], r[2], r[0]))`；knapsack_01 内层倒序 `range(capacity, w - 1, -1)`；lis_length 先特判 `if not nums: return 0`，再令 `dp = [1] * len(nums)` 双重循环更新后返回 `max(dp)`。",
      check: {
        require: {
          funcs: ["rank_students", "knapsack_01", "lis_length"],
          lambda: true,
          for: true,
          list: true
        },
        calls: [["sorted", "key"]],
        minLines: 20,
        message: "需要实现 rank_students（sorted + key=lambda）、knapsack_01（0-1 背包 DP）和 lis_length（LIS DP）并输出三行结果。",
        ok: "多字段排序、0-1 背包与 LIS 动态规划全部通过！"
      },
      expectedOutput: "ranked: [('Cara', 95, 22), ('Aaron', 90, 20), ('Alice', 90, 20), ('Bob', 90, 21)]\n"
        + "knapsack: 12\n"
        + "lis: 4",
      solution: "def rank_students(records):\n"
        + "    return sorted(records, key=lambda r: (-r[1], r[2], r[0]))\n\n"
        + "def knapsack_01(weights, values, capacity):\n"
        + "    dp = [0] * (capacity + 1)\n"
        + "    for w, v in zip(weights, values):\n"
        + "        for c in range(capacity, w - 1, -1):\n"
        + "            if dp[c - w] + v > dp[c]:\n"
        + "                dp[c] = dp[c - w] + v\n"
        + "    return dp[capacity]\n\n"
        + "def lis_length(nums):\n"
        + "    if not nums:\n"
        + "        return 0\n"
        + "    dp = [1] * len(nums)\n"
        + "    for i in range(len(nums)):\n"
        + "        for j in range(i):\n"
        + "            if nums[j] < nums[i] and dp[j] + 1 > dp[i]:\n"
        + "                dp[i] = dp[j] + 1\n"
        + "    return max(dp)\n\n"
        + "records = [(\"Bob\", 90, 21), (\"Alice\", 90, 20), (\"Cara\", 95, 22), (\"Aaron\", 90, 20)]\n"
        + "print(f\"ranked: {rank_students(records)}\")\n"
        + "print(f\"knapsack: {knapsack_01([2, 3, 4, 5], [3, 4, 5, 8], 8)}\")\n"
        + "print(f\"lis: {lis_length([10, 9, 2, 5, 3, 7, 101, 18])}\")",
      mastery: [
        "能灵活构造多字段排序 key 处理混合升降序需求",
        "能对比记忆化搜索与自底向上制表 DP 的适用场景",
        "能独立写出 0-1 背包（倒序空间优化）与最长递增子序列 DP 算法"
      ]
    },
    {
      id: 61,
      title: "并发模型：多线程 threading、线程池与 GIL 真相",
      minutes: 20,
      gist: "认清 CPython 的 GIL 适用边界（I/O 密集 vs CPU 密集），用 ThreadPoolExecutor 与 Lock 写出无竞态、确定输出的并发程序。",
      lesson: "提到 Python 并发，绕不开一个耳熟能详的词：**GIL（Global Interpreter Lock，全局解释器锁）**。在标准的 CPython 解释器里，为了简化对象引用计数的内存安全管理，进程内同一时刻**只允许一个线程执行 Python 字节码**。\n"
        + "那 Python 多线程是不是没用了？绝非如此！关键在于分清两类任务：\n"
        + "1) **I/O 密集型任务**（网络请求、读写磁盘、查数据库、`time.sleep` 等待）：线程在等待操作系统 I/O 返回期间会**主动释放 GIL**，让其他线程趁机推进，所以多线程能让吞吐量成倍提升！\n"
        + "2) **CPU 密集型任务**（纯 Python 数学计算、大循环压缩解析）：多个线程都在抢同一把 GIL 轮流跑字节码，不仅吃不满多核 CPU，还会因为线程切换开销反而更慢——这类任务要交给下一关的多进程（或释放 GIL 的 C 扩展如 NumPy）。\n"
        + "在现代 Python 代码中，不必手动频繁 `threading.Thread` 再一个个 `.start()` / `.join()`，更推荐使用标准库的 `concurrent.futures.ThreadPoolExecutor`：配合 `with ThreadPoolExecutor(max_workers=...) as pool:` 自动管理线程生命周期与优雅关闭；其中 `pool.map(fn, items)` 不仅自动把任务并发分发给工作线程，还会**严格按照输入列表的顺序**收集返回值，天然让输出结果 100% 确定！\n"
        + "注意：!!有 GIL 绝不等于你的业务代码天然线程安全!! 像 `total += x` 在底层字节码里会被拆成「读取 total → 算加法 → 写回 total」三步，线程切换可能恰好插在中间，导致「竞态条件（Race Condition）」丢更新！凡是多个线程要读写同一份共享可变状态（计数器、共享字典/列表），必须用 `threading.Lock()` 配 `with lock:` 串行保护临界区。",
      example: {
        code: "from concurrent.futures import ThreadPoolExecutor\n"
          + "import threading\n"
          + "import time\n\n"
          + "lock = threading.Lock()\n"
          + "audit = {}\n\n"
          + "def fetch_metric(item):\n"
          + "    name, value = item\n"
          + "    time.sleep(0.005)  # 模拟 I/O 等待，此时会释放 GIL\n"
          + "    score = value * 10\n"
          + "    with lock:\n"
          + "        audit[name] = score\n"
          + "    return name, score\n\n"
          + "tasks = [(\"auth\", 3), (\"pay\", 5), (\"search\", 2)]\n"
          + "with ThreadPoolExecutor(max_workers=3) as pool:\n"
          + "    ordered = list(pool.map(fetch_metric, tasks))\n\n"
          + "print(\"ordered:\", ordered)\n"
          + "print(\"audit:\", dict(sorted(audit.items())))",
        output: "ordered: [('auth', 30), ('pay', 50), ('search', 20)]\n"
          + "audit: {'auth': 30, 'pay': 50, 'search': 20}",
        explain: "3 个模拟 I/O 任务交给最多 3 个线程并发执行。写入共享字典 audit 时套在 `with lock:` 里消除竞态；输出时 `pool.map` 按提交顺序收集 ordered，共享字典则先 `sorted(audit.items())` 排序后再打印，确保无论线程调度先后如何，输出永远 100% 确定可复现。"
      },
      pitfalls: [
        "误以为「Python 有 GIL 所以写 `counter += 1` 不需要加锁」：复合赋值不是单一原子操作，多线程高并发下依然会丢计数，共享可变状态必须用 `with lock:` 保护。",
        "用 `lock.acquire()` / `lock.release()` 手动加解锁：一旦临界区抛出异常就永远不会 release，导致死锁；务必使用 `with lock:` 上下文管理器。",
        "在线程函数内部直接 `print` 并期望输出顺序固定：多线程调度顺序由操作系统决定，直接打印很容易乱序或错行；应让任务返回结果，由主线程通过 `pool.map` 或排序后统一汇总输出。",
        "拿多线程去加速纯 Python 素数计算等 CPU 密集任务：受 GIL 限制无法利用多核，应当使用多进程 `ProcessPoolExecutor`。",
        "把整个耗时 I/O（如 `time.sleep` 或 HTTP 请求）也放进 `with lock:` 里面：导致锁被长时间霸占，所有线程被迫排成单队串行，并发加速瞬间归零！锁的粒度要尽可能小，只包住读写共享变量的那几行。"
      ],
      takeaways: [
        "CPython 的 GIL 限制同一时刻仅一个线程执行字节码，但等待 I/O 时会释放 GIL",
        "多线程适合 I/O 密集型任务，纯 CPU 密集型任务应选多进程",
        "ThreadPoolExecutor 搭配 with 与 pool.map 可优雅并发并按输入顺序确定性地汇总结果",
        "共享可变状态的读写必须用 threading.Lock + with lock: 保护，且锁粒度要尽量小"
      ],
      questions: [
        {
          q: "在标准 CPython 解释器下，关于多线程与 GIL（全局解释器锁）的说法，哪一项最准确？",
          options: [
            "有了 GIL，Python 多线程在任何场景下都完全无法提速",
            "多线程适合 I/O 密集型任务（等待 I/O 时会释放 GIL）；纯 Python CPU 密集型计算受 GIL 限制难以利用多核",
            "有了 GIL，多个线程同时修改同一个全局整数 `n += 1` 绝对不会发生数据竞争",
            "ThreadPoolExecutor 会自动关闭 GIL 让字节码多核并行"
          ],
          answer: 1,
          explain: "线程在网络、文件、sleep 等阻塞 I/O 时会释放 GIL，因此多线程能大幅加速 I/O 密集任务；但纯 CPU 密集字节码受 GIL 串行化约束，应改用多进程。A 过于绝对；C 错：`n += 1` 是多条字节码的读-改-写序列，仍需要 Lock 保护；D 错：ThreadPoolExecutor 依然在同一个进程和同一把 GIL 下运行。"
        },
        {
          q: "多线程向共享字典写入结果时，为什么要把 `with lock:` 只包裹「修改共享变量的那一两行」，而不要把 `time.sleep` 或网络请求也包在 `with lock:` 里？",
          options: [
            "因为 Python 禁止在 with lock: 块内调用 time.sleep",
            "如果把耗时 I/O 也锁住，同一时刻只有一个线程能等 I/O，多线程退化成串行执行，失去并发意义",
            "把 I/O 包在锁里会导致结果顺序错误",
            "Lock 对象最多只能持有 1 毫秒"
          ],
          answer: 1,
          explain: "锁的临界区应当尽可能小：I/O 等待阶段彼此独立，放进锁里会让其他线程全部干等锁释放，并发加速彻底消失。只在读写共享状态的那瞬间加锁，才能兼顾安全与吞吐量。A、C、D 均错。"
        },
        {
          q: "关于 `with ThreadPoolExecutor(max_workers=3) as pool: results = list(pool.map(fn, items))` 的行为，说法正确的是？",
          options: [
            "results 的顺序是随机的，谁先算完谁排前面",
            "results 严格按照 items 的输入顺序排列，且退出 with 时自动等待所有任务完成并回收线程池",
            "pool.map 不会并发，只是普通单线程 map",
            "退出 with 后不会等待未完成的线程，直接丢弃结果"
          ],
          answer: 1,
          explain: "executor.map 会把任务并发提交给池中的工作线程执行，但按迭代器输入顺序产出结果；`with` 语句退出时会自动调用 `shutdown(wait=True)` 等待任务结束并清理线程资源。A、C、D 均错。"
        }
      ],
      passRatio: 0.8,
      mission: "使用 `threading.Lock` 与 `concurrent.futures.ThreadPoolExecutor` 编写一个线程安全、输出 100% 确定的并发任务聚合器：\n"
        + "1) 定义共享字典 `stats = {\"done\": 0, \"total\": 0}` 和互斥锁 `lock = threading.Lock()`。\n"
        + "2) 定义函数 `process_job(job)`：`job` 为 `(name, value)`，先 `time.sleep(0.005)` 模拟极短 I/O 等待（写在锁外面！），计算 `result = value * value`，再在 `with lock:` 内安全累加 `stats[\"done\"] += 1` 和 `stats[\"total\"] += result`，最后返回 `(name, result)`。\n"
        + "3) 准备 `jobs = [(\"t1\", 2), (\"t2\", 5), (\"t3\", 3), (\"t4\", 4), (\"t5\", 6)]`，使用 `with ThreadPoolExecutor(max_workers=3) as pool:` 调用 `results = list(pool.map(process_job, jobs))`。\n"
        + "4) 依次输出三行：results、done 和 total。",
      starter: "from concurrent.futures import ThreadPoolExecutor\n"
        + "import threading\n"
        + "import time\n\n"
        + "stats = {\"done\": 0, \"total\": 0}\n"
        + "lock = threading.Lock()\n\n"
        + "def process_job(job):\n"
        + "    # 在锁外 sleep(0.005) 并计算平方，在 with lock: 内更新 stats，返回 (name, result)\n"
        + "    pass\n\n"
        + "jobs = [(\"t1\", 2), (\"t2\", 5), (\"t3\", 3), (\"t4\", 4), (\"t5\", 6)]\n"
        + "# 用 ThreadPoolExecutor(max_workers=3) 和 pool.map 并发执行并打印三行结果\n",
      hint: "把 `time.sleep(0.005)` 和 `result = value * value` 放在 `with lock:` 之前，仅把 `stats[\"done\"] += 1` 和 `stats[\"total\"] += result` 放进锁内；`list(pool.map(process_job, jobs))` 会自动保证 results 按 t1~t5 顺序排列。",
      check: {
        imports: ["threading", "concurrent.futures"],
        require: {
          funcs: ["process_job"],
          with: true
        },
        calls: ["Lock", "ThreadPoolExecutor", ".map"],
        minLines: 14,
        message: "需要导入 threading 和 concurrent.futures，实现 process_job（含 with lock:），并用 with ThreadPoolExecutor(...) 和 pool.map 执行并输出结果。",
        ok: "线程池并发调度与 Lock 临界区保护全部到位！"
      },
      expectedOutput: "results: [('t1', 4), ('t2', 25), ('t3', 9), ('t4', 16), ('t5', 36)]\n"
        + "done: 5\n"
        + "total: 90",
      solution: "from concurrent.futures import ThreadPoolExecutor\n"
        + "import threading\n"
        + "import time\n\n"
        + "stats = {\"done\": 0, \"total\": 0}\n"
        + "lock = threading.Lock()\n\n"
        + "def process_job(job):\n"
        + "    name, value = job\n"
        + "    time.sleep(0.005)\n"
        + "    result = value * value\n"
        + "    with lock:\n"
        + "        stats[\"done\"] += 1\n"
        + "        stats[\"total\"] += result\n"
        + "    return name, result\n\n"
        + "jobs = [(\"t1\", 2), (\"t2\", 5), (\"t3\", 3), (\"t4\", 4), (\"t5\", 6)]\n"
        + "with ThreadPoolExecutor(max_workers=3) as pool:\n"
        + "    results = list(pool.map(process_job, jobs))\n\n"
        + "print(f\"results: {results}\")\n"
        + "print(f\"done: {stats['done']}\")\n"
        + "print(f\"total: {stats['total']}\")",
      mastery: [
        "能清晰解释 GIL 对 I/O 密集型与 CPU 密集型任务的不同影响",
        "能用 ThreadPoolExecutor 与 pool.map 编写整洁、确定性输出的并发程序",
        "能用 threading.Lock 合理划分临界区消除共享状态的竞态条件"
      ]
    },
    {
      id: 62,
      title: "多进程 multiprocessing 与 ProcessPoolExecutor",
      minutes: 20,
      gist: "彻底绕开 GIL 跑满多核 CPU：掌握 ProcessPoolExecutor、pickle 顶层函数约束，以及 Windows 必写的 __main__ 入口守卫。",
      lesson: "上一关我们看到，遇到纯 Python 的 CPU 密集型计算（素数筛选、图像处理、数值模拟），多线程因为共用一把 GIL 无法吃满多核。真正的解法是**多进程（`multiprocessing` / `ProcessPoolExecutor`）**：操作系统启动多个独立的 Python 进程，每个子进程都有自己专属的 Python 解释器、内存空间和独立 GIL，多个 CPU 核心从此真正并行奔跑！\n"
        + "Python 的 `concurrent.futures` 提供了极其优雅的对称设计：把上一关的 `ThreadPoolExecutor` 换成 `ProcessPoolExecutor`，API（`with`、`submit`、`map`）几乎一字不差！但底层模型从「共享内存」换成了「独立进程」，因此必须牢记三大铁律：\n"
        + "1) **Windows 与 macOS 必加入口守卫 `if __name__ == \"__main__\":`**：注意：!!在 Windows 上，多进程采用 `spawn` 模式启动子进程——每个子进程启动时都会重新从头导入并执行你的主 `.py` 文件!! 如果创建 `ProcessPoolExecutor` 的代码直接裸露在模块顶层而没有包在 `if __name__ == \"__main__\":` 里，子进程一导入文件又会试图创建新进程池，引发无限递归创建进程并直接抛出 RuntimeError！\n"
        + "2) **参数、返回值与工作函数必须可序列化（Picklable）**：因为进程之间内存隔离，主进程要把任务函数名和参数通过 `pickle` 打包发给子进程，再把返回值打包传回来。所以工作函数**必须定义在模块顶层**（不能传局部嵌套函数或 `lambda`），也不要传打开的文件句柄或锁。\n"
        + "3) **别拿多进程去跑微秒级超小任务**：启动子进程和跨进程传输数据本身有几十毫秒的固定开销，应把工作切成「粗粒度块（chunk）」（比如每块算几万个数）再交给进程池，避免通信开销大于计算收益；同时记住在 Windows 上应把代码保存为 `.py` 文件通过 `python 脚本.py` 运行（而非交互式 REPL）。",
      example: {
        code: "from concurrent.futures import ProcessPoolExecutor\n\n"
          + "def is_prime(n):\n"
          + "    if n < 2:\n"
          + "        return False\n"
          + "    if n == 2:\n"
          + "        return True\n"
          + "    if n % 2 == 0:\n"
          + "        return False\n"
          + "    for d in range(3, int(n ** 0.5) + 1, 2):\n"
          + "        if n % d == 0:\n"
          + "            return False\n"
          + "    return True\n\n"
          + "def count_primes_in_range(bounds):\n"
          + "    \"\"\"必须定义在模块顶层，才能被子进程通过 pickle 导入调用。\"\"\"\n"
          + "    start, end = bounds\n"
          + "    cnt = sum(1 for x in range(start, end + 1) if is_prime(x))\n"
          + "    return start, end, cnt\n\n"
          + "if __name__ == \"__main__\":\n"
          + "    ranges = [(1, 500), (501, 1000), (1001, 1500), (1501, 2000)]\n"
          + "    with ProcessPoolExecutor(max_workers=2) as pool:\n"
          + "        results = list(pool.map(count_primes_in_range, ranges))\n"
          + "    total = 0\n"
          + "    for start, end, cnt in results:\n"
          + "        print(f\"{start}..{end}: {cnt} primes\")\n"
          + "        total += cnt\n"
          + "    print(f\"total primes: {total}\")",
        output: "1..500: 95 primes\n"
          + "501..1000: 73 primes\n"
          + "1001..1500: 71 primes\n"
          + "1501..2000: 64 primes\n"
          + "total primes: 303",
        explain: "两个核心要点都清晰落地：count_primes_in_range 与 is_prime 定义在模块顶层以便跨进程 pickle 定位；启动 ProcessPoolExecutor 的代码严格放进 `if __name__ == \"__main__\":` 守卫内部，在 Windows、macOS、Linux 三大平台下都能零报错稳定运行。\n"
          + "pool.map 按区间顺序收集每个子进程的统计结果，主进程只需简单汇总即可得出 1..2000 共有 303 个素数。"
      },
      pitfalls: [
        "在 Windows 上不写 `if __name__ == \"__main__\":` 守卫就直接创建进程池：子进程导入模块时会再次执行顶层建池语句，直接触发 `RuntimeError: An attempt has been made to start a new process before the current process has finished its bootstrapping phase`。",
        "给 `pool.map` 传 `lambda x: x * x` 或函数内部的嵌套函数：pickle 无法按模块名定位匿名函数或局部函数，会立刻报 `AttributeError: Can't pickle local object`。",
        "以为子进程修改全局变量 `total += x` 会同步回主进程：多进程内存完全隔离，每个子进程改的只是自己的副本，主进程的全局变量纹丝不动！必须通过返回值（或 Queue/Pipe）把结果交回主进程汇总。",
        "把 100 万个极轻的单次加法直接塞进 `pool.map`（默认 chunksize=1）：进程间 IPC 序列化通信比计算本身慢上百倍；应该手工按区间分块（如每块几万个数）或设置合适的 `chunksize`。",
        "在交互式命令行（REPL）或 `python -c` 里直接测试 Windows `ProcessPoolExecutor`：子进程找不到对应的 `.py` 模块文件来重新导入，应保存成 `.py` 文件后执行 `python 文件名.py`。"
      ],
      takeaways: [
        "每个子进程拥有独立 Python 解释器与独立 GIL，能真正并行跑满多核 CPU",
        "Windows/macOS 使用 spawn 模式，创建进程池必须包在 if __name__ == \"__main__\": 守卫内",
        "跨进程传递的函数必须定义在模块顶层（不可用 lambda 或局部函数），且数据须可 pickle",
        "进程间不共享普通全局变量，应把粗粒度计算结果通过返回值交由主进程汇总"
      ],
      questions: [
        {
          q: "在 Windows 环境下使用 `ProcessPoolExecutor` 时，为什么必须把创建进程池的代码放进 `if __name__ == \"__main__\":` 块内？",
          options: [
            "因为 Windows 的 Python 语法强制所有文件都要有 __main__ 守卫",
            "Windows 用 spawn 启动子进程时会重新导入主脚本，没有守卫会导致子进程递归创建新进程池并抛 RuntimeError",
            "没有守卫的话 ProcessPoolExecutor 会悄悄退化成单线程",
            "只有写在 __main__ 里面才能释放 GIL"
          ],
          answer: 1,
          explain: "spawn 模式下，子进程通过重新导入主模块来获取顶层工作函数（此时子进程里的 `__name__` 是 `'__mp_main__'` 而非 `'__main__'`）。有了守卫后，子进程只会定义函数而不会重复执行建池代码，避免无限递归启动进程。A、C、D 均错。"
        },
        {
          q: "把 `pool.map(lambda x: x * x, [1, 2, 3])` 交给 `ProcessPoolExecutor` 运行时通常会发生什么？",
          options: [
            "正常并行返回 [1, 4, 9]",
            "抛出 pickle 相关错误，因为 lambda 匿名函数无法被跨进程序列化定位",
            "自动转成 ThreadPoolExecutor 运行",
            "只计算第一个元素就停止"
          ],
          answer: 1,
          explain: "ProcessPoolExecutor 依赖 pickle 把任务函数发送给子进程，而 pickle 只能序列化「定义在模块顶层且有名字」的函数；lambda 和嵌套局部函数均不可 pickle，会报 Can't pickle / PicklingError。A、C、D 均错。"
        },
        {
          q: "下面哪种做法无法在多进程 `ProcessPoolExecutor` 中把子进程的计算结果汇总回主进程？",
          options: [
            "让顶层工作函数 return 本块计算结果，由主进程遍历 pool.map(...) 累加",
            "在工作函数里直接用 `global total; total += subtotal` 修改模块全局变量",
            "使用 `pool.submit` 获取 Future 对象，再调用 `f.result()` 收集结果",
            "先把任务分成几个粗粒度区间元组，每个进程算完一块返回 `(bounds, subtotal)`"
          ],
          answer: 1,
          explain: "多进程之间内存空间相互独立，子进程里 `global total; total += subtotal` 修改的只是子进程自己内存里的副本，主进程的 `total` 永远保持初值 0。通过 return 返回结果再由主进程汇总（A、C、D）才是正确且无锁的并发模式。"
        }
      ],
      passRatio: 0.8,
      mission: "使用 `concurrent.futures.ProcessPoolExecutor` 并行计算四个连续区间的整数平方和（请保存为 `.py` 文件在本机运行验证）：\n"
        + "1) 在模块顶层定义函数 `range_sum_of_squares(bounds)`：接收 `(start, end)` 元组，计算 `sum(x * x for x in range(start, end + 1))`，返回 `(start, end, subtotal)`。\n"
        + "2) 在 `if __name__ == \"__main__\":` 入口守卫内部：\n"
        + "   - 定义 `chunks = [(1, 100), (101, 200), (201, 300), (301, 400)]`。\n"
        + "   - 使用 `with ProcessPoolExecutor(max_workers=2) as pool:` 调用 `results = list(pool.map(range_sum_of_squares, chunks))`。\n"
        + "   - 遍历 `results` 逐行打印 `f\"{start}..{end}: {subtotal}\"`，并累加总和最后打印 `f\"grand_total: {grand_total}\"`。",
      starter: "from concurrent.futures import ProcessPoolExecutor\n\n"
        + "def range_sum_of_squares(bounds):\n"
        + "    # 顶层函数：拆包 (start, end)，计算并返回 (start, end, subtotal)\n"
        + "    pass\n\n"
        + "# 务必加上 if __name__ == \"__main__\": 守卫，使用 ProcessPoolExecutor(max_workers=2) 与 pool.map\n",
      hint: "一定把 `range_sum_of_squares` 留在模块顶层（不要放进 `if __name__ == \"__main__\":` 里面！），而创建 `ProcessPoolExecutor`、调用 `pool.map` 和打印结果则全部放进 `if __name__ == \"__main__\":` 守卫块里。",
      check: {
        imports: ["concurrent.futures"],
        require: {
          funcs: ["range_sum_of_squares"],
          with: true,
          mainGuard: true
        },
        calls: ["ProcessPoolExecutor", ".map"],
        minLines: 12,
        message: "需要在模块顶层定义 range_sum_of_squares，并在 if __name__ == \"__main__\": 守卫内用 with ProcessPoolExecutor 和 pool.map 汇总输出。",
        ok: "顶层可序列化函数、__main__ 守卫与 ProcessPoolExecutor 均完全规范！"
      },
      expectedOutput: "1..100: 338350\n"
        + "101..200: 2348350\n"
        + "201..300: 6358350\n"
        + "301..400: 12368350\n"
        + "grand_total: 21413400",
      solution: "from concurrent.futures import ProcessPoolExecutor\n\n"
        + "def range_sum_of_squares(bounds):\n"
        + "    start, end = bounds\n"
        + "    subtotal = sum(x * x for x in range(start, end + 1))\n"
        + "    return start, end, subtotal\n\n"
        + "if __name__ == \"__main__\":\n"
        + "    chunks = [(1, 100), (101, 200), (201, 300), (301, 400)]\n"
        + "    with ProcessPoolExecutor(max_workers=2) as pool:\n"
        + "        results = list(pool.map(range_sum_of_squares, chunks))\n"
        + "    grand_total = 0\n"
        + "    for start, end, subtotal in results:\n"
        + "        print(f\"{start}..{end}: {subtotal}\")\n"
        + "        grand_total += subtotal\n"
        + "    print(f\"grand_total: {grand_total}\")",
      mastery: [
        "能说清多进程绕开 GIL 的原理以及与多线程的选型边界",
        "养成编写多进程代码必加 if __name__ == \"__main__\": 守卫的跨平台习惯",
        "理解 pickle 序列化约束，避免传 lambda、局部函数或依赖进程间共享全局变量"
      ]
    },
    {
      id: 63,
      title: "异步编程 asyncio：async / await 与 gather",
      minutes: 22,
      gist: "用单线程事件循环实现高并发 I/O：精通 async def、await、asyncio.gather 并发调度与 asyncio.wait_for 超时降级。",
      lesson: "如果你要同时并发发起 5000 个网络请求，开 5000 个操作系统线程会耗光内存和上下文切换开销；而 Python 标准库的 **asyncio** 只需**单个线程**就能轻松驾驭成千上万并发连接——它的秘密武器叫「事件循环（Event Loop）+ 协程（Coroutine）」。\n"
        + "协程采用**协作式多任务**：用 `async def` 定义协程函数，在里面遇到耗时 I/O 时写上 `await 异步操作`（例如 `await asyncio.sleep(0.01)`）。看到 `await` 时，当前协程会优雅地把 CPU 控制权交还给事件循环，事件循环立刻切去执行别的就绪协程；等 I/O 完成后再切回来从暂停处接着往下跑！整个过程都在同一个线程里完成，既没有操作系统线程切换代价，也几乎告别了细粒度锁竞争。\n"
        + "核心：直接调用协程函数 `fetch()` 并**不会**执行它的函数体，只会返回一个「协程对象」；必须通过 `await fetch()`（在另一个协程里）或顶层入口 `asyncio.run(main())` 交给事件循环驱动才会真正运行。\n"
        + "新手写 `asyncio` 最容易踩的坑是连写两行 `a = await task1(); b = await task2()`——这其实还是**串行等待**！要让多个协程真正并发跑起来，应当使用 `asyncio.gather(coro1, coro2, coro3)`：它会把所有协程同时提交给事件循环并发推进，且非常贴心地**严格按传入顺序**返回结果列表！\n"
        + "真实网络调用绝不能无限期干等，必须加超时护栏：`await asyncio.wait_for(coro, timeout=0.05)`。一旦超过 timeout 秒协程还没完成，wait_for 会自动取消该任务并抛出超时异常。小细节：在 Python 3.11+ 中 `asyncio.TimeoutError` 已统一为内置 `TimeoutError` 的别名，而在 Python 3.10 中两者尚不同源，因此写 `except asyncio.TimeoutError:` 可以完美兼容 Python 3.10 与 3.11/3.12/3.13 所有版本！\n"
        + "注意：!!在 `async def` 协程里绝对不要调用阻塞整条线程的 `time.sleep()`!! 阻塞调用会冻结整个事件循环，所有其他协程全都卡死；必须用非阻塞的 `await asyncio.sleep(...)`。",
      example: {
        code: "import asyncio\n\n"
          + "async def query_api(name, delay):\n"
          + "    await asyncio.sleep(delay)\n"
          + "    return f\"{name}-ok\"\n\n"
          + "async def guarded_query(name, delay, limit):\n"
          + "    try:\n"
          + "        return await asyncio.wait_for(query_api(name, delay), timeout=limit)\n"
          + "    except asyncio.TimeoutError:\n"
          + "        return f\"{name}-timeout\"\n\n"
          + "async def main():\n"
          + "    # gather 同时调度 3 个协程，并严格按传入顺序返回结果\n"
          + "    results = await asyncio.gather(\n"
          + "        guarded_query(\"auth\", 0.01, 0.05),\n"
          + "        guarded_query(\"feed\", 0.015, 0.05),\n"
          + "        guarded_query(\"report\", 0.08, 0.02),\n"
          + "    )\n"
          + "    for item in results:\n"
          + "        print(item)\n\n"
          + "asyncio.run(main())",
        output: "auth-ok\n"
          + "feed-ok\n"
          + "report-timeout",
        explain: "三个协程由 asyncio.gather 并发启动：auth(10ms) 与 feed(15ms) 都在 50ms 超时阈值内顺利返回，而耗时 80ms 的 report 在 20ms 时被 asyncio.wait_for 取消并转入 except asyncio.TimeoutError 优雅降级成 report-timeout。\n"
          + "整段程序总耗时仅约 20ms，且 gather 保证输出顺序始终为 auth → feed → report，100% 确定。"
      },
      pitfalls: [
        "调用协程函数忘了写 `await`：只写 `fetch()` 会产生 `RuntimeWarning: coroutine 'fetch' was never awaited`，函数体一行都不会跑。",
        "在协程内部误用了同步阻塞的 `time.sleep(1)` 或同步 `requests.get()`：整个单线程事件循环被死死卡住，并发能力瞬间清零；应改用 `await asyncio.sleep(...)` 或异步库。",
        "把多个独立请求写成连续两行 `r1 = await job1(); r2 = await job2()`：变成了顺序串行等待，总耗时相加；应交给 `asyncio.gather(job1(), job2())` 并发执行。",
        "在已有运行中事件循环的环境里再次调用 `asyncio.run(...)`：会报 `RuntimeError: asyncio.run() cannot be called from a running event loop`，内部应直接 `await`。",
        "不给网络或外部 I/O 加 `asyncio.wait_for(..., timeout=...)` 超时控制：只要远端一个节点挂住不回包，整个 `gather` 就会永远卡死。"
      ],
      takeaways: [
        "async def 定义协程，必须经 await 或 asyncio.run() 交给事件循环才会执行",
        "await 处主动让出控制权实现单线程高并发 I/O，协程内禁用 time.sleep 等同步阻塞调用",
        "asyncio.gather(*coros) 并发调度多个协程并按传入顺序确定性地返回结果列表",
        "asyncio.wait_for(coro, timeout=...) 搭配 except asyncio.TimeoutError 实现兼容 3.10+ 的超时降级"
      ],
      questions: [
        {
          q: "在 `async def main():` 中，写法一：`a = await job(0.02); b = await job(0.02)` 与写法二：`a, b = await asyncio.gather(job(0.02), job(0.02))` 的核心区别是？",
          options: [
            "两者完全等价，耗时一样",
            "写法一是串行等待（总耗时约 0.04s），写法二是并发调度（总耗时约 0.02s）",
            "写法二会创建两个操作系统进程",
            "写法二返回结果的顺序不固定，可能把 b 放在 a 前面"
          ],
          answer: 1,
          explain: "写法一先等第一个 job 彻底完成才启动第二个，属于串行；写法二通过 asyncio.gather 同时把两个协程交给单线程事件循环并发推进，耗时约等于最慢那一个（0.02s），并且 gather 严格保证返回值按传入顺序 [a, b] 排列。A、C、D 均错。"
        },
        {
          q: "如果在 `async def worker():` 里不小心写了 `time.sleep(2)` 而不是 `await asyncio.sleep(2)`，会发生什么？",
          options: [
            "事件循环会自动把 time.sleep 转成异步版本",
            "整个事件循环线程会被阻塞整整 2 秒，期间其他所有协程都无法获得执行机会",
            "Python 会立刻抛出 SyntaxError",
            "只会暂停当前协程，其他协程照常并发"
          ],
          answer: 1,
          explain: "asyncio 是单线程协作式调度，只有遇到 `await` 才会让出控制权。同步的 `time.sleep(2)` 会把整个操作系统线程睡死 2 秒，事件循环彻底停摆。A、C、D 均错。"
        },
        {
          q: "关于 `asyncio.wait_for(coro, timeout=0.02)` 超时后的行为，说法正确的是？",
          options: [
            "超时后静默返回 None",
            "超时后取消对应协程并抛出 asyncio.TimeoutError（Python 3.11+ 与内置 TimeoutError 相同）",
            "超时后强制重启整个程序",
            "timeout 参数单位是毫秒而不是秒"
          ],
          answer: 1,
          explain: "wait_for 的 timeout 单位是秒；一旦超时它会向目标任务发送取消信号并抛出 asyncio.TimeoutError，调用方可用 try...except asyncio.TimeoutError 实现降级兜底。A、C、D 均错。"
        }
      ],
      passRatio: 0.8,
      mission: "用 `asyncio` 实现一个带超时降级保护的并发接口聚合器：\n"
        + "1) 定义异步函数 `async def fetch_service(name, delay, payload)`：先 `await asyncio.sleep(delay)`，再返回 `f\"{name}:{payload}\"`。\n"
        + "2) 定义异步函数 `async def safe_fetch(name, delay, payload, timeout)`：使用 `try:` 包裹 `return await asyncio.wait_for(fetch_service(name, delay, payload), timeout=timeout)`，若捕获 `asyncio.TimeoutError` 则返回 `f\"{name}:TIMEOUT\"`。\n"
        + "3) 定义异步入口 `async def main()`：用 `await asyncio.gather(...)` 并发调用三个任务：\n"
        + "   - `safe_fetch(\"user\", 0.01, \"Alice\", 0.05)`\n"
        + "   - `safe_fetch(\"order\", 0.015, \"3-items\", 0.05)`\n"
        + "   - `safe_fetch(\"slow\", 0.08, \"data\", 0.02)`\n"
        + "   逐行打印三个返回结果，再统计未以 `\":TIMEOUT\"` 结尾的成功数，最后打印 `f\"ok_count: {ok_count}\"`。\n"
        + "4) 调用 `asyncio.run(main())` 启动程序。",
      starter: "import asyncio\n\n"
        + "async def fetch_service(name, delay, payload):\n"
        + "    # await asyncio.sleep(delay) 后返回 f\"{name}:{payload}\"\n"
        + "    pass\n\n"
        + "async def safe_fetch(name, delay, payload, timeout):\n"
        + "    # 用 asyncio.wait_for 包装 fetch_service，捕获 asyncio.TimeoutError 返回降级文本\n"
        + "    pass\n\n"
        + "async def main():\n"
        + "    # 用 asyncio.gather 并发调度 3 个 safe_fetch，逐行打印并统计 ok_count\n"
        + "    pass\n\n"
        + "# 调用 asyncio.run(main())\n",
      hint: "在 safe_fetch 里写 `try: return await asyncio.wait_for(fetch_service(name, delay, payload), timeout=timeout) except asyncio.TimeoutError: return f\"{name}:TIMEOUT\"`；在 main 里用 `sum(1 for r in results if not r.endswith(\":TIMEOUT\"))` 统计成功数。",
      check: {
        imports: ["asyncio"],
        require: {
          funcs: ["fetch_service", "safe_fetch", "main"],
          async: true,
          await: true,
          try: true,
          except: true
        },
        calls: ["sleep", "wait_for", "gather", "run"],
        minLines: 14,
        message: "需要定义 async 函数 fetch_service、safe_fetch（含 wait_for 与 try/except）和 main（含 gather），并通过 asyncio.run(main()) 启动。",
        ok: "async/await 协程并发调度与 wait_for 超时降级全部完美达标！"
      },
      expectedOutput: "user:Alice\n"
        + "order:3-items\n"
        + "slow:TIMEOUT\n"
        + "ok_count: 2",
      solution: "import asyncio\n\n"
        + "async def fetch_service(name, delay, payload):\n"
        + "    await asyncio.sleep(delay)\n"
        + "    return f\"{name}:{payload}\"\n\n"
        + "async def safe_fetch(name, delay, payload, timeout):\n"
        + "    try:\n"
        + "        return await asyncio.wait_for(\n"
        + "            fetch_service(name, delay, payload),\n"
        + "            timeout=timeout,\n"
        + "        )\n"
        + "    except asyncio.TimeoutError:\n"
        + "        return f\"{name}:TIMEOUT\"\n\n"
        + "async def main():\n"
        + "    results = await asyncio.gather(\n"
        + "        safe_fetch(\"user\", 0.01, \"Alice\", 0.05),\n"
        + "        safe_fetch(\"order\", 0.015, \"3-items\", 0.05),\n"
        + "        safe_fetch(\"slow\", 0.08, \"data\", 0.02),\n"
        + "    )\n"
        + "    for item in results:\n"
        + "        print(item)\n"
        + "    ok_count = sum(1 for item in results if not item.endswith(\":TIMEOUT\"))\n"
        + "    print(f\"ok_count: {ok_count}\")\n\n"
        + "asyncio.run(main())",
      mastery: [
        "能清晰辨别协作式协程并发（asyncio）与多线程/多进程的适用场景",
        "能用 async/await 与 asyncio.gather 并发调度多个异步任务并保持确定顺序",
        "能用 asyncio.wait_for 与异常处理为异步调用加上超时降级护栏"
      ]
    }
  ]
});
