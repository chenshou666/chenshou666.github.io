/* ============================================================================
 * HT Lab · Python 课程 · 模块 5 · 面向对象编程
 * 关卡 id：40–47（类与对象、@property 封装、继承与多态、类/静态方法、魔术方法、组合与 ABC、dataclass/Enum、银行系统实战）
 * 关卡 40–43 内置「零基础拆解」四栏卡片；所有示例代码与标准答案均在 Python 3.10+ 下真实运行验证。
 * ==========================================================================*/
window.PYTHON_MODULES = window.PYTHON_MODULES || [];
window.PYTHON_MODULES.push({
  id: "p5",
  name: "模块 5 · 面向对象编程",
  levels: [
    {
      id: 40,
      title: "类与对象基础：class、__init__ 与 self",
      minutes: 16,
      gist: "把相关的数据与操作打包成「蓝图」和「实例」：彻底搞懂 class、__init__、self 与类属性/实例属性的分工。",
      lesson: "以前我们用零散的字典存数据、用独立函数改字典，程序一大就容易把字段名拼错、也分不清哪个函数该操作哪类数据。「面向对象编程（OOP）」的核心思路很简单：把**数据（属性）**和**操作数据的函数（方法）**捆在一起，做成一个有明确职责的整体。\n"
        + "用 **class** 定义的叫「类」，它就像一张建筑蓝图或蛋糕模具；用 `Student(\"Alice\", 92)` 把类「实例化」出来的具体产物叫「对象（实例）」。你可以用同一张蓝图造出成千上万个彼此独立的对象。\n"
        + "当你写下 `s = Student(\"Alice\", 92)` 时，Python 会先分配一个崭新的空对象，然后自动调用类里的 **__init__(self, ...)** 方法来给这个对象装填初始属性。注意：`__init__` 的职责是「初始化」而非创建对象，所以它**不能返回非 None 值**。\n"
        + "核心：每个普通方法的第一个参数都是 **self**，它并不是什么神秘关键字，而是「当前正在调用这个方法的那个对象本身」。写下 `s.describe()` 时，Python 在底层只是悄悄把它翻译成 ==Student.describe(s)==——自动把调用者 `s` 塞进第一个形参 `self`，这样方法里写 `self.name` 才能精准读写 `s` 自己的数据。\n"
        + "最后一定要分清「实例属性」与「类属性」：在 `__init__` 里通过 `self.name = name` 绑定的是实例属性，每个对象各有一份；直接写在 `class` 缩进块里的（如 `school = \"HT Academy\"`、`count = 0`）是类属性，由整个类共享。!!千万不要把可变对象（如列表 [] 或字典 {}）设为类属性来存放每个对象自己的数据!! 否则所有实例会意外共用同一个列表，改一个全跟着变。",
      beginner: {
        idea: "把 class 想成「商品标签模板」，每调用一次 Product(...) 就印出一张新卡片（对象）；self 就是「当前这张卡片自己」，__init__ 负责在新卡片出厂时把名称、价格、库存填好。",
        read: [
          "先看 Student 类开头两行：school 和 count 直接写在 class 里，表示所有学生共用的学校名和总人数计数器。",
          "再看 __init__(self, name, score)：每创建一个新学生，就把 name 和 score 存到 self 身上，同时把共享计数器 Student.count 加 1。",
          "接着看 is_pass(self) 和 describe(self)：定义时必须把 self 写在第一个参数位，但外部调用 s1.describe() 时括号里不用传 self，Python 会自动把 s1 传进去。",
          "最后看底部的运行代码：s1 和 s2 各自有独立的 name 与 score，但都能读到共享的 school 与最新的 Student.count。"
        ],
        steps: [
          "先定义 class Product:，在类体顶部写好两个类属性 currency = \"CNY\" 和 total_created = 0。",
          "写 __init__(self, name, price, stock)，把三个参数存到 self.name、self.price、self.stock，并执行 Product.total_created += 1。",
          "依次实现 sell(self, qty)（库存足够就扣减并返回 True，否则返回 False）和 info(self)（返回格式化描述字符串）。",
          "按题目创建 p1 和 p2 两个商品，分别调用 sell() 并打印题目要求的四行结果。"
        ],
        pitfall: "两个最高频新手坑：一是定义方法时忘了把 self 写成第一个参数；二是在 __init__ 里误写成 self.total_created += 1（这会只在当前对象上新建一个同名实例属性，并不会真正累加类属性 Product.total_created）。"
      },
      example: {
        code: "class Student:\n"
          + "    school = \"HT Academy\"\n"
          + "    count = 0\n\n"
          + "    def __init__(self, name, score):\n"
          + "        self.name = name\n"
          + "        self.score = score\n"
          + "        Student.count += 1\n\n"
          + "    def is_pass(self):\n"
          + "        return self.score >= 60\n\n"
          + "    def describe(self):\n"
          + "        status = \"PASS\" if self.is_pass() else \"FAIL\"\n"
          + "        return f\"{self.name}@{self.school}: {self.score} ({status})\"\n\n"
          + "s1 = Student(\"Alice\", 88)\n"
          + "s2 = Student(\"Bob\", 54)\n"
          + "print(s1.describe())\n"
          + "print(s2.describe())\n"
          + "print(f\"total_students={Student.count}\")",
        output: "Alice@HT Academy: 88 (PASS)\nBob@HT Academy: 54 (FAIL)\ntotal_students=2",
        explain: "Student 类把公共常量 school 和计数 count 放作类属性，把每个学生独有的 name 和 score 在 __init__ 中绑定到 self。\n"
          + "注意 describe() 内部调用另一个方法也要写 self.is_pass()；创建 s1、s2 两个实例后，它们互不干扰，而通过类名修改的 Student.count 准确记录了总共创建了 2 个对象。"
      },
      pitfalls: [
        "定义实例方法时忘记写第一个参数 `self`：调用 `obj.show()` 时会报 `TypeError: show() takes 0 positional arguments but 1 was given`（那多出来的 1 个就是自动传入的 `obj`）。",
        "把可变列表当类属性：`class Bag: items = []`，结果 `b1.items.append(\"pen\")` 后 `b2.items` 里也神奇地多出了一支笔！应写在 `__init__` 里写成 `self.items = []`。",
        "想累加类属性计数器却写成 `self.count += 1`：这会读取类属性 0 加 1 后赋值给「实例属性」`self.count = 1`，类属性本身永远停留在 0！修改类属性请写 `ClassName.count += 1`。",
        "在 `__init__` 里写了 `return self`：Python 强制要求 `__init__` 返回 None，返回其他任何值都会报 `TypeError: __init__() should return None`。",
        "忘记加括号实例化：`p = Product` 拿到的是类本身而不是对象，必须写 `p = Product(...)`。"
      ],
      takeaways: [
        "class 是蓝图，调用 ClassName(...) 生成彼此独立的实例对象",
        "__init__(self, ...) 负责初始化新实例，不能返回非 None 值",
        "obj.method(x) 本质上等价于 ClassName.method(obj, x)，self 指向当前对象",
        "实例属性绑定在 self 上各不相同；类属性由类共享，切忌把可变容器用作实例数据的类属性默认值",
        "修改类属性（如计数器）要通过 ClassName.attr，避免用 self.attr 意外创建同名遮蔽属性"
      ],
      questions: [
        {
          q: "当你调用 `s.describe()`（其中 `s` 是 `Student` 的实例）时，Python 底层实际是如何传递参数的？",
          options: [
            "直接调用 describe()，不需要任何参数",
            "自动把实例 s 作为第一个参数传给 Student.describe(s)，即绑定到形参 self",
            "把类 Student 本身传给 self",
            "把 s 的所有属性拆成关键字参数传入"
          ],
          answer: 1,
          explain: "B 正确：实例方法调用 obj.method(*args) 在底层等价于 Class.method(obj, *args)，对象 obj 自动绑定到第一个参数 self。A、C、D 均不符合 Python 方法绑定机制（传入类本身那是 @classmethod 的行为）。"
        },
        {
          q: "如果写出 `class Cart: items = []`，然后创建 `c1 = Cart()`、`c2 = Cart()` 并执行 `c1.items.append(\"apple\")`，那么 `c2.items` 会是什么？",
          options: [
            "空列表 []",
            "[\"apple\"]，因为 items 是类属性，c1 和 c2 共享同一个列表对象",
            "抛出 AttributeError",
            "None"
          ],
          answer: 1,
          explain: "B 正确：直接写在 class 体里的 `items = []` 是类属性，整个类只有这一个列表对象；c1.items.append() 是原地修改该共享列表，所以 c2.items 也会立刻看到 [\"apple\"]。每个实例独有的可变容器必须在 __init__ 里写成 self.items = []。A、C、D 均错误。"
        },
        {
          q: "在 `class Counter: total = 0` 的 `__init__` 里写了 `self.total += 1`，连续创建两个实例 `a = Counter(); b = Counter()` 后，`Counter.total` 的值是？",
          options: [
            "2",
            "1",
            "0，因为 self.total += 1 只在各自实例上新建了遮蔽类属性的实例属性 self.total = 1",
            "抛出 TypeError"
          ],
          answer: 2,
          explain: "C 正确：`self.total += 1` 等价于 `self.total = self.total + 1`——右边先查到类属性 0，算出 1，左边绑定到实例字典里成为实例属性 `a.total = 1`，类属性 `Counter.total` 丝毫未变仍是 0！正确写法是 `Counter.total += 1`。A、B、D 均错误。"
        }
      ],
      passRatio: 0.8,
      mission: "定义一个商品类 `Product`，练习类属性、实例属性与方法调用：\n"
        + "1) 类属性：`currency = \"CNY\"`、`total_created = 0`；\n"
        + "2) `__init__(self, name, price, stock)`：保存 `self.name`、`self.price`、`self.stock`，并执行 `Product.total_created += 1`；\n"
        + "3) 方法 `sell(self, qty)`：若 `qty <= self.stock`，扣除 `self.stock -= qty` 并返回 `True`；否则不扣库存并返回 `False`；\n"
        + "4) 方法 `info(self)`：返回 `f\"{self.name}: {self.price:.2f} {self.currency} (stock={self.stock})\"`；\n"
        + "5) 创建 `p1 = Product(\"Keyboard\", 299.0, 5)` 和 `p2 = Product(\"Mouse\", 99.5, 2)`，执行 `r1 = p1.sell(2)`、`r2 = p2.sell(3)`，依次打印四行：\n"
        + "   - `sell p1={r1}, p2={r2}`\n"
        + "   - `p1.info()`\n"
        + "   - `p2.info()`\n"
        + "   - `total_created={Product.total_created}`",
      starter: "class Product:\n"
        + "    currency = \"CNY\"\n"
        + "    total_created = 0\n\n"
        + "    # 在这里实现 __init__、sell、info 三个方法\n"
        + "    pass\n\n"
        + "# 创建 p1、p2，测试 sell() 并打印四行结果\n",
      hint: "在 __init__ 中务必用 `Product.total_created += 1` 累加类属性；sell() 中用 `if qty <= self.stock:` 判断并扣减库存；info() 用 `self.price:.2f` 保留两位小数。",
      check: {
        require: {
          class: ["Product"],
          methods: ["__init__", "sell", "info"],
          if: true,
          return: true,
          fstring: true
        },
        patterns: [
          ["Product\\.total_created\\s*\\+=", "需要在 __init__ 中使用 Product.total_created += 1 累加类属性计数器。"]
        ],
        minLines: 16,
        message: "需要定义 Product 类及其 __init__、sell、info 方法，通过 Product.total_created += 1 计数并输出指定四行。",
        ok: "类属性、实例属性与方法封装写得非常清晰！"
      },
      expectedOutput: "sell p1=True, p2=False\nKeyboard: 299.00 CNY (stock=3)\nMouse: 99.50 CNY (stock=2)\ntotal_created=2",
      solution: "class Product:\n"
        + "    currency = \"CNY\"\n"
        + "    total_created = 0\n\n"
        + "    def __init__(self, name, price, stock):\n"
        + "        self.name = name\n"
        + "        self.price = price\n"
        + "        self.stock = stock\n"
        + "        Product.total_created += 1\n\n"
        + "    def sell(self, qty):\n"
        + "        if qty <= self.stock:\n"
        + "            self.stock -= qty\n"
        + "            return True\n"
        + "        return False\n\n"
        + "    def info(self):\n"
        + "        return f\"{self.name}: {self.price:.2f} {self.currency} (stock={self.stock})\"\n\n"
        + "p1 = Product(\"Keyboard\", 299.0, 5)\n"
        + "p2 = Product(\"Mouse\", 99.5, 2)\n"
        + "r1 = p1.sell(2)\n"
        + "r2 = p2.sell(3)\n"
        + "print(f\"sell p1={r1}, p2={r2}\")\n"
        + "print(p1.info())\n"
        + "print(p2.info())\n"
        + "print(f\"total_created={Product.total_created}\")",
      mastery: [
        "能独立编写带 __init__ 和多个方法的 Python 类并正确使用 self",
        "能清晰区分实例属性与类属性，避开可变类属性和 self.count += 1 两大陷阱",
        "理解 obj.method() 与 Class.method(obj) 的等价本质"
      ]
    },
    {
      id: 41,
      title: "封装与 @property 属性协议：受控访问与计算属性",
      minutes: 16,
      gist: "用单下划线内部约定与 @property / @x.setter 给属性装上校验护栏，既保留点号访问的简洁，又守住对象不变式。",
      lesson: "如果把一个温度对象的摄氏度直接暴露为裸属性，外部代码随手写一句 `t.celsius = -500` 就能制造出低于绝对零度（-273.15℃）的荒谬状态！在面向对象里，「封装」的核心目的不是为了故弄玄虚地藏代码，而是**守住对象的不变式（Invariants）**，让任何非法状态从一开始就无法存在。\n"
        + "Python 的封装遵循「都是成年人（We are all consenting adults）」文化，通过命名约定区分可见性：**单下划线** `_celsius` 表示「内部实现细节，外部请不要直接读写」；**双下划线** `__secret` 会触发「名称改写（Name Mangling）」变成 `_ClassName__secret`，主要用于防止子类意外撞名，而不是绝对防盗锁。\n"
        + "在 Java/C++ 里常见成堆的 `get_celsius()` / `set_celsius()`，但在 Python 里更优雅的写法是 **@property** 装饰器：把一个无参方法装饰成 `@property` 后，外部像访问普通属性一样写 `t.celsius` 就会自动调用它（getter）；再配一个 ==@celsius.setter==，外部写 `t.celsius = 25` 就会自动走进校验逻辑，合法才存入 `self._celsius`，非法直接 `raise ValueError`。\n"
        + "如果只写 `@property` 而**不写** `.setter`，它就自动成为「只读计算属性」（例如温度的 `fahrenheit` 或矩形的 `area`）：每次读取都会根据最新底层数据实时算出，绝不会过期失步，外部试图强行赋值还会立刻报 `AttributeError`。\n"
        + "记住：在 `__init__` 里也应该写 `self.celsius = celsius`（走一遍 setter 护栏），而不要绕过校验直接写 `self._celsius = celsius`！同时注意：!!在 setter 内部必须存到带下划线的 self._celsius，绝不能写 self.celsius = value!! 否则会无限调用 setter 自己，瞬间触发 `RecursionError`。",
      beginner: {
        idea: "把 @property 想成「带安检门的存取窗口」：外面看起来依然是简洁的 r.width 和 r.width = 10，但每次改值都会自动经过安检门（@width.setter）检查是不是正数，真实数据则安心存放在后台的 self._width 里。",
        read: [
          "先看 Temperature.__init__：它写的是 self.celsius = celsius（不带下划线），这样刚创建对象时就会自动走一遍安检门。",
          "再看 @property def celsius(self) 和 @celsius.setter def celsius(self, value)：读 t.celsius 时返回 self._celsius，写 t.celsius = ... 时先检查不能低于 -273.15，通过了才存入 self._celsius。",
          "接着看 @property def fahrenheit(self)：它没有配 setter，所以是只读计算属性，每次读取 t.fahrenheit 都会按当前摄氏度实时换算，试图赋值会触发 AttributeError。",
          "最后看测试段：正常读写畅通无阻，非法低温被 ValueError 拦截，强改只读属性被 AttributeError 拦截。"
        ],
        steps: [
          "定义 class Rectangle，在 __init__(self, width, height) 中通过 self.width = width 和 self.height = height 触发校验。",
          "分别为 width 和 height 写一对 @property（返回 self._width / self._height）和 @xxx.setter（小于等于 0 就 raise ValueError，否则存入带下划线属性）。",
          "写出两个只读计算属性 @property def area(self) 和 @property def perimeter(self)，不写 setter。",
          "按题目顺序完成创建、修改宽度、捕获负高度 ValueError、捕获修改只读 area 的 AttributeError，打印四行输出。"
        ],
        pitfall: "最容易踩的坑是在 `@width.setter` 里漏写了下划线，把 `self._width = value` 写成了 `self.width = value`——这等于在门卫室里又去敲门卫室的门，会瞬间死循环报 RecursionError。"
      },
      example: {
        code: "class Temperature:\n"
          + "    def __init__(self, celsius):\n"
          + "        self.celsius = celsius\n\n"
          + "    @property\n"
          + "    def celsius(self):\n"
          + "        return self._celsius\n\n"
          + "    @celsius.setter\n"
          + "    def celsius(self, value):\n"
          + "        if value < -273.15:\n"
          + "            raise ValueError(f\"below absolute zero: {value}\")\n"
          + "        self._celsius = float(value)\n\n"
          + "    @property\n"
          + "    def fahrenheit(self):\n"
          + "        return self._celsius * 9 / 5 + 32\n\n"
          + "t = Temperature(25)\n"
          + "print(f\"{t.celsius:.1f}C = {t.fahrenheit:.1f}F\")\n"
          + "t.celsius = 100\n"
          + "print(f\"{t.celsius:.1f}C = {t.fahrenheit:.1f}F\")\n"
          + "try:\n"
          + "    t.celsius = -300\n"
          + "except ValueError as e:\n"
          + "    print(f\"VALUE_ERR: {e}\")\n"
          + "try:\n"
          + "    t.fahrenheit = 0\n"
          + "except AttributeError:\n"
          + "    print(\"READONLY: fahrenheit\")",
        output: "25.0C = 77.0F\n100.0C = 212.0F\nVALUE_ERR: below absolute zero: -300\nREADONLY: fahrenheit",
        explain: "Temperature 在 __init__ 中通过 self.celsius = celsius 复用 setter 校验；修改 t.celsius = 100 后，只读计算属性 t.fahrenheit 立刻动态算出 212.0，完全无需手工同步缓存。\n"
          + "非法温度 -300 在写入瞬间被 setter 抛出的 ValueError 拦下，试图给没有 setter 的只读属性 fahrenheit 赋值则触发 AttributeError。"
      },
      pitfalls: [
        "在 `@x.setter` 里写成 `self.x = value` 而不是 `self._x = value`：触发无限递归 `RecursionError: maximum recursion depth exceeded`。",
        "在 `__init__` 里直接写 `self._x = x` 绕过 setter：导致 `Rectangle(-5, 3)` 能在初始化时把非法值偷偷塞进对象。",
        "在 Python 里到处写 Java 风格的 `get_age()` / `set_age()`：一开始大可直接用普通公开属性，以后需要加校验时再无痛升级为 `@property`，调用方一行代码都不用改！",
        "把只读 `@property` 当作普通字段尝试赋值：未定义 `.setter` 时赋值会直接抛出 `AttributeError`。",
        "误以为双下划线 `__x` 能实现真正的安全隔离：它只是名称改写成 `_ClassName__x`，日常内部封装首选单下划线 `_x`。"
      ],
      takeaways: [
        "单下划线 _attr 表示受保护的内部存储约定，双下划线 __attr 用于避免子类属性撞名",
        "@property 与 @attr.setter 让外部继续用简洁的点号读写，同时在背后执行严格校验",
        "只定义 @property 不定义 setter 即可得到始终同步的只读计算属性",
        "在 __init__ 中也通过 self.attr = value 赋值，确保构造阶段同样经过校验护栏",
        "setter 内部必须写入 self._attr，绝不能写成 self.attr 造成无限递归"
      ],
      questions: [
        {
          q: "下面这段代码执行 `box = Box(5)` 时会发生什么？\n`class Box:`\n`    def __init__(self, size): self.size = size`\n`    @property`\n`    def size(self): return self._size`\n`    @size.setter`\n`    def size(self, v): self.size = v`",
          options: [
            "正常创建对象，box.size 为 5",
            "抛出 AttributeError",
            "抛出 RecursionError，因为 setter 内部写 self.size = v 会不断递归调用自己",
            "抛出 ValueError"
          ],
          answer: 2,
          explain: "C 正确：__init__ 执行 self.size = size 进入 setter，而 setter 内部又写了 self.size = v，导致无限递归调用 setter 直到栈溢出报 RecursionError；正确写法是存入内部属性 self._size = v。A、B、D 均错误。"
        },
        {
          q: "对一个只定义了 `@property`、没有定义 `.setter` 的计算属性 `r.area` 执行 `r.area = 100`，Python 会？",
          options: [
            "悄悄覆盖原来的 @property，把 area 变成普通整数 100",
            "自动反推出新的 width 和 height",
            "抛出 AttributeError（只读属性无法设置）",
            "什么都不做，静默忽略这次赋值"
          ],
          answer: 2,
          explain: "C 正确：property 描述符在没有注册 fset（setter）时，拦截所有写入操作并抛出 AttributeError，天然提供只读保护。A、B、D 均错误。"
        },
        {
          q: "为什么 Python 官方推荐「先用普通属性，需要校验时再改成 `@property`」，而不是一开始就写 `get_x()` / `set_x()`？",
          options: [
            "因为 Python 语法不允许定义叫 get_x 的方法",
            "因为 @property 保持了完全相同的 obj.x 点号访问接口，未来无缝加上校验逻辑而不用修改任何调用方代码",
            "因为 @property 比普通属性运行速度更快",
            "因为普通属性不能在 __init__ 中赋值"
          ],
          answer: 1,
          explain: "B 正确：Python 的统一访问原则（Uniform Access Principle）借助 @property 实现：最初直接暴露公开属性 obj.x，后续演进需要范围校验或延迟计算时，只需把 x 改成 @property，所有外部调用 obj.x 与 obj.x = v 零改动即可生效。A、C、D 均错误。"
        }
      ],
      passRatio: 0.8,
      mission: "实现一个带校验护栏与只读计算属性的矩形类 `Rectangle`：\n"
        + "1) `__init__(self, width, height)` 中通过 `self.width = width` 和 `self.height = height` 初始化（经过 setter 校验）；\n"
        + "2) 为 `width` 和 `height` 分别实现 `@property` 和 `@width.setter` / `@height.setter`：若值 `<= 0` 则分别抛出 `ValueError(\"width must be positive\")` 或 `ValueError(\"height must be positive\")`，否则存进 `self._width` / `self._height`；\n"
        + "3) 实现两个只读计算属性：`@property def area(self)` 返回 `self._width * self._height`、`@property def perimeter(self)` 返回 `2 * (self._width + self._height)`；\n"
        + "4) 依次执行并打印以下四行：\n"
        + "   - 创建 `r = Rectangle(4, 3)`，打印 `init: {r.width}x{r.height} area={r.area} peri={r.perimeter}`\n"
        + "   - 修改 `r.width = 10`，打印 `resized: {r.width}x{r.height} area={r.area} peri={r.perimeter}`\n"
        + "   - 尝试 `r.height = -2`，捕获 `ValueError as e` 并打印 `ERR: {e}`\n"
        + "   - 尝试 `r.area = 50`，捕获 `AttributeError` 并打印 `READONLY: area`",
      starter: "class Rectangle:\n"
        + "    def __init__(self, width, height):\n"
        + "        # 通过 setter 初始化 width 和 height\n"
        + "        pass\n\n"
        + "    # 定义 width 与 height 的 @property / @xxx.setter\n"
        + "    # 定义只读 @property: area 和 perimeter\n\n"
        + "# 按要求测试并打印四行输出\n",
      hint: "setter 里记得把值存到 `self._width` 和 `self._height`（带单下划线），并在 `<= 0` 时 `raise ValueError(...)`；`area` 和 `perimeter` 只加 `@property`，不要加 setter。",
      check: {
        require: {
          class: ["Rectangle"],
          methods: ["__init__", "width", "height", "area", "perimeter"],
          decorator: ["property", "width.setter", "height.setter"],
          raise: true,
          try: true,
          except: true,
          fstring: true
        },
        patterns: [
          ["self\\._width", "请使用内部属性 self._width 存储实际宽度，避免在 setter 内递归调用自己。"],
          ["self\\._height", "请使用内部属性 self._height 存储实际高度，避免在 setter 内递归调用自己。"]
        ],
        minLines: 24,
        message: "需要定义 Rectangle 类，使用 @property 与 @width.setter / @height.setter 做正数校验，提供只读 area/perimeter，并捕获 ValueError 和 AttributeError。",
        ok: "封装边界、属性校验与只读计算属性设计得无懈可击。"
      },
      expectedOutput: "init: 4x3 area=12 peri=14\nresized: 10x3 area=30 peri=26\nERR: height must be positive\nREADONLY: area",
      solution: "class Rectangle:\n"
        + "    def __init__(self, width, height):\n"
        + "        self.width = width\n"
        + "        self.height = height\n\n"
        + "    @property\n"
        + "    def width(self):\n"
        + "        return self._width\n\n"
        + "    @width.setter\n"
        + "    def width(self, value):\n"
        + "        if value <= 0:\n"
        + "            raise ValueError(\"width must be positive\")\n"
        + "        self._width = value\n\n"
        + "    @property\n"
        + "    def height(self):\n"
        + "        return self._height\n\n"
        + "    @height.setter\n"
        + "    def height(self, value):\n"
        + "        if value <= 0:\n"
        + "            raise ValueError(\"height must be positive\")\n"
        + "        self._height = value\n\n"
        + "    @property\n"
        + "    def area(self):\n"
        + "        return self._width * self._height\n\n"
        + "    @property\n"
        + "    def perimeter(self):\n"
        + "        return 2 * (self._width + self._height)\n\n"
        + "r = Rectangle(4, 3)\n"
        + "print(f\"init: {r.width}x{r.height} area={r.area} peri={r.perimeter}\")\n"
        + "r.width = 10\n"
        + "print(f\"resized: {r.width}x{r.height} area={r.area} peri={r.perimeter}\")\n"
        + "try:\n"
        + "    r.height = -2\n"
        + "except ValueError as e:\n"
        + "    print(f\"ERR: {e}\")\n"
        + "try:\n"
        + "    r.area = 50\n"
        + "except AttributeError:\n"
        + "    print(\"READONLY: area\")",
      mastery: [
        "能熟练使用 @property 与 @x.setter 封装字段校验与只读计算属性",
        "理解单下划线内部约定与双下划线名称改写的区别",
        "能避免 setter 自递归与绕过校验初始化两个典型陷阱"
      ]
    },
    {
      id: 42,
      title: "继承、super() 与多态：复用、重写与鸭子类型",
      minutes: 18,
      gist: "用继承提炼「是一种（is-a）」共性，用 super() 按 MRO 串联父类逻辑，并领悟 Python 多态与鸭子类型的核心魅力。",
      lesson: "当多个类之间存在明确的「是一种（is-a）」关系——比如销售员是一种员工、经理也是一种员工——我们可以把共有属性与行为放进父类（基类），再让子类通过 `class SalesEmployee(Employee):` 继承它。子类自动获得父类的全部能力，只需**重写（Override）**有差异的方法即可。\n"
        + "在子类重写 `__init__` 或其他方法时，应该用 **super().__init__(...)** 委托父类完成公共初始化，而不是把父类名字写死成 `Employee.__init__(self, ...)`。原因在于 Python 支持多重继承与混入（Mixin），`super()` 会严格按照类的「方法解析顺序（MRO，可通过 `ClassName.__mro__` 查看，基于 C3 线性化算法）」依次调用链条上的下一个类，既不漏调也不会重复调用公共基类。\n"
        + "「多态（Polymorphism）」是面向对象真正发挥威力的地方：调用方不需要写一长串 `if isinstance(x, A): ... elif isinstance(x, B): ...`，只需要面对统一的接口直接循环调用 `member.monthly_pay()`，每个对象都会自动按自己的真实类型执行对应的算薪逻辑。以后新增一种员工类型，统计函数一行都不用改！\n"
        + "核心：Python 的多态更进一步，奉行著名的「鸭子类型（Duck Typing）」——==如果它走起来像鸭子、叫起来像鸭子，那它就是鸭子==。函数 `print_payroll(members)` 根本不要求列表里的对象必须继承自 `Employee`：只要一个毫不相干的外包类 `Contractor` 也提供了 `.name` 属性和 `.monthly_pay()` 方法，它就能无缝融入同一个多态循环！\n"
        + "注意：如果确实需要做类型判断，优先用 **isinstance(obj, Employee)**（它认可子类实例），不要写 `type(obj) is Employee`（这会错误地把子类挡在门外）。",
      beginner: {
        idea: "继承就像「在标准款手机的基础上出 Pro 版」：共用部分直接靠 super() 复用标准款，升级的地方自己重写；而多态 + 鸭子类型则是「统一用 Type-C 口充电」——只要对象身上有 monthly_pay() 这个接口，不管是不是同一个父类生出来的，都能一起结算。",
        read: [
          "先看基类 Notifier 以及继承它的 EmailNotifier、SmsNotifier：括号里写上 (Notifier) 就建立了父子继承关系。",
          "重点看子类 __init__ 里的 super().__init__(target)：它把公共属性 target 交给父类保存，自己只负责存独有的 subject 或 country_code；注意 super() 后面不要多传 self。",
          "再看第三个类 ConsolePrinter：它没有继承 Notifier，但同样实现了 send(self, msg) 方法——这就是 Python 的鸭子类型。",
          "最后看 broadcast(channels, msg)：同一个 for 循环依次调用 ch.send(msg)，三个不同类的对象各自按自己的方式发送消息，不需要任何 if 判断类型。"
        ],
        steps: [
          "先定义基类 Employee（保存 name 和 base_pay，实现 monthly_pay 返回 float(self.base_pay)）。",
          "定义继承自 Employee 的 SalesEmployee 和 ManagerEmployee：在 __init__ 中第一行调用 super().__init__(name, base_pay)，再保存各自额外属性并重写 monthly_pay()。",
          "定义不继承 Employee 的独立类 Contractor（保存 name、hours、hourly_rate，同样实现 monthly_pay()）。",
          "编写 print_payroll(members) 遍历所有成员，累加薪资并打印每个人的月薪和 isinstance(m, Employee) 结果，最后打印总薪资 TOTAL。"
        ],
        pitfall: "两个常见失误：一是子类重写 __init__ 时忘了调用 super().__init__(...)，结果访问 self.name 时报 AttributeError；二是误把 super().__init__(self, name, base_pay) 多传了一个 self（super() 已经自动绑定了 self）。"
      },
      example: {
        code: "class Notifier:\n"
          + "    def __init__(self, target):\n"
          + "        self.target = target\n\n"
          + "    def send(self, msg):\n"
          + "        return f\"[RAW -> {self.target}] {msg}\"\n\n"
          + "class EmailNotifier(Notifier):\n"
          + "    def __init__(self, target, subject):\n"
          + "        super().__init__(target)\n"
          + "        self.subject = subject\n\n"
          + "    def send(self, msg):\n"
          + "        return f\"[EMAIL -> {self.target} | {self.subject}] {msg}\"\n\n"
          + "class SmsNotifier(Notifier):\n"
          + "    def send(self, msg):\n"
          + "        return f\"[SMS -> {self.target}] {msg}\"\n\n"
          + "class ConsolePrinter:\n"
          + "    def send(self, msg):\n"
          + "        return f\"[CONSOLE] {msg}\"\n\n"
          + "def broadcast(channels, msg):\n"
          + "    for ch in channels:\n"
          + "        print(f\"{ch.send(msg)} (notifier={isinstance(ch, Notifier)})\")\n\n"
          + "broadcast([EmailNotifier(\"a@b.cn\", \"Alert\"), SmsNotifier(\"1380000\"), ConsolePrinter()], \"Server OK\")",
        output: "[EMAIL -> a@b.cn | Alert] Server OK (notifier=True)\n[SMS -> 1380000] Server OK (notifier=True)\n[CONSOLE] Server OK (notifier=False)",
        explain: "EmailNotifier 扩展了 __init__ 并用 super().__init__(target) 复用父类初始化；SmsNotifier 不需要额外字段，直接继承父类 __init__ 而只重写 send()。\n"
          + "ConsolePrinter 根本不继承 Notifier（isinstance 为 False），但因为实现了同名同签名的 send(msg) 方法，依靠 Python 的鸭子类型无缝接入 broadcast() 多态分发。"
      },
      pitfalls: [
        "子类重写 `__init__` 后忘记调用 `super().__init__(...)`：父类里初始化的属性（如 `self.name`、`self.base_pay`）完全不存在，稍后访问直接报 `AttributeError`。",
        "给 `super().__init__(self, ...)` 多传一个 `self`：`super()` 返回的代理对象已经绑定了当前 `self`，再手传 `self` 会导致参数数量多一个报 `TypeError`。",
        "用 `type(obj) is Employee` 做类型判断：它会把 `SalesEmployee`、`ManagerEmployee` 全部判成 False，破坏多态；正确做法是 `isinstance(obj, Employee)`。",
        "为了省几行代码强行滥用继承（比如让 `Order` 继承 `list` 或 `Car` 继承 `Engine`）：违背「is-a」语义，会导致脆弱的父类耦合（下一关的组合模式才是正解）。",
        "子类重写方法时擅自改变参数个数或返回类型：会破坏调用方的多态预期（违背里氏替换原则）。"
      ],
      takeaways: [
        "继承表达「is-a」关系，子类自动复用父类成员并可重写特定方法定制行为",
        "在子类中始终用 super() 调用父类方法，遵循 MRO（方法解析顺序）而非硬编码父类名",
        "多态让调用方只需面向统一方法名编程，消除冗长的类型分支判断",
        "Python 的鸭子类型只关心对象「能不能做（有没有对应方法）」，不强制继承同一父类",
        "需要做类型检查时使用 isinstance(obj, Base)，而非 type(obj) is Base"
      ],
      questions: [
        {
          q: "在子类 `SalesEmployee(Employee)` 的 `__init__` 中，调用父类初始化的正确 Python 3 写法是？",
          options: [
            "super().__init__(self, name, base_pay)",
            "super().__init__(name, base_pay)",
            "self.super().__init__(name, base_pay)",
            "parent.__init__(name, base_pay)"
          ],
          answer: 1,
          explain: "B 正确：Python 3 的无参 super() 会自动绑定当前类与实例 self，因此直接传父类需要的业务参数即可。A 错在多传了 self；C、D 都不是合法的 Python 语法。"
        },
        {
          q: "已知 `class Dog(Animal): pass` 且 `d = Dog()`，表达式 `(isinstance(d, Animal), type(d) is Animal)` 的结果是？",
          options: [
            "(True, True)",
            "(False, False)",
            "(True, False)",
            "(False, True)"
          ],
          answer: 2,
          explain: "C 正确：isinstance() 会沿着继承链检查，Dog 是 Animal 的子类所以 isinstance(d, Animal) 为 True；而 type(d) 只返回最精确的直接类型 Dog，Dog is Animal 为 False。A、B、D 均错误。"
        },
        {
          q: "关于 Python 中的「鸭子类型（Duck Typing）」，以下理解最准确的是？",
          options: [
            "所有参与多态的类必须继承自同一个抽象父类",
            "只要一个对象实现了调用方所需的方法和属性，无论它属于哪个继承体系都可以直接使用",
            "鸭子类型要求必须使用静态类型注解才能运行",
            "鸭子类型只能在多重继承中使用"
          ],
          answer: 1,
          explain: "B 正确：鸭子类型关注的是对象的「行为协议（有没有对应方法/属性）」而非其名义上的类继承血统，就像 len()、for 循环或本关的 Contractor 都能不依赖共同父类参与多态。A、C、D 均错误。"
        }
      ],
      passRatio: 0.8,
      mission: "实现一个结合继承、`super()`、多态与鸭子类型的月薪结算系统：\n"
        + "1) 基类 `Employee`：`__init__(self, name, base_pay)` 保存 `self.name` 与 `self.base_pay`，`monthly_pay(self)` 返回 `float(self.base_pay)`；\n"
        + "2) 子类 `SalesEmployee(Employee)`：`__init__(self, name, base_pay, sales, rate)` 用 `super().__init__(name, base_pay)` 初始化基类属性并保存 `sales`、`rate`，重写 `monthly_pay(self)` 返回 `self.base_pay + self.sales * self.rate`；\n"
        + "3) 子类 `ManagerEmployee(Employee)`：`__init__(self, name, base_pay, bonus)` 用 `super().__init__(name, base_pay)` 并保存 `bonus`，重写 `monthly_pay(self)` 返回 `self.base_pay + self.bonus`；\n"
        + "4) 独立鸭子类型类 `Contractor`（不继承 `Employee`）：`__init__(self, name, hours, hourly_rate)`，`monthly_pay(self)` 返回 `float(self.hours * self.hourly_rate)`；\n"
        + "5) 编写函数 `print_payroll(members)`：遍历 `members`，对每人调用 `m.monthly_pay()`，打印 `{m.name}: {pay:.2f} (is_emp={isinstance(m, Employee)})`，最后打印 `TOTAL={total:.2f}`；\n"
        + "6) 使用 `[Employee(\"Alice\", 6000), SalesEmployee(\"Bob\", 4000, 30000, 0.1), ManagerEmployee(\"Carol\", 8000, 2500), Contractor(\"Dave\", 80, 120)]` 调用 `print_payroll`。",
      starter: "class Employee:\n"
        + "    # 实现 __init__ 和 monthly_pay\n"
        + "    pass\n\n"
        + "# 定义 SalesEmployee(Employee)、ManagerEmployee(Employee) 与独立类 Contractor\n\n"
        + "def print_payroll(members):\n"
        + "    # 多态遍历结算并输出明细与 TOTAL\n"
        + "    pass\n\n"
        + "# 组装四名成员并调用 print_payroll\n",
      hint: "SalesEmployee 和 ManagerEmployee 在 `__init__` 里先写 `super().__init__(name, base_pay)`；Contractor 不要加 `(Employee)`，让它靠鸭子类型融入 `print_payroll` 的循环。",
      check: {
        require: {
          class: ["Employee", "SalesEmployee", "ManagerEmployee", "Contractor"],
          inheritance: ["SalesEmployee", "Employee"],
          methods: ["__init__", "monthly_pay"],
          def: true,
          funcs: ["print_payroll"],
          for: true,
          fstring: true
        },
        calls: ["super"],
        patterns: [
          ["class\\s+ManagerEmployee\\s*\\(\\s*Employee\\s*\\)", "ManagerEmployee 需要继承自 Employee。"]
        ],
        patternsRaw: [
          ["\\bisinstance\\s*\\(", "需要使用 isinstance() 判断对象是否属于 Employee 体系。"]
        ],
        minLines: 24,
        message: "需要定义 Employee、SalesEmployee(Employee)、ManagerEmployee(Employee)、Contractor 和 print_payroll，并使用 super() 与 isinstance()。",
        ok: "继承复用、super() 调用、多态分发与鸭子类型完美融合！"
      },
      expectedOutput: "Alice: 6000.00 (is_emp=True)\nBob: 7000.00 (is_emp=True)\nCarol: 10500.00 (is_emp=True)\nDave: 9600.00 (is_emp=False)\nTOTAL=33100.00",
      solution: "class Employee:\n"
        + "    def __init__(self, name, base_pay):\n"
        + "        self.name = name\n"
        + "        self.base_pay = base_pay\n\n"
        + "    def monthly_pay(self):\n"
        + "        return float(self.base_pay)\n\n"
        + "class SalesEmployee(Employee):\n"
        + "    def __init__(self, name, base_pay, sales, rate):\n"
        + "        super().__init__(name, base_pay)\n"
        + "        self.sales = sales\n"
        + "        self.rate = rate\n\n"
        + "    def monthly_pay(self):\n"
        + "        return float(self.base_pay + self.sales * self.rate)\n\n"
        + "class ManagerEmployee(Employee):\n"
        + "    def __init__(self, name, base_pay, bonus):\n"
        + "        super().__init__(name, base_pay)\n"
        + "        self.bonus = bonus\n\n"
        + "    def monthly_pay(self):\n"
        + "        return float(self.base_pay + self.bonus)\n\n"
        + "class Contractor:\n"
        + "    def __init__(self, name, hours, hourly_rate):\n"
        + "        self.name = name\n"
        + "        self.hours = hours\n"
        + "        self.hourly_rate = hourly_rate\n\n"
        + "    def monthly_pay(self):\n"
        + "        return float(self.hours * self.hourly_rate)\n\n"
        + "def print_payroll(members):\n"
        + "    total = 0.0\n"
        + "    for m in members:\n"
        + "        pay = m.monthly_pay()\n"
        + "        total += pay\n"
        + "        is_emp = isinstance(m, Employee)\n"
        + "        print(f\"{m.name}: {pay:.2f} (is_emp={is_emp})\")\n"
        + "    print(f\"TOTAL={total:.2f}\")\n\n"
        + "team = [\n"
        + "    Employee(\"Alice\", 6000),\n"
        + "    SalesEmployee(\"Bob\", 4000, 30000, 0.1),\n"
        + "    ManagerEmployee(\"Carol\", 8000, 2500),\n"
        + "    Contractor(\"Dave\", 80, 120),\n"
        + "]\n"
        + "print_payroll(team)",
      mastery: [
        "能正确设计继承关系并用 super() 遵循 MRO 复用父类逻辑",
        "能写出不依赖类型分支判断的多态业务函数",
        "理解 Python 鸭子类型与 isinstance() 的正确用法"
      ]
    },
    {
      id: 43,
      title: "@classmethod、@staticmethod 与工厂构造器",
      minutes: 16,
      gist: "分清实例方法、类方法与静态方法的第一个参数与职责，用 @classmethod 写出支持子类继承的备用构造器。",
      lesson: "在 Python 的类体里，一共有三种方法，区别全看「第一个参数收到的是谁」：\n"
        + "1. **实例方法** `def f(self, ...)`：第一个参数是具体实例 `self`，用来读写单个对象的状态；\n"
        + "2. **类方法** `@classmethod def f(cls, ...)`：第一个参数是「类本身」`cls`（而不是实例），最经典的用途是写「工厂方法 / 备用构造器（Alternative Constructor）」，比如标准库里的 `datetime.fromisoformat(\"2026-05-01\")` 和 `dict.fromkeys(keys, 0)`——因为 Python 不支持像 Java/C++ 那样写多个同名重载的 `__init__`，我们就把主构造逻辑放在 `__init__`，再配 `from_string`、`from_dict`、`from_csv` 等语义清晰的 `@classmethod` 工厂方法；\n"
        + "3. **静态方法** `@staticmethod def f(...)`：既不接收 `self` 也不接收 `cls`，本质上是一个普通的纯工具函数，只是逻辑上跟这个类高度相关（比如校验邮箱格式、判断闰年），放进类里方便组织命名空间。\n"
        + "核心：在 `@classmethod` 工厂方法里创建对象时，!!一定要写 return cls(...)，绝对不要写死成 return ParentClass(...)!! 当子类 `AdminUser(User)` 继承了 `from_csv` 时，调用 `AdminUser.from_csv(...)` 会把 `cls` 动态绑定为 `AdminUser`，于是 `cls(...)` 自动构造出真正的 `AdminUser` 子类实例，而写死 `User(...)` 会把子类退化成父类！",
      beginner: {
        idea: "把一个类里的三种方法想象成一家汽车厂：实例方法是「开某辆具体车（self）」，@classmethod 是「按订单格式造新车（cls）」，@staticmethod 是「贴在厂房墙上的换算表（既不用车也不用厂，纯算一下就行）」。",
        read: [
          "先看 DateRecord.__init__(self, year, month, day)：它是最基础的标准构造器，接收三个整数。",
          "再看 @classmethod def from_iso(cls, text)：它接收形如 \"2024-02-29\" 的字符串，切分转整后返回 cls(y, m, d)——注意这里用的是 cls 而不是写死的 DateRecord。",
          "接着看 @staticmethod def is_leap_year(year)：它不需要访问任何实例或类属性，纯粹判断年份是不是闰年，因此括号里没有 self 也没有 cls。",
          "最后看子类 TaggedDate(DateRecord)：它什么方法都没重写，只加了个类属性 tag，但调用 TaggedDate.from_iso(...) 依然能造出 TaggedDate 实例，正是 cls(...) 的威力。"
        ],
        steps: [
          "定义 class User 并设置类属性 role = \"member\"，在 __init__ 中调用 self.is_valid_email(email) 校验邮箱，不合法就抛出 ValueError。",
          "用 @staticmethod 写出 is_valid_email(email)：判断含 \"@\"、不含空格，且 \"@\" 后面的域名部分包含 \".\"。",
          "用 @classmethod 写出 from_csv(cls, line)：按逗号拆分并 strip() 去掉首尾空格，返回 cls(username, email)。",
          "定义子类 AdminUser(User) 并覆盖类属性 role = \"admin\"，按题目测试 User.from_csv、AdminUser.from_csv 和静态校验方法。"
        ],
        pitfall: "两个常见疏忽：一是给 @classmethod 忘了写 cls 形参（或者把 return cls(...) 写死成 return User(...) 导致 AdminUser.from_csv 造出来的对象竟然是 User）；二是习惯性给 @staticmethod 多写了个 self 参数。"
      },
      example: {
        code: "class DateRecord:\n"
          + "    tag = \"base\"\n\n"
          + "    def __init__(self, year, month, day):\n"
          + "        self.year = year\n"
          + "        self.month = month\n"
          + "        self.day = day\n\n"
          + "    @classmethod\n"
          + "    def from_iso(cls, text):\n"
          + "        y, m, d = (int(part) for part in text.split(\"-\"))\n"
          + "        return cls(y, m, d)\n\n"
          + "    @staticmethod\n"
          + "    def is_leap_year(year):\n"
          + "        return (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)\n\n"
          + "class TaggedDate(DateRecord):\n"
          + "    tag = \"tagged\"\n\n"
          + "d1 = DateRecord.from_iso(\"2024-02-29\")\n"
          + "d2 = TaggedDate.from_iso(\"2025-03-01\")\n"
          + "print(f\"{type(d1).__name__}({d1.tag}): {d1.year}/{d1.month}/{d1.day} leap={DateRecord.is_leap_year(d1.year)}\")\n"
          + "print(f\"{type(d2).__name__}({d2.tag}): {d2.year}/{d2.month}/{d2.day} leap={d2.is_leap_year(d2.year)}\")",
        output: "DateRecord(base): 2024/2/29 leap=True\nTaggedDate(tagged): 2025/3/1 leap=False",
        explain: "DateRecord.from_iso(\"2024-02-29\") 中 cls 是 DateRecord，返回 DateRecord 实例；TaggedDate.from_iso(\"2025-03-01\") 中 cls 自动变成 TaggedDate，返回真正的 TaggedDate 实例且 d2.tag 为 \"tagged\"。\n"
          + "静态方法 is_leap_year 既可以通过类名 DateRecord.is_leap_year(...) 调用，也可以通过实例 d2.is_leap_year(...) 调用，行为完全一致。"
      },
      pitfalls: [
        "在 `@classmethod` 里写死 `return User(...)` 而不是 `return cls(...)`：一旦有子类继承该工厂方法，调用 `AdminUser.from_csv(...)` 会错误地返回父类 `User` 实例。",
        "给 `@staticmethod` 多写一个 `self` 或 `cls` 参数：静态方法不会自动传入任何首参，调用时会报缺少必填参数 `TypeError`。",
        "给 `@classmethod` 漏写第一个 `cls` 参数：调用时 Python 自动传进去的类对象会顶替掉你的第一个业务参数，引发莫名其妙的类型错误。",
        "把一堆跟类毫无关系的辅助函数全塞进类里写成 `@staticmethod`：在 Python 里，如果函数与类语义无关，直接写成模块顶层普通函数反而更简洁。",
        "试图写两个同名 `__init__` 实现「构造器重载」：Python 类体里后定义的 `__init__` 会直接覆盖前一个，正确做法是保留简洁 `__init__` 再补充 `@classmethod` 工厂方法。"
      ],
      takeaways: [
        "实例方法收 self，类方法（@classmethod）收 cls，静态方法（@staticmethod）不自动收首参",
        "@classmethod 最适合编写语义清晰的备用构造器（from_csv / from_dict / from_json）",
        "工厂方法内永远返回 cls(...) 而非写死父类名，确保子类继承后依然构造子类实例",
        "@staticmethod 适合放在类命名空间里的纯工具校验或换算函数",
        "Python 用「单一清晰 __init__ + 多个 @classmethod 工厂」替代其他语言的多构造器重载"
      ],
      questions: [
        {
          q: "在 `class User` 中定义了 `@classmethod def from_str(cls, s): return User(s)`（写死了 User），当子类 `Admin(User)` 调用 `Admin.from_str(\"root\")` 时，返回对象的类型是？",
          options: [
            "Admin",
            "User，因为方法体里写死了 User(s) 而没有使用动态传入的 cls(s)",
            "抛出 TypeError",
            "None"
          ],
          answer: 1,
          explain: "B 正确：虽然调用 Admin.from_str 时 cls 参数确实收到了 Admin，但方法体里没有用 cls(s) 而是写死了 User(s)，导致强行造出了父类 User 对象，破坏了多态继承。改成 return cls(s) 才会返回 Admin。A、C、D 均错误。"
        },
        {
          q: "关于 `@classmethod` 与 `@staticmethod` 的核心区别，说法正确的是？",
          options: [
            "@staticmethod 不能通过实例对象调用，只能通过类名调用",
            "@classmethod 第一个参数会自动接收当前类（cls），@staticmethod 既不自动接收 self 也不自动接收 cls",
            "@classmethod 可以直接访问某个具体实例的 self.name",
            "@staticmethod 必须返回一个类实例"
          ],
          answer: 1,
          explain: "B 正确：两者都能通过类或实例调用，本质差异就在于参数绑定——@classmethod 绑定类对象为第一个参数 cls，@staticmethod 不绑定任何隐式参数。A 错：实例也能调静态方法；C 错：类方法没有 self；D 错：静态方法可返回任意值。"
        },
        {
          q: "你想让 `Color(r, g, b)` 类同时支持从十六进制字符串 `\"#FF8800\"` 构造对象，最 Pythonic 的设计是？",
          options: [
            "在类里定义两个 __init__ 方法分别接收三个整数和一个字符串",
            "保留清晰的 __init__(self, r, g, b)，再提供一个 @classmethod def from_hex(cls, hex_str)",
            "把 __init__ 参数改成 *args 然后靠 len(args) 猜用户传了什么",
            "单独写一个全局变量暂存颜色字符串"
          ],
          answer: 1,
          explain: "B 正确：Python 不支持同名方法重载（A 会直接覆盖第一个 __init__），用清晰的主 __init__ 配上语义自解释的 @classmethod 工厂方法 from_hex 是标准库（如 datetime、int、dict）一致采用的最佳实践。C 可读性与类型提示极差，D 更是反模式。"
        }
      ],
      passRatio: 0.8,
      mission: "实现带静态邮箱校验器与 `@classmethod` 工厂构造器的用户体系 `User` 与 `AdminUser`：\n"
        + "1) `class User` 定义类属性 `role = \"member\"`：\n"
        + "   - `__init__(self, username, email)`：先调用 `self.is_valid_email(email)` 校验，若为 False 则 `raise ValueError(\"invalid email\")`，通过后保存 `self.username`、`self.email`；\n"
        + "   - `@staticmethod def is_valid_email(email)`：仅当 `\" \"` 不在 `email` 中、`\"@\"` 恰好出现一次、且 `\"@\"` 后面的域名部分包含 `\".\"` 时返回 `True`，否则返回 `False`；\n"
        + "   - `@classmethod def from_csv(cls, line)`：将形如 `\"alice, alice@example.com\"` 的字符串按 `\",\"` 拆成两部分并 `.strip()`，返回 `cls(username, email)`；\n"
        + "2) `class AdminUser(User)` 继承自 `User`，覆盖类属性 `role = \"admin\"`；\n"
        + "3) 依次测试并打印以下三行：\n"
        + "   - `u = User.from_csv(\"alice, alice@example.com\")` -> `{type(u).__name__}({u.role}): {u.username} <{u.email}>`\n"
        + "   - `a = AdminUser.from_csv(\"root, root@corp.io\")` -> `{type(a).__name__}({a.role}): {a.username} <{a.email}>`\n"
        + "   - `valid={User.is_valid_email('a@b.cn')} invalid={User.is_valid_email('bad_email')}`",
      starter: "class User:\n"
        + "    role = \"member\"\n\n"
        + "    # 实现 __init__、@staticmethod is_valid_email、@classmethod from_csv\n"
        + "    pass\n\n"
        + "class AdminUser(User):\n"
        + "    role = \"admin\"\n\n"
        + "# 测试 User.from_csv、AdminUser.from_csv 与 is_valid_email，并打印三行输出\n",
      hint: "在 `from_csv(cls, line)` 里用 `name, email = (p.strip() for p in line.split(\",\"))` 解析，最后务必写 `return cls(name, email)` 而不是 `User(name, email)`。",
      check: {
        require: {
          class: ["User", "AdminUser"],
          inheritance: ["AdminUser", "User"],
          decorator: ["classmethod", "staticmethod"],
          methods: ["__init__", "is_valid_email", "from_csv"],
          raise: true,
          fstring: true
        },
        patterns: [
          ["return\\s+cls\\s*\\(", "在 @classmethod 工厂方法里必须返回 cls(...) 而不是写死 User(...)，这样子类继承调用时才能返回子类实例。"]
        ],
        minLines: 20,
        message: "需要定义 User 与 AdminUser(User)，实现 @staticmethod is_valid_email 和返回 cls(...) 的 @classmethod from_csv。",
        ok: "类方法工厂与静态校验器设计得非常地道，子类构造也完美支持！"
      },
      expectedOutput: "User(member): alice <alice@example.com>\nAdminUser(admin): root <root@corp.io>\nvalid=True invalid=False",
      solution: "class User:\n"
        + "    role = \"member\"\n\n"
        + "    def __init__(self, username, email):\n"
        + "        if not self.is_valid_email(email):\n"
        + "            raise ValueError(\"invalid email\")\n"
        + "        self.username = username\n"
        + "        self.email = email\n\n"
        + "    @staticmethod\n"
        + "    def is_valid_email(email):\n"
        + "        if \" \" in email or email.count(\"@\") != 1:\n"
        + "            return False\n"
        + "        local, domain = email.split(\"@\")\n"
        + "        return bool(local) and \".\" in domain\n\n"
        + "    @classmethod\n"
        + "    def from_csv(cls, line):\n"
        + "        username, email = (part.strip() for part in line.split(\",\", 1))\n"
        + "        return cls(username, email)\n\n"
        + "class AdminUser(User):\n"
        + "    role = \"admin\"\n\n"
        + "u = User.from_csv(\"alice, alice@example.com\")\n"
        + "a = AdminUser.from_csv(\"root, root@corp.io\")\n"
        + "print(f\"{type(u).__name__}({u.role}): {u.username} <{u.email}>\")\n"
        + "print(f\"{type(a).__name__}({a.role}): {a.username} <{a.email}>\")\n"
        + "print(f\"valid={User.is_valid_email('a@b.cn')} invalid={User.is_valid_email('bad_email')}\")",
      mastery: [
        "能清楚区分实例方法、@classmethod 与 @staticmethod 的绑定行为和适用边界",
        "能用 @classmethod + cls(...) 写出对子类友好的备用构造器",
        "能用 @staticmethod 合理收纳与类相关的无状态校验/工具逻辑"
      ]
    },
    {
      id: 44,
      title: "魔术方法（Dunder Methods）：让自定义对象融入 Python 语法",
      minutes: 18,
      gist: "用 __repr__、__str__、__eq__、__lt__、__add__、__len__ 让自定义对象像内置类型一样原生支持 print、==、+、sorted() 与 len()。",
      lesson: "Python 的底层有一套极为优美的「数据模型（Data Model）」：当你写 `len(x)`、`a + b`、`a < b` 或 `print(x)` 时，Python 并没有把这些语法特权只留给内置的 `int`/`list`，而是统一去查找对象身上对应的双下划线方法——也就是常说的「魔术方法（Dunder Methods）」。\n"
        + "先看展示双雄：**__repr__** 面向开发者与调试日志，要求信息明确无歧义，理想情况下长成可重建对象的表达式（如 `Money(12.50, 'CNY')`），在交互式终端和打印列表 `[m1, m2]` 时都会调用它；**__str__** 面向终端用户，追求自然好读（如 `12.50 CNY`），供 `print(obj)` 和 `str(obj)` 使用。记住：如果只写一个，**优先写 __repr__**，因为未定义 `__str__` 时 Python 会自动回退到 `__repr__`，反过来却不会！\n"
        + "再看运算符重载与容器协议：**__eq__** 定义等值比较、**__lt__** 定义小于比较（实现 `__lt__` 后，`sorted()` 和 `min()`/`max()` 就能直接给你的对象排序！）、**__add__** 定义 `+` 运算（应该返回一个**新对象**，不要偷偷原地篡改 `self`）、**__len__** 定义 `len(obj)`（同时决定未定义 `__bool__` 时的真值判断）。\n"
        + "核心：在 `__eq__`、`__lt__`、`__add__` 等二元魔术方法里，如果发现 `other` 不是当前类支持的类型，!!不要直接 raise TypeError，也不要在 __add__ 里返回 False，而应该返回内置单例 NotImplemented!! 这样 Python 解释器就有机会去尝试右操作数的反向方法（例如 `other.__radd__(self)`），只有两边都返回 `NotImplemented` 时，Python 才会自动抛出标准且信息完整的 `TypeError`。",
      example: {
        code: "class Vector2D:\n"
          + "    def __init__(self, x, y):\n"
          + "        self.x = x\n"
          + "        self.y = y\n\n"
          + "    def __repr__(self):\n"
          + "        return f\"Vector2D({self.x}, {self.y})\"\n\n"
          + "    def __str__(self):\n"
          + "        return f\"({self.x}, {self.y})\"\n\n"
          + "    def __eq__(self, other):\n"
          + "        if not isinstance(other, Vector2D):\n"
          + "            return NotImplemented\n"
          + "        return (self.x, self.y) == (other.x, other.y)\n\n"
          + "    def __lt__(self, other):\n"
          + "        if not isinstance(other, Vector2D):\n"
          + "            return NotImplemented\n"
          + "        return (self.x ** 2 + self.y ** 2) < (other.x ** 2 + other.y ** 2)\n\n"
          + "    def __add__(self, other):\n"
          + "        if not isinstance(other, Vector2D):\n"
          + "            return NotImplemented\n"
          + "        return Vector2D(self.x + other.x, self.y + other.y)\n\n"
          + "v1 = Vector2D(3, 4)\n"
          + "v2 = Vector2D(1, 2)\n"
          + "v3 = v1 + v2\n"
          + "print(f\"str={v3} | repr={v3!r} | eq={v3 == Vector2D(4, 6)}\")\n"
          + "print(\"sorted:\", sorted([v3, v1, v2]))",
        output: "str=(4, 6) | repr=Vector2D(4, 6) | eq=True\nsorted: [Vector2D(1, 2), Vector2D(3, 4), Vector2D(4, 6)]",
        explain: "f\"{v3}\" 调用 __str__ 打印面向用户的 (4, 6)，而 f\"{v3!r}\" 以及 print(list) 内部都调用 __repr__ 打印便于调试的 Vector2D(4, 6)。\n"
          + "__add__ 返回全新的 Vector2D 而不修改 v1 或 v2；定义 __lt__ 后，内置 sorted() 自动按向量模长平方从小到大排好了顺序；遇到非 Vector2D 操作数一律返回 NotImplemented。"
      },
      pitfalls: [
        "在 `__add__` 或 `__lt__` 里类型不匹配时直接 `raise TypeError` 而不是 `return NotImplemented`：这会剥夺右操作数 `__radd__` / `__gt__` 参与协商的机会，破坏 Python 运算符分派协议。",
        "只写 `__str__` 不写 `__repr__`：单打 `print(obj)` 看着很好，但一放进列表 `print([obj1, obj2])` 就瞬间打回 `<__main__.Money object at 0x...>` 原形。",
        "在 `__add__` 里直接修改 `self.amount += other.amount` 并返回 `self`：执行 `c = a + b` 竟然把 `a` 给改坏了！`+` 必须返回新实例（原地修改是 `__iadd__` 的职责）。",
        "实现了自定义 `__eq__` 却忘了 Python 会自动把 `__hash__` 置为 `None`：从此对象不可再放入 `set` 或当作 `dict` 键（若对象不可变且需要哈希，需同时实现 `__hash__`）。",
        "在业务代码里直接写 `obj.__len__()` 而不是 `len(obj)`：内置函数 `len()` 还会校验返回值必须为非负整数且经过 C 层快速路径，日常永远调内置函数与运算符。"
      ],
      takeaways: [
        "__repr__ 面向开发者与列表/日志调试，__str__ 面向最终用户；只写一个时永远先写 __repr__",
        "__eq__ 与 __lt__ 让自定义对象无缝支持等值判断与 sorted()/min()/max()",
        "__add__ 等算术运算符应返回新实例，绝不原地篡改 self",
        "二元魔术方法遇到不支持的 other 类型时必须返回 NotImplemented",
        "__len__ 实现长度协议，让对象原生支持 len(obj) 与布尔真值检查"
      ],
      questions: [
        {
          q: "当你只定义了 `__repr__` 而没有定义 `__str__` 时，调用 `print(obj)` 会发生什么？",
          options: [
            "抛出 AttributeError",
            "打印默认的 <__main__.ClassName object at 0x...>",
            "自动回退调用 __repr__ 的返回值",
            "打印空字符串"
          ],
          answer: 2,
          explain: "C 正确：object.__str__ 的默认实现就是调用 __repr__，所以写好 __repr__ 就能同时服务 repr()、列表调试输出和 print()；反过来只写 __str__ 则无法替补 __repr__。A、B、D 均错误。"
        },
        {
          q: "在 `Money.__add__(self, other)` 中，如果传入的 `other` 不是 `Money` 实例（比如一个整数），最规范的处理方式是？",
          options: [
            "return False",
            "return None",
            "return NotImplemented",
            "print(\"error\")"
          ],
          answer: 2,
          explain: "C 正确：返回单例常量 NotImplemented 会通知 Python 解释器「我不知道怎么和这个类型相加，请去问问 other.__radd__(self)」；如果对方也返回 NotImplemented，Python 才会统一抛出清晰的 TypeError。A、B、D 都会导致静默返回错误值，极具破坏性。"
        },
        {
          q: "一个自定义类只要正确实现了 `__lt__` 魔术方法，就能直接配合哪个常用内置函数按自定义顺序排序？",
          options: [
            "sorted(items)",
            "len(items)",
            "hash(item)",
            "next(item)"
          ],
          answer: 0,
          explain: "A 正确：Python 的 Timsort 排序引擎（list.sort() 与 sorted()）只依赖 `<` 比较即 `__lt__` 就能完成全序排列。B 依赖 `__len__`，C 依赖 `__hash__`，D 依赖 `__next__`。"
        }
      ],
      passRatio: 0.8,
      mission: "实现货币值类 `Money` 和钱包容器类 `Wallet`，练习核心魔术方法：\n"
        + "1) `class Money`：\n"
        + "   - `__init__(self, amount, currency=\"CNY\")`：保存 `self.amount = round(float(amount), 2)`、`self.currency = currency`；\n"
        + "   - `__repr__(self)`：返回 `f\"Money({self.amount:.2f}, {self.currency!r})\"`；\n"
        + "   - `__str__(self)`：返回 `f\"{self.amount:.2f} {self.currency}\"`；\n"
        + "   - `__eq__(self, other)`：非 Money 返回 `NotImplemented`，否则比较 `(self.amount, self.currency) == (other.amount, other.currency)`；\n"
        + "   - `__lt__(self, other)`：非 Money 返回 `NotImplemented`，币种不同抛出 `ValueError(\"currency mismatch\")`，否则比较 `self.amount < other.amount`；\n"
        + "   - `__add__(self, other)`：非 Money 返回 `NotImplemented`，币种不同抛出 `ValueError(\"currency mismatch\")`，否则返回新实例 `Money(self.amount + other.amount, self.currency)`；\n"
        + "2) `class Wallet`：`__init__(self, items)` 保存 `self._items = list(items)`，实现 `__len__(self)` 返回 `len(self._items)`；\n"
        + "3) 创建 `m1 = Money(12.5)`、`m2 = Money(7.5)`、`m3 = Money(20.0)`，计算 `total = m1 + m2` 和 `ordered = sorted([m3, m1, m2])`，创建 `w = Wallet(ordered)`，依次打印三行：\n"
        + "   - `str={total} | repr={total!r} | eq={total == m3}`\n"
        + "   - `sorted={[str(m) for m in ordered]}`\n"
        + "   - `wallet_len={len(w)}`",
      starter: "class Money:\n"
        + "    def __init__(self, amount, currency=\"CNY\"):\n"
        + "        pass\n\n"
        + "    # 实现 __repr__、__str__、__eq__、__lt__、__add__\n\n"
        + "class Wallet:\n"
        + "    # 实现 __init__ 和 __len__\n"
        + "    pass\n\n"
        + "# 测试加法、比较、排序和 len()，打印三行结果\n",
      hint: "在 __eq__、__lt__、__add__ 开头统一写 `if not isinstance(other, Money): return NotImplemented`；注意在 __repr__ 里用 `{self.currency!r}` 自动给字符串加上引号。",
      check: {
        require: {
          class: ["Money", "Wallet"],
          methods: ["__init__", "__repr__", "__str__", "__eq__", "__lt__", "__add__", "__len__"],
          return: true,
          fstring: true
        },
        calls: ["isinstance", "sorted", "len"],
        patterns: [
          ["\\bNotImplemented\\b", "当 other 类型不匹配时，二元魔术方法应返回 NotImplemented。"]
        ],
        minLines: 28,
        message: "需要完整实现 Money 的 __repr__/__str__/__eq__/__lt__/__add__（含 NotImplemented）与 Wallet 的 __len__。",
        ok: "Python 数据模型魔术方法实现得非常标准且严谨！"
      },
      expectedOutput: "str=20.00 CNY | repr=Money(20.00, 'CNY') | eq=True\nsorted=['7.50 CNY', '12.50 CNY', '20.00 CNY']\nwallet_len=3",
      solution: "class Money:\n"
        + "    def __init__(self, amount, currency=\"CNY\"):\n"
        + "        self.amount = round(float(amount), 2)\n"
        + "        self.currency = currency\n\n"
        + "    def __repr__(self):\n"
        + "        return f\"Money({self.amount:.2f}, {self.currency!r})\"\n\n"
        + "    def __str__(self):\n"
        + "        return f\"{self.amount:.2f} {self.currency}\"\n\n"
        + "    def __eq__(self, other):\n"
        + "        if not isinstance(other, Money):\n"
        + "            return NotImplemented\n"
        + "        return (self.amount, self.currency) == (other.amount, other.currency)\n\n"
        + "    def __lt__(self, other):\n"
        + "        if not isinstance(other, Money):\n"
        + "            return NotImplemented\n"
        + "        if self.currency != other.currency:\n"
        + "            raise ValueError(\"currency mismatch\")\n"
        + "        return self.amount < other.amount\n\n"
        + "    def __add__(self, other):\n"
        + "        if not isinstance(other, Money):\n"
        + "            return NotImplemented\n"
        + "        if self.currency != other.currency:\n"
        + "            raise ValueError(\"currency mismatch\")\n"
        + "        return Money(self.amount + other.amount, self.currency)\n\n"
        + "class Wallet:\n"
        + "    def __init__(self, items):\n"
        + "        self._items = list(items)\n\n"
        + "    def __len__(self):\n"
        + "        return len(self._items)\n\n"
        + "m1 = Money(12.5)\n"
        + "m2 = Money(7.5)\n"
        + "m3 = Money(20.0)\n"
        + "total = m1 + m2\n"
        + "ordered = sorted([m3, m1, m2])\n"
        + "w = Wallet(ordered)\n"
        + "print(f\"str={total} | repr={total!r} | eq={total == m3}\")\n"
        + "print(f\"sorted={[str(m) for m in ordered]}\")\n"
        + "print(f\"wallet_len={len(w)}\")",
      mastery: [
        "能清晰区分 __repr__ 与 __str__ 的受众与回退关系",
        "能正确实现 __eq__、__lt__、__add__ 并遵守 NotImplemented 与不可变返回原则",
        "能用 __len__ 等容器协议让自定义对象自然融入 Python 内置生态"
      ]
    },
    {
      id: 45,
      title: "组合优于继承与抽象基类 abc.ABC",
      minutes: 18,
      gist: "学会用「组合（has-a）」取代僵硬的多层继承树，并用 abc.ABC 与 @abstractmethod 立下清晰的接口契约。",
      lesson: "刚学完继承的新手常常忍不住把所有复用都写成继承，结果很快造出 `VipHolidayCrossBorderCheckout(HolidayCheckout)` 这种四五层深、动一发而牵全身的「类爆炸」怪物。架构设计界有一条黄金准则：**组合优于继承（Composition over Inheritance）**。\n"
        + "判断标准非常直白：继承表达的是强耦合的「是一种（is-a）」，而组合表达的是松耦合的「有一个（has-a）」。与其让结账类继承各种折扣类，不如让 `Checkout` **持有一个** `policy` 策略对象（在 `__init__` 里注入进去），运行期想换无折扣、打折还是满减，只需替换传入的组件即可——这就是经典的「策略模式」！\n"
        + "当团队一起写多个可插拔组件时，怎么确保大家遵守同一份接口契约、不漏写关键方法？答案是标准库 **abc**（Abstract Base Classes，抽象基类）：让接口基类继承 **ABC**，并把子类必须实现的方法标上 ==@abstractmethod==。\n"
        + "一旦某个类还有未实现的抽象方法，Python 会在**实例化那一刻**立刻抛出 `TypeError: Can't instantiate abstract class ...`，把隐患提前暴露在启动阶段，而不是等到深夜某条冷门分支执行到缺失方法才炸掉。\n"
        + "注意：!!只写 @abstractmethod 而不继承 ABC（或不指定 metaclass=ABCMeta）是完全无效的!! 少了 `ABC` 的元类检查，抽象类照样能被直接实例化，契约形同虚设。",
      example: {
        code: "from abc import ABC, abstractmethod\n\n"
          + "class StorageBackend(ABC):\n"
          + "    @abstractmethod\n"
          + "    def save(self, key, value):\n"
          + "        pass\n\n"
          + "    @abstractmethod\n"
          + "    def load(self, key):\n"
          + "        pass\n\n"
          + "class MemoryStorage(StorageBackend):\n"
          + "    def __init__(self):\n"
          + "        self._data = {}\n\n"
          + "    def save(self, key, value):\n"
          + "        self._data[key] = value\n\n"
          + "    def load(self, key):\n"
          + "        return self._data.get(key)\n\n"
          + "class NoteService:\n"
          + "    def __init__(self, storage: StorageBackend):\n"
          + "        self.storage = storage\n\n"
          + "    def add_note(self, title, body):\n"
          + "        self.storage.save(title, body)\n\n"
          + "    def get_note(self, title):\n"
          + "        return self.storage.load(title)\n\n"
          + "try:\n"
          + "    StorageBackend()\n"
          + "except TypeError:\n"
          + "    print(\"CANNOT_INSTANTIATE_ABC\")\n\n"
          + "svc = NoteService(MemoryStorage())\n"
          + "svc.add_note(\"todo\", \"learn abc\")\n"
          + "print(f\"note={svc.get_note('todo')}\")",
        output: "CANNOT_INSTANTIATE_ABC\nnote=learn abc",
        explain: "StorageBackend 继承 ABC 并用 @abstractmethod 声明了 save 和 load 两个契约，直接实例化 StorageBackend() 会被立刻拦下并抛出 TypeError。\n"
          + "NoteService 没有继承 MemoryStorage，而是通过 __init__(self, storage) 把存储后端「组合」进来——未来要换成 FileStorage 或 DatabaseStorage 时，NoteService 的代码一行都不用改。"
      },
      pitfalls: [
        "加了 `@abstractmethod` 却忘了让类继承 `ABC`：没有 `ABCMeta` 元类参与检查，类照常能被直接实例化，抽象约束完全失效。",
        "继承了 `ABC` 却一个 `@abstractmethod` 都没标：这个类仍然可以直接实例化，不会起到禁止实例化的效果。",
        "子类只实现了抽象基类里的部分抽象方法、漏掉了一个：在创建子类对象时就会立刻报 `TypeError`，必须补齐全部抽象方法。",
        "同时组合 `@property` 与 `@abstractmethod` 时把顺序写反：`@property` 必须放在最外层，`@abstractmethod` 紧贴 `def` 行上方。",
        "把本该用「has-a 组合」建模的关系（如订单拥有支付方式、角色拥有武器）硬写成多层继承，导致后续扩展极其痛苦。"
      ],
      takeaways: [
        "优先使用「组合（has-a）」拼装可替换组件，只在稳定清晰的「is-a」层级上使用继承",
        "用 class Interface(ABC) + @abstractmethod 定义显式接口契约",
        "抽象类以及未补齐抽象方法的子类会在实例化瞬间触发 TypeError，尽早暴露问题",
        "依赖注入（通过 __init__ 传入抽象策略/后端）让核心业务与具体实现彻底解耦",
        "记住 ABC 必须与 @abstractmethod 配套使用才会生效"
      ],
      questions: [
        {
          q: "如果一个类写了 `@abstractmethod` 方法，但忘记继承 `abc.ABC`（也没指定 `metaclass=ABCMeta`），直接实例化这个类会怎样？",
          options: [
            "抛出 TypeError 禁止实例化",
            "抛出 SyntaxError",
            "可以正常实例化，@abstractmethod 不会起强制拦截作用",
            "自动把该类变成抽象类"
          ],
          answer: 2,
          explain: "C 正确：@abstractmethod 只是在函数对象上打一个 `__isabstractmethod__ = True` 标记，真正负责在实例化时检查并拦截的是 `ABCMeta`（由继承 `ABC` 提供）。忘了继承 `ABC`，标记无人检查，类就能被直接实例化。A、B、D 均错误。"
        },
        {
          q: "当子类继承自抽象基类 `PaymentGateway(ABC)` 却漏掉了一个 `@abstractmethod` 没有实现，Python 会在什么时候报错？",
          options: [
            "定义 class 子类 时立刻报 SyntaxError",
            "尝试实例化该子类对象时立刻抛出 TypeError",
            "只有真正调用到那个漏写的方法时才报错",
            "永远不会报错"
          ],
          answer: 1,
          explain: "B 正确：Python 允许定义仍不完整的抽象子类（方便中间层抽象类继续向下继承），但只要有人尝试实例化这个未补全抽象方法的类，就会在构造瞬间立刻抛出 TypeError。A、C、D 均错误。"
        },
        {
          q: "设计一个支持多种运费计算规则（免邮、按重量计费、偏远地区加价）的 `Order` 类，以下哪种设计最符合「组合优于继承」？",
          options: [
            "定义 FreeShippingOrder、WeightShippingOrder、RemoteShippingOrder 三个子类继承 Order",
            "定义抽象基类 ShippingPolicy(ABC) 及多个策略实现类，将 policy 作为成员注入 Order",
            "在 Order 里用 10 个布尔标志位和 if/elif 分支硬编码所有规则",
            "让 ShippingPolicy 继承自 Order"
          ],
          answer: 1,
          explain: "B 正确：订单「有一个」运费策略（has-a），把策略抽象成独立接口并组合进 Order，可以随时在运行时切换策略、单独单元测试每个策略，也不会和 VIP 折扣等其他维度产生子类数量爆炸。A 会导致类爆炸，C 违反开闭原则，D 更是把关系写反了。"
        }
      ],
      passRatio: 0.8,
      mission: "用 `abc.ABC` 与「组合模式」实现一个可插拔的收银折扣系统：\n"
        + "1) 定义抽象基类 `DiscountPolicy(ABC)`，包含抽象方法 `@abstractmethod def apply(self, subtotal): pass`；\n"
        + "2) 实现三个具体策略子类：\n"
        + "   - `NoDiscount(DiscountPolicy)`：`apply` 原样返回 `float(subtotal)`；\n"
        + "   - `PercentDiscount(DiscountPolicy)`：`__init__(self, percent)`，`apply` 返回 `subtotal * (1 - self.percent / 100)`；\n"
        + "   - `ThresholdDiscount(DiscountPolicy)`：`__init__(self, threshold, minus)`，满 `threshold` 减 `minus`，否则原价返回；\n"
        + "3) 定义组合类 `Checkout`：`__init__(self, policy)` 保存 `self.policy = policy`，方法 `final_price(self, items)` 先求和 `subtotal = sum(items)` 再委托 `self.policy.apply(subtotal)` 返回最终价；\n"
        + "4) 依次执行并打印四行：\n"
        + "   - 尝试实例化 `DiscountPolicy()`，捕获 `TypeError` 打印 `ABC_BLOCKED`；\n"
        + "   - 对 `items = [120.0, 80.0]`，分别用 `NoDiscount()`、`PercentDiscount(15)`、`ThresholdDiscount(150.0, 25.0)` 创建 `Checkout`，打印：\n"
        + "     `NoDiscount: {price:.2f}`、`PercentDiscount: {price:.2f}`、`ThresholdDiscount: {price:.2f}`。",
      starter: "from abc import ABC, abstractmethod\n\n"
        + "class DiscountPolicy(ABC):\n"
        + "    # 定义抽象方法 apply(self, subtotal)\n"
        + "    pass\n\n"
        + "# 实现 NoDiscount、PercentDiscount、ThresholdDiscount 三个子类\n"
        + "# 实现组合类 Checkout(policy) 及其 final_price(self, items)\n\n"
        + "# 1) 尝试实例化 DiscountPolicy() 并捕获 TypeError\n"
        + "# 2) 测试三种策略并打印结果\n",
      hint: "Checkout 不继承 DiscountPolicy，而是在 `__init__(self, policy)` 中把策略对象保存为 `self.policy`，在 `final_price(self, items)` 中调用 `self.policy.apply(sum(items))`。",
      check: {
        imports: ["abc"],
        require: {
          class: ["DiscountPolicy", "NoDiscount", "PercentDiscount", "ThresholdDiscount", "Checkout"],
          inheritance: ["DiscountPolicy", "ABC"],
          decorator: ["abstractmethod"],
          methods: ["apply", "final_price"],
          try: true,
          except: true,
          fstring: true
        },
        patterns: [
          ["class\\s+PercentDiscount\\s*\\(\\s*DiscountPolicy\\s*\\)", "PercentDiscount 需要继承自 DiscountPolicy。"],
          ["class\\s+ThresholdDiscount\\s*\\(\\s*DiscountPolicy\\s*\\)", "ThresholdDiscount 需要继承自 DiscountPolicy。"]
        ],
        minLines: 26,
        message: "需要定义抽象基类 DiscountPolicy(ABC) 与三个折扣子类、组合类 Checkout，并验证抽象类无法直接实例化。",
        ok: "抽象接口契约与组合策略设计得非常漂亮！"
      },
      expectedOutput: "ABC_BLOCKED\nNoDiscount: 200.00\nPercentDiscount: 170.00\nThresholdDiscount: 175.00",
      solution: "from abc import ABC, abstractmethod\n\n"
        + "class DiscountPolicy(ABC):\n"
        + "    @abstractmethod\n"
        + "    def apply(self, subtotal):\n"
        + "        pass\n\n"
        + "class NoDiscount(DiscountPolicy):\n"
        + "    def apply(self, subtotal):\n"
        + "        return float(subtotal)\n\n"
        + "class PercentDiscount(DiscountPolicy):\n"
        + "    def __init__(self, percent):\n"
        + "        self.percent = percent\n\n"
        + "    def apply(self, subtotal):\n"
        + "        return float(subtotal * (1 - self.percent / 100))\n\n"
        + "class ThresholdDiscount(DiscountPolicy):\n"
        + "    def __init__(self, threshold, minus):\n"
        + "        self.threshold = threshold\n"
        + "        self.minus = minus\n\n"
        + "    def apply(self, subtotal):\n"
        + "        if subtotal >= self.threshold:\n"
        + "            return float(subtotal - self.minus)\n"
        + "        return float(subtotal)\n\n"
        + "class Checkout:\n"
        + "    def __init__(self, policy):\n"
        + "        self.policy = policy\n\n"
        + "    def final_price(self, items):\n"
        + "        return self.policy.apply(sum(items))\n\n"
        + "try:\n"
        + "    DiscountPolicy()\n"
        + "except TypeError:\n"
        + "    print(\"ABC_BLOCKED\")\n\n"
        + "items = [120.0, 80.0]\n"
        + "for policy in [NoDiscount(), PercentDiscount(15), ThresholdDiscount(150.0, 25.0)]:\n"
        + "    price = Checkout(policy).final_price(items)\n"
        + "    print(f\"{type(policy).__name__}: {price:.2f}\")",
      mastery: [
        "能在实际建模中识别 is-a 与 has-a，优先用组合替代臃肿的多层继承",
        "能用 abc.ABC 和 @abstractmethod 建立强制接口契约",
        "能借助依赖注入把变化频繁的业务策略拆成独立可替换组件"
      ]
    },
    {
      id: 46,
      title: "现代数据模型：@dataclass 与 Enum 状态机",
      minutes: 18,
      gist: "告别手写冗长的 __init__ / __repr__ / __eq__：用 @dataclass、frozen=True、field(default_factory=...) 与 Enum 构建清晰安全的数据模型。",
      lesson: "写业务代码时，大量类的核心工作只是「承载一组带类型的字段」（如订单项、配置、坐标、用户信息）。如果每个都手写一遍 `__init__`、`__repr__`、`__eq__`，不仅枯燥还容易漏掉新增字段。Python 标准库的 **@dataclass**（`from dataclasses import dataclass, field`）能直接根据类体里的类型注解自动生成这一整套样板代码！\n"
        + "两个必知的高级选项让 `@dataclass` 威力倍增：第一，加上 ==@dataclass(frozen=True)== 后，实例立刻变为「不可变值对象」，任何试图篡改属性的操作都会抛出 `FrozenInstanceError`（它是 `AttributeError` 的子类），同时自动获得 `__hash__`，可直接放进 `set` 或当 `dict` 的键！第二，需要列表或字典作为默认值时，!!严禁写 items: list = []!!（`@dataclass` 会直接报错拦截可变默认值），必须写成 **field(default_factory=list)**，保证每个实例拿到独立的新容器。如果需要构造后额外校验，只需定义 `__post_init__(self)` 钩子。\n"
        + "至于订单状态、任务优先级这类「固定有限个离散取值」，千万别满屏乱飞魔法字符串 `\"paid\"`、`\"PAIED\"`（拼错一个字母都查半天）。标准库 **Enum**（`from enum import Enum`）把所有合法状态收敛成一个枚举类：每个成员都有 `.name` 与 `.value`，在代码里统一用 `OrderStatus.PAID` 传递并用 `is` 或集合查找做状态流转校验，拼写错误立刻暴露，逻辑一目了然！",
      example: {
        code: "from dataclasses import dataclass, field, FrozenInstanceError\n"
          + "from enum import Enum\n\n"
          + "class Priority(Enum):\n"
          + "    LOW = \"low\"\n"
          + "    HIGH = \"high\"\n\n"
          + "@dataclass(frozen=True)\n"
          + "class Tag:\n"
          + "    name: str\n\n"
          + "@dataclass\n"
          + "class Task:\n"
          + "    title: str\n"
          + "    priority: Priority = Priority.LOW\n"
          + "    tags: list[Tag] = field(default_factory=list)\n\n"
          + "    def __post_init__(self):\n"
          + "        if not self.title.strip():\n"
          + "            raise ValueError(\"title cannot be empty\")\n\n"
          + "t1 = Task(\"Write docs\", Priority.HIGH)\n"
          + "t2 = Task(\"Fix bug\")\n"
          + "t1.tags.append(Tag(\"v1\"))\n"
          + "print(f\"t1={t1.title} [{t1.priority.value}] tags={len(t1.tags)}\")\n"
          + "print(f\"t2={t2.title} [{t2.priority.value}] tags={len(t2.tags)}\")\n"
          + "try:\n"
          + "    t1.tags[0].name = \"v2\"\n"
          + "except FrozenInstanceError:\n"
          + "    print(\"TAG_FROZEN\")",
        output: "t1=Write docs [high] tags=1\nt2=Fix bug [low] tags=0\nTAG_FROZEN",
        explain: "Task 用 @dataclass 自动生成了 __init__、__repr__、__eq__，并用 field(default_factory=list) 保证 t1.tags 和 t2.tags 完全独立（给 t1 添加标签后 t2 仍是 0 个）。\n"
          + "Tag 使用 @dataclass(frozen=True) 设为不可变值对象，修改 t1.tags[0].name 立刻触发 FrozenInstanceError；Priority(Enum) 则用强语义成员替代了容易拼错的裸字符串。"
      },
      pitfalls: [
        "在 `@dataclass` 里直接写 `items: list = []`：会立刻触发 `ValueError: mutable default <class 'list'> for field items is not allowed`，必须改用 `field(default_factory=list)`。",
        "在 `@dataclass` 里定义字段时忘记写类型注解（写成 `x = 0` 而不是 `x: int = 0`）：`@dataclass` 只识别带类型注解的字段，不写注解会被当成普通类属性，不会进入自动生成的 `__init__`！",
        "拿普通 `Enum` 成员直接与字符串比相等（如 `OrderStatus.PAID == \"paid\"`）：结果为 `False`！应该比 `status is OrderStatus.PAID` 或比较 `status.value`（除非使用 Python 3.11+ 的 `StrEnum`）。",
        "尝试修改 `frozen=True` 的 dataclass 实例属性：会抛出 `FrozenInstanceError`（如果确实需要生成修改了一个字段的副本，用 `dataclasses.replace(obj, field=new_val)`）。",
        "把有默认值的字段写在无默认值字段前面：和普通函数形参规则一样，会报 `TypeError: non-default argument follows default argument`。"
      ],
      takeaways: [
        "@dataclass 根据类型注解自动生成 __init__、__repr__、__eq__，大幅消除样板代码",
        "@dataclass(frozen=True) 创建不可变且可哈希的值对象，修改属性会抛出 FrozenInstanceError",
        "可变默认值（list/dict/set）必须通过 field(default_factory=...) 按实例独立构造",
        "__post_init__ 钩子适合在自动初始化之后做字段校验或派生计算",
        "Enum 用有限、显式的具名成员替代魔法字符串，配合转移表构建稳健状态机"
      ],
      questions: [
        {
          q: "在 `@dataclass` 定义中，想给 `items: list[str]` 提供默认空列表，正确写法是？",
          options: [
            "items: list[str] = []",
            "items: list[str] = list()",
            "items: list[str] = field(default_factory=list)",
            "items = []"
          ],
          answer: 2,
          explain: "C 正确：field(default_factory=list) 会在每次创建新实例时调用 list() 生成一份全新的空列表。A 和 B 都会被 dataclass 直接拒绝并抛出 ValueError（防止所有实例共享同一个可变列表）；D 少了类型注解，根本不会被当成 dataclass 字段。"
        },
        {
          q: "给类加上 `@dataclass(frozen=True)` 会带来哪两项直接特性？",
          options: [
            "禁止继承且禁止定义方法",
            "实例属性变为不可变（修改抛 FrozenInstanceError），且自动可哈希（可作为 dict 键或放入 set）",
            "字段值会自动加密存储",
            "所有字段都必须提供默认值"
          ],
          answer: 1,
          explain: "B 正确：frozen=True 既冻结了实例的写操作，又让 Python 可以安全地基于全部字段生成 __hash__，非常适合值对象（Value Object）。A、C、D 均错误。"
        },
        {
          q: "已知 `class Status(Enum): PAID = \"paid\"`，表达式 `(Status.PAID == \"paid\", Status.PAID.value == \"paid\")` 的值是？",
          options: [
            "(True, True)",
            "(False, True)",
            "(True, False)",
            "(False, False)"
          ],
          answer: 1,
          explain: "B 正确：普通 Enum 成员是独立的枚举对象，不会自动等于底层字符串值，所以 Status.PAID == \"paid\" 为 False，而读取 .value 后 Status.PAID.value == \"paid\" 为 True。判断枚举成员相等推荐直接写 status is Status.PAID。A、C、D 均错误。"
        }
      ],
      passRatio: 0.8,
      mission: "综合运用 `Enum`、`@dataclass(frozen=True)` 和 `field(default_factory=list)` 实现一个订单状态机：\n"
        + "1) 定义枚举 `OrderStatus(Enum)`，包含四个成员：`PENDING = \"pending\"`、`PAID = \"paid\"`、`SHIPPED = \"shipped\"`、`CANCELLED = \"cancelled\"`；\n"
        + "2) 定义不可变值对象 `@dataclass(frozen=True) class LineItem`，字段为 `sku: str`、`qty: int`、`unit_price: float`，并提供只读 `@property def subtotal(self) -> float` 返回 `self.qty * self.unit_price`；\n"
        + "3) 定义 `@dataclass class Order`，字段为 `order_id: str`、`status: OrderStatus = OrderStatus.PENDING`、`items: list[LineItem] = field(default_factory=list)`，包含三个方法：\n"
        + "   - `add_item(self, item: LineItem)`：添加到 `self.items`；\n"
        + "   - `total(self) -> float`：返回所有 `item.subtotal` 之和；\n"
        + "   - `transition(self, target: OrderStatus)`：只允许 `PENDING -> {PAID, CANCELLED}`、`PAID -> {SHIPPED, CANCELLED}`，其他流转一律 `raise ValueError(f\"cannot move {self.status.value} -> {target.value}\")`，合法则更新 `self.status = target`；\n"
        + "4) 执行以下测试并打印四行：\n"
        + "   - 创建 `o1 = Order(\"ORD-01\")` 与 `o2 = Order(\"ORD-02\")`，只向 `o1` 添加 `LineItem(\"BOOK\", 2, 45.0)` 与 `LineItem(\"PEN\", 3, 5.0)`；\n"
        + "   - 让 `o1` 依次流转到 `PAID`、`SHIPPED`，再尝试流转到 `CANCELLED` 捕获 `ValueError as e` 记下 `err_msg = str(e)`；\n"
        + "   - 尝试修改 `o1.items[0].qty = 99`，捕获 `FrozenInstanceError` 确认不可变；\n"
        + "   - 打印：`o1={o1.order_id} status={o1.status.value} total={o1.total():.2f} items={len(o1.items)}`、`o2_items={len(o2.items)}`、`TRANS_ERR: {err_msg}`、`FROZEN_OK`。",
      starter: "from dataclasses import dataclass, field, FrozenInstanceError\n"
        + "from enum import Enum\n\n"
        + "# 1) 定义 OrderStatus(Enum)\n"
        + "# 2) 定义 @dataclass(frozen=True) class LineItem 及 subtotal 属性\n"
        + "# 3) 定义 @dataclass class Order 及 add_item / total / transition 方法\n\n"
        + "# 4) 创建 o1、o2，验证状态流转、独立列表与不可变 LineItem，打印四行结果\n",
      hint: "可以在 Order 或模块顶层定义一个状态转移字典 `ALLOWED = {OrderStatus.PENDING: {OrderStatus.PAID, OrderStatus.CANCELLED}, OrderStatus.PAID: {OrderStatus.SHIPPED, OrderStatus.CANCELLED}}`，查 `target not in ALLOWED.get(self.status, set())` 即可优雅校验！",
      check: {
        imports: ["dataclasses", "enum"],
        require: {
          class: ["OrderStatus", "LineItem", "Order"],
          inheritance: ["OrderStatus", "Enum"],
          decorator: ["dataclass", "property"],
          methods: ["add_item", "total", "transition"],
          raise: true,
          try: true,
          except: true,
          fstring: true
        },
        calls: [["field", "default_factory"]],
        patterns: [
          ["frozen\\s*=\\s*True", "LineItem 需要使用 @dataclass(frozen=True) 设为不可变值对象。"]
        ],
        minLines: 30,
        message: "需要定义 OrderStatus(Enum)、@dataclass(frozen=True) LineItem 和使用 field(default_factory=list) 的 Order 状态机。",
        ok: "现代 Python 数据建模（dataclass + frozen + default_factory + Enum 状态机）全通关！"
      },
      expectedOutput: "o1=ORD-01 status=shipped total=105.00 items=2\no2_items=0\nTRANS_ERR: cannot move shipped -> cancelled\nFROZEN_OK",
      solution: "from dataclasses import dataclass, field, FrozenInstanceError\n"
        + "from enum import Enum\n\n"
        + "class OrderStatus(Enum):\n"
        + "    PENDING = \"pending\"\n"
        + "    PAID = \"paid\"\n"
        + "    SHIPPED = \"shipped\"\n"
        + "    CANCELLED = \"cancelled\"\n\n"
        + "ALLOWED_TRANSITIONS = {\n"
        + "    OrderStatus.PENDING: {OrderStatus.PAID, OrderStatus.CANCELLED},\n"
        + "    OrderStatus.PAID: {OrderStatus.SHIPPED, OrderStatus.CANCELLED},\n"
        + "}\n\n"
        + "@dataclass(frozen=True)\n"
        + "class LineItem:\n"
        + "    sku: str\n"
        + "    qty: int\n"
        + "    unit_price: float\n\n"
        + "    @property\n"
        + "    def subtotal(self) -> float:\n"
        + "        return self.qty * self.unit_price\n\n"
        + "@dataclass\n"
        + "class Order:\n"
        + "    order_id: str\n"
        + "    status: OrderStatus = OrderStatus.PENDING\n"
        + "    items: list[LineItem] = field(default_factory=list)\n\n"
        + "    def add_item(self, item: LineItem) -> None:\n"
        + "        self.items.append(item)\n\n"
        + "    def total(self) -> float:\n"
        + "        return sum(i.subtotal for i in self.items)\n\n"
        + "    def transition(self, target: OrderStatus) -> None:\n"
        + "        if target not in ALLOWED_TRANSITIONS.get(self.status, set()):\n"
        + "            raise ValueError(f\"cannot move {self.status.value} -> {target.value}\")\n"
        + "        self.status = target\n\n"
        + "o1 = Order(\"ORD-01\")\n"
        + "o2 = Order(\"ORD-02\")\n"
        + "o1.add_item(LineItem(\"BOOK\", 2, 45.0))\n"
        + "o1.add_item(LineItem(\"PEN\", 3, 5.0))\n"
        + "o1.transition(OrderStatus.PAID)\n"
        + "o1.transition(OrderStatus.SHIPPED)\n\n"
        + "err_msg = \"\"\n"
        + "try:\n"
        + "    o1.transition(OrderStatus.CANCELLED)\n"
        + "except ValueError as e:\n"
        + "    err_msg = str(e)\n\n"
        + "frozen_ok = False\n"
        + "try:\n"
        + "    o1.items[0].qty = 99\n"
        + "except FrozenInstanceError:\n"
        + "    frozen_ok = True\n\n"
        + "print(f\"o1={o1.order_id} status={o1.status.value} total={o1.total():.2f} items={len(o1.items)}\")\n"
        + "print(f\"o2_items={len(o2.items)}\")\n"
        + "print(f\"TRANS_ERR: {err_msg}\")\n"
        + "if frozen_ok:\n"
        + "    print(\"FROZEN_OK\")",
      mastery: [
        "能灵活运用 @dataclass、frozen=True 与 field(default_factory=...) 定义干净的数据模型",
        "能用 Enum 与转移表实现无魔法字符串的健壮状态机",
        "清楚 dataclass 字段注解规则与普通 Enum 的相等比较语义"
      ]
    },
    {
      id: 47,
      title: "模块 5 实战：银行账户与交易流水系统",
      minutes: 22,
      gist: "把封装、@property、继承与 super()、魔术方法、@dataclass(frozen=True) 与自定义异常融会贯通，构建完整的银行账户与审计流水系统。",
      lesson: "这一关我们把模块 4 和模块 5 的核心武器全部汇合，设计一套接近真实生产架构的**银行账户与交易流水系统**。先从工程视角拆解每一层的职责分工：\n"
        + "1. **领域异常层**：建立 `BankError(Exception)` 基类，衍生出 `InvalidAmountError`（非法金额）与 `InsufficientFundsError`（余额或透支额度不足），让每一类业务失败都有精确语义；\n"
        + "2. **不可变审计记录**：用 `@dataclass(frozen=True)` 定义 `Transaction(kind, amount, balance_after)`，每条交易一旦落账就不可篡改；\n"
        + "3. **严格封装与只读快照**：`BankAccount` 把余额和流水藏在 `self._balance` 和 `self._history` 里，通过 `@property` 只读暴露 `balance` 和 `history`——核心技巧在于 `history` 返回 ==tuple(self._history)==（而不是把内部 list 原样交出去），防止外部代码手滑调用 `.clear()` 抹掉审计日志！\n"
        + "4. **继承特化与多态**：`SavingsAccount(BankAccount)` 扩展利率并新增 `apply_interest()` 结息；`CheckingAccount(BankAccount)` 扩展透支额度 `overdraft_limit` 并重写 `withdraw()`；两者的 `__init__` 都通过 `super().__init__(...)` 复用基类校验与开户流水；\n"
        + "5. **魔术方法赋能**：实现 `__len__` 返回流水笔数、实现 `__str__` 格式化账户摘要（借助 `type(self).__name__`，子类不重写 `__str__` 也能自动打印出自己的精准类名！）。\n"
        + "注意：实现转账 `transfer(self, target, amount)` 时，!!必须先执行 self.withdraw(amount)，成功后再执行 target.deposit(amount)!! 这样一旦源账户余额不足抛异常，目标账户绝不会凭空多出一笔钱。",
      example: {
        code: "from dataclasses import dataclass\n\n"
          + "class LedgerError(Exception):\n"
          + "    pass\n\n"
          + "@dataclass(frozen=True)\n"
          + "class Entry:\n"
          + "    kind: str\n"
          + "    amount: float\n\n"
          + "class MiniAccount:\n"
          + "    def __init__(self, owner, balance=0.0):\n"
          + "        self.owner = owner\n"
          + "        self._balance = round(float(balance), 2)\n"
          + "        self._log = []\n\n"
          + "    @property\n"
          + "    def balance(self):\n"
          + "        return self._balance\n\n"
          + "    @property\n"
          + "    def log(self):\n"
          + "        return tuple(self._log)\n\n"
          + "    def deposit(self, amount):\n"
          + "        if amount <= 0:\n"
          + "            raise LedgerError(\"amount must be positive\")\n"
          + "        self._balance = round(self._balance + amount, 2)\n"
          + "        self._log.append(Entry(\"IN\", round(float(amount), 2)))\n\n"
          + "    def __len__(self):\n"
          + "        return len(self._log)\n\n"
          + "    def __str__(self):\n"
          + "        return f\"{type(self).__name__}({self.owner}: {self._balance:.2f}, entries={len(self)})\"\n\n"
          + "acc = MiniAccount(\"Neo\", 50.0)\n"
          + "acc.deposit(25.5)\n"
          + "print(acc)\n"
          + "print(acc.log)",
        output: "MiniAccount(Neo: 75.50, entries=1)\n(Entry(kind='IN', amount=25.5),)",
        explain: "这个精简版 MiniAccount 浓缩了实战系统的骨架：不可变 Entry 作为流水项，_balance 与 _log 通过只读 @property 保护（log 返回 tuple 快照），__len__ 与 __str__ 让账户可直接用于 len() 与 print()。"
      },
      pitfalls: [
        "在 `@property def history` 里直接 `return self._history`：外部调用 `acc.history.clear()` 会直接清空账户内部真实流水，必须返回 `tuple(self._history)` 或副本。",
        "在 `transfer(self, target, amount)` 里先写 `target.deposit(amount)` 再写 `self.withdraw(amount)`：当源账户余额不足抛出异常时，目标账户已经收到了凭空多出来的钱！",
        "在 `BankAccount.__str__` 里把类名写死成 `\"BankAccount(...)\"`：改用 `type(self).__name__` 才能让 `SavingsAccount` 和 `CheckingAccount` 自动显示各自真实类名。",
        "忘记在金额加减后用 `round(..., 2)` 处理浮点尾数（或者在真实金融系统应使用 `decimal.Decimal`）：直接用原生 float 反复加减很快会冒出 `0.30000000000000004`。",
        "在子类 `CheckingAccount.withdraw` 里忘了校验 `amount <= 0`：攻击者传入 `withdraw(-1000)` 就能把取款变成免费加钱！"
      ],
      takeaways: [
        "分层自定义异常让业务边界清晰可捕获，不可变 @dataclass(frozen=True) 守住审计流水不可篡改",
        "只读 @property 返回 tuple 快照能彻底防止外部绕过方法篡改内部列表",
        "transfer 坚持「先扣款再入账」，确保异常发生时不破坏资金守恒",
        "在基类 __str__ 中使用 type(self).__name__ 让子类自动继承准确的类名展示",
        "子类重写敏感操作（如 withdraw）必须完整保留全部输入合法性校验"
      ],
      questions: [
        {
          q: "为什么 `BankAccount.history` 这个只读 `@property` 应该返回 `tuple(self._history)` 而不是直接返回 `self._history`？",
          options: [
            "因为 @property 不能返回 list 类型",
            "如果直接返回内部 list 引用，外部代码虽不能写 acc.history = []，却能调用 acc.history.clear() 或 append() 偷偷篡改账本",
            "因为 tuple 不能被 for 循环遍历",
            "因为 list 无法存放 dataclass 对象"
          ],
          answer: 1,
          explain: "B 正确：只读 @property 只拦住了「重新赋值属性名」，但如果返回的是可变列表的直接引用，调用方依然能原地增删元素，破坏封装！返回不可变的 tuple 快照才能彻底守住只读承诺。A、C、D 均错误。"
        },
        {
          q: "在 `transfer(self, target, amount)` 中，为什么必须先调用 `self.withdraw(amount)`，再调用 `target.deposit(amount)`？",
          options: [
            "因为 Python 规定方法里必须先调用 self 的方法再调用其他对象的方法",
            "如果先 deposit 再 withdraw，一旦 self 余额不足抛出 InsufficientFundsError，target 账户的钱已经多出来且没回滚，破坏资金守恒",
            "因为先 deposit 会导致死锁",
            "两种顺序在所有情况下结果完全相同"
          ],
          answer: 1,
          explain: "B 正确：先扣款校验金额与余额/透支上限，一旦失败立刻抛异常中止，不会影响 target 账户；先入账再扣款会在扣款失败时凭空多出资金。A、C、D 均错误。"
        },
        {
          q: "在基类 `BankAccount.__str__` 里使用 `type(self).__name__` 而不是写死 `\"BankAccount\"`，带来的好处是？",
          options: [
            "运行速度提升 10 倍",
            "SavingsAccount 和 CheckingAccount 无需重复重写 __str__，打印时也能自动显示各自的子类名称",
            "可以绕过 @property 检查",
            "可以让对象变成不可变对象"
          ],
          answer: 1,
          explain: "B 正确：`type(self).__name__` 在运行期动态获取当前实例的真实类名，子类直接继承基类的 `__str__` 就能正确展示 `SavingsAccount(...)` 与 `CheckingAccount(...)`，消除重复代码。A、C、D 均错误。"
        }
      ],
      passRatio: 0.8,
      mission: "综合运用本模块全部核心技术，构建完整的银行账户与交易流水系统：\n"
        + "1) 自定义异常：`BankError(Exception)`、`InvalidAmountError(BankError)`、`InsufficientFundsError(BankError)`；\n"
        + "2) 不可变流水：`@dataclass(frozen=True) class Transaction`，字段 `kind: str`、`amount: float`、`balance_after: float`；\n"
        + "3) 基类 `BankAccount`：\n"
        + "   - `__init__(self, owner, initial_balance=0.0)`：若 `initial_balance < 0` 抛 `InvalidAmountError(\"initial balance cannot be negative\")`；初始化 `self.owner`、`self._balance = round(float(initial_balance), 2)`、`self._history = []`，若 `initial_balance > 0` 记录 `Transaction(\"OPEN\", self._balance, self._balance)`；\n"
        + "   - 只读 `@property`：`balance` 返回 `self._balance`，`history` 返回 `tuple(self._history)`；\n"
        + "   - `deposit(self, amount)`：金额 `<= 0` 抛 `InvalidAmountError(\"amount must be positive\")`，入账（保留两位小数）并追加 `Transaction(\"DEPOSIT\", round(float(amount), 2), self._balance)`，返回新余额；\n"
        + "   - `withdraw(self, amount)`：金额 `<= 0` 抛 `InvalidAmountError(\"amount must be positive\")`，金额 `> self._balance` 抛 `InsufficientFundsError(\"insufficient funds\")`，扣款并追加 `Transaction(\"WITHDRAW\", round(float(amount), 2), self._balance)`，返回新余额；\n"
        + "   - `transfer(self, target, amount)`：先 `self.withdraw(amount)` 再 `target.deposit(amount)`；\n"
        + "   - `__len__(self)` 返回 `len(self._history)`；`__str__(self)` 返回 `f\"{type(self).__name__}({self.owner}: {self._balance:.2f}, tx={len(self)})\"`；\n"
        + "4) 子类 `SavingsAccount(BankAccount)`：`__init__(self, owner, initial_balance=0.0, rate=0.02)` 调用 `super().__init__(owner, initial_balance)` 并保存 `self.rate = rate`；方法 `apply_interest(self)` 计算 `interest = round(self._balance * self.rate, 2)`，大于 0 时累加余额并记录 `Transaction(\"INTEREST\", interest, self._balance)`，返回 `interest`；\n"
        + "5) 子类 `CheckingAccount(BankAccount)`：`__init__(self, owner, initial_balance=0.0, overdraft_limit=200.0)` 调用 `super().__init__(owner, initial_balance)` 并保存 `self.overdraft_limit = overdraft_limit`；重写 `withdraw(self, amount)` 允许透支到 `-self.overdraft_limit`（即 `amount > self._balance + self.overdraft_limit` 时抛 `InsufficientFundsError(\"overdraft limit exceeded\")`，且同样拦截 `amount <= 0`）；\n"
        + "6) 执行业务场景并打印结果：\n"
        + "   - `sav = SavingsAccount(\"Alice\", 1000.0, rate=0.05)`，`chk = CheckingAccount(\"Bob\", 100.0, overdraft_limit=200.0)`；\n"
        + "   - `sav.apply_interest()` -> `sav.transfer(chk, 250.0)` -> `chk.withdraw(500.0)`；\n"
        + "   - 尝试 `chk.withdraw(100.0)` 捕获 `InsufficientFundsError as e` 并打印 `BLOCKED: {e}`；\n"
        + "   - 依次打印 `sav`、`chk`，最后遍历 `sav.history` 打印 `SAV_TX: {t.kind} {t.amount:.2f} -> {t.balance_after:.2f}`。",
      starter: "from dataclasses import dataclass\n\n"
        + "# 1) 定义 BankError、InvalidAmountError、InsufficientFundsError\n"
        + "# 2) 定义 @dataclass(frozen=True) class Transaction\n"
        + "# 3) 定义 BankAccount（含 @property balance/history、deposit/withdraw/transfer、__len__/__str__）\n"
        + "# 4) 定义 SavingsAccount(BankAccount) 与 CheckingAccount(BankAccount)\n"
        + "# 5) 运行演示场景并打印指定输出\n",
      hint: "把金额加减统一写成 `round(self._balance + amount, 2)` 和 `round(self._balance - amount, 2)` 防止浮点精度毛刺；`CheckingAccount.withdraw` 记得同样先检查 `if amount <= 0:` 再检查 `if amount > self._balance + self.overdraft_limit:`。",
      check: {
        imports: ["dataclasses"],
        require: {
          class: ["BankError", "InvalidAmountError", "InsufficientFundsError", "Transaction", "BankAccount", "SavingsAccount", "CheckingAccount"],
          inheritance: ["SavingsAccount", "BankAccount"],
          decorator: ["dataclass", "property"],
          methods: ["__init__", "deposit", "withdraw", "transfer", "__len__", "__str__", "apply_interest"],
          raise: true,
          try: true,
          except: true,
          fstring: true
        },
        calls: ["super", "len"],
        patterns: [
          ["class\\s+CheckingAccount\\s*\\(\\s*BankAccount\\s*\\)", "CheckingAccount 需要继承自 BankAccount。"],
          ["frozen\\s*=\\s*True", "Transaction 审计流水请使用 @dataclass(frozen=True) 保持不可变。"]
        ],
        minLines: 45,
        message: "需要完整实现异常体系、不可变 Transaction、BankAccount 及 SavingsAccount/CheckingAccount 子类，并运行完整交易场景。",
        ok: "模块 5 面向对象综合实战架构清晰、封装严谨、测试通过，恭喜通关！"
      },
      expectedOutput: "BLOCKED: overdraft limit exceeded\nSavingsAccount(Alice: 800.00, tx=3)\nCheckingAccount(Bob: -150.00, tx=3)\nSAV_TX: OPEN 1000.00 -> 1000.00\nSAV_TX: INTEREST 50.00 -> 1050.00\nSAV_TX: WITHDRAW 250.00 -> 800.00",
      solution: "from dataclasses import dataclass\n\n"
        + "class BankError(Exception):\n"
        + "    pass\n\n"
        + "class InvalidAmountError(BankError):\n"
        + "    pass\n\n"
        + "class InsufficientFundsError(BankError):\n"
        + "    pass\n\n"
        + "@dataclass(frozen=True)\n"
        + "class Transaction:\n"
        + "    kind: str\n"
        + "    amount: float\n"
        + "    balance_after: float\n\n"
        + "class BankAccount:\n"
        + "    def __init__(self, owner, initial_balance=0.0):\n"
        + "        if initial_balance < 0:\n"
        + "            raise InvalidAmountError(\"initial balance cannot be negative\")\n"
        + "        self.owner = owner\n"
        + "        self._balance = round(float(initial_balance), 2)\n"
        + "        self._history = []\n"
        + "        if self._balance > 0:\n"
        + "            self._history.append(Transaction(\"OPEN\", self._balance, self._balance))\n\n"
        + "    @property\n"
        + "    def balance(self):\n"
        + "        return self._balance\n\n"
        + "    @property\n"
        + "    def history(self):\n"
        + "        return tuple(self._history)\n\n"
        + "    def deposit(self, amount):\n"
        + "        if amount <= 0:\n"
        + "            raise InvalidAmountError(\"amount must be positive\")\n"
        + "        amt = round(float(amount), 2)\n"
        + "        self._balance = round(self._balance + amt, 2)\n"
        + "        self._history.append(Transaction(\"DEPOSIT\", amt, self._balance))\n"
        + "        return self._balance\n\n"
        + "    def withdraw(self, amount):\n"
        + "        if amount <= 0:\n"
        + "            raise InvalidAmountError(\"amount must be positive\")\n"
        + "        amt = round(float(amount), 2)\n"
        + "        if amt > self._balance:\n"
        + "            raise InsufficientFundsError(\"insufficient funds\")\n"
        + "        self._balance = round(self._balance - amt, 2)\n"
        + "        self._history.append(Transaction(\"WITHDRAW\", amt, self._balance))\n"
        + "        return self._balance\n\n"
        + "    def transfer(self, target, amount):\n"
        + "        self.withdraw(amount)\n"
        + "        target.deposit(amount)\n\n"
        + "    def __len__(self):\n"
        + "        return len(self._history)\n\n"
        + "    def __str__(self):\n"
        + "        return f\"{type(self).__name__}({self.owner}: {self._balance:.2f}, tx={len(self)})\"\n\n"
        + "class SavingsAccount(BankAccount):\n"
        + "    def __init__(self, owner, initial_balance=0.0, rate=0.02):\n"
        + "        super().__init__(owner, initial_balance)\n"
        + "        self.rate = rate\n\n"
        + "    def apply_interest(self):\n"
        + "        interest = round(self._balance * self.rate, 2)\n"
        + "        if interest > 0:\n"
        + "            self._balance = round(self._balance + interest, 2)\n"
        + "            self._history.append(Transaction(\"INTEREST\", interest, self._balance))\n"
        + "        return interest\n\n"
        + "class CheckingAccount(BankAccount):\n"
        + "    def __init__(self, owner, initial_balance=0.0, overdraft_limit=200.0):\n"
        + "        super().__init__(owner, initial_balance)\n"
        + "        self.overdraft_limit = overdraft_limit\n\n"
        + "    def withdraw(self, amount):\n"
        + "        if amount <= 0:\n"
        + "            raise InvalidAmountError(\"amount must be positive\")\n"
        + "        amt = round(float(amount), 2)\n"
        + "        if amt > self._balance + self.overdraft_limit:\n"
        + "            raise InsufficientFundsError(\"overdraft limit exceeded\")\n"
        + "        self._balance = round(self._balance - amt, 2)\n"
        + "        self._history.append(Transaction(\"WITHDRAW\", amt, self._balance))\n"
        + "        return self._balance\n\n"
        + "sav = SavingsAccount(\"Alice\", 1000.0, rate=0.05)\n"
        + "chk = CheckingAccount(\"Bob\", 100.0, overdraft_limit=200.0)\n"
        + "sav.apply_interest()\n"
        + "sav.transfer(chk, 250.0)\n"
        + "chk.withdraw(500.0)\n"
        + "try:\n"
        + "    chk.withdraw(100.0)\n"
        + "except InsufficientFundsError as e:\n"
        + "    print(f\"BLOCKED: {e}\")\n"
        + "print(sav)\n"
        + "print(chk)\n"
        + "for t in sav.history:\n"
        + "    print(f\"SAV_TX: {t.kind} {t.amount:.2f} -> {t.balance_after:.2f}\")",
      mastery: [
        "能综合运用封装、@property、继承与 super()、魔术方法、dataclass 与自定义异常设计真实领域模型",
        "能通过只读快照、不可变值对象与操作顺序保障系统不变式与资金守恒",
        "能写出结构清晰、易于扩展且具备完善边界防护的面向对象 Python 代码"
      ]
    }
  ]
});
