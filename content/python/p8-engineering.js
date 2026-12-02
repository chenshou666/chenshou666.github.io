/* ============================================================================
 * 学习工具 · Python 课程 · 模块 8 · 工程化、测试与性能调优
 * 关卡 id：64–69（6 关，涵盖单元测试、日志调试、虚拟环境与配置、重构质量、性能优化、安全编码）
 * 每关示例代码与标准答案均在 Python 3.11+ 标准库环境下真实运行验证，输出 100% 确定。
 * ==========================================================================*/
window.PYTHON_MODULES = window.PYTHON_MODULES || [];
window.PYTHON_MODULES.push({
  id: "p8",
  name: "模块 8 · 工程化、测试与性能调优",
  levels: [
    {
      id: 64,
      title: "单元测试 unittest 与可测试代码设计",
      minutes: 20,
      gist: "用标准库 unittest 写出可重复运行的自动测试，掌握 TestCase、setUp 夹具、assertEqual / assertRaises 与可测试代码拆分。",
      lesson: "能跑通一次的代码只是「草稿」，改完十次还能确保旧功能没坏，才算==工程级代码==。手动敲几组输入肉眼核对既慢又容易漏，而「单元测试」把验证写成程序，一秒钟就能自动跑完几十上百条检查，是你重构和加功能时最大的底气。\n"
        + "写测试前先记住「可测试代码设计」的第一原则：**把纯逻辑与输入输出拆开**。如果一个算账函数里直接写死了 input() 读键盘、print() 打屏幕，或者连着真实数据库，你就很难自动喂给它边界数据。正确做法是让函数和类接收普通参数、返回结果或抛出明确异常，把 I/O 留到最外层入口。\n"
        + "Python 标准库自带 unittest，零第三方依赖即可上手（未来你在团队里常用 pytest，但 pytest 也能无缝运行 unittest 用例）。写测试时继承 unittest.TestCase，把每条检查写成**必须以 test_ 开头**的方法——TestLoader 只会收集这个前缀的方法，少写前缀就会静默漏跑。\n"
        + "如果多个用例都需要准备相似的初始对象，请放进「夹具」方法 setUp(self)（对应清理方法 tearDown(self)）。unittest 会在**每一个** test_* 方法执行前重新调用一次 setUp，确保各用例彼此隔离，不会因为前一条改坏了状态而污染下一条。\n"
        + "常用断言包括 assertEqual(a, b) 检查相等、assertAlmostEqual(a, b, places=2) 避免浮点精度误差，以及用上下文管理器 with self.assertRaises(ValueError): 验证非法输入确实按预期抛出异常。\n"
        + "注意：直接调用 unittest.main() 会把耗时毫秒数（如 Ran 3 tests in 0.001s）打到标准错误流，既受机器快慢影响也不方便程序汇总。工程脚本里可以用 unittest.TestLoader().loadTestsFromTestCase(...) 加载用例，再用 unittest.TextTestRunner(stream=io.StringIO(), verbosity=0).run(suite) 拿到 TestResult 对象，只输出确定的汇总指标。",
      example: {
        code: "import io\n"
          + "import unittest\n\n\n"
          + "class ShoppingCart:\n"
          + "    def __init__(self):\n"
          + "        self.items = []\n\n"
          + "    def add(self, name, price):\n"
          + "        if price < 0:\n"
          + "            raise ValueError(\"price cannot be negative\")\n"
          + "        self.items.append((name, price))\n\n"
          + "    def total(self, discount=0.0):\n"
          + "        if not (0.0 <= discount < 1.0):\n"
          + "            raise ValueError(\"discount must be in [0, 1)\")\n"
          + "        subtotal = sum(price for _, price in self.items)\n"
          + "        return round(subtotal * (1.0 - discount), 2)\n\n\n"
          + "class TestShoppingCart(unittest.TestCase):\n"
          + "    def setUp(self):\n"
          + "        self.cart = ShoppingCart()\n"
          + "        self.cart.add(\"book\", 40.0)\n"
          + "        self.cart.add(\"pen\", 10.0)\n\n"
          + "    def test_total_basic(self):\n"
          + "        self.assertEqual(self.cart.total(), 50.0)\n\n"
          + "    def test_total_with_discount(self):\n"
          + "        self.assertAlmostEqual(self.cart.total(0.2), 40.0, places=2)\n\n"
          + "    def test_invalid_discount(self):\n"
          + "        with self.assertRaises(ValueError):\n"
          + "            self.cart.total(1.5)\n\n\n"
          + "suite = unittest.TestLoader().loadTestsFromTestCase(TestShoppingCart)\n"
          + "runner = unittest.TextTestRunner(stream=io.StringIO(), verbosity=0)\n"
          + "result = runner.run(suite)\n"
          + "print(\n"
          + "    f\"tests={result.testsRun} failures={len(result.failures)} \"\n"
          + "    f\"errors={len(result.errors)} ok={result.wasSuccessful()}\"\n"
          + ")",
        output: "tests=3 failures=0 errors=0 ok=True",
        explain: "上半部分是被测业务类 ShoppingCart：没有一行 print 或 input，只管状态计算和参数校验，非常容易测试。\n"
          + "下半部分 TestShoppingCart 继承自 unittest.TestCase：setUp 在每条 test_* 运行前都新建一个装有 40 元书和 10 元笔的购物车，保证三条用例互不干扰。\n"
          + "test_total_basic 用 assertEqual 查正常合计，test_total_with_discount 用 assertAlmostEqual 查打折结果，test_invalid_discount 用 with self.assertRaises(ValueError): 验证越界折扣会抛出 ValueError。\n"
          + "最后把 TextTestRunner 的输出重定向到 io.StringIO()，通过 result 对象打印完全确定的统计结果：运行 3 条、失败 0、异常 0、全部通过。"
      },
      pitfalls: [
        "测试方法忘了以 test_ 开头：写成 check_total(self) 会被 TestLoader 直接忽略，结果 testsRun 少了一项却以为全绿通过。",
        "在类属性里共享可变对象而不是放进 setUp：一条用例修改了共享列表或账户余额，导致下一条用例莫名其妙失败，出现依赖执行顺序的幽灵 bug。",
        "把 assertRaises 写成 self.assertRaises(ValueError, fn(bad_arg))：这样 fn(bad_arg) 在传入前就已经报错炸掉了；正确写法是用 with self.assertRaises(ValueError): 包住调用。",
        "拿 == 或 assertEqual 直接比较存在二进制浮点误差的小数（如 0.1 + 0.2 与 0.3）：应改用 assertAlmostEqual 或 Decimal。",
        "把业务逻辑和 input()/print() 揉在同一个函数里，导致每次测试都必须人工敲键盘，无法自动化回归。"
      ],
      takeaways: [
        "可测试代码的核心是分离纯逻辑与 I/O，让函数靠参数输入、靠返回值或异常输出",
        "unittest 用例类继承 unittest.TestCase，测试方法名必须以 test_ 开头",
        "setUp(self) 在每个测试方法前都会重新运行，负责提供干净隔离的测试环境",
        "验证异常请用 with self.assertRaises(异常类型): 上下文管理器",
        "用 TextTestRunner(stream=io.StringIO()) 拿到 TestResult，可以输出确定、无耗时抖动的测试汇总"
      ],
      questions: [
        {
          q: "在 unittest.TestCase 子类里定义了 3 个 test_* 方法和一个 setUp(self) 方法，运行该测试类时 setUp 会执行几次？",
          options: [
            "只执行 1 次，在第一条测试开始前",
            "执行 3 次，在每条 test_* 方法运行前各执行一次",
            "只有在测试失败时才会执行",
            "不会自动执行，必须在每条测试里手动调用 self.setUp()"
          ],
          answer: 1,
          explain: "setUp(self) 是方法级夹具，会在每一个 test_* 运行之前各执行一次，以保证不同用例之间状态彻底隔离，所以 B 对。A 说的是类级夹具 setUpClass 的行为；C 错：无论成功还是失败都会先跑 setUp；D 错：框架会自动调用，无需手动触发。"
        },
        {
          q: "要断言调用 withdraw(-10) 会抛出 ValueError，下面哪种写法是正确的？",
          options: [
            "self.assertRaises(ValueError, account.withdraw(-10))",
            "self.assertEqual(account.withdraw(-10), ValueError)",
            "with self.assertRaises(ValueError): account.withdraw(-10)",
            "if account.withdraw(-10) == ValueError: pass"
          ],
          answer: 2,
          explain: "with self.assertRaises(ValueError): 会在代码块内捕获预期异常，若没抛异常则断言失败，因此 C 正确。A 错：Python 会先求值实参 account.withdraw(-10)，异常在进入 assertRaises 之前就抛出来了（若不用 with，必须传函数对象和参数：assertRaises(ValueError, account.withdraw, -10)）。B、D 错：抛出异常不会返回异常类对象。"
        },
        {
          q: "测试类里写了一个名为 verify_deposit(self) 的方法，但运行后发现 testsRun 比预期少了 1，最可能的原因是？",
          options: [
            "方法里没有写 return True",
            "方法名没有以 test_ 开头，TestLoader 不会将其识别为测试用例",
            "方法没有加 @staticmethod 装饰器",
            "一个 TestCase 类最多只能放 3 个测试方法"
          ],
          answer: 1,
          explain: "unittest 默认只收集以 test 开头（工程惯例 test_）的方法作为测试用例，verify_deposit 只会被当成普通辅助方法，所以 B 对。A 错：测试方法靠断言而不是返回值判定通过；C 错：测试方法必须是实例方法以访问 self.assert*；D 错：没有数量上限。"
        }
      ],
      passRatio: 0.8,
      mission: "设计一个可测试的银行账户类 BankAccount，并用 unittest 编写 4 条独立单元测试，通过 TextTestRunner 输出确定的汇总结果。\n"
        + "要求：\n"
        + "1) 定义 class BankAccount：\n"
        + "   - __init__(self, owner, balance=0)：保存 self.owner 与 self.balance；\n"
        + "   - deposit(self, amount)：若 amount <= 0 抛出 ValueError，否则增加 self.balance；\n"
        + "   - withdraw(self, amount)：若 amount <= 0 或 amount > self.balance 抛出 ValueError，否则扣减 self.balance。\n"
        + "2) 定义 class TestBankAccount(unittest.TestCase)：\n"
        + "   - 在 setUp(self) 中初始化 self.account = BankAccount(\"Alice\", 100)；\n"
        + "   - 编写 4 个 test_* 方法：test_deposit（存 50 后余额 150）、test_withdraw（取 40 后余额 60）、test_overdraft_raises（取 200 抛出 ValueError）、test_invalid_amount_raises（存 0 与取 -10 都抛出 ValueError）；\n"
        + "   - 至少使用 self.assertEqual 与 with self.assertRaises(ValueError):。\n"
        + "3) 用 unittest.TestLoader().loadTestsFromTestCase(TestBankAccount) 组装测试套件，用 unittest.TextTestRunner(stream=io.StringIO(), verbosity=0).run(suite) 运行，按以下格式输出四行：\n"
        + "tests=4\n"
        + "failures=0\n"
        + "errors=0\n"
        + "ok=True",
      starter: "import io\n"
        + "import unittest\n\n\n"
        + "class BankAccount:\n"
        + "    # TODO: 实现 __init__(self, owner, balance=0)、deposit(self, amount)、withdraw(self, amount)\n"
        + "    pass\n\n\n"
        + "# TODO: 定义 TestBankAccount(unittest.TestCase)，包含 setUp 和 4 个 test_* 方法\n"
        + "# TODO: 用 TestLoader + TextTestRunner(stream=io.StringIO(), verbosity=0) 运行并打印四行汇总\n",
      hint: "先实现 BankAccount 的 deposit 和 withdraw，负数、0 和超额取款都用 raise ValueError(...) 拦住。再写 TestBankAccount(unittest.TestCase)：setUp 里创建余额 100 的账户，4 个 test_* 方法分别测正常存款、正常取款、透支异常和非法金额异常。最后用 result.testsRun、len(result.failures)、len(result.errors)、result.wasSuccessful() 打印四行。",
      check: {
        imports: ["unittest", "io"],
        calls: [".assertEqual", ".assertRaises", "TextTestRunner"],
        require: {
          class: ["BankAccount", "TestBankAccount"],
          inheritance: ["TestBankAccount", "TestCase"],
          methods: ["setUp", "deposit", "withdraw"],
          with: true,
          raise: true
        },
        patterns: [
          ["def\\s+test_", "测试类里需要定义以 test_ 开头的测试方法。"]
        ],
        minLines: 24,
        message: "需要导入 unittest 和 io，定义 BankAccount（含 deposit/withdraw）与继承 TestCase 的 TestBankAccount（含 setUp、test_*、assertEqual、with assertRaises），并用 TextTestRunner 运行输出汇总。",
        ok: "业务类、测试夹具、异常断言与确定性运行汇总都结构完整！"
      },
      expectedOutput: "tests=4\nfailures=0\nerrors=0\nok=True",
      solution: "import io\n"
        + "import unittest\n\n\n"
        + "class BankAccount:\n"
        + "    def __init__(self, owner, balance=0):\n"
        + "        self.owner = owner\n"
        + "        self.balance = balance\n\n"
        + "    def deposit(self, amount):\n"
        + "        if amount <= 0:\n"
        + "            raise ValueError(\"deposit amount must be positive\")\n"
        + "        self.balance += amount\n\n"
        + "    def withdraw(self, amount):\n"
        + "        if amount <= 0:\n"
        + "            raise ValueError(\"withdraw amount must be positive\")\n"
        + "        if amount > self.balance:\n"
        + "            raise ValueError(\"insufficient funds\")\n"
        + "        self.balance -= amount\n\n\n"
        + "class TestBankAccount(unittest.TestCase):\n"
        + "    def setUp(self):\n"
        + "        self.account = BankAccount(\"Alice\", 100)\n\n"
        + "    def test_deposit(self):\n"
        + "        self.account.deposit(50)\n"
        + "        self.assertEqual(self.account.balance, 150)\n\n"
        + "    def test_withdraw(self):\n"
        + "        self.account.withdraw(40)\n"
        + "        self.assertEqual(self.account.balance, 60)\n\n"
        + "    def test_overdraft_raises(self):\n"
        + "        with self.assertRaises(ValueError):\n"
        + "            self.account.withdraw(200)\n\n"
        + "    def test_invalid_amount_raises(self):\n"
        + "        with self.assertRaises(ValueError):\n"
        + "            self.account.deposit(0)\n"
        + "        with self.assertRaises(ValueError):\n"
        + "            self.account.withdraw(-10)\n\n\n"
        + "suite = unittest.TestLoader().loadTestsFromTestCase(TestBankAccount)\n"
        + "runner = unittest.TextTestRunner(stream=io.StringIO(), verbosity=0)\n"
        + "result = runner.run(suite)\n"
        + "print(f\"tests={result.testsRun}\")\n"
        + "print(f\"failures={len(result.failures)}\")\n"
        + "print(f\"errors={len(result.errors)}\")\n"
        + "print(f\"ok={result.wasSuccessful()}\")",
      mastery: [
        "能把业务逻辑从 I/O 中拆离，写出不依赖人工输入的可测试函数与类",
        "能用 unittest.TestCase、setUp、assertEqual 与 with assertRaises 编写隔离的单元测试",
        "理解 TestLoader 与 TextTestRunner 的协作方式，能在脚本中捕获并汇总测试结果"
      ]
    },
    {
      id: 65,
      title: "日志系统 logging 与调试技巧",
      minutes: 18,
      gist: "用标准库 logging 取代散乱的 print 调试：掌握分级过滤、StreamHandler 与 Formatter 配置，以及确定性日志输出与系统化排查方法。",
      lesson: "初学者排错最喜欢到处插 print(\"走到这里了\")，程序一长大就彻底失控：上线前要一条条删，出事故时又恨不得把它们全加回来。标准库 logging 就是为解决这件事设计的——**同一套代码，开发时开 DEBUG 看细节，上线时切到 INFO 或 WARNING，无需改一行业务逻辑**。\n"
        + "logging 定义了五个递增的「日志级别」：DEBUG (10) 记录开发排错细节，INFO (20) 记录关键业务流程，WARNING (30) 提醒可恢复的异常状况，ERROR (40) 记录功能失败，CRITICAL (50) 代表严重故障。只有**大于等于**当前阈值的日志才会被放行，低于阈值的直接静默丢弃。\n"
        + "理解 logging 的核心结构只需抓住三个组件：「Logger」是按模块命名的记录入口（推荐 logging.getLogger(\"billing\") 而不是直接用根日志器）；「Handler」决定日志写去哪里（如 StreamHandler 写到控制台或内存流，FileHandler 写到文件）；「Formatter」决定每条日志长什么样（如 \"%(levelname)s|%(name)s|%(message)s\"）。\n"
        + "记住：写日志优先用**延迟占位符** logger.info(\"user=%s cost=%d\", user, cost)，而不是提前拼好 f-string。因为当 DEBUG 级别被关闭时，占位符写法根本不会执行字符串格式化，既省开销又避免在日志参数本身触发异常。\n"
        + "在自动化测试或需要确定输出的场景里，可以把 StreamHandler 指向 io.StringIO()，并在 Formatter 中省略会随时间漂移的 %(asctime)s，同时设置 logger.propagate = False 防止日志向上冒泡到根记录器产生重复行。\n"
        + "核心：系统化调试讲究「复现 → 缩小范围 → 看真实数据」。用 repr(x) 暴露肉眼看不见的换行符或空格，用 logger.exception(...) 在 except 块里连带打印完整堆栈，复杂状态就地插 breakpoint() 进入 pdb 交互单步查看变量，比盲猜快十倍。",
      example: {
        code: "import io\n"
          + "import logging\n\n"
          + "buf = io.StringIO()\n"
          + "logger = logging.getLogger(\"order.service\")\n"
          + "logger.handlers.clear()\n"
          + "logger.setLevel(logging.INFO)\n"
          + "logger.propagate = False\n\n"
          + "handler = logging.StreamHandler(buf)\n"
          + "handler.setFormatter(logging.Formatter(\"[%(levelname)s] %(name)s - %(message)s\"))\n"
          + "logger.addHandler(handler)\n\n"
          + "logger.debug(\"raw payload=%r\", {\"id\": 101})\n"
          + "logger.info(\"created order #%d\", 101)\n"
          + "logger.warning(\"low stock for %s\", \"SKU-9\")\n"
          + "logger.error(\"payment failed for #%d\", 101)\n\n"
          + "print(buf.getvalue().strip())",
        output: "[INFO] order.service - created order #101\n[WARNING] order.service - low stock for SKU-9\n[ERROR] order.service - payment failed for #101",
        explain: "这里专门创建了名为 order.service 的独立 Logger，先清空可能残留的旧 handler，把级别设为 logging.INFO，并关闭 propagate 防止重复传播。\n"
          + "StreamHandler 把日志写入内存缓冲区 io.StringIO()，Formatter 固定了输出模板且不含时间戳，所以无论何时在什么机器上运行，结果都一字不差。\n"
          + "随后依次发出了 debug、info、warning、error 四条日志：因为 logger 级别是 INFO（20），第一条 DEBUG（10）被自动过滤，只输出了后三条。"
      },
      pitfalls: [
        "重复调用 addHandler 而不先清理：在函数里每次都给同名 logger 加一个新的 StreamHandler，同一条日志会被重复打印 2 次、3 次甚至更多次。",
        "忘记设 logger.propagate = False：自定义 logger 配了 handler 后，日志又冒泡传给已配置过的 root logger，导致终端出现双份输出。",
        "只调高了 handler 的级别却忘了设 logger.setLevel(...)：日志先过 logger 关卡（默认 WARNING），再过 handler 关卡，logger 没放行的话 handler 永远收不到 INFO/DEBUG。",
        "在日志模板里写 %(levelname) 漏掉结尾的 s：标准格式占位符是 %(levelname)s、%(name)s、%(message)s，漏了 s 会触发格式化报错。",
        "线上在 except 块里只写 logger.error(\"failed\") 不带异常信息：出故障时看不见报错原因与堆栈，应使用 logger.exception(\"failed\") 或 exc_info=True。"
      ],
      takeaways: [
        "日志五级递增：DEBUG < INFO < WARNING < ERROR < CRITICAL，低于阈值的记录会被自动过滤",
        "核心三件套：getLogger 获取命名日志器、Handler 管输出去向、Formatter 管展示格式",
        "推荐用占位符延迟格式化 logger.info(\"id=%s\", x)，避免被过滤的日志白白拼接字符串",
        "测试或确定性输出场景中，把 StreamHandler 接到 io.StringIO() 并关闭 propagate",
        "排错善用 repr() 检查隐藏字符、logger.exception() 记录堆栈以及 breakpoint() 交互调试"
      ],
      questions: [
        {
          q: "某 logger 设置了 setLevel(logging.WARNING)，其 handler 设置了 setLevel(logging.DEBUG)。此时调用 logger.info(\"hello\") 会发生什么？",
          options: [
            "正常输出，因为 handler 允许 DEBUG 及以上级别",
            "被静默过滤，因为日志先经过 logger 的 WARNING 关卡就被拦截了",
            "抛出 ValueError 异常，提示级别冲突",
            "自动升级为 WARNING 级别输出"
          ],
          answer: 1,
          explain: "日志必须先通过 Logger 自身的级别检查，才会分发给各个 Handler。INFO (20) 低于 logger 的 WARNING (30)，在入口就被直接过滤，Handler 根本收不到，所以 B 对。A 错：Handler 不能把被 Logger 拦下的消息捞回来；C、D 均不符合 logging 机制。"
        },
        {
          q: "为什么工程中推荐写 `logger.debug(\"user=%s\", name)` 而不是 `logger.debug(f\"user={name}\")`？",
          options: [
            "logging 模块不支持 f-string，会直接报语法错误",
            "f-string 不能包含中文字符",
            "当 DEBUG 级别关闭时，占位符写法不会执行字符串拼接，可节省性能并减少不必要求值",
            "占位符写法会自动把敏感数据加密"
          ],
          answer: 2,
          explain: "Python 调用函数前会先求值参数：如果传 f-string，即使 DEBUG 已关闭也会先把大字符串拼完再丢弃；用 `%s` 延迟传参，只有在日志确实要输出时才做格式化，因此 C 正确。A、B 错：f-string 语法完全合法且支持中文；D 错：logging 不会自动加密。"
        },
        {
          q: "在同一进程里多次配置名为 \"app\" 的 logger，为什么常常看到同一条日志被输出好几遍？",
          options: [
            "logging.getLogger(\"app\") 返回的是同一个单例对象，每次 addHandler 都会叠加一个处理器",
            "logging 默认会把每条日志重发 3 次防止丢失",
            "io.StringIO 会自动复制写入的内容",
            "Formatter 里写了 %(name)s 就会打印两遍"
          ],
          answer: 0,
          explain: "同名 logger 在全局管理器里是单例，反复调用 addHandler 而不先清理或判重，就会挂上多个 handler 导致重复输出，因此 A 对。B、C、D 都不是真实原因。"
        }
      ],
      passRatio: 0.8,
      mission: "用 logging 和 io.StringIO 搭建一套可测试的批处理日志模块，实现分级过滤与汇总统计。\n"
        + "要求：\n"
        + "1) 定义 build_logger(name, stream, level=logging.INFO)：\n"
        + "   - 通过 logging.getLogger(name) 获取日志器，先清空 logger.handlers.clear()，设置 setLevel(level) 与 logger.propagate = False；\n"
        + "   - 创建 logging.StreamHandler(stream)，配置 Formatter 为 \"%(levelname)s|%(name)s|%(message)s\" 并 addHandler，返回 logger。\n"
        + "2) 定义 process_batch(items, logger)：遍历 (item_id, amount) 列表：\n"
        + "   - 每条先调用 logger.debug(\"checking %s\", item_id)；\n"
        + "   - amount < 0 时调用 logger.error(\"invalid %s: %d\", item_id, amount) 且 errors += 1；\n"
        + "   - amount == 0 时调用 logger.warning(\"empty %s\", item_id) 且 skipped += 1；\n"
        + "   - amount > 0 时调用 logger.info(\"ok %s: %d\", item_id, amount) 且 ok += 1；\n"
        + "   - 返回 (ok, skipped, errors)。\n"
        + "3) 创建 buf = io.StringIO() 和 logger = build_logger(\"billing\", buf, logging.INFO)，处理列表 [(\"A1\", 120), (\"A2\", 0), (\"A3\", -5), (\"A4\", 80)]，先打印 buf.getvalue().strip()，再打印一行：\n"
        + "summary: ok=2 skipped=1 errors=1",
      starter: "import io\n"
        + "import logging\n\n\n"
        + "def build_logger(name, stream, level=logging.INFO):\n"
        + "    # TODO: 获取 logger、清理旧 handler、设置 level 与 propagate=False、绑定 StreamHandler 和 Formatter\n"
        + "    pass\n\n\n"
        + "def process_batch(items, logger):\n"
        + "    # TODO: 遍历 items，记录 debug/info/warning/error，并返回 (ok, skipped, errors)\n"
        + "    pass\n\n\n"
        + "# TODO: 用 io.StringIO() 运行批处理并打印日志流与 summary\n",
      hint: "build_logger 里记得按顺序调用 logger.handlers.clear()、logger.setLevel(level)、logger.propagate = False，再把带 Formatter(\"%(levelname)s|%(name)s|%(message)s\") 的 StreamHandler(stream) 添加进去。process_batch 里每条记录都先写 logger.debug(...)，但因为 level 是 logging.INFO，最终输出里不会出现 DEBUG 行。",
      check: {
        imports: ["logging", "io"],
        calls: ["getLogger", "StreamHandler", "Formatter", ".addHandler", ".debug", ".info", ".warning", ".error"],
        require: {
          funcs: ["build_logger", "process_batch"],
          for: true,
          if: true,
          elif: true
        },
        minLines: 22,
        message: "需要导入 logging 和 io，实现 build_logger 与 process_batch，配置 StreamHandler/Formatter 并调用 debug/info/warning/error 四级日志。",
        ok: "日志器隔离、格式化器配置与分级事件记录全部达标！"
      },
      expectedOutput: "INFO|billing|ok A1: 120\n"
        + "WARNING|billing|empty A2\n"
        + "ERROR|billing|invalid A3: -5\n"
        + "INFO|billing|ok A4: 80\n"
        + "summary: ok=2 skipped=1 errors=1",
      solution: "import io\n"
        + "import logging\n\n\n"
        + "def build_logger(name, stream, level=logging.INFO):\n"
        + "    logger = logging.getLogger(name)\n"
        + "    logger.handlers.clear()\n"
        + "    logger.setLevel(level)\n"
        + "    logger.propagate = False\n"
        + "    handler = logging.StreamHandler(stream)\n"
        + "    handler.setFormatter(logging.Formatter(\"%(levelname)s|%(name)s|%(message)s\"))\n"
        + "    logger.addHandler(handler)\n"
        + "    return logger\n\n\n"
        + "def process_batch(items, logger):\n"
        + "    ok = 0\n"
        + "    skipped = 0\n"
        + "    errors = 0\n"
        + "    for item_id, amount in items:\n"
        + "        logger.debug(\"checking %s\", item_id)\n"
        + "        if amount < 0:\n"
        + "            logger.error(\"invalid %s: %d\", item_id, amount)\n"
        + "            errors += 1\n"
        + "        elif amount == 0:\n"
        + "            logger.warning(\"empty %s\", item_id)\n"
        + "            skipped += 1\n"
        + "        else:\n"
        + "            logger.info(\"ok %s: %d\", item_id, amount)\n"
        + "            ok += 1\n"
        + "    return ok, skipped, errors\n\n\n"
        + "buf = io.StringIO()\n"
        + "logger = build_logger(\"billing\", buf, logging.INFO)\n"
        + "batch = [(\"A1\", 120), (\"A2\", 0), (\"A3\", -5), (\"A4\", 80)]\n"
        + "ok_cnt, skip_cnt, err_cnt = process_batch(batch, logger)\n"
        + "print(buf.getvalue().strip())\n"
        + "print(f\"summary: ok={ok_cnt} skipped={skip_cnt} errors={err_cnt}\")",
      mastery: [
        "能根据事件重要性合理选择 DEBUG / INFO / WARNING / ERROR 级别",
        "能独立配置带自定义 Formatter 与 StreamHandler 的命名 Logger 并避免重复输出",
        "能用 io.StringIO 捕获日志流进行自动化验证，并掌握 repr / exception / breakpoint 调试思路"
      ]
    },
    {
      id: 66,
      title: "虚拟环境、包管理与项目配置解析",
      minutes: 20,
      gist: "理解 venv 环境隔离与 pyproject.toml 现代规范，并用 Python 3.11+ 标准库 tomllib 解析项目元数据与校验语义化版本。",
      lesson: "同时维护两个 Python 项目时，项目 A 依赖某库的 1.x，项目 B 需要 2.x，把包全装在系统全局环境里迟早互相踩坏。标准解决方案是「虚拟环境」venv：在项目根目录运行 python -m venv .venv，它会复制出一套独立的解释器链接和 site-packages 目录；激活后再 pip install，所有依赖都只留在当前项目的 .venv 里，互不干扰。\n"
        + "早期 Python 项目的配置散落在 setup.py、requirements.txt、setup.cfg 等五六个文件里，如今官方标准（PEP 518 / PEP 621）已统一收口到一份==pyproject.toml==文件。它用清晰的分组表声明构建后端 [build-system]、项目元数据与运行依赖 [project]、开发测试依赖 [project.optional-dependencies]，以及代码检查和格式化工具的 [tool.*] 配置。\n"
        + "从 Python 3.11 起，标准库内置了只读 TOML 解析模块 tomllib：tomllib.loads(text) 直接解析配置文本，tomllib.load(fp) 则要求文件以**二进制模式 \"rb\"** 打开（因为 TOML 规范要求 UTF-8 字节流解码）。解析结果就是你最熟悉的嵌套 dict、list、str、int 和 bool。\n"
        + "包管理里几乎处处都在和「语义化版本」（MAJOR.MINOR.PATCH）打交道：主版本号变更意味着不兼容改动，次版本号表示向下兼容的新功能，修订号对应缺陷修复。\n"
        + "注意：比较版本号时!!绝不能直接拿字符串比大小!!按字典序比较时，\"3.9\" > \"3.11\" 竟然为 True（因为字符 '9' 排在 '1' 后面）！必须先按点号拆开转成整数元组，如 (3, 9) < (3, 11)，才能得到准确结论。\n"
        + "记住：提交代码仓库时一定要把 .venv/ 写进 .gitignore，仓库里只提交 pyproject.toml 和依赖锁定文件，绝不要把几百兆的虚拟环境目录塞进 Git。",
      example: {
        code: "import tomllib\n\n"
          + "SAMPLE_TOML = (\n"
          + "    \"[project]\\n\"\n"
          + "    \"name = \\\"hello-cli\\\"\\n\"\n"
          + "    \"version = \\\"0.2.1\\\"\\n\"\n"
          + "    \"requires-python = \\\">=3.11\\\"\\n\"\n"
          + "    \"dependencies = [\\\"click>=8.1\\\"]\\n\"\n"
          + ")\n\n"
          + "data = tomllib.loads(SAMPLE_TOML)\n"
          + "proj = data[\"project\"]\n"
          + "print(f\"name={proj['name']} version={proj['version']}\")\n"
          + "print(f\"deps={proj['dependencies']}\")\n\n"
          + "v_old = \"3.9\"\n"
          + "v_new = \"3.11\"\n"
          + "print(f\"str_cmp: {v_old} > {v_new} -> {v_old > v_new}\")\n"
          + "t_old = tuple(int(x) for x in v_old.split(\".\"))\n"
          + "t_new = tuple(int(x) for x in v_new.split(\".\"))\n"
          + "print(f\"tuple_cmp: {t_old} > {t_new} -> {t_old > t_new}\")",
        output: "name=hello-cli version=0.2.1\ndeps=['click>=8.1']\nstr_cmp: 3.9 > 3.11 -> True\ntuple_cmp: (3, 9) > (3, 11) -> False",
        explain: "先用标准库 tomllib.loads 把一段 pyproject.toml 文本解析为普通字典，读取 [project] 下的 name、version 与 dependencies。\n"
          + "后半段专门演示了版本比较的经典坑：字符串比较 \"3.9\" > \"3.11\" 居然得出 True；把每一段拆成整数元组 (3, 9) 和 (3, 11) 后，才得到正确的 False。"
      },
      pitfalls: [
        "直接用字符串比较版本号：\"3.9\" > \"3.11\" 和 \"1.10.0\" < \"1.2.0\" 都会得出相反结论，必须转换成整数元组再比较。",
        "用文本模式 \"r\" 打开文件传给 tomllib.load(fp)：tomllib.load 强制要求二进制流 \"rb\"，传文本文件对象会直接抛出 TypeError。",
        "把 .venv 虚拟环境目录提交到 Git 仓库：里面包含平台相关的二进制文件且体积庞大，正确做法是只提交 pyproject.toml（与锁文件），在新机器上重建虚拟环境。",
        "忘了激活虚拟环境就直接运行 pip install：包被装进了系统全局 Python，换一台机器复现依赖时就会漏包报错。",
        "试图用 tomllib.dumps 写回 TOML：标准库 tomllib 是只读解析器，没有 dumps/dump 方法，写 TOML 需要专门的第三方库（如 tomli-w）。"
      ],
      takeaways: [
        "每个独立项目都应使用 python -m venv .venv 隔离依赖，避免全局包版本冲突",
        "pyproject.toml 是现代 Python 项目的统一配置入口，涵盖元数据、运行依赖与开发依赖",
        "Python 3.11+ 标准库 tomllib.loads / tomllib.load(\"rb\") 可零依赖解析 TOML 配置",
        "语义化版本比较必须转换为整数元组（如 (3, 11, 0)），严禁按字符串字典序比较"
      ],
      questions: [
        {
          q: "使用 Python 3.11+ 标准库 tomllib.load(fp) 读取磁盘上的 pyproject.toml 时，open() 应该用什么模式？",
          options: [
            "\"r\"（文本只读模式）",
            "\"rb\"（二进制只读模式）",
            "\"w\"（文本写入模式）",
            "\"rt\"（带编码的文本模式）"
          ],
          answer: 1,
          explain: "TOML 标准固定使用 UTF-8，Python 的 tomllib.load() 明确要求传入二进制文件对象（\"rb\"），否则会抛出 TypeError，因此 B 对。A、D 是文本模式会报错，C 是写入模式。"
        },
        {
          q: "为什么不能直接用字符串判断版本 `\"3.10\" >= \"3.9\"` 来检查 Python 版本是否满足要求？",
          options: [
            "Python 不允许对字符串使用 >= 运算符",
            "字符串按字符逐位比较，'1' 的编码小于 '9'，导致 \"3.10\" >= \"3.9\" 竟然返回 False",
            "字符串里包含小数点会触发 ValueError",
            "只有在 Linux 上字符串比较才会出错"
          ],
          answer: 1,
          explain: "字符串比较逐个字符看 Unicode 码位：前缀 \"3.\" 相同后比较 '1' 与 '9'，因为 '1' < '9'，所以 \"3.10\" >= \"3.9\" 为 False！必须拆成整数元组 (3, 10) >= (3, 9)，因此 B 对。"
        },
        {
          q: "关于虚拟环境 venv 与 Git 版本控制，下面哪种做法最规范？",
          options: [
            "把整个 .venv 目录提交进 Git，方便同事免安装直接运行",
            "所有项目共用系统全局 pip 环境，不创建虚拟环境",
            "把 .venv/ 加入 .gitignore，仓库里只维护 pyproject.toml 与依赖清单，让协作者本地重建环境",
            "把第三方库的源码手工复制到项目根目录"
          ],
          answer: 2,
          explain: "虚拟环境含大量平台特定路径与二进制扩展，跨系统不可移植也不该进仓库；提交声明式配置文件（pyproject.toml / 锁文件）并在本地用 venv 重建才是标准工程实践，所以 C 对。"
        }
      ],
      passRatio: 0.8,
      mission: "使用标准库 tomllib 编写一个 pyproject.toml 检查工具，解析项目元数据并检查当前 Python 版本是否满足 requires-python 约束。\n"
        + "要求：\n"
        + "1) 定义 parse_version(ver_str)：把形如 \"3.11\" 或 \"3.12.4\" 的版本字符串拆成整数元组（如 (3, 11)、(3, 12, 4)）。\n"
        + "2) 定义 inspect_pyproject(toml_text, current_py)：\n"
        + "   - 用 tomllib.loads(toml_text) 解析配置；\n"
        + "   - 从 data[\"project\"] 中提取 name、version、requires-python（形如 \">=3.11\"）、dependencies 数量 dep_count，以及 optional-dependencies.dev 数量 dev_count；\n"
        + "   - 去掉 requires-python 开头的 \">=\" 后，用 parse_version 比较当前版本是否满足最低要求，得到布尔值 compatible；\n"
        + "   - 返回字典 {\"name\": ..., \"version\": ..., \"compatible\": ..., \"dep_count\": ..., \"dev_count\": ...}。\n"
        + "3) 解析下面的配置（name=\"data-kit\"，version=\"1.4.2\"，requires-python=\">=3.11\"，2 个运行依赖，2 个 dev 依赖），依次检查 \"3.10.12\" 与 \"3.12.4\"，输出四行：\n"
        + "project=data-kit@1.4.2\n"
        + "deps=2 dev_deps=2\n"
        + "py 3.10.12 -> compatible=False\n"
        + "py 3.12.4 -> compatible=True",
      starter: "import tomllib\n\n"
        + "PYPROJECT_TOML = (\n"
        + "    \"[project]\\n\"\n"
        + "    \"name = \\\"data-kit\\\"\\n\"\n"
        + "    \"version = \\\"1.4.2\\\"\\n\"\n"
        + "    \"requires-python = \\\">=3.11\\\"\\n\"\n"
        + "    \"dependencies = [\\\"httpx>=0.27\\\", \\\"pydantic>=2.6\\\"]\\n\"\n"
        + "    \"\\n\"\n"
        + "    \"[project.optional-dependencies]\\n\"\n"
        + "    \"dev = [\\\"pytest>=8.0\\\", \\\"ruff>=0.4\\\"]\\n\"\n"
        + ")\n\n\n"
        + "def parse_version(ver_str):\n"
        + "    # TODO: 把版本字符串转为整数元组\n"
        + "    pass\n\n\n"
        + "def inspect_pyproject(toml_text, current_py):\n"
        + "    # TODO: 用 tomllib.loads 解析并返回元数据与兼容性字典\n"
        + "    pass\n\n\n"
        + "# TODO: 检查 \"3.10.12\" 和 \"3.12.4\" 并按要求格式打印四行\n",
      hint: "parse_version 可以写成 tuple(int(p) for p in ver_str.strip().split(\".\"))。在 inspect_pyproject 里，用 req.removeprefix(\">=\") 拿到最低版本号，然后直接比较 parse_version(current_py) >= parse_version(min_ver)——在 Python 中 (3, 12, 4) >= (3, 11) 会按位比较，结果为 True，(3, 10, 12) >= (3, 11) 为 False。",
      check: {
        imports: ["tomllib"],
        calls: ["loads", "parse_version", "inspect_pyproject"],
        require: {
          funcs: ["parse_version", "inspect_pyproject"],
          dict: true,
          tuple: true
        },
        minLines: 14,
        message: "需要导入 tomllib，实现 parse_version（返回整数元组）与 inspect_pyproject（调用 tomllib.loads 并返回包含兼容性结果的字典）。",
        ok: "TOML 配置解析与语义化版本元组校验完全正确！"
      },
      expectedOutput: "project=data-kit@1.4.2\n"
        + "deps=2 dev_deps=2\n"
        + "py 3.10.12 -> compatible=False\n"
        + "py 3.12.4 -> compatible=True",
      solution: "import tomllib\n\n"
        + "PYPROJECT_TOML = (\n"
        + "    \"[project]\\n\"\n"
        + "    \"name = \\\"data-kit\\\"\\n\"\n"
        + "    \"version = \\\"1.4.2\\\"\\n\"\n"
        + "    \"requires-python = \\\">=3.11\\\"\\n\"\n"
        + "    \"dependencies = [\\\"httpx>=0.27\\\", \\\"pydantic>=2.6\\\"]\\n\"\n"
        + "    \"\\n\"\n"
        + "    \"[project.optional-dependencies]\\n\"\n"
        + "    \"dev = [\\\"pytest>=8.0\\\", \\\"ruff>=0.4\\\"]\\n\"\n"
        + ")\n\n\n"
        + "def parse_version(ver_str):\n"
        + "    return tuple(int(part) for part in ver_str.strip().split(\".\"))\n\n\n"
        + "def inspect_pyproject(toml_text, current_py):\n"
        + "    data = tomllib.loads(toml_text)\n"
        + "    project = data[\"project\"]\n"
        + "    req = project[\"requires-python\"].strip()\n"
        + "    min_ver = req.removeprefix(\">=\").strip()\n"
        + "    deps = project.get(\"dependencies\", [])\n"
        + "    opt = project.get(\"optional-dependencies\", {})\n"
        + "    dev_deps = opt.get(\"dev\", [])\n"
        + "    return {\n"
        + "        \"name\": project[\"name\"],\n"
        + "        \"version\": project[\"version\"],\n"
        + "        \"compatible\": parse_version(current_py) >= parse_version(min_ver),\n"
        + "        \"dep_count\": len(deps),\n"
        + "        \"dev_count\": len(dev_deps),\n"
        + "    }\n\n\n"
        + "first = inspect_pyproject(PYPROJECT_TOML, \"3.10.12\")\n"
        + "second = inspect_pyproject(PYPROJECT_TOML, \"3.12.4\")\n"
        + "print(f\"project={first['name']}@{first['version']}\")\n"
        + "print(f\"deps={first['dep_count']} dev_deps={first['dev_count']}\")\n"
        + "print(f\"py 3.10.12 -> compatible={first['compatible']}\")\n"
        + "print(f\"py 3.12.4 -> compatible={second['compatible']}\")",
      mastery: [
        "能说清 venv 虚拟环境解决什么问题以及如何配合 Git 管理依赖",
        "能读懂标准 pyproject.toml 的关键字段并使用 tomllib 解析提取配置",
        "能用整数元组安全比较语义化版本，避开字符串字典序陷阱"
      ]
    },
    {
      id: 67,
      title: "代码质量、防御性编程与重构",
      minutes: 20,
      gist: "掌握 PEP 8 规范、卫语句早返回、纯函数分离副作用与入口契约校验，把臃肿嵌套的逻辑重构成清晰稳健的工程代码。",
      lesson: "在真实项目里，读代码和改代码的时间往往占到八成以上。衡量一段代码质量高低，不只看它「今天能不能跑」，更要看三个月后的自己或同事能不能一眼读懂、敢不敢放心改。\n"
        + "第一层基本功是遵守==PEP 8==风格与「类型注解」：统一 4 空格缩进、函数和变量用 snake_case、类名用 PascalCase、常量用 UPPER_SNAKE；在函数签名上标明参数与返回类型（如 def calc(items: list[dict]) -> float:），IDE 和静态检查器（ruff / mypy）能提前揪出大量低级错误。\n"
        + "第二层利器是「卫语句（Guard Clauses）与早返回」。新手常把校验一层层套进 if / else 里，代码像向右凸出的「箭头」，真正的主逻辑埋在四层缩进里。重构手法很简单：**把所有非法输入、空值和特殊捷径放在函数最顶部，条件不满足立刻 raise 或 return**，剩下的主干逻辑一路平铺直叙。\n"
        + "第三层是「防御性编程与快速失败（Fail Fast）」：函数入口处明确校验契约（范围、非空、正数），违规立即抛出带清楚上下文的 ValueError / TypeError，!!不要默默返回 -1 或 None 掩盖错误!! 模糊的哨兵值只会让 bug 顺着调用链溜走，最后在毫不相干的地方崩溃。\n"
        + "核心：坚持「纯函数分离副作用」——计算函数只读取参数、不偷偷修改调用方传入的列表或字典、不夹杂 print 落盘；把异常捕获和格式化展示放到最外层的薄壳函数里，核心逻辑就永远干净、可复用、易测试。",
      example: {
        code: "def calc_shipping(weight_kg: float, subtotal: float, vip: bool = False) -> float:\n"
          + "    \"\"\"用卫语句实现清晰的运费计算（纯函数，无副作用）。\"\"\"\n"
          + "    if weight_kg <= 0:\n"
          + "        raise ValueError(\"weight_kg must be positive\")\n"
          + "    if subtotal < 0:\n"
          + "        raise ValueError(\"subtotal cannot be negative\")\n"
          + "    if vip or subtotal >= 199.0:\n"
          + "        return 0.0\n"
          + "    if weight_kg <= 1.0:\n"
          + "        return 10.0\n"
          + "    return round(10.0 + (weight_kg - 1.0) * 5.0, 2)\n\n\n"
          + "cases = [\n"
          + "    (0.8, 120.0, False),\n"
          + "    (3.0, 120.0, False),\n"
          + "    (3.0, 250.0, False),\n"
          + "    (-1.0, 50.0, False),\n"
          + "]\n"
          + "for w, sub, is_vip in cases:\n"
          + "    try:\n"
          + "        fee = calc_shipping(w, sub, is_vip)\n"
          + "        print(f\"weight={w} subtotal={sub} -> fee={fee:.2f}\")\n"
          + "    except ValueError as exc:\n"
          + "        print(f\"weight={w} subtotal={sub} -> ERROR: {exc}\")",
        output: "weight=0.8 subtotal=120.0 -> fee=10.00\nweight=3.0 subtotal=120.0 -> fee=20.00\nweight=3.0 subtotal=250.0 -> fee=0.00\nweight=-1.0 subtotal=50.0 -> ERROR: weight_kg must be positive",
        explain: "calc_shipping 原本如果用嵌套 if/else 会缩进四层；改用卫语句后，前两条 if 立刻拦住非法参数并抛出明确 ValueError，第三条和第四条提前返回包邮和首重结果，最后一行只剩最核心的续重公式，全程只有一层缩进。\n"
          + "注意 calc_shipping 本身不做 print，也不吞掉异常；展示和 try/except 统一留在外层循环，既方便命令行展示，也方便被单元测试或 Web 接口直接复用。"
      },
      pitfalls: [
        "深层嵌套的「箭头代码」：把正常逻辑包在 4~5 层 if/else 里，阅读时要同时在脑中记住所有外层条件，应反过来用卫语句尽早 return 或 raise。",
        "宽泛的 `except Exception: return 0` 吞掉所有错误：既掩盖了真实 bug，又把合法的 0 元和出错混为一谈，排错如同大海捞针。",
        "在计算函数里原地修改调用者传入的 list 或 dict（如 items.sort()、order['total'] = ...）：调用方完全意想不到自己的原数据被悄悄篡改。",
        "抛出空洞的错误信息（如 raise ValueError(\"error\")）：出问题时只看到一个词，根本不知道是哪个字段越界、合法范围是什么。",
        "用 assert 做生产环境的用户输入校验：Python 开启 -O 优化参数运行后会直接移除所有 assert 语句，业务契约校验必须用 if ...: raise ValueError(...)。"
      ],
      takeaways: [
        "PEP 8 命名规范与类型注解能大幅提升可读性，并让静态检查工具提前发现问题",
        "卫语句把边界校验和特例提到函数开头早返回，彻底消除多层嵌套",
        "防御性编程坚持快速失败：违规即抛带清晰上下文的异常，绝不用 -1 或 None 糊弄",
        "核心计算保持为无副作用的纯函数，把 try/except 与展示留到最外层"
      ],
      questions: [
        {
          q: "为什么不建议用 `assert price >= 0` 来校验外部用户输入的数据合法性？",
          options: [
            "assert 只能检查整数，不能检查浮点数",
            "使用 `python -O` 优化模式运行时，assert 语句会被整体跳过不执行",
            "assert 失败时不会抛出任何异常",
            "Python 3.10 起已经废弃了 assert 关键字"
          ],
          answer: 1,
          explain: "assert 面向开发期内部不变量自检，解释器带 `-O` 参数启动时会把所有 assert 字节码移除！外部输入的契约校验必须使用显式的 `if ...: raise ValueError(...)`，所以 B 对。"
        },
        {
          q: "把多层嵌套的 `if/else` 重构为「卫语句（Guard Clauses）」最直接的好处是什么？",
          options: [
            "能把 O(n²) 算法自动优化成 O(n)",
            "把异常和边界情况在函数开头提前拦截，降低缩进深度，让主业务流程一眼看清",
            "可以省去所有的 return 语句",
            "能让函数不再需要任何参数校验"
          ],
          answer: 1,
          explain: "卫语句通过反转非法条件并尽早 return / raise，显著扁平化代码结构、减轻读者心智负担，因此 B 对。它改善的是可读性与可维护性，不改变渐近时间复杂度，所以 A 错。"
        },
        {
          q: "下面哪一项最符合「纯函数分离副作用」的工程设计？",
          options: [
            "在算价函数里一边算总价，一边 print 明细并修改全局订单列表",
            "算价函数只根据入参计算并返回总价，不修改入参也不做 I/O，由外层函数负责格式化输出与异常展示",
            "把所有变量都定义成 global，避免函数传递参数",
            "在函数里用 try/except 捕获全部异常并静默返回 None"
          ],
          answer: 1,
          explain: "纯函数满足「同样输入必得同样输出、无外部副作用」，最容易复用和做单元测试；把 I/O 与异常处理放在外层薄壳是经典架构，因此 B 对。A、C 引入强耦合副作用，D 会吞错掩盖缺陷。"
        }
      ],
      passRatio: 0.8,
      mission: "按卫语句、类型注解、快速失败与纯函数原则，实现订单计价核心与外层安全报价函数。\n"
        + "要求：\n"
        + "1) 定义纯函数 calc_order_total(items: list[dict], discount_rate: float = 0.0) -> float：\n"
        + "   - 卫语句 1：items 为空时抛出 ValueError(\"items cannot be empty\")；\n"
        + "   - 卫语句 2：discount_rate 不在 [0.0, 0.5] 内时抛出 ValueError(\"discount_rate must be between 0 and 0.5\")；\n"
        + "   - 遍历 items（不修改原列表/字典），每项检查 price（缺失或 < 0 抛 ValueError(\"invalid price\")）与 qty（缺失或 <= 0 抛 ValueError(\"invalid qty\")）；\n"
        + "   - 累加 price * qty，按 discount_rate 折后用 round(..., 2) 返回。\n"
        + "2) 定义外层壳函数 safe_quote(items: list[dict], discount_rate: float = 0.0) -> str：\n"
        + "   - 在 try / except ValueError as exc 中调用 calc_order_total，成功返回 f\"OK: {total:.2f}\"，失败返回 f\"ERR: {exc}\"。\n"
        + "3) 依次对以下 4 组用例调用 safe_quote 并打印结果：\n"
        + "   - ([{\"name\": \"book\", \"price\": 45.0, \"qty\": 2}, {\"name\": \"pen\", \"price\": 5.5, \"qty\": 4}], 0.1)\n"
        + "   - ([], 0.0)\n"
        + "   - ([{\"name\": \"book\", \"price\": 45.0, \"qty\": 1}], 0.8)\n"
        + "   - ([{\"name\": \"book\", \"price\": 45.0, \"qty\": 0}], 0.0)",
      starter: "def calc_order_total(items: list[dict], discount_rate: float = 0.0) -> float:\n"
        + "    # TODO: 用卫语句依次校验 items 非空、discount_rate 在 [0.0, 0.5]、每项 price >= 0 且 qty > 0\n"
        + "    # TODO: 返回折后两位小数总价\n"
        + "    pass\n\n\n"
        + "def safe_quote(items: list[dict], discount_rate: float = 0.0) -> str:\n"
        + "    # TODO: 调用 calc_order_total，成功返回 OK: xx.xx，捕获 ValueError 返回 ERR: ...\n"
        + "    pass\n\n\n"
        + "# TODO: 运行题目给定的 4 组测试用例并打印每行结果\n",
      hint: "把四个校验条件全部写成独立卫语句：空列表抛 ValueError(\"items cannot be empty\")，折扣越界抛 ValueError(\"discount_rate must be between 0 and 0.5\")；循环内用 item.get(\"price\") 和 item.get(\"qty\") 取出后分别检查 None 和范围。safe_quote 里只捕获 ValueError 并格式化返回字符串。",
      check: {
        calls: ["calc_order_total", "safe_quote", "round"],
        require: {
          funcs: ["calc_order_total", "safe_quote"],
          typeHint: true,
          raise: true,
          try: true,
          except: true,
          for: true,
          if: true
        },
        minLines: 16,
        message: "需要定义带类型注解的 calc_order_total 和 safe_quote，使用卫语句抛出 ValueError、使用 round 保留两位小数，并在 safe_quote 里用 try/except 处理异常。",
        ok: "卫语句、类型注解、纯函数校验与异常边界划分都很干净！"
      },
      expectedOutput: "OK: 100.80\n"
        + "ERR: items cannot be empty\n"
        + "ERR: discount_rate must be between 0 and 0.5\n"
        + "ERR: invalid qty",
      solution: "def calc_order_total(items: list[dict], discount_rate: float = 0.0) -> float:\n"
        + "    if not items:\n"
        + "        raise ValueError(\"items cannot be empty\")\n"
        + "    if not (0.0 <= discount_rate <= 0.5):\n"
        + "        raise ValueError(\"discount_rate must be between 0 and 0.5\")\n"
        + "    subtotal = 0.0\n"
        + "    for item in items:\n"
        + "        price = item.get(\"price\")\n"
        + "        qty = item.get(\"qty\")\n"
        + "        if price is None or price < 0:\n"
        + "            raise ValueError(\"invalid price\")\n"
        + "        if qty is None or qty <= 0:\n"
        + "            raise ValueError(\"invalid qty\")\n"
        + "        subtotal += price * qty\n"
        + "    return round(subtotal * (1.0 - discount_rate), 2)\n\n\n"
        + "def safe_quote(items: list[dict], discount_rate: float = 0.0) -> str:\n"
        + "    try:\n"
        + "        total = calc_order_total(items, discount_rate)\n"
        + "    except ValueError as exc:\n"
        + "        return f\"ERR: {exc}\"\n"
        + "    return f\"OK: {total:.2f}\"\n\n\n"
        + "test_cases = [\n"
        + "    ([{\"name\": \"book\", \"price\": 45.0, \"qty\": 2}, {\"name\": \"pen\", \"price\": 5.5, \"qty\": 4}], 0.1),\n"
        + "    ([], 0.0),\n"
        + "    ([{\"name\": \"book\", \"price\": 45.0, \"qty\": 1}], 0.8),\n"
        + "    ([{\"name\": \"book\", \"price\": 45.0, \"qty\": 0}], 0.0),\n"
        + "]\n"
        + "for order_items, rate in test_cases:\n"
        + "    print(safe_quote(order_items, rate))",
      mastery: [
        "能用卫语句把深层嵌套重构为扁平易读的函数结构",
        "能在核心业务入口做清晰契约校验并快速失败，不再用模糊返回值掩盖错误",
        "能写出带类型注解、无副作用的纯函数，并把异常处理与展示隔离在最外层"
      ]
    },
    {
      id: 68,
      title: "性能分析与算法优化实战",
      minutes: 22,
      gist: "先度量再优化：掌握 time.perf_counter 与 cProfile 定位瓶颈，用 set 将 O(n²) 降维到 O(n) 并结合生成器节省内存。",
      lesson: "程序跑得慢时，最忌讳凭直觉乱改代码。性能优化的第一铁律是==先度量，再优化==：大多数程序 90% 的时间都耗在不到 10% 的热点路径上，不先找到真正的瓶颈，盲目把可读性改烂往往换不来 1% 的加速。\n"
        + "度量分两层：测一段代码的精确耗时，请用标准库 time.perf_counter()（高分辨率单调递增时钟，不受系统对时回拨影响），不要用 time.time()；想看整个程序里哪个函数最耗时、被调了多少次，用标准库 cProfile（命令行 python -m cProfile -s cumtime app.py）按累计耗时 cumtime 排序，热点一目了然。\n"
        + "定位出热点后，回报率最高的优化永远不是抠微语法，而是**换掉高复杂度的数据结构和算法**。最典型的例子就是成员查找：在 list 里做 x in lst 是 O(n) 线性扫描，套在循环里就会退化成 O(n²)；只要先转成 set（底层哈希表），每次 x in s 就变成 O(1)，整体降为 O(n)，数据量一万时就能轻松提速上千倍。\n"
        + "另一个常见优化方向是内存：处理大批量数据时，不要动不动就构造好几份庞大的中间列表，改用带 yield 的「生成器函数」或生成器表达式流式消费，把峰值内存从 O(n) 压到 O(1)；循环拼接大量字符串则用 \"\".join(parts) 替代 s += part。\n"
        + "核心：写性能验证或自动化测试时，!!不要把依赖机器速度的具体毫秒数写进断言!! 用 time.perf_counter() 确认计时流程正常，同时通过**精确的操作计数（比较次数）**和**输出一致性校验**，就能在任何机器上 100% 确定地证明优化既正确又真正减少了工作量。",
      example: {
        code: "import time\n\n\n"
          + "def filter_blocked_list(users, blocked):\n"
          + "    matched = []\n"
          + "    checks = 0\n"
          + "    for u in users:\n"
          + "        for b in blocked:\n"
          + "            checks += 1\n"
          + "            if u == b:\n"
          + "                matched.append(u)\n"
          + "                break\n"
          + "    return matched, checks\n\n\n"
          + "def filter_blocked_set(users, blocked):\n"
          + "    blocked_set = set(blocked)\n"
          + "    checks = len(blocked)\n"
          + "    matched = []\n"
          + "    for u in users:\n"
          + "        checks += 1\n"
          + "        if u in blocked_set:\n"
          + "            matched.append(u)\n"
          + "    return matched, checks\n\n\n"
          + "users = list(range(1, 101))\n"
          + "blocked = list(range(80, 180))\n\n"
          + "t0 = time.perf_counter()\n"
          + "res_slow, slow_ops = filter_blocked_list(users, blocked)\n"
          + "t1 = time.perf_counter()\n"
          + "res_fast, fast_ops = filter_blocked_set(users, blocked)\n"
          + "t2 = time.perf_counter()\n\n"
          + "print(f\"matched={len(res_fast)} same={res_slow == res_fast}\")\n"
          + "print(f\"list_checks={slow_ops} set_checks={fast_ops}\")\n"
          + "print(f\"perf_valid={(t1 - t0) >= 0 and (t2 - t1) >= 0}\")",
        output: "matched=21 same=True\nlist_checks=8131 set_checks=200\nperf_valid=True",
        explain: "这个示例把 100 个用户和 100 个黑名单 ID 做交集过滤：列表嵌套扫描需要做 8131 次元素比较，而先花 100 步建好 set、再做 100 次哈希查询总共只要 200 步，操作次数骤降 40 倍，且结果完全一致。\n"
          + "注意我们依然用 time.perf_counter() 采集了两段真实耗时并验证其合法非负，但不在标准输出里打印会随 CPU 负载浮动的具体毫秒数，保证任何电脑都能复现完全相同的输出。"
      },
      pitfalls: [
        "在循环里反复写 `if x in some_list:`：列表越长越卡，数据量扩大 10 倍，耗时会暴涨 100 倍；只要查重或判存在，提前把列表转成 set。",
        "用 `time.time()` 给代码基准测速：系统时间可能因 NTP 同步发生跳变甚至倒流，测时间间隔一律用 `time.perf_counter()`。",
        "为了省内存写生成器，却马上 `list(gen)` 全部展开再传给 sum()：相当于白写了生成器，直接把生成器交给 `sum(gen)` 才能真正保持 O(1) 内存。",
        "在循环里用 `text += chunk` 拼几万段字符串：Python 字符串不可变，每次拼接都要反复拷贝旧内容，应收集到列表后用 `\"\".join(chunks)` 一次拼成。",
        "没做正确性对比就上线优化版本：最糟糕的性能优化是「跑得飞快，但算错了」，重构前后必须对同一批数据校验结果完全等价。"
      ],
      takeaways: [
        "优化前先度量：微基准用 time.perf_counter()，函数级热点分析用 cProfile",
        "把循环内的 list 查找换成 set / dict，可将时间复杂度从 O(n²) 降到 O(n)",
        "用 yield 生成器或生成器表达式做流式聚合，避免构造巨大的临时中间列表",
        "性能测试应优先验证结果一致与操作复杂度下降，而非把脆弱的毫秒数写死在断言里"
      ],
      questions: [
        {
          q: "需要精确测量一段 Python 代码的执行耗时，最推荐的标准库计时函数是？",
          options: [
            "time.time()",
            "time.perf_counter()",
            "datetime.date.today()",
            "time.sleep()"
          ],
          answer: 1,
          explain: "time.perf_counter() 提供平台最高分辨率的单调时钟，专门用于测量短时间间隔且不受系统时钟校时回拨影响，所以 B 对。A 错：time.time() 是挂钟时间，可能被系统校时调整；C 只有日期精度；D 用于休眠等待。"
        },
        {
          q: "在 10 万条记录里逐条判断 `user_id in banned_ids`，把 `banned_ids` 从 list 改成 set，整体时间复杂度会怎样变化（设两者规模均为 n）？",
          options: [
            "从 O(n) 变成 O(n²)",
            "从 O(n²) 降为 O(n)",
            "没有任何变化，都是 O(n log n)",
            "从 O(n²) 降为 O(1)"
          ],
          answer: 1,
          explain: "list 的 in 操作平均 O(n)，循环 n 次总计 O(n²)；改用 set 后建集合 O(n)，每次哈希查找平均 O(1)，循环 n 次总计 O(n)，因此 B 正确。D 错：至少要遍历全部 n 条记录，不可能整体 O(1)。"
        },
        {
          q: "使用 cProfile 分析程序性能时，想看某个函数及其内部调用所有子函数的总计耗时，应该关注哪一列指标？",
          options: [
            "ncalls（调用次数）",
            "tottime（不含子函数的自身耗时）",
            "cumtime（包含所有子函数的累计耗时）",
            "filename（文件名）"
          ],
          answer: 2,
          explain: "cumtime（cumulative time）统计从进入该函数到返回为止的累计时间，包含它内部调用的子函数，最适合自顶向下锁定宏观热点；tottime 则用于找具体哪一个叶子函数自身循环最重，因此 C 正确。"
        }
      ],
      passRatio: 0.8,
      mission: "动手对比 O(n²) 列表扫描与 O(n) 集合查找的操作量，并结合 yield 生成器实现流式聚合，同时用 time.perf_counter() 完成耗时校验。\n"
        + "要求：\n"
        + "1) 定义 find_common_slow(left, right)：用双层 for 循环在 right 中线性查找 left 的每个元素，每比较一次 checks += 1（找到立刻 break），收集去重后的公共元素，返回 (sorted(common), checks)。\n"
        + "2) 定义 find_common_fast(left, right)：先把 right 转为 set（记 checks = len(right)），再遍历 left 逐个做哈希成员判断（每次 checks += 1），收集公共元素，返回 (sorted(common), checks)。\n"
        + "3) 定义生成器函数 iter_valid_ids(raw_ids)：遍历 raw_ids，只用 yield 产出大于 0 的元素。\n"
        + "4) 用固定数据 left = list(range(1, 201))、right = list(range(150, 350)) 分别调用慢/快两个函数（并用 time.perf_counter() 测量快函数耗时 elapsed），再用 sum(x * x for x in iter_valid_ids([-3, 0, 2, 4, -1, 6])) 计算流式平方和，输出四行：\n"
        + "common_count=51 same_result=True\n"
        + "slow_checks=31126 fast_checks=400\n"
        + "stream_sum=56\n"
        + "timer_ok=True",
      starter: "import time\n\n\n"
        + "def find_common_slow(left, right):\n"
        + "    # TODO: 双层循环查找公共元素，统计精确比较次数 checks，返回 (sorted(common), checks)\n"
        + "    pass\n\n\n"
        + "def find_common_fast(left, right):\n"
        + "    # TODO: 用 set(right) 做 O(1) 查找，checks 从 len(right) 起步，每次查询 +1\n"
        + "    pass\n\n\n"
        + "def iter_valid_ids(raw_ids):\n"
        + "    # TODO: 用 yield 逐个产出 raw_ids 中大于 0 的数字\n"
        + "    pass\n\n\n"
        + "# TODO: 用题目给定数据对比慢/快函数、用 time.perf_counter() 计时、计算流式平方和并输出四行\n",
      hint: "find_common_slow 里对每个 x 遍历 y in right，每进一次内层循环先 checks += 1，遇到 x == y 时标记找到并 break；最后判断找到且不在 common 里再追加。find_common_fast 用 right_set = set(right) 与 common = set()，循环里 checks += 1。别忘了用 t0 = time.perf_counter() 和 elapsed = time.perf_counter() - t0 验证 timer_ok = elapsed >= 0。",
      check: {
        imports: ["time"],
        calls: ["perf_counter", "set", "find_common_slow", "find_common_fast", "iter_valid_ids"],
        require: {
          funcs: ["find_common_slow", "find_common_fast", "iter_valid_ids"],
          set: true,
          yield: true,
          for: true
        },
        minLines: 24,
        message: "需要导入 time，实现 find_common_slow、find_common_fast（使用 set）、生成器 iter_valid_ids（使用 yield），并调用 time.perf_counter() 做耗时校验。",
        ok: "复杂度对比、集合降维、生成器流式求和与高精度计时全部分毫不差！"
      },
      expectedOutput: "common_count=51 same_result=True\n"
        + "slow_checks=31126 fast_checks=400\n"
        + "stream_sum=56\n"
        + "timer_ok=True",
      solution: "import time\n\n\n"
        + "def find_common_slow(left, right):\n"
        + "    common = []\n"
        + "    checks = 0\n"
        + "    for x in left:\n"
        + "        found = False\n"
        + "        for y in right:\n"
        + "            checks += 1\n"
        + "            if x == y:\n"
        + "                found = True\n"
        + "                break\n"
        + "        if found and x not in common:\n"
        + "            common.append(x)\n"
        + "    return sorted(common), checks\n\n\n"
        + "def find_common_fast(left, right):\n"
        + "    right_set = set(right)\n"
        + "    checks = len(right)\n"
        + "    common = set()\n"
        + "    for x in left:\n"
        + "        checks += 1\n"
        + "        if x in right_set:\n"
        + "            common.add(x)\n"
        + "    return sorted(common), checks\n\n\n"
        + "def iter_valid_ids(raw_ids):\n"
        + "    for item in raw_ids:\n"
        + "        if item > 0:\n"
        + "            yield item\n\n\n"
        + "left = list(range(1, 201))\n"
        + "right = list(range(150, 350))\n\n"
        + "slow_res, slow_checks = find_common_slow(left, right)\n"
        + "t0 = time.perf_counter()\n"
        + "fast_res, fast_checks = find_common_fast(left, right)\n"
        + "elapsed = time.perf_counter() - t0\n\n"
        + "stream_sum = sum(x * x for x in iter_valid_ids([-3, 0, 2, 4, -1, 6]))\n"
        + "print(f\"common_count={len(fast_res)} same_result={slow_res == fast_res}\")\n"
        + "print(f\"slow_checks={slow_checks} fast_checks={fast_checks}\")\n"
        + "print(f\"stream_sum={stream_sum}\")\n"
        + "print(f\"timer_ok={elapsed >= 0}\")",
      mastery: [
        "会用 time.perf_counter() 做微基准计时，并理解 cProfile 定位热点的流程",
        "能识别嵌套列表查重等 O(n²) 瓶颈并用 set / dict 降维为 O(n)",
        "能用 yield 生成器与生成器表达式流式处理数据，降低峰值内存占用"
      ]
    },
    {
      id: 69,
      title: "安全编码与序列化避坑",
      minutes: 22,
      gist: "守住工程安全的三条红线：用 ast.literal_eval / json 取代 eval / pickle、用 pathlib 防路径穿越、用 sqlite3 参数化查询杜绝 SQL 注入。",
      lesson: "代码上线面对真实互联网流量后，「任何来自外部的输入都不可信」是最重要的安全心态。Python 生态里有三类最容易酿成严重事故的漏洞，每一种标准库都已经给你准备了安全武器。\n"
        + "第一条红线：**反序列化与求值安全**。!!绝对不要对不可信字符串调用 eval()、exec() 或 pickle.loads()!! eval 可以直接执行任意 Python 代码；pickle 在反序列化时同样会执行对象的 __reduce__ 钩子，攻击者只要构造一段恶意字节流就能在你的服务器上执行任意系统命令。解析纯 Python 字面量（数字、字符串、列表、字典）请改用 ast.literal_eval()，跨系统数据交换一律用 json.loads()。\n"
        + "第二条红线：**路径穿越（Path Traversal）防护**。假如你提供文件下载，直接把用户传来的 filename 拼到根目录下，攻击者传一个 \"../../secret.env\" 就能跳出目录偷走私密配置！正确做法是用 pathlib 先把根目录和目标路径都转成规范绝对路径：base = Path(root).resolve()、target = (base / user_path).resolve()，再通过 target.is_relative_to(base) 严格验证目标仍在允许目录之内，越界立即拒绝。\n"
        + "第三条红线：**SQL 注入防护**。把用户输入用 f-string 直接拼进 SQL 语句（如 f\"SELECT ... WHERE name = '{name}'\"），攻击者输入 ' OR '1'='1 就能改写查询逻辑拖走整张表。使用标准库 sqlite3 时必须用==参数化查询==：conn.execute(\"SELECT role FROM users WHERE name = ?\", (name,))。问号占位符把「SQL 指令结构」和「用户数据」彻底隔离，任何恶意引号都只会被当成普通字面值。\n"
        + "记住：安全不是靠「事后加几个关键词黑名单过滤」，而是从机制上选用安全的 API——ast.literal_eval、resolve().is_relative_to() 与参数化 SQL 三板斧能挡住绝大多数致命攻击。",
      example: {
        code: "import ast\n"
          + "import sqlite3\n"
          + "import tempfile\n"
          + "from pathlib import Path\n\n"
          + "# 1) ast.literal_eval 只允许安全字面量，拒绝函数调用\n"
          + "print(\"safe_list:\", ast.literal_eval(\"[10, 20, 30]\"))\n"
          + "try:\n"
          + "    ast.literal_eval(\"__import__('os').getcwd()\")\n"
          + "except ValueError:\n"
          + "    print(\"blocked_call: ValueError\")\n\n"
          + "# 2) pathlib 防路径穿越\n"
          + "with tempfile.TemporaryDirectory() as tmp:\n"
          + "    base = Path(tmp).resolve()\n"
          + "    ok_path = (base / \"reports/q1.txt\").resolve()\n"
          + "    bad_path = (base / \"../secret.txt\").resolve()\n"
          + "    print(\"ok_inside:\", ok_path.is_relative_to(base))\n"
          + "    print(\"bad_inside:\", bad_path.is_relative_to(base))\n\n"
          + "# 3) sqlite3 内存库参数化查询防 SQL 注入\n"
          + "with sqlite3.connect(\":memory:\") as conn:\n"
          + "    conn.execute(\"CREATE TABLE items (code TEXT, price INT)\")\n"
          + "    conn.execute(\"INSERT INTO items VALUES (?, ?)\", (\"A1\", 99))\n"
          + "    normal = conn.execute(\"SELECT price FROM items WHERE code = ?\", (\"A1\",)).fetchone()\n"
          + "    injected = conn.execute(\n"
          + "        \"SELECT price FROM items WHERE code = ?\", (\"' OR '1'='1\",)\n"
          + "    ).fetchone()\n"
          + "    print(\"normal_query:\", normal[0] if normal else None)\n"
          + "    print(\"inject_query:\", injected)",
        output: "safe_list: [10, 20, 30]\nblocked_call: ValueError\nok_inside: True\nbad_inside: False\nnormal_query: 99\ninject_query: None",
        explain: "第一段展示 ast.literal_eval：普通列表字面量顺利解析，但一旦夹带 `__import__('os').getcwd()` 这类代码执行表达式，立刻抛出 ValueError 拦截。\n"
          + "第二段在 tempfile.TemporaryDirectory() 内用 resolve() 消除 `..` 符号后再调用 is_relative_to(base)，清晰区分目录内合法路径（True）和越界路径（False）。\n"
          + "第三段在内存数据库 `:memory:` 上执行参数化查询：正常条件查到价格 99，而经典的 SQL 注入字符串 `' OR '1'='1` 被老老实实当成普通文本查找，结果安全返回 None。"
      },
      pitfalls: [
        "以为用 `eval(s, {\"__builtins__\": {}})` 就安全了：攻击者仍可通过 `().__class__.__bases__[0].__subclasses__()` 逃逸沙箱执行任意代码，不可信输入一律禁用 eval。",
        "拿 pickle 反序列化客户端 Cookie、HTTP 请求或来路不明的缓存文件：pickle 设计目标不是安全格式，加载恶意载荷会直接导致远程代码执行（RCE）。",
        "只靠 `if \"..\" in user_path:` 防路径穿越：编码绕过、符号链接或绝对路径 `/etc/passwd` 都可能突破字符串检查，必须用 `resolve()` 规范化后再调用 `is_relative_to(base)`。",
        "用字符串前缀 `str(target).startswith(str(base))` 判断目录归属：如果 base 是 `/app/data`，攻击路径 `/app/data_secret/a.txt` 也能骗过 startswith！`Path.is_relative_to` 按路径段比较才真正安全。",
        "在 sqlite3 里写 `conn.execute(f\"SELECT ... WHERE name = '{u}'\")` 却忘了参数化：哪怕外面做了简单替换也很容易漏掉边界，一律改用 `?` 占位符传元组参数。"
      ],
      takeaways: [
        "绝不对不可信输入使用 eval / exec / pickle，解析数据改用 ast.literal_eval 或 json",
        "路径安全靠 Path.resolve() 归一化 + is_relative_to(base) 严格判定目录边界",
        "数据库操作一律使用参数化查询（? 占位符 + 参数元组），杜绝 SQL 注入",
        "使用 sqlite3.connect(\":memory:\") 可以零外部服务依赖、极速验证 SQL 逻辑与安全防护"
      ],
      questions: [
        {
          q: "为什么在后端服务里绝不能用 `pickle.loads()` 解析来自外部用户上传的数据？",
          options: [
            "pickle 只能序列化字符串，不支持字典和列表",
            "pickle 的反序列化过程允许执行任意 Python 可调用对象，恶意载荷可直接执行系统命令",
            "pickle 在 Python 3.10 以后已经被移除了",
            "pickle 速度比 json 慢一百倍"
          ],
          answer: 1,
          explain: "pickle 协议自带指令虚拟机，反序列化时会调用对象的 `__reduce__` 指定的构造函数（如 `os.system`），加载不可信 pickle 数据等同于远程代码执行，因此 B 正确。跨边界传输数据应使用 json。"
        },
        {
          q: "检查目标路径 target 是否位于根目录 base（如 `/srv/files`）内部，为什么 `target.is_relative_to(base)` 比 `str(target).startswith(str(base))` 更安全？",
          options: [
            "startswith 只能检查前 10 个字符",
            "is_relative_to 按路径层级匹配，能挡住 `/srv/files_backup/secret` 这种同前缀兄弟目录绕过",
            "startswith 在 Windows 上不能使用",
            "is_relative_to 会自动加密文件内容"
          ],
          answer: 1,
          explain: "按字符串前缀判断时，`/srv/files_backup/secret` 以 `/srv/files` 开头会被误放行；Path.is_relative_to 严格按路径组件比对，确认确实是子路径，因此 B 对。"
        },
        {
          q: "在 sqlite3 中查询指定用户名时，下面哪种写法能从根本上防止 SQL 注入？",
          options: [
            "conn.execute(f\"SELECT role FROM users WHERE name = '{user}'\")",
            "conn.execute(\"SELECT role FROM users WHERE name = '\" + user + \"'\")",
            "conn.execute(\"SELECT role FROM users WHERE name = ?\", (user,))",
            "conn.execute(\"SELECT role FROM users WHERE name = '%s'\" % user)"
          ],
          answer: 2,
          explain: "只有 C 使用了 `?` 参数化占位符并单独传递参数元组，数据库驱动会把 SQL 语法树与参数值严格隔离，避免用户输入被解析成 SQL 语法。A、B、D 本质上都是字符串拼接，全都存在 SQL 注入风险。"
        }
      ],
      passRatio: 0.8,
      mission: "构建一套包含三道安全防线的工具函数（严禁使用 eval、exec、pickle），并在内存数据库与临时目录中完成实战验证。\n"
        + "要求：\n"
        + "1) 定义 safe_parse_literal(text)：用 ast.literal_eval(text) 解析安全字面量；遇到 (ValueError, SyntaxError) 捕获并返回 None。\n"
        + "2) 定义 safe_join_path(base_dir, user_path)：把 base = Path(base_dir).resolve() 与 target = (base / user_path).resolve() 归一化；若 not target.is_relative_to(base) 则抛出 ValueError(\"path traversal blocked\")，否则返回 target。\n"
        + "3) 定义 query_user_role(conn, username)：用 sqlite3 参数化查询 \"SELECT role FROM users WHERE name = ?\"（传元组 (username,)）查出角色，查不到返回 \"NOT_FOUND\"。\n"
        + "4) 依次运行以下验证并输出六行：\n"
        + "   - safe_parse_literal(\"{'env': 'prod', 'port': 8080}\") 输出 literal_port=8080\n"
        + "   - safe_parse_literal(\"__import__('os').listdir('.')\") 输出 unsafe_literal=None\n"
        + "   - 在 tempfile.TemporaryDirectory() 内：先对 \"docs/readme.txt\" 调用 safe_join_path，将其相对路径用 .as_posix() 输出 safe_rel=docs/readme.txt；再对 \"../secret.env\" 调用并捕获 ValueError，输出 traversal=BLOCKED\n"
        + "   - 在 sqlite3.connect(\":memory:\") 中建表 users(name TEXT, role TEXT)，插入 (\"alice\", \"admin\") 与 (\"bob\", \"viewer\")，分别查询 \"alice\" 与 \"' OR '1'='1\"，输出 role_alice=admin 和 role_inject=NOT_FOUND。",
      starter: "import ast\n"
        + "import sqlite3\n"
        + "import tempfile\n"
        + "from pathlib import Path\n\n\n"
        + "def safe_parse_literal(text):\n"
        + "    # TODO: 使用 ast.literal_eval，捕获 (ValueError, SyntaxError) 返回 None\n"
        + "    pass\n\n\n"
        + "def safe_join_path(base_dir, user_path):\n"
        + "    # TODO: 使用 Path.resolve() 和 is_relative_to() 防路径穿越，越界抛 ValueError\n"
        + "    pass\n\n\n"
        + "def query_user_role(conn, username):\n"
        + "    # TODO: 使用 ? 参数化查询 users 表，不存在返回 \"NOT_FOUND\"\n"
        + "    pass\n\n\n"
        + "# TODO: 完成三组安全验证并按要求输出六行结果\n",
      hint: "在临时目录里，用 p.relative_to(Path(tmp).resolve()).as_posix() 可以把 Windows 反斜杠统一转成 docs/readme.txt，确保跨平台输出一致。sqlite3 参数化查询记得第二个参数必须是单元素元组 (username,)，千万别漏了逗号。",
      check: {
        imports: ["ast", "pathlib", "sqlite3", "tempfile"],
        forbid: ["eval", "exec", "pickle"],
        calls: ["literal_eval", ".resolve", ".is_relative_to", "connect", ".execute"],
        require: {
          funcs: ["safe_parse_literal", "safe_join_path", "query_user_role"],
          with: true,
          try: true,
          except: true,
          raise: true
        },
        patternsRaw: [
          ["\\?", "SQL 查询必须使用 ? 占位符进行参数化查询，不要把用户输入直接拼接到 SQL 里。"]
        ],
        minLines: 24,
        message: "需要禁用 eval/exec/pickle，使用 ast.literal_eval、Path.resolve().is_relative_to()、tempfile.TemporaryDirectory 与 sqlite3 ? 参数化查询完成三项安全防线。",
        ok: "反序列化防护、路径穿越拦截与参数化 SQL 防注入三关全过！"
      },
      expectedOutput: "literal_port=8080\n"
        + "unsafe_literal=None\n"
        + "safe_rel=docs/readme.txt\n"
        + "traversal=BLOCKED\n"
        + "role_alice=admin\n"
        + "role_inject=NOT_FOUND",
      solution: "import ast\n"
        + "import sqlite3\n"
        + "import tempfile\n"
        + "from pathlib import Path\n\n\n"
        + "def safe_parse_literal(text):\n"
        + "    try:\n"
        + "        return ast.literal_eval(text)\n"
        + "    except (ValueError, SyntaxError):\n"
        + "        return None\n\n\n"
        + "def safe_join_path(base_dir, user_path):\n"
        + "    base = Path(base_dir).resolve()\n"
        + "    target = (base / user_path).resolve()\n"
        + "    if not target.is_relative_to(base):\n"
        + "        raise ValueError(\"path traversal blocked\")\n"
        + "    return target\n\n\n"
        + "def query_user_role(conn, username):\n"
        + "    row = conn.execute(\n"
        + "        \"SELECT role FROM users WHERE name = ?\", (username,)\n"
        + "    ).fetchone()\n"
        + "    return row[0] if row else \"NOT_FOUND\"\n\n\n"
        + "cfg = safe_parse_literal(\"{'env': 'prod', 'port': 8080}\")\n"
        + "print(f\"literal_port={cfg['port']}\")\n"
        + "unsafe_res = safe_parse_literal(\"__import__('os').listdir('.')\")\n"
        + "print(f\"unsafe_literal={unsafe_res}\")\n\n"
        + "with tempfile.TemporaryDirectory() as tmp:\n"
        + "    root = Path(tmp).resolve()\n"
        + "    ok_file = safe_join_path(root, \"docs/readme.txt\")\n"
        + "    print(f\"safe_rel={ok_file.relative_to(root).as_posix()}\")\n"
        + "    try:\n"
        + "        safe_join_path(root, \"../secret.env\")\n"
        + "    except ValueError:\n"
        + "        print(\"traversal=BLOCKED\")\n\n"
        + "with sqlite3.connect(\":memory:\") as conn:\n"
        + "    conn.execute(\"CREATE TABLE users (name TEXT, role TEXT)\")\n"
        + "    conn.executemany(\n"
        + "        \"INSERT INTO users (name, role) VALUES (?, ?)\",\n"
        + "        [(\"alice\", \"admin\"), (\"bob\", \"viewer\")],\n"
        + "    )\n"
        + "    role_alice = query_user_role(conn, \"alice\")\n"
        + "    role_inject = query_user_role(conn, \"' OR '1'='1\")\n"
        + "    print(f\"role_alice={role_alice}\")\n"
        + "    print(f\"role_inject={role_inject}\")",
      mastery: [
        "能解释 eval / pickle 处理不可信数据的安全风险，并熟练改用 ast.literal_eval 与 json",
        "能用 Path.resolve() 配合 is_relative_to() 严格阻断路径穿越攻击",
        "能在 sqlite3 中规范编写 ? 参数化查询，从根源消灭 SQL 注入隐患"
      ]
    }
  ]
});
