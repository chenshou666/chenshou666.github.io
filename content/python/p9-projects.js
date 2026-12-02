/* ============================================================================
 * 学习工具 · Python 课程 · 模块 9 · 综合实战项目
 * 关卡 id：70–75（课程收官模块，6 个循序渐进的完整 Python 工程项目）
 * 每关示例代码与标准答案均在 Python 3.10+ 标准库环境下真实运行验证，输出 100% 确定。
 * ==========================================================================*/
window.PYTHON_MODULES = window.PYTHON_MODULES || [];
window.PYTHON_MODULES.push({
  id: "p9",
  name: "模块 9 · 综合实战项目",
  levels: [
    {
      id: 70,
      title: "综合项目 1：命令行待办事项管理器",
      minutes: 25,
      gist: "用 @dataclass 建模待办实体、用 json 持久化到临时目录，实现完整的增删改查、状态筛选、重载校验与汇总统计。",
      lesson: "进入综合项目模块的第一关，我们用你前面学过的 @dataclass、pathlib、json 与上下文管理器，搭一个真正能落盘保存的「命令行待办事项管理器」。即使程序小，也要从第一天就养成清晰的==三层结构==：**数据模型层**负责定义一条记录长什么样，**持久化层**负责读写 JSON 文件，**业务管理层**负责自增编号与增删改查。\n"
        + "为什么用 @dataclass 替代裸字典？裸字典每次写 item[\"priorty\"] 拼错一个字母都得等到运行时才炸；而 @dataclass class TodoItem 字段明确、自动生成 __init__ / __repr__ / __eq__，默认值一目了然。序列化时一行 dataclasses.asdict(item) 就能变成 JSON 友好的字典，反序列化时 TodoItem(**row) 一行就能还原成强语义对象。\n"
        + "持久化最关键的一环是「重新加载验证」：只把列表留在内存里看似能增删，但进程一退出就灰飞烟灭。写入文件后，用**同一个路径重新构造一个全新的管理器对象**，如果读回来的记录与修改后完全一致，才证明序列化与反序列化真正闭环。\n"
        + "使用 tempfile.TemporaryDirectory() 配合 with 语句可以在系统临时区创建隔离文件夹，退出代码块自动清理，既验证了真实文件读写，又不会在你电脑里留下垃圾测试文件。\n"
        + "注意：自增 ID 不要用 len(self.items) + 1！假如原有 1、2、3 三条，删除第 2 条后列表长度变成 2，再用 len + 1 就会造出重复的 ID=3。正确做法是 max((x.id for x in self.items), default=0) + 1。",
      example: {
        code: "import json\n"
          + "import tempfile\n"
          + "from dataclasses import asdict, dataclass\n"
          + "from pathlib import Path\n\n\n"
          + "@dataclass\n"
          + "class Bookmark:\n"
          + "    id: int\n"
          + "    title: str\n"
          + "    tag: str = \"general\"\n\n\n"
          + "class BookmarkStore:\n"
          + "    def __init__(self, path: Path):\n"
          + "        self.path = Path(path)\n"
          + "        self.items: list[Bookmark] = []\n"
          + "        self.load()\n\n"
          + "    def load(self):\n"
          + "        if not self.path.exists():\n"
          + "            self.items = []\n"
          + "            return\n"
          + "        raw = json.loads(self.path.read_text(encoding=\"utf-8\"))\n"
          + "        self.items = [Bookmark(**row) for row in raw]\n\n"
          + "    def save(self):\n"
          + "        payload = [asdict(item) for item in self.items]\n"
          + "        self.path.write_text(\n"
          + "            json.dumps(payload, ensure_ascii=False, indent=2), encoding=\"utf-8\"\n"
          + "        )\n\n"
          + "    def add(self, title: str, tag: str = \"general\") -> Bookmark:\n"
          + "        next_id = max((x.id for x in self.items), default=0) + 1\n"
          + "        bm = Bookmark(id=next_id, title=title, tag=tag)\n"
          + "        self.items.append(bm)\n"
          + "        self.save()\n"
          + "        return bm\n\n"
          + "    def remove(self, bm_id: int) -> bool:\n"
          + "        before = len(self.items)\n"
          + "        self.items = [x for x in self.items if x.id != bm_id]\n"
          + "        if len(self.items) == before:\n"
          + "            return False\n"
          + "        self.save()\n"
          + "        return True\n\n\n"
          + "with tempfile.TemporaryDirectory() as tmp:\n"
          + "    db = Path(tmp) / \"bookmarks.json\"\n"
          + "    store = BookmarkStore(db)\n"
          + "    store.add(\"Python Docs\", \"docs\")\n"
          + "    store.add(\"PEP 8\", \"style\")\n"
          + "    store.add(\"Pytest\", \"test\")\n"
          + "    store.remove(2)\n\n"
          + "    reloaded = BookmarkStore(db)\n"
          + "    print(f\"reloaded={len(reloaded.items)}\")\n"
          + "    for b in reloaded.items:\n"
          + "        print(f\"#{b.id} [{b.tag}] {b.title}\")",
        output: "reloaded=2\n#1 [docs] Python Docs\n#3 [test] Pytest",
        explain: "这个书签管理器演示了数据建模与 JSON 持久化的完整闭环：Bookmark 用 @dataclass 声明结构，BookmarkStore 在构造时自动 load()，每次增删后立刻 save()。\n"
          + "注意 add() 用 `max((x.id for x in self.items), default=0) + 1` 生成主键，删除 #2 后留下 #1 和 #3，再新建 reloaded = BookmarkStore(db) 从磁盘重新读入，确认持久化数据完整无损。"
      },
      pitfalls: [
        "用 `len(self.items) + 1` 计算新 ID：只要删除过中间记录就会产生重复 ID，应取当前最大 ID 加 1（空列表默认 0）。",
        "直接把 `@dataclass` 实例列表传给 `json.dumps(self.items)`：json 模块不认识自定义类，会抛 TypeError，必须先用 `[asdict(x) for x in self.items]` 转成字典列表。",
        "在 Windows 上读写 JSON 不指定 `encoding=\"utf-8\"`：系统默认可能是 GBK，遇到中文或特殊符号时容易乱码或报 UnicodeDecodeError。",
        "修改完内存里的 `item.done = True` 却忘了调用 `self.save()`：内存对象看似变了，重新加载文件后状态又回滚成未完成。",
        "把文件写死到当前工作目录的 `todos.json` 而不清理：重复跑脚本会读到上次残留的数据导致输出飘移，演示与测试请用 `tempfile.TemporaryDirectory()`。"
      ],
      takeaways: [
        "用 @dataclass 建模实体，结合 asdict() 与 Cls(**row) 实现简洁可靠的 JSON 双向转换",
        "自增主键应基于现有最大 ID 加 1（default=0），避免删除记录后发生 ID 碰撞",
        "文件读写统一使用 Path.read_text / write_text 并显式指定 encoding=\"utf-8\"",
        "用 tempfile.TemporaryDirectory() + 新实例重载可 100% 确定地验证持久化闭环"
      ],
      questions: [
        {
          q: "待办列表当前有 ID 为 1、2、3 的三条记录，删除 ID=2 后再新增一条记录。下面哪种自增 ID 写法不会产生重复 ID？",
          options: [
            "next_id = len(self.items) + 1",
            "next_id = max((x.id for x in self.items), default=0) + 1",
            "next_id = self.items[0].id + 1",
            "next_id = len(self.items)"
          ],
          answer: 1,
          explain: "删除 ID=2 后列表只剩 [1, 3]，长度是 2：`len + 1` 会生成已存在的 3，`items[0].id + 1` 会生成 2（复用旧编号），只有取最大 ID 加 1 才能稳定得到 4，因此 B 对。"
        },
        {
          q: "把 `@dataclass` 对象保存为 JSON 文件并重新还原为对象，最地道的一组标准库操作是？",
          options: [
            "str(item) 写入文件，再用 eval() 读回",
            "dataclasses.asdict(item) + json.dumps 写入，读回后用 TodoItem(**row) 还原",
            "直接 json.dumps(item) 写入，json.loads 直接得到 TodoItem",
            "用 pickle.dumps 写入再手动 split 还原"
          ],
          answer: 1,
          explain: "asdict() 把 dataclass 转为纯字典供 json.dumps 序列化，json.loads 得到字典后通过关键字解包 `TodoItem(**row)` 还原为强类型实例，既安全又清晰，所以 B 对。A 有安全风险，C 会报 TypeError，D 不适合文本配置。"
        },
        {
          q: "在本关的持久化验证中，为什么要在写入后用同一路径新建一个 `reloaded = TodoManager(db)`？",
          options: [
            "因为原来的 mgr 对象调用 save() 后会被 Python 自动销毁",
            "为了强制从磁盘 JSON 重新反序列化加载，真实检验数据是否完整持久化",
            "因为 TodoManager 只能读取不能查询",
            "因为 json.loads 必须在第二次运行程序时才会生效"
          ],
          answer: 1,
          explain: "如果只查原对象的内存列表，就算 `save()` 漏写了某个字段或根本没落盘也发现不了；用全新实例从文件重新 `load()` 才能真正验证端到端持久化，因此 B 正确。"
        }
      ],
      passRatio: 0.8,
      mission: "实现一个带 JSON 持久化能力的命令行待办事项管理器 TodoManager，并在临时目录完成增、改、删、重载、筛选与汇总闭环。\n"
        + "要求：\n"
        + "1) 定义 `@dataclass class TodoItem`：包含字段 `id: int`、`title: str`、`priority: str = \"normal\"`、`done: bool = False`。\n"
        + "2) 定义 `class TodoManager`：\n"
        + "   - `__init__(self, file_path)`：保存 `Path(file_path)`，初始化 `self.items = []` 并调用 `self.load()`；\n"
        + "   - `load(self)`：文件存在时按 UTF-8 读取并 `json.loads` 还原为 `TodoItem` 列表，否则置空；\n"
        + "   - `save(self)`：用 `asdict` + `json.dumps(..., ensure_ascii=False, indent=2)` 按 UTF-8 写入文件；\n"
        + "   - `add(self, title, priority=\"normal\")`：分配 `max_id + 1`，追加并保存，返回新建的 `TodoItem`；\n"
        + "   - `complete(self, item_id)`：把对应 ID 标记为 `done = True` 并保存，找到返回 True，否则 False；\n"
        + "   - `delete(self, item_id)`：删除对应 ID 并保存，删除成功返回 True，否则 False；\n"
        + "   - `list_items(self, only_pending=False)`：返回全部或仅 `not item.done` 的待办列表；\n"
        + "   - `summary(self)`：返回 `{\"total\": ..., \"done\": ..., \"pending\": ...}`。\n"
        + "3) 在 `with tempfile.TemporaryDirectory() as tmp:` 中：\n"
        + "   - 创建 `db = Path(tmp) / \"todos.json\"` 与 `mgr = TodoManager(db)`；\n"
        + "   - 依次添加：(\"Write unit tests\", \"high\")、(\"Review PR #42\", \"normal\")、(\"Clean temp logs\", \"low\")；\n"
        + "   - 调用 `mgr.complete(1)` 与 `mgr.delete(3)`；\n"
        + "   - 重新构造 `reloaded = TodoManager(db)`，逐条输出（完成标记为 x，未完成为空格），再输出未完成标题与汇总，严格匹配以下四行：\n"
        + "#1 [x] (high) Write unit tests\n"
        + "#2 [ ] (normal) Review PR #42\n"
        + "pending=Review PR #42\n"
        + "summary: total=2 done=1 pending=1",
      starter: "import json\n"
        + "import tempfile\n"
        + "from dataclasses import asdict, dataclass\n"
        + "from pathlib import Path\n\n\n"
        + "@dataclass\n"
        + "class TodoItem:\n"
        + "    # TODO: 声明 id, title, priority=\"normal\", done=False\n"
        + "    id: int\n"
        + "    title: str\n\n\n"
        + "class TodoManager:\n"
        + "    # TODO: 实现 __init__, load, save, add, complete, delete, list_items, summary\n"
        + "    pass\n\n\n"
        + "# TODO: 在 tempfile.TemporaryDirectory() 中执行增、完、删、重载并按格式打印四行\n",
      hint: "complete(item_id) 遍历 self.items，匹配到 id 后设 item.done = True、调用 self.save() 并返回 True；遍历结束没找到返回 False。summary() 可用 done = sum(1 for x in self.items if x.done)，pending = total - done。打印状态符时先算 mark = \"x\" if item.done else \" \"，再拼 f\"#{item.id} [{mark}] ({item.priority}) {item.title}\"。",
      check: {
        imports: ["dataclasses", "json", "pathlib", "tempfile"],
        calls: ["asdict", "dumps", "loads", "TemporaryDirectory"],
        require: {
          class: ["TodoItem", "TodoManager"],
          decorator: "dataclass",
          methods: ["load", "save", "add", "complete", "delete", "list_items", "summary"],
          with: true
        },
        minLines: 38,
        message: "需要用 @dataclass 定义 TodoItem，并在 TodoManager 中完整实现 load/save/add/complete/delete/list_items/summary，配合 json 与 tempfile.TemporaryDirectory 完成持久化重载。",
        ok: "待办事项管理器建模、JSON 持久化与增删改查汇总闭环完美通过！"
      },
      expectedOutput: "#1 [x] (high) Write unit tests\n"
        + "#2 [ ] (normal) Review PR #42\n"
        + "pending=Review PR #42\n"
        + "summary: total=2 done=1 pending=1",
      solution: "import json\n"
        + "import tempfile\n"
        + "from dataclasses import asdict, dataclass\n"
        + "from pathlib import Path\n\n\n"
        + "@dataclass\n"
        + "class TodoItem:\n"
        + "    id: int\n"
        + "    title: str\n"
        + "    priority: str = \"normal\"\n"
        + "    done: bool = False\n\n\n"
        + "class TodoManager:\n"
        + "    def __init__(self, file_path: Path):\n"
        + "        self.file_path = Path(file_path)\n"
        + "        self.items: list[TodoItem] = []\n"
        + "        self.load()\n\n"
        + "    def load(self):\n"
        + "        if not self.file_path.exists():\n"
        + "            self.items = []\n"
        + "            return\n"
        + "        raw = json.loads(self.file_path.read_text(encoding=\"utf-8\"))\n"
        + "        self.items = [TodoItem(**row) for row in raw]\n\n"
        + "    def save(self):\n"
        + "        payload = [asdict(item) for item in self.items]\n"
        + "        self.file_path.write_text(\n"
        + "            json.dumps(payload, ensure_ascii=False, indent=2), encoding=\"utf-8\"\n"
        + "        )\n\n"
        + "    def add(self, title: str, priority: str = \"normal\") -> TodoItem:\n"
        + "        next_id = max((x.id for x in self.items), default=0) + 1\n"
        + "        item = TodoItem(id=next_id, title=title, priority=priority)\n"
        + "        self.items.append(item)\n"
        + "        self.save()\n"
        + "        return item\n\n"
        + "    def complete(self, item_id: int) -> bool:\n"
        + "        for item in self.items:\n"
        + "            if item.id == item_id:\n"
        + "                item.done = True\n"
        + "                self.save()\n"
        + "                return True\n"
        + "        return False\n\n"
        + "    def delete(self, item_id: int) -> bool:\n"
        + "        before = len(self.items)\n"
        + "        self.items = [x for x in self.items if x.id != item_id]\n"
        + "        if len(self.items) == before:\n"
        + "            return False\n"
        + "        self.save()\n"
        + "        return True\n\n"
        + "    def list_items(self, only_pending: bool = False) -> list[TodoItem]:\n"
        + "        if only_pending:\n"
        + "            return [x for x in self.items if not x.done]\n"
        + "        return list(self.items)\n\n"
        + "    def summary(self) -> dict[str, int]:\n"
        + "        total = len(self.items)\n"
        + "        done = sum(1 for x in self.items if x.done)\n"
        + "        return {\"total\": total, \"done\": done, \"pending\": total - done}\n\n\n"
        + "with tempfile.TemporaryDirectory() as tmp:\n"
        + "    db = Path(tmp) / \"todos.json\"\n"
        + "    mgr = TodoManager(db)\n"
        + "    mgr.add(\"Write unit tests\", \"high\")\n"
        + "    mgr.add(\"Review PR #42\", \"normal\")\n"
        + "    mgr.add(\"Clean temp logs\", \"low\")\n"
        + "    mgr.complete(1)\n"
        + "    mgr.delete(3)\n\n"
        + "    reloaded = TodoManager(db)\n"
        + "    for item in reloaded.list_items():\n"
        + "        mark = \"x\" if item.done else \" \"\n"
        + "        print(f\"#{item.id} [{mark}] ({item.priority}) {item.title}\")\n"
        + "    pending_titles = \",\".join(x.title for x in reloaded.list_items(only_pending=True))\n"
        + "    print(f\"pending={pending_titles}\")\n"
        + "    stats = reloaded.summary()\n"
        + "    print(f\"summary: total={stats['total']} done={stats['done']} pending={stats['pending']}\")",
      mastery: [
        "能用 @dataclass 与分层管理类设计结构清晰的本地持久化小应用",
        "能借助 asdict / json / pathlib 正确实现对象与 JSON 文件的双向转换",
        "会在临时目录里用重新加载的新实例验证持久化闭环，不污染工作区"
      ]
    },
    {
      id: 71,
      title: "综合项目 2：CSV 销售数据分析与报表引擎",
      minutes: 25,
      gist: "用 csv.DictReader 解析表格流、用 defaultdict 做多维分组聚合，结合多键排序生成确定且规范的销售分析报表。",
      lesson: "日常工作中最常见的自动化需求之一，就是把业务系统导出的 CSV 原始账单清洗、汇总并生成一份领导一眼能看懂的报表。如果自己拿 line.split(\",\") 硬切，遇到带逗号的商品名或表头顺序变动立刻全盘崩溃；标准库 csv.DictReader 会自动用首行作字段名、正确处理引号转义，把每一行变成语义清晰的字典。\n"
        + "数据处理流水线通常拆成四步：**读取清洗 → 分组聚合 → 排名筛选 → 格式化报表**。把这四步拆成四个小函数后，同一份清洗后的数据既能按区域聚合，也能按商品排名，还能随时扩展按月份统计。\n"
        + "注意：csv 模块读出来的**所有字段值默认都是字符串 str**！哪怕原文件写着 2,320.0，row[\"qty\"] 也是 \"2\" 而不是整数 2。进入计算前必须显式做 int(...) / float(...) 转换，否则 \"2\" * 3 会变成 \"222\"，\"9\" > \"10\" 会按字符比较得出错误结论。\n"
        + "分组聚合时，collections.defaultdict 是极佳搭档：比如 defaultdict(float) 累加商品销售额，或 defaultdict(lambda: {\"orders\": 0, \"units\": 0, \"revenue\": 0.0}) 同时聚合订单数、件数和营收，省去满屏重复的 if key not in table: 判断。\n"
        + "核心：排名排序务必提供「并列破冰键」（Tie-breaker），写成 sorted(items, key=lambda kv: (-kv[1], kv[0]))——先按营收从高到低排，营收相同时按名称字母升序排，这样报表顺序在任何输入排列下都 100% 稳定可预测。",
      example: {
        code: "import csv\n"
          + "import io\n"
          + "from collections import defaultdict\n\n"
          + "RAW_CSV = (\n"
          + "    \"course,student,fee\\n\"\n"
          + "    \"Python,Alice,199.0\\n\"\n"
          + "    \"C,Bob,149.0\\n\"\n"
          + "    \"Python,Carol,199.0\\n\"\n"
          + "    \"Python,Dave,199.0\\n\"\n"
          + ")\n\n"
          + "summary = defaultdict(lambda: {\"students\": 0, \"revenue\": 0.0})\n"
          + "reader = csv.DictReader(io.StringIO(RAW_CSV))\n"
          + "for row in reader:\n"
          + "    course = row[\"course\"].strip()\n"
          + "    fee = float(row[\"fee\"])\n"
          + "    summary[course][\"students\"] += 1\n"
          + "    summary[course][\"revenue\"] += fee\n\n"
          + "ranked = sorted(summary.items(), key=lambda kv: (-kv[1][\"revenue\"], kv[0]))\n"
          + "for course, stats in ranked:\n"
          + "    print(f\"{course}: students={stats['students']} revenue={stats['revenue']:.2f}\")",
        output: "Python: students=3 revenue=597.00\nC: students=1 revenue=149.00",
        explain: "io.StringIO(RAW_CSV) 把内存中的 CSV 字符串伪装成文件对象交给 csv.DictReader，无需创建临时文件就能完整走通表格读取流程。\n"
          + "defaultdict 用 lambda 工厂为每个新出现的课程自动初始化独立统计字典；最后用 `(-kv[1][\"revenue\"], kv[0])` 实现营收降序、同名按字母升序的稳定排名，并用 `:.2f` 固定两位小数输出。"
      },
      pitfalls: [
        "忘了把 CSV 里的数字字符串转成 int / float：直接拿 `row[\"qty\"]` 和 `row[\"unit_price\"]` 相乘会报 TypeError，相加则会变成字符串拼接。",
        "用 `defaultdict({\"orders\": 0})` 传字典实例而不是工厂函数：defaultdict 第一个参数必须是可调用对象（如 `float` 或 `lambda: {...}`），直接传字典会立刻抛 TypeError。",
        "用同一个共享字典作为默认值（如 `d = {\"n\": 0}; defaultdict(lambda: d)`）：所有分组键都会指向同一个字典，最后全混成一团！每次工厂调用必须创建全新字典。",
        "只按数值降序排序却不加次级名称键：当两个区域或商品营收恰好相等时，输出顺序可能随原始数据行序变化，加上 `( -revenue, name )` 才能确保确定性。",
        "直接用 `line.split(\",\")` 解析 CSV：一旦某个字段里带有英文逗号（例如 `\"Keyboard, Mechanical\"`），整行字段就会全部错位，应始终使用标准库 `csv`。"
      ],
      takeaways: [
        "csv.DictReader 按表头自动映射每行数据，配合 io.StringIO 可无缝测试内存 CSV",
        "CSV 所有列读出默认都是 str，清洗阶段必须立刻做类型转换与空白清理",
        "collections.defaultdict 配合工厂函数可优雅实现多指标分组聚合",
        "排名排序使用 (-metric, name) 多键元组，确保数值降序且并列顺序确定"
      ],
      questions: [
        {
          q: "通过 `csv.DictReader` 读取一行 `East,Monitor,2,320.0` 后，`row[\"qty\"]` 的类型是什么？",
          options: [
            "int，DictReader 会自动推断整数",
            "float，所有数字列都默认转为浮点",
            "str，csv 模块读出的所有字段默认都是字符串",
            "tuple，因为包含多个数字"
          ],
          answer: 2,
          explain: "Python 标准库 csv 不做自动类型猜测，所有单元格都以 str 形式返回，需要调用方按业务规则显式转换为 int、float 或 Decimal，因此 C 对。"
        },
        {
          q: "下面哪种 `defaultdict` 写法能正确为每个未知分组键自动生成独立的统计字典？",
          options: [
            "defaultdict({\"orders\": 0, \"revenue\": 0.0})",
            "defaultdict(lambda: {\"orders\": 0, \"revenue\": 0.0})",
            "base = {\"orders\": 0, \"revenue\": 0.0}; defaultdict(lambda: base)",
            "defaultdict(dict(\"orders\"=0))"
          ],
          answer: 1,
          explain: "B 传入了无参工厂函数，每次访问新键时都会构造一个全新 dict，互不共享；A 错：传了非可调用对象会抛 TypeError；C 错：所有键共享同一个 base 字典导致串数据；D 语法错误。"
        },
        {
          q: "在 `sorted(stats.items(), key=lambda kv: (-kv[1][\"revenue\"], kv[0]))` 中，键函数返回二元组的作用是？",
          options: [
            "按营收升序排列，营收相同按名称降序排列",
            "按营收降序排列，若营收相等则按名称字典序升序排列",
            "随机打乱营收相同的记录",
            "只保留营收为负数的记录"
          ],
          answer: 1,
          explain: "对数值取负号 `-kv[1][\"revenue\"]` 会让较大的营收排在前面（降序），元组的第二个元素 `kv[0]` 在营收并列时按字母顺序升序兜底，因此 B 正确。"
        }
      ],
      passRatio: 0.8,
      mission: "构建一套完整的 CSV 销售数据分析与报表引擎，按清洗、区域聚合、热销商品排名、格式化报表四个函数模块化实现。\n"
        + "要求：\n"
        + "1) 定义 `load_sales(csv_text: str) -> list[dict]`：用 `csv.DictReader(io.StringIO(csv_text.strip()))` 读取每一行，将 `qty` 转为 int、`unit_price` 转为 float，计算 `revenue = qty * unit_price`，返回包含 `region`, `product`, `qty`, `unit_price`, `revenue` 的字典列表。\n"
        + "2) 定义 `aggregate_by_region(rows: list[dict]) -> dict`：用 `defaultdict` 按 `region` 汇总 `orders`（订单数）、`units`（总件数）、`revenue`（总营收）。\n"
        + "3) 定义 `top_products(rows: list[dict], n: int = 3) -> list[tuple[str, float]]`：用 `defaultdict(float)` 按 `product` 汇总营收，按 `(-revenue, product)` 排序并返回前 `n` 项。\n"
        + "4) 定义 `format_report(rows: list[dict]) -> str`：调用前两个函数拼出以下格式的多行报表（区域按营收降序、商品取前 3）：\n"
        + "TOTAL_ORDERS=6 TOTAL_REVENUE=2720.00\n"
        + "REGION West: orders=2 units=8 revenue=1360.00\n"
        + "REGION East: orders=3 units=12 revenue=1110.00\n"
        + "REGION North: orders=1 units=10 revenue=250.00\n"
        + "TOP1 Monitor: 1600.00\n"
        + "TOP2 Keyboard: 720.00\n"
        + "TOP3 Mouse: 400.00\n"
        + "5) 用框架提供的 6 行 `CSV_DATA` 运行并打印 `format_report(load_sales(CSV_DATA))`。",
      starter: "import csv\n"
        + "import io\n"
        + "from collections import defaultdict\n\n"
        + "CSV_DATA = (\n"
        + "    \"region,product,qty,unit_price\\n\"\n"
        + "    \"East,Monitor,2,320.0\\n\"\n"
        + "    \"West,Keyboard,5,80.0\\n\"\n"
        + "    \"East,Keyboard,4,80.0\\n\"\n"
        + "    \"North,Mouse,10,25.0\\n\"\n"
        + "    \"West,Monitor,3,320.0\\n\"\n"
        + "    \"East,Mouse,6,25.0\\n\"\n"
        + ")\n\n\n"
        + "def load_sales(csv_text: str) -> list[dict]:\n"
        + "    # TODO: 用 csv.DictReader + io.StringIO 解析并转换数值字段\n"
        + "    pass\n\n\n"
        + "def aggregate_by_region(rows: list[dict]) -> dict:\n"
        + "    # TODO: 用 defaultdict 统计每个区域的 orders, units, revenue\n"
        + "    pass\n\n\n"
        + "def top_products(rows: list[dict], n: int = 3) -> list[tuple[str, float]]:\n"
        + "    # TODO: 汇总每个商品营收，按 (-revenue, product) 排序取前 n 个\n"
        + "    pass\n\n\n"
        + "def format_report(rows: list[dict]) -> str:\n"
        + "    # TODO: 组装总计行、区域排名行、TOP 商品行并返回拼接后的字符串\n"
        + "    pass\n\n\n"
        + "# TODO: 加载 CSV_DATA 并打印报表\n",
      hint: "aggregate_by_region 里用 defaultdict(lambda: {\"orders\": 0, \"units\": 0, \"revenue\": 0.0})；top_products 里用 defaultdict(float) 累加后 sorted(totals.items(), key=lambda kv: (-kv[1], kv[0]))[:n]。format_report 中用 enumerate(top_products(rows, 3), start=1) 生成 TOP1、TOP2、TOP3。",
      check: {
        imports: ["csv", "io", "collections"],
        calls: ["DictReader", "StringIO", "defaultdict", "sorted"],
        require: {
          funcs: ["load_sales", "aggregate_by_region", "top_products", "format_report"],
          lambda: true,
          for: true,
          fstring: true
        },
        minLines: 24,
        message: "需要导入 csv、io、collections，实现 load_sales / aggregate_by_region / top_products / format_report，并使用 DictReader、StringIO、defaultdict、sorted + lambda 与 f-string。",
        ok: "CSV 清洗、多维聚合、稳定排名与格式化报表引擎全部达标！"
      },
      expectedOutput: "TOTAL_ORDERS=6 TOTAL_REVENUE=2720.00\n"
        + "REGION West: orders=2 units=8 revenue=1360.00\n"
        + "REGION East: orders=3 units=12 revenue=1110.00\n"
        + "REGION North: orders=1 units=10 revenue=250.00\n"
        + "TOP1 Monitor: 1600.00\n"
        + "TOP2 Keyboard: 720.00\n"
        + "TOP3 Mouse: 400.00",
      solution: "import csv\n"
        + "import io\n"
        + "from collections import defaultdict\n\n"
        + "CSV_DATA = (\n"
        + "    \"region,product,qty,unit_price\\n\"\n"
        + "    \"East,Monitor,2,320.0\\n\"\n"
        + "    \"West,Keyboard,5,80.0\\n\"\n"
        + "    \"East,Keyboard,4,80.0\\n\"\n"
        + "    \"North,Mouse,10,25.0\\n\"\n"
        + "    \"West,Monitor,3,320.0\\n\"\n"
        + "    \"East,Mouse,6,25.0\\n\"\n"
        + ")\n\n\n"
        + "def load_sales(csv_text: str) -> list[dict]:\n"
        + "    rows = []\n"
        + "    reader = csv.DictReader(io.StringIO(csv_text.strip()))\n"
        + "    for raw in reader:\n"
        + "        qty = int(raw[\"qty\"])\n"
        + "        unit_price = float(raw[\"unit_price\"])\n"
        + "        rows.append({\n"
        + "            \"region\": raw[\"region\"].strip(),\n"
        + "            \"product\": raw[\"product\"].strip(),\n"
        + "            \"qty\": qty,\n"
        + "            \"unit_price\": unit_price,\n"
        + "            \"revenue\": qty * unit_price,\n"
        + "        })\n"
        + "    return rows\n\n\n"
        + "def aggregate_by_region(rows: list[dict]) -> dict:\n"
        + "    grouped = defaultdict(lambda: {\"orders\": 0, \"units\": 0, \"revenue\": 0.0})\n"
        + "    for row in rows:\n"
        + "        bucket = grouped[row[\"region\"]]\n"
        + "        bucket[\"orders\"] += 1\n"
        + "        bucket[\"units\"] += row[\"qty\"]\n"
        + "        bucket[\"revenue\"] += row[\"revenue\"]\n"
        + "    return dict(grouped)\n\n\n"
        + "def top_products(rows: list[dict], n: int = 3) -> list[tuple[str, float]]:\n"
        + "    totals = defaultdict(float)\n"
        + "    for row in rows:\n"
        + "        totals[row[\"product\"]] += row[\"revenue\"]\n"
        + "    ranked = sorted(totals.items(), key=lambda kv: (-kv[1], kv[0]))\n"
        + "    return ranked[:n]\n\n\n"
        + "def format_report(rows: list[dict]) -> str:\n"
        + "    total_rev = sum(row[\"revenue\"] for row in rows)\n"
        + "    lines = [f\"TOTAL_ORDERS={len(rows)} TOTAL_REVENUE={total_rev:.2f}\"]\n"
        + "    region_stats = aggregate_by_region(rows)\n"
        + "    sorted_regions = sorted(\n"
        + "        region_stats.items(), key=lambda kv: (-kv[1][\"revenue\"], kv[0])\n"
        + "    )\n"
        + "    for region, stats in sorted_regions:\n"
        + "        lines.append(\n"
        + "            f\"REGION {region}: orders={stats['orders']} \"\n"
        + "            f\"units={stats['units']} revenue={stats['revenue']:.2f}\"\n"
        + "        )\n"
        + "    for rank, (product, rev) in enumerate(top_products(rows, 3), start=1):\n"
        + "        lines.append(f\"TOP{rank} {product}: {rev:.2f}\")\n"
        + "    return \"\\n\".join(lines)\n\n\n"
        + "sales_rows = load_sales(CSV_DATA)\n"
        + "print(format_report(sales_rows))",
      mastery: [
        "能用 csv.DictReader 与类型清洗构建稳健的表格数据读入层",
        "能用 defaultdict 优雅实现按区域、按品类的多指标聚合统计",
        "能用多键排序与清晰模块化拆分输出 100% 确定性的分析报表"
      ]
    },
    {
      id: 72,
      title: "综合项目 3：带过期时间的 LRU 内存缓存库",
      minutes: 28,
      gist: "用 collections.OrderedDict 实现 O(1) 的 LRU + TTL 缓存，通过依赖注入可控时钟做到 100% 确定性测试，并用装饰器透明复用。",
      lesson: "标准库 functools.lru_cache 非常好用，但它不支持按时间过期（TTL）。真实后端服务里，热点数据既要限制内存容量（避免无限膨胀），又要设定「生存时间 TTL」（防止数据陈旧），这就需要自己动手写一个==LRU + TTL 内存缓存库==。\n"
        + "数据结构选型是性能命门：我们要同时做到 O(1) 查找、O(1) 刷新活跃顺序、O(1) 淘汰最久未用项。collections.OrderedDict 底层就是「哈希表 + 双向链表」的黄金组合：读取命中时调 move_to_end(key) 把它挪到队尾（最新），容量满时调 popitem(last=False) 弹出队头（最久未用），每一步都是严格 O(1)！\n"
        + "过期检查常用「惰性过期（Lazy Expiration）」策略：存入时记录到期时刻 expire_at = clock() + ttl，在 get(key) 时检查 clock() >= expire_at，一旦过期就立即删除并返回未命中，实现简单且零后台线程开销。\n"
        + "核心：本关最重要的工程设计思想叫「时钟依赖注入（Clock Injection）」。如果缓存内部写死 time.monotonic()，测试 10 秒过期就得真的 time.sleep(10)，既拖慢测试又容易因为系统抖动偶发失败！把 clock=time.monotonic 做成构造参数后，生产环境默认走真实单调时钟，测试时传入一个可手工推进时间的 FakeClock，毫秒之间就能 100% 确定地验证任意 TTL 边界。\n"
        + "最后再用一个带 @functools.wraps(fn) 的装饰器 cached(cache) 封装缓存调用，并注意用独立的哨兵对象 _MISSING = object() 区分「缓存未命中」与「函数本身合法返回 None」。",
      example: {
        code: "from collections import OrderedDict\n\n\n"
          + "class SimpleLRU:\n"
          + "    def __init__(self, capacity: int):\n"
          + "        self.capacity = capacity\n"
          + "        self._data: OrderedDict = OrderedDict()\n\n"
          + "    def get(self, key, default=None):\n"
          + "        if key not in self._data:\n"
          + "            return default\n"
          + "        self._data.move_to_end(key)\n"
          + "        return self._data[key]\n\n"
          + "    def set(self, key, value):\n"
          + "        if key in self._data:\n"
          + "            self._data.move_to_end(key)\n"
          + "        elif len(self._data) >= self.capacity:\n"
          + "            self._data.popitem(last=False)\n"
          + "        self._data[key] = value\n\n\n"
          + "lru = SimpleLRU(capacity=2)\n"
          + "lru.set(\"a\", 1)\n"
          + "lru.set(\"b\", 2)\n"
          + "val_a = lru.get(\"a\")\n"
          + "lru.set(\"c\", 3)\n"
          + "print(f\"a={val_a} b={lru.get('b')} keys={list(lru._data.keys())}\")",
        output: "a=1 b=None keys=['a', 'c']",
        explain: "容量为 2 时先放入 a 和 b（队列顺序 ['a', 'b']）；随后 get('a') 命中并触发 move_to_end('a')，顺序变为 ['b', 'a']，此时 b 成为最久未用项。\n"
          + "再放入 c 时容量已满，popitem(last=False) 弹出队头的 b，最终缓存保留 ['a', 'c']，查询 b 返回 None。在挑战任务里我们将在此基础上叠加 TTL、可控时钟、命中率统计与装饰器封装。"
      },
      pitfalls: [
        "调用 `popitem()` 时忘了写 `last=False`：`OrderedDict.popitem()` 默认 `last=True` 弹出的是最新放入的队尾元素（变成 LIFO 而不是 LRU）！",
        "用 `None` 判断缓存是否命中：如果被缓存的函数本身合法返回 `None`，每次查询都会误判成未命中并重复计算；正确做法是定义唯一哨兵 `_MISSING = object()`。",
        "写 `cached` 装饰器时忘了加 `@functools.wraps(fn)`：被装饰后的函数 `__name__` 会变成 `wrapper`，日志、调试和自省信息全部丢失。",
        "在缓存库里写死 `time.time()` 测 TTL：一是不支持注入测试时钟，二是系统对时回拨会导致本该过期的条目永远不过期；真实默认时钟应选 `time.monotonic`。",
        "更新一个已存在 key 时先检查 `len >= capacity` 就淘汰别人：如果 key 原本就在缓存里，更新它不会增加条目数，应该先判断 `if key in self._data:` 直接覆盖并刷新位置。"
      ],
      takeaways: [
        "OrderedDict 的 move_to_end(key) + popitem(last=False) 提供了严格 O(1) 的 LRU 能力",
        "惰性过期把到期时刻随值一起存入，读取时检查 clock() >= expire_at 即可零线程开销实现 TTL",
        "通过 clock=time.monotonic 依赖注入，生产走单调时钟、测试注入 FakeClock，告别慢而不稳的 sleep",
        "装饰器封装务必使用 @functools.wraps(fn) 与独立哨兵 _MISSING = object()"
      ],
      questions: [
        {
          q: "用 `collections.OrderedDict` 实现 LRU 淘汰最久未使用的条目时，应该调用哪个方法？",
          options: [
            "self._data.popitem(last=True)",
            "self._data.popitem(last=False)",
            "self._data.clear()",
            "self._data.move_to_end(key, last=False)"
          ],
          answer: 1,
          explain: "我们约定把刚访问或刚写入的活跃项放到队尾（last=True），因此队头就是最久未用项，淘汰时必须用 `popitem(last=False)` 弹出队头，所以 B 对。A 弹出的是最新的队尾项，会淘汰错元素。"
        },
        {
          q: "为什么在 `TTLLRUCache.__init__` 中把 `clock=time.monotonic` 设计成可注入参数？",
          options: [
            "因为 Python 找不到 time.monotonic，必须由用户传入",
            "便于测试时注入可控的 FakeClock 瞬间推进时间，实现零等待且 100% 确定性的 TTL 验证",
            "因为 time.monotonic 不能返回浮点数",
            "为了让缓存容量自动翻倍"
          ],
          answer: 1,
          explain: "依赖注入外部时钟是工程测试的核心模式：默认参数保证生产零配置走单调时钟，测试时替换成 FakeClock 手动 advance(dt)，彻底摆脱脆弱缓慢的 time.sleep，所以 B 对。"
        },
        {
          q: "在缓存装饰器里为什么要用 `_MISSING = object()` 当哨兵值，而不是用 `if val is None:` 判断是否未命中？",
          options: [
            "因为 Python 不允许比较 `is None`",
            "因为原函数本身可能合法返回 None，用独立哨兵对象才能准确区分「缓存了 None」和「未命中」",
            "因为 object() 占用 0 字节内存",
            "因为 OrderedDict 不能存 None 作为值"
          ],
          answer: 1,
          explain: "如果原函数查询数据库返回 None（表示无此记录），缓存中存入 `(key, None)` 后若用 `is None` 判未命中，就会引发反复穿透计算；唯一对象 `_MISSING = object()` 绝不会与任何业务返回值撞车，所以 B 正确。"
        }
      ],
      passRatio: 0.8,
      mission: "实现一个带过期时间（TTL）、可控时钟注入、命中率统计和函数装饰器的 LRU 内存缓存库。\n"
        + "要求：\n"
        + "1) 定义可控测试时钟 `class FakeClock`：初始时间 `self.t = 0.0`，提供 `now(self) -> float` 返回当前时间，以及 `advance(self, seconds: float)` 推进时间。\n"
        + "2) 定义 `class TTLLRUCache`：\n"
        + "   - `__init__(self, capacity: int, ttl: float, clock=time.monotonic)`：校验 `capacity > 0` 和 `ttl > 0`；内部用 `OrderedDict()` 存 `key -> (value, expire_at)`，维护 `hits`、`misses`、`evictions` 计数器。\n"
        + "   - `get(self, key, default=None)`：不存在则 `misses += 1` 返回 `default`；存在但 `clock() >= expire_at` 则删除该键、`misses += 1` 返回 `default`；未过期则 `move_to_end(key)`、`hits += 1` 返回值。\n"
        + "   - `set(self, key, value)`：计算 `expire_at = clock() + ttl`；若键已存在直接更新并 `move_to_end(key)`；若为新键且已满则 `popitem(last=False)` 且 `evictions += 1`，再存入新条目。\n"
        + "   - `stats(self) -> dict`：返回 `{\"hits\": ..., \"misses\": ..., \"evictions\": ..., \"size\": ..., \"hit_rate\": round(hits / total, 2)}`（`total == 0` 时 `hit_rate` 为 `0.0`）。\n"
        + "3) 定义装饰器工厂 `def cached(cache: TTLLRUCache):`（内部用 `@functools.wraps(fn)` 与哨兵 `_MISSING = object()`），按位置参数元组 `args` 缓存结果。\n"
        + "4) 用 `FakeClock` 和 `TTLLRUCache(capacity=2, ttl=10.0, clock=clock.now)` 装饰 `heavy_double(n)`（记录调用次数并返回 `n * 10`），按顺序执行：调用 1、2、1、3 → 时钟推进 5.0 秒 → 调用 1 → 时钟推进 6.0 秒 → 调用 1，输出三行：\n"
        + "results=[10, 20, 10, 30, 10, 10]\n"
        + "fn_name=heavy_double calls=4\n"
        + "stats: hits=2 misses=4 evictions=1 size=2 hit_rate=0.33",
      starter: "import functools\n"
        + "import time\n"
        + "from collections import OrderedDict\n\n"
        + "_MISSING = object()\n\n\n"
        + "class FakeClock:\n"
        + "    # TODO: 实现 __init__, now, advance\n"
        + "    pass\n\n\n"
        + "class TTLLRUCache:\n"
        + "    # TODO: 实现 __init__(capacity, ttl, clock=time.monotonic), get, set, stats\n"
        + "    pass\n\n\n"
        + "def cached(cache: TTLLRUCache):\n"
        + "    # TODO: 使用 @functools.wraps(fn) 实现缓存装饰器\n"
        + "    pass\n\n\n"
        + "# TODO: 用 FakeClock 驱动 heavy_double 的 6 次调用并打印三行验证输出\n",
      hint: "在 cached(cache) 里，先用 val = cache.get(args, _MISSING)；如果 val is not _MISSING 直接返回 val；否则算 result = fn(*args)，再 cache.set(args, result) 并返回。统计调用次数时，可在外层放一个列表 call_log = []，在 heavy_double 里 append(n)，最后用 len(call_log) 输出，无需 global。",
      check: {
        imports: ["collections", "functools", "time"],
        calls: ["OrderedDict", ".move_to_end", ".popitem"],
        require: {
          class: ["FakeClock", "TTLLRUCache"],
          methods: ["get", "set", "stats"],
          funcs: ["cached"],
          decorator: true
        },
        minLines: 40,
        message: "需要实现 FakeClock、基于 OrderedDict 的 TTLLRUCache（含 get/set/stats、move_to_end、popitem）以及带 @functools.wraps 的 cached 装饰器。",
        ok: "O(1) LRU+TTL 缓存、时钟注入测试与装饰器封装全部精准无误！"
      },
      expectedOutput: "results=[10, 20, 10, 30, 10, 10]\n"
        + "fn_name=heavy_double calls=4\n"
        + "stats: hits=2 misses=4 evictions=1 size=2 hit_rate=0.33",
      solution: "import functools\n"
        + "import time\n"
        + "from collections import OrderedDict\n\n"
        + "_MISSING = object()\n\n\n"
        + "class FakeClock:\n"
        + "    def __init__(self, start: float = 0.0):\n"
        + "        self.t = start\n\n"
        + "    def now(self) -> float:\n"
        + "        return self.t\n\n"
        + "    def advance(self, seconds: float) -> None:\n"
        + "        self.t += seconds\n\n\n"
        + "class TTLLRUCache:\n"
        + "    def __init__(self, capacity: int, ttl: float, clock=time.monotonic):\n"
        + "        if capacity <= 0 or ttl <= 0:\n"
        + "            raise ValueError(\"capacity and ttl must be positive\")\n"
        + "        self.capacity = capacity\n"
        + "        self.ttl = ttl\n"
        + "        self._clock = clock\n"
        + "        self._data: OrderedDict = OrderedDict()\n"
        + "        self.hits = 0\n"
        + "        self.misses = 0\n"
        + "        self.evictions = 0\n\n"
        + "    def get(self, key, default=None):\n"
        + "        if key not in self._data:\n"
        + "            self.misses += 1\n"
        + "            return default\n"
        + "        value, expire_at = self._data[key]\n"
        + "        if self._clock() >= expire_at:\n"
        + "            del self._data[key]\n"
        + "            self.misses += 1\n"
        + "            return default\n"
        + "        self._data.move_to_end(key)\n"
        + "        self.hits += 1\n"
        + "        return value\n\n"
        + "    def set(self, key, value) -> None:\n"
        + "        expire_at = self._clock() + self.ttl\n"
        + "        if key in self._data:\n"
        + "            self._data[key] = (value, expire_at)\n"
        + "            self._data.move_to_end(key)\n"
        + "            return\n"
        + "        if len(self._data) >= self.capacity:\n"
        + "            self._data.popitem(last=False)\n"
        + "            self.evictions += 1\n"
        + "        self._data[key] = (value, expire_at)\n\n"
        + "    def stats(self) -> dict:\n"
        + "        total = self.hits + self.misses\n"
        + "        hit_rate = round(self.hits / total, 2) if total else 0.0\n"
        + "        return {\n"
        + "            \"hits\": self.hits,\n"
        + "            \"misses\": self.misses,\n"
        + "            \"evictions\": self.evictions,\n"
        + "            \"size\": len(self._data),\n"
        + "            \"hit_rate\": hit_rate,\n"
        + "        }\n\n\n"
        + "def cached(cache: TTLLRUCache):\n"
        + "    def decorator(fn):\n"
        + "        @functools.wraps(fn)\n"
        + "        def wrapper(*args):\n"
        + "            val = cache.get(args, _MISSING)\n"
        + "            if val is not _MISSING:\n"
        + "                return val\n"
        + "            result = fn(*args)\n"
        + "            cache.set(args, result)\n"
        + "            return result\n"
        + "        return wrapper\n"
        + "    return decorator\n\n\n"
        + "clock = FakeClock()\n"
        + "cache = TTLLRUCache(capacity=2, ttl=10.0, clock=clock.now)\n"
        + "call_log = []\n\n\n"
        + "@cached(cache)\n"
        + "def heavy_double(n: int) -> int:\n"
        + "    call_log.append(n)\n"
        + "    return n * 10\n\n\n"
        + "out = [\n"
        + "    heavy_double(1),\n"
        + "    heavy_double(2),\n"
        + "    heavy_double(1),\n"
        + "    heavy_double(3),\n"
        + "]\n"
        + "clock.advance(5.0)\n"
        + "out.append(heavy_double(1))\n"
        + "clock.advance(6.0)\n"
        + "out.append(heavy_double(1))\n\n"
        + "s = cache.stats()\n"
        + "print(f\"results={out}\")\n"
        + "print(f\"fn_name={heavy_double.__name__} calls={len(call_log)}\")\n"
        + "print(\n"
        + "    f\"stats: hits={s['hits']} misses={s['misses']} \"\n"
        + "    f\"evictions={s['evictions']} size={s['size']} hit_rate={s['hit_rate']:.2f}\"\n"
        + ")",
      mastery: [
        "能用 OrderedDict 独立实现 O(1) 的 LRU 淘汰与 TTL 惰性过期逻辑",
        "理解并能运用时钟依赖注入模式，写出零 sleep、100% 确定性的时间敏感测试",
        "能使用 @functools.wraps 与哨兵对象把缓存库封装为透明好用的函数装饰器"
      ]
    },
    {
      id: 73,
      title: "综合项目 4：日志分析与异常告警规则引擎",
      minutes: 25,
      gist: "用 yield 生成器流水线低内存处理日志流，结合 re 命名分组解析、Counter 频次统计与阈值规则自动输出结构化告警。",
      lesson: "线上服务器的日志文件动辄几个 GB，如果一上来就 readlines() 全部读进列表，程序还没开始统计就先内存溢出了。Python 里处理大日志的经典模式是==生成器流水线（Generator Pipeline）==：就像 Linux 的管道 cat | grep | awk，把「逐行解析 → 过滤异常事件 → 聚合告警」串成一条由 yield 驱动的惰性管道，任何时刻内存中只驻留当前正在流过的一条日志。\n"
        + "解析半结构化日志行时，re.compile(...) 配合「命名捕获组」(?P<name>...) 远比 m.group(1) / m.group(2) 更易维护：先预编译正则表达式，命中后一行 m.groupdict() 就能拿到字段名清晰的字典；遇到格式损坏或残缺的脏日志行（match is None），直接跳过不让整条分析流水线崩溃。\n"
        + "过滤出异常事件流之后，用 collections.Counter 统计每个微服务的报错次数与 5xx 故障总数，most_common(1) 立刻锁定头号故障源。\n"
        + "核心：把「告警判断」做成清晰的阈值规则层（例如单服务错误数达到 service_threshold、全局 5xx 达到 total_5xx_threshold），并按服务名排序输出告警清单——这样规则参数可随时配置，告警结果既清晰又 100% 确定。",
      example: {
        code: "import re\n"
          + "from collections import Counter\n\n"
          + "ACCESS_RE = re.compile(\n"
          + "    r\"^(?P<method>GET|POST)\\s+(?P<path>/\\S+)\\s+ms=(?P<ms>\\d+)$\"\n"
          + ")\n\n\n"
          + "def parse_requests(lines):\n"
          + "    for line in lines:\n"
          + "        m = ACCESS_RE.match(line.strip())\n"
          + "        if not m:\n"
          + "            continue\n"
          + "        rec = m.groupdict()\n"
          + "        rec[\"ms\"] = int(rec[\"ms\"])\n"
          + "        yield rec\n\n\n"
          + "def filter_slow(records, threshold_ms=200):\n"
          + "    for rec in records:\n"
          + "        if rec[\"ms\"] >= threshold_ms:\n"
          + "            yield rec\n\n\n"
          + "sample = [\n"
          + "    \"GET /api/pay ms=320\",\n"
          + "    \"GET /api/ping ms=12\",\n"
          + "    \"BROKEN LINE\",\n"
          + "    \"POST /api/pay ms=450\",\n"
          + "    \"GET /api/order ms=240\",\n"
          + "]\n"
          + "pipeline = filter_slow(parse_requests(sample), threshold_ms=200)\n"
          + "counts = Counter(rec[\"path\"] for rec in pipeline)\n"
          + "top_path, top_cnt = counts.most_common(1)[0]\n"
          + "print(f\"slow_total={sum(counts.values())} top_path={top_path} count={top_cnt}\")",
        output: "slow_total=3 top_path=/api/pay count=2",
        explain: "这里把两个生成器串成了 `filter_slow(parse_requests(sample))`：parse_requests 跳过坏行并用命名分组提取 method/path/ms，filter_slow 只放行耗时 >= 200ms 的记录，最后交给 Counter 一步完成聚合。\n"
          + "整个过程没有构造任何中间列表，哪怕 sample 换成几千万行的文件迭代器也能恒定低内存运行。"
      },
      pitfalls: [
        "在循环内部反复调用 `re.compile(...)`：正则预编译应该放在模块顶层或循环外，每次迭代都重新编译白白浪费 CPU。",
        "命名分组提取的数字忘了转 `int`：`m.groupdict()` 得到的 `status` 仍是字符串 `\"503\"`，直接和整数 `500` 比较会抛出 `TypeError`。",
        "对同一个生成器对象遍历两次：生成器只能消费一次，第二次 `for` 什么也读不到；如果需要多项统计，应在同一次消费循环里同时累加各计数器。",
        "遇到脏日志行不判 `if m is None:` 直接调用 `m.groupdict()`：一行格式异常的日志就会抛出 `AttributeError` 让整批分析中断。",
        "直接按字典任意插入顺序输出告警而不排序：为了便于下游监控和自动化断言，应按服务名或规则名做确定性排序。"
      ],
      takeaways: [
        "用多层 yield 函数串联日志流水线，可实现接近 O(1) 内存占用的流式处理",
        "re.compile 搭配命名分组 (?P<name>...) 与 m.groupdict() 让正则解析清晰又健壮",
        "生成器是一次性消费流，可在单次遍历中同时驱动 Counter 与多个指标统计",
        "把告警阈值抽成可配置参数并排序输出，构建干净可扩展的规则引擎"
      ],
      questions: [
        {
          q: "用生成器函数 `parse_log_stream` 串联 `filter_alert_events` 处理 10GB 日志文件，最大的优势是？",
          options: [
            "生成器会自动开启多核 CPU 并行解析",
            "按需逐条拉取与产出记录，避免把全部日志和中间结果一次性加载进内存",
            "生成器可以随意通过下标 `stream[500]` 随机访问任意一行",
            "生成器解析完会自动删除原日志文件"
          ],
          answer: 1,
          explain: "生成器的核心价值是惰性求值（lazy evaluation）：每次迭代只处理当前一条，内存占用几乎恒定，因此 B 对。A 错：仍是单线程同步流；C 错：生成器不支持下标索引；D 错：不会删文件。"
        },
        {
          q: "在正则 `r\"status=(?P<status>\\d+)\"` 匹配成功后，`m.groupdict()` 返回的字典中 `\"status\"` 对应的值是什么类型？",
          options: [
            "int",
            "str",
            "bytes",
            "float"
          ],
          answer: 1,
          explain: "正则匹配操作的对象是文本，`groupdict()` 返回的所有分组值都是字符串 str，需要显式用 `int(rec[\"status\"])` 转换后才能与 500 做数值比较，所以 B 正确。"
        },
        {
          q: "把生成器 `events = filter_alert_events(parse_log_stream(lines))` 先 `sum(1 for _ in events)` 统计条数，紧接着又 `Counter(e[\"service\"] for e in events)` 统计各服务次数，第二次统计的结果会是？",
          options: [
            "得到各服务的准确错误数",
            "为空的 Counter()，因为生成器在第一次遍历时已经被消费耗尽了",
            "抛出 IndexError 异常",
            "自动从头重新解析一次 lines"
          ],
          answer: 1,
          explain: "生成器迭代器是一次性消耗品，第一次 `sum(...)` 走完后内部指针已经到达末尾，再遍历只会立刻结束得到空 Counter，因此 B 对。正确做法是在同一个 `for event in events:` 循环里同时累加各项统计。"
        }
      ],
      passRatio: 0.8,
      mission: "用 yield 生成器流水线、re 命名分组与 Counter 构建日志分析与阈值告警规则引擎。\n"
        + "日志格式为：`2026-05-01T10:00:02 ERROR auth status=503 msg=db_timeout`。\n"
        + "要求：\n"
        + "1) 用 `re.compile` 定义包含命名分组 `ts`、`level`、`service`、`status`、`msg` 的正则。\n"
        + "2) 定义生成器 `parse_log_stream(lines)`：逐行正则匹配，跳过空行或格式错误行，将 `status` 转为 int 后 `yield` 字典。\n"
        + "3) 定义生成器 `filter_alert_events(records)`：只 `yield` 满足 `level in (\"ERROR\", \"CRITICAL\")` 或 `status >= 500` 的记录。\n"
        + "4) 定义 `analyze_and_alert(lines, service_threshold=2, total_5xx_threshold=3)`：\n"
        + "   - 单次消费 `filter_alert_events(parse_log_stream(lines))`，统计总告警事件数 `alert_events`、各服务告警次数（`Counter`）及 5xx 状态码次数 `count_5xx`；\n"
        + "   - 规则 1：按服务名升序遍历 `service_counts`，若次数 `>= service_threshold`，追加 `f\"ALERT[SERVICE_ERRORS] service={svc} count={cnt}\"`；\n"
        + "   - 规则 2：若 `count_5xx >= total_5xx_threshold`，追加 `f\"ALERT[HIGH_5XX] count={count_5xx}\"`；\n"
        + "   - 返回包含 `alert_events`、`count_5xx`、`service_counts`、`alerts` 的结果字典。\n"
        + "5) 用框架提供的 9 行 `LOG_LINES`（含 1 条脏数据）运行引擎并输出四行：\n"
        + "alert_events=5 count_5xx=4 top_service=auth(3)\n"
        + "ALERT[SERVICE_ERRORS] service=auth count=3\n"
        + "ALERT[SERVICE_ERRORS] service=pay count=2\n"
        + "ALERT[HIGH_5XX] count=4",
      starter: "import re\n"
        + "from collections import Counter\n\n"
        + "LOG_LINES = [\n"
        + "    \"2026-05-01T10:00:01 INFO auth status=200 msg=login_ok\",\n"
        + "    \"2026-05-01T10:00:02 ERROR auth status=503 msg=db_timeout\",\n"
        + "    \"2026-05-01T10:00:03 WARN search status=429 msg=rate_limit\",\n"
        + "    \"CORRUPTED LINE WITHOUT FIELDS\",\n"
        + "    \"2026-05-01T10:00:04 ERROR pay status=502 msg=gateway_err\",\n"
        + "    \"2026-05-01T10:00:05 ERROR auth status=500 msg=null_ref\",\n"
        + "    \"2026-05-01T10:00:06 CRITICAL pay status=504 msg=upstream_timeout\",\n"
        + "    \"2026-05-01T10:00:07 ERROR auth status=401 msg=token_broken\",\n"
        + "    \"2026-05-01T10:00:08 INFO pay status=200 msg=refund_ok\",\n"
        + "]\n\n"
        + "# TODO: 用 re.compile 定义带命名分组的 LOG_PATTERN\n\n\n"
        + "def parse_log_stream(lines):\n"
        + "    # TODO: 逐行解析合法日志并 yield 字典（status 转 int）\n"
        + "    pass\n\n\n"
        + "def filter_alert_events(records):\n"
        + "    # TODO: 过滤 ERROR/CRITICAL 或 status >= 500 并 yield\n"
        + "    pass\n\n\n"
        + "def analyze_and_alert(lines, service_threshold=2, total_5xx_threshold=3):\n"
        + "    # TODO: 串联生成器流水线、用 Counter 聚合、生成告警列表并返回汇总字典\n"
        + "    pass\n\n\n"
        + "# TODO: 运行 analyze_and_alert(LOG_LINES) 并按要求打印四行\n",
      hint: "正则可以写 r\"^(?P<ts>\\S+)\\s+(?P<level>INFO|WARN|ERROR|CRITICAL)\\s+(?P<service>[a-z_]+)\\s+status=(?P<status>\\d+)\\s+msg=(?P<msg>\\S+)$\"。在 analyze_and_alert 的单次 for event in filter_alert_events(parse_log_stream(lines)): 循环里同时累加 alert_events、service_counts[event[\"service\"]] 和 count_5xx；最后用 service_counts.most_common(1)[0] 取出头号故障服务。",
      check: {
        imports: ["re", "collections"],
        calls: ["compile", "Counter", ".groupdict"],
        require: {
          funcs: ["parse_log_stream", "filter_alert_events", "analyze_and_alert"],
          yield: true,
          for: true,
          if: true
        },
        minLines: 24,
        message: "需要导入 re 和 collections，使用 re.compile + .groupdict()、yield 生成器流水线 parse_log_stream / filter_alert_events 以及 Counter 规则告警 analyze_and_alert。",
        ok: "生成器日志流水线、命名分组解析与阈值告警引擎全部跑通！"
      },
      expectedOutput: "alert_events=5 count_5xx=4 top_service=auth(3)\n"
        + "ALERT[SERVICE_ERRORS] service=auth count=3\n"
        + "ALERT[SERVICE_ERRORS] service=pay count=2\n"
        + "ALERT[HIGH_5XX] count=4",
      solution: "import re\n"
        + "from collections import Counter\n\n"
        + "LOG_LINES = [\n"
        + "    \"2026-05-01T10:00:01 INFO auth status=200 msg=login_ok\",\n"
        + "    \"2026-05-01T10:00:02 ERROR auth status=503 msg=db_timeout\",\n"
        + "    \"2026-05-01T10:00:03 WARN search status=429 msg=rate_limit\",\n"
        + "    \"CORRUPTED LINE WITHOUT FIELDS\",\n"
        + "    \"2026-05-01T10:00:04 ERROR pay status=502 msg=gateway_err\",\n"
        + "    \"2026-05-01T10:00:05 ERROR auth status=500 msg=null_ref\",\n"
        + "    \"2026-05-01T10:00:06 CRITICAL pay status=504 msg=upstream_timeout\",\n"
        + "    \"2026-05-01T10:00:07 ERROR auth status=401 msg=token_broken\",\n"
        + "    \"2026-05-01T10:00:08 INFO pay status=200 msg=refund_ok\",\n"
        + "]\n\n"
        + "LOG_PATTERN = re.compile(\n"
        + "    r\"^(?P<ts>\\S+)\\s+(?P<level>INFO|WARN|ERROR|CRITICAL)\\s+\"\n"
        + "    r\"(?P<service>[a-z_]+)\\s+status=(?P<status>\\d+)\\s+msg=(?P<msg>\\S+)$\"\n"
        + ")\n\n\n"
        + "def parse_log_stream(lines):\n"
        + "    for line in lines:\n"
        + "        m = LOG_PATTERN.match(line.strip())\n"
        + "        if not m:\n"
        + "            continue\n"
        + "        record = m.groupdict()\n"
        + "        record[\"status\"] = int(record[\"status\"])\n"
        + "        yield record\n\n\n"
        + "def filter_alert_events(records):\n"
        + "    for rec in records:\n"
        + "        if rec[\"level\"] in (\"ERROR\", \"CRITICAL\") or rec[\"status\"] >= 500:\n"
        + "            yield rec\n\n\n"
        + "def analyze_and_alert(lines, service_threshold=2, total_5xx_threshold=3):\n"
        + "    alert_events = 0\n"
        + "    count_5xx = 0\n"
        + "    service_counts = Counter()\n\n"
        + "    for event in filter_alert_events(parse_log_stream(lines)):\n"
        + "        alert_events += 1\n"
        + "        service_counts[event[\"service\"]] += 1\n"
        + "        if event[\"status\"] >= 500:\n"
        + "            count_5xx += 1\n\n"
        + "    alerts = []\n"
        + "    for svc, cnt in sorted(service_counts.items()):\n"
        + "        if cnt >= service_threshold:\n"
        + "            alerts.append(f\"ALERT[SERVICE_ERRORS] service={svc} count={cnt}\")\n"
        + "    if count_5xx >= total_5xx_threshold:\n"
        + "        alerts.append(f\"ALERT[HIGH_5XX] count={count_5xx}\")\n\n"
        + "    return {\n"
        + "        \"alert_events\": alert_events,\n"
        + "        \"count_5xx\": count_5xx,\n"
        + "        \"service_counts\": service_counts,\n"
        + "        \"alerts\": alerts,\n"
        + "    }\n\n\n"
        + "report = analyze_and_alert(LOG_LINES)\n"
        + "top_svc, top_cnt = report[\"service_counts\"].most_common(1)[0]\n"
        + "print(\n"
        + "    f\"alert_events={report['alert_events']} \"\n"
        + "    f\"count_5xx={report['count_5xx']} top_service={top_svc}({top_cnt})\"\n"
        + ")\n"
        + "for alert_line in report[\"alerts\"]:\n"
        + "    print(alert_line)",
      mastery: [
        "能设计多层 yield 生成器流水线，低内存流式解析与过滤日志数据",
        "熟练使用 re.compile 命名分组与 groupdict() 容错解析半结构化文本",
        "能用 Counter 聚合异常分布并构建规则清晰、输出确定的告警引擎"
      ]
    },
    {
      id: 74,
      title: "综合项目 5：简易异步任务调度器",
      minutes: 28,
      gist: "用 asyncio 与 asyncio.Semaphore 打造支持并发限流、失败自动重试、异常隔离与确定性汇总报表的异步调度器。",
      lesson: "学会了 async / await 后，新手最容易写出 await asyncio.gather(*(fetch(u) for u in ten_thousand_urls))——一口气把一万个协程同时发出去，瞬间打爆本机文件描述符上限或把下游接口冲垮触发 429 限流。生产级异步调度器必须配齐三件安全装置：**并发限流、失败重试、异常隔离**。\n"
        + "第一件是「信号量限流」asyncio.Semaphore(max_concurrency)：把它当成只有 max_concurrency 张通行证的闸机，每个任务执行前走 async with sem: 领取通行证，完成或异常退出时自动归还。这样就算队列里有上千个任务，同一瞬间真正在飞（in-flight）的也绝不会超过上限。\n"
        + "第二件是「有限次重试」：网络抖动常引发暂时性失败。在单任务协程里用 for attempt in range(1, max_retries + 2): 包裹调用，捕获可重试异常并做短暂退避等待；一旦成功立即返回，超出最大重试次数后封装为 TaskResult(..., status=\"FAILED\")。\n"
        + "第三件是「异常隔离与顺序归集」：把异常在单个任务内部消化为结构化结果对象，绝不让一颗坏任务把整批 asyncio.gather 炸掉！同时牢记 ==asyncio.gather 保证按输入任务列表的原始顺序返回结果==，即使内部完成先后因并发交错而不同，最终报表顺序也 100% 确定。\n"
        + "注意：追踪当前活跃任务数 self.active 时，一定要用 try ... finally: self.active -= 1，确保就算任务中途抛异常，活跃计数器也绝不泄漏。",
      example: {
        code: "import asyncio\n\n\n"
          + "async def run_throttled(jobs, limit=2):\n"
          + "    sem = asyncio.Semaphore(limit)\n"
          + "    active = 0\n"
          + "    peak = 0\n\n"
          + "    async def worker(name, delay):\n"
          + "        nonlocal active, peak\n"
          + "        async with sem:\n"
          + "            active += 1\n"
          + "            peak = max(peak, active)\n"
          + "            try:\n"
          + "                await asyncio.sleep(delay)\n"
          + "                return name\n"
          + "            finally:\n"
          + "                active -= 1\n\n"
          + "    results = await asyncio.gather(*(worker(n, d) for n, d in jobs))\n"
          + "    return results, peak\n\n\n"
          + "async def main():\n"
          + "    jobs = [(\"jobA\", 0.01), (\"jobB\", 0.005), (\"jobC\", 0.005), (\"jobD\", 0.005)]\n"
          + "    done, peak = await run_throttled(jobs, limit=2)\n"
          + "    print(f\"done={done}\")\n"
          + "    print(f\"limit_ok={1 <= peak <= 2}\")\n\n\n"
          + "asyncio.run(main())",
        output: "done=['jobA', 'jobB', 'jobC', 'jobD']\nlimit_ok=True",
        explain: "尽管 jobA 故意比 jobB/jobC 慢一倍、会晚些结束，但 asyncio.gather 仍然严格按输入顺序返回 ['jobA', 'jobB', 'jobC', 'jobD']。\n"
          + "async with sem 保证了同一时刻最多只有 2 个 worker 处在睡眠执行中，try/finally 保证了活跃计数不会泄漏，从而确保 peak 始终落在 [1, 2] 之间。"
      },
      pitfalls: [
        "在协程内部调用阻塞的 `time.sleep(...)` 而不是 `await asyncio.sleep(...)`：time.sleep 会把整个事件循环冻住，所有并发瞬间退化成串行。",
        "直接裸跑 `asyncio.gather(*coros)` 而不把异常在任务内隔离（也不传 `return_exceptions=True`）：只要有一个任务抛未捕获异常，整个 gather 会直接抛出，丢失其他任务结果。",
        "忘了用 `try ... finally` 递减并发活跃计数 `self.active`：一旦任务抛异常跳过 `self.active -= 1`，统计出的并发峰值就会虚高出错。",
        "在重试循环里用 `range(max_retries)` 而不是 `range(1, max_retries + 2)`：如果 `max_retries=2`，含义是「首次执行 + 最多重试 2 次 = 最多尝试 3 次」，少算一次会提前放弃。",
        "在任务完成瞬间直接 `print` 结果：并发调度谁先完成并不固定，会导致输出行顺序随机飘移；应等 `asyncio.gather` 按输入顺序汇总完毕后再统一打印报表。"
      ],
      takeaways: [
        "asyncio.Semaphore + async with 是异步并发限流的标准武器，防止压垮下游资源",
        "将失败重试与异常捕获收口在单任务协程内部，实现任务级故障隔离",
        "asyncio.gather 按输入顺序返回结果列表，是并发程序输出确定性报表的关键保证",
        "状态计数与资源释放务必放进 try ... finally 块，杜绝异常路径上的计数泄漏"
      ],
      questions: [
        {
          q: "把 5 个不同耗时的协程按顺序传给 `await asyncio.gather(c1, c2, c3, c4, c5)`，即使 c5 最先完成、c1 最后完成，返回列表的顺序是？",
          options: [
            "按实际完成先后顺序排列（c5 在最前）",
            "严格按照传入顺序 [r1, r2, r3, r4, r5] 排列",
            "按返回值大小升序排列",
            "完全随机，每次运行都不一样"
          ],
          answer: 1,
          explain: "asyncio.gather 的重要契约就是「结果列表顺序与输入协程顺序一一对应」，不受各任务实际完成快慢影响，因此 B 正确。若需要按完成先后处理，则应使用 `asyncio.as_completed`。"
        },
        {
          q: "设置 `max_retries=2` 表示「首次尝试失败后最多再重试 2 次」，某个一直报错的任务总共会被执行几次？",
          options: [
            "1 次",
            "2 次",
            "3 次（1 次首次执行 + 2 次重试）",
            "无限次直到成功"
          ],
          answer: 2,
          explain: "首次执行不算重试，失败后再重试 2 次，合计最多尝试 `1 + max_retries = 3` 次，因此 C 正确。写循环时应使用 `range(1, self.max_retries + 2)`。"
        },
        {
          q: "为什么在 `async def` 协程里等待重试退避时必须写 `await asyncio.sleep(0.002)` 而绝不能写 `time.sleep(0.002)`？",
          options: [
            "time.sleep 在协程里会直接报 SyntaxError",
            "time.sleep 会阻塞整个事件循环线程，期间其他所有协程都无法推进；await asyncio.sleep 会让出控制权",
            "asyncio.sleep 精度只能到整秒",
            "time.sleep 只能在多线程里使用"
          ],
          answer: 1,
          explain: "asyncio 是单线程协作式并发，只有 `await` 才会把事件循环交还给其他就绪协程；同步阻塞的 `time.sleep` 会把整个线程卡死，彻底破坏并发性，所以 B 对。"
        }
      ],
      passRatio: 0.8,
      mission: "实现一个带并发限流、失败自动重试与确定性汇总报表的简易异步任务调度器 `AsyncTaskScheduler`。\n"
        + "要求：\n"
        + "1) 定义 `@dataclass class TaskSpec`（字段 `name: str`、`fail_times: int = 0`、`delay: float = 0.005`）和 `@dataclass class TaskResult`（字段 `name: str`、`status: str`、`attempts: int`、`error: str = \"\"`）。\n"
        + "2) 定义 `class AsyncTaskScheduler`：\n"
        + "   - `__init__(self, max_concurrency: int = 2, max_retries: int = 2)`：保存配置并初始化 `self.active = 0`、`self.peak_active = 0`；\n"
        + "   - `async def _execute_once(self, spec: TaskSpec, attempt: int, sem: asyncio.Semaphore)`：进入 `async with sem:`，在 `try ... finally` 中维护 `self.active` 与 `self.peak_active`，执行 `await asyncio.sleep(spec.delay)`；若 `attempt <= spec.fail_times`，抛出 `RuntimeError(f\"transient error #{attempt}\")`；\n"
        + "   - `async def run_one(self, spec: TaskSpec, sem: asyncio.Semaphore) -> TaskResult`：最多尝试 `self.max_retries + 1` 次，成功返回 `TaskResult(spec.name, \"OK\", attempt)`；捕获 `RuntimeError` 记录错误并在还有剩余机会时 `await asyncio.sleep(0.002)`；耗尽次数返回 `TaskResult(spec.name, \"FAILED\", self.max_retries + 1, last_error)`；\n"
        + "   - `async def run_all(self, specs: list[TaskSpec]) -> list[TaskResult]`：创建 `sem = asyncio.Semaphore(self.max_concurrency)`，并用 `await asyncio.gather(...)` 并发调度全部任务返回有序结果列表。\n"
        + "3) 在 `async def main()` 中用 `AsyncTaskScheduler(max_concurrency=2, max_retries=2)` 运行 5 个任务：`fetch_users(fail_times=0)`、`sync_orders(fail_times=1)`、`send_email(fail_times=2)`、`bad_webhook(fail_times=5)`、`build_index(fail_times=0)`，通过 `asyncio.run(main())` 启动，输出六行：\n"
        + "fetch_users: OK (attempts=1)\n"
        + "sync_orders: OK (attempts=2)\n"
        + "send_email: OK (attempts=3)\n"
        + "bad_webhook: FAILED (attempts=3, err=transient error #3)\n"
        + "build_index: OK (attempts=1)\n"
        + "summary: ok=4 failed=1 limit_respected=True",
      starter: "import asyncio\n"
        + "from dataclasses import dataclass\n\n\n"
        + "@dataclass\n"
        + "class TaskSpec:\n"
        + "    name: str\n"
        + "    fail_times: int = 0\n"
        + "    delay: float = 0.005\n\n\n"
        + "@dataclass\n"
        + "class TaskResult:\n"
        + "    name: str\n"
        + "    status: str\n"
        + "    attempts: int\n"
        + "    error: str = \"\"\n\n\n"
        + "class AsyncTaskScheduler:\n"
        + "    # TODO: 实现 __init__, _execute_once, run_one, run_all\n"
        + "    pass\n\n\n"
        + "# TODO: 编写 async def main() 并调用 asyncio.run(main()) 输出六行报表\n",
      hint: "把 `sem = asyncio.Semaphore(self.max_concurrency)` 建在 `run_all` 里再传给每个 `run_one`，保证它在当前运行中的事件循环内创建。在 `run_one` 里，成功时直接 return TaskResult(..., \"OK\", attempt)；失败时只在 `attempt <= self.max_retries` 时短暂 sleep 退避。最后 `limit_respected = 1 <= scheduler.peak_active <= scheduler.max_concurrency`。",
      check: {
        imports: ["asyncio", "dataclasses"],
        calls: ["Semaphore", "gather", "sleep", "run"],
        require: {
          class: ["TaskSpec", "TaskResult", "AsyncTaskScheduler"],
          decorator: "dataclass",
          async: true,
          await: true,
          with: true,
          try: true,
          except: true,
          finally: true
        },
        minLines: 36,
        message: "需要定义 TaskSpec / TaskResult (@dataclass) 与 AsyncTaskScheduler，结合 asyncio.Semaphore、async with、try/except/finally、asyncio.gather 与 asyncio.run 实现限流与重试调度。",
        ok: "异步并发限流、自动重试、异常隔离与确定性汇总全部完美通过！"
      },
      expectedOutput: "fetch_users: OK (attempts=1)\n"
        + "sync_orders: OK (attempts=2)\n"
        + "send_email: OK (attempts=3)\n"
        + "bad_webhook: FAILED (attempts=3, err=transient error #3)\n"
        + "build_index: OK (attempts=1)\n"
        + "summary: ok=4 failed=1 limit_respected=True",
      solution: "import asyncio\n"
        + "from dataclasses import dataclass\n\n\n"
        + "@dataclass\n"
        + "class TaskSpec:\n"
        + "    name: str\n"
        + "    fail_times: int = 0\n"
        + "    delay: float = 0.005\n\n\n"
        + "@dataclass\n"
        + "class TaskResult:\n"
        + "    name: str\n"
        + "    status: str\n"
        + "    attempts: int\n"
        + "    error: str = \"\"\n\n\n"
        + "class AsyncTaskScheduler:\n"
        + "    def __init__(self, max_concurrency: int = 2, max_retries: int = 2):\n"
        + "        self.max_concurrency = max_concurrency\n"
        + "        self.max_retries = max_retries\n"
        + "        self.active = 0\n"
        + "        self.peak_active = 0\n\n"
        + "    async def _execute_once(self, spec: TaskSpec, attempt: int, sem: asyncio.Semaphore) -> None:\n"
        + "        async with sem:\n"
        + "            self.active += 1\n"
        + "            self.peak_active = max(self.peak_active, self.active)\n"
        + "            try:\n"
        + "                await asyncio.sleep(spec.delay)\n"
        + "                if attempt <= spec.fail_times:\n"
        + "                    raise RuntimeError(f\"transient error #{attempt}\")\n"
        + "            finally:\n"
        + "                self.active -= 1\n\n"
        + "    async def run_one(self, spec: TaskSpec, sem: asyncio.Semaphore) -> TaskResult:\n"
        + "        last_err = \"\"\n"
        + "        max_attempts = self.max_retries + 1\n"
        + "        for attempt in range(1, max_attempts + 1):\n"
        + "            try:\n"
        + "                await self._execute_once(spec, attempt, sem)\n"
        + "                return TaskResult(name=spec.name, status=\"OK\", attempts=attempt)\n"
        + "            except RuntimeError as exc:\n"
        + "                last_err = str(exc)\n"
        + "                if attempt < max_attempts:\n"
        + "                    await asyncio.sleep(0.002)\n"
        + "        return TaskResult(\n"
        + "            name=spec.name, status=\"FAILED\", attempts=max_attempts, error=last_err\n"
        + "        )\n\n"
        + "    async def run_all(self, specs: list[TaskSpec]) -> list[TaskResult]:\n"
        + "        sem = asyncio.Semaphore(self.max_concurrency)\n"
        + "        return await asyncio.gather(*(self.run_one(spec, sem) for spec in specs))\n\n\n"
        + "async def main():\n"
        + "    specs = [\n"
        + "        TaskSpec(\"fetch_users\", fail_times=0, delay=0.005),\n"
        + "        TaskSpec(\"sync_orders\", fail_times=1, delay=0.005),\n"
        + "        TaskSpec(\"send_email\", fail_times=2, delay=0.005),\n"
        + "        TaskSpec(\"bad_webhook\", fail_times=5, delay=0.005),\n"
        + "        TaskSpec(\"build_index\", fail_times=0, delay=0.005),\n"
        + "    ]\n"
        + "    scheduler = AsyncTaskScheduler(max_concurrency=2, max_retries=2)\n"
        + "    results = await scheduler.run_all(specs)\n"
        + "    for res in results:\n"
        + "        if res.status == \"OK\":\n"
        + "            print(f\"{res.name}: OK (attempts={res.attempts})\")\n"
        + "        else:\n"
        + "            print(f\"{res.name}: FAILED (attempts={res.attempts}, err={res.error})\")\n"
        + "    ok_cnt = sum(1 for r in results if r.status == \"OK\")\n"
        + "    fail_cnt = len(results) - ok_cnt\n"
        + "    respected = 1 <= scheduler.peak_active <= scheduler.max_concurrency\n"
        + "    print(f\"summary: ok={ok_cnt} failed={fail_cnt} limit_respected={respected}\")\n\n\n"
        + "asyncio.run(main())",
      mastery: [
        "能用 asyncio.Semaphore 与 async with 精确限制并发协程峰值",
        "能设计带退避重试与异常隔离的健壮异步执行器，不让单点失败拖垮整批任务",
        "能利用 asyncio.gather 的保序特性在并发执行后输出确定性的汇总报表"
      ]
    },
    {
      id: 75,
      title: "综合项目 6：毕业大作——迷你表达式求值与规则脚本解释器",
      minutes: 35,
      gist: "从零手写词法分析器与递归下降解析器，安全求值四则运算、括号、一元负号、变量环境与多行规则脚本，彻底告别危险的 eval！",
      lesson: "恭喜来到 Python 课程最后一关！作为毕业大作，我们将把你在全课程掌握的正则表达式、类与封装、递归思维、异常处理、字典环境与安全编码融为一体，从零手写一个真正可用的==迷你表达式求值与规则脚本解释器==——电商定价公式、风控规则引擎、电子表格公式底层用的都是这套原理。\n"
        + "先明确安全底线：!!本关严禁使用 eval() 和 exec()!! 面对业务人员输入的公式字符串，调用 eval 等于把服务器命令行拱手让人；自己写解释器则能 100% 掌控白名单语法、受控变量环境 env 以及精准的异常提示。\n"
        + "经典解释器分两段流水线：第一段是「词法分析器（Tokenizer）」，用预编译正则扫描字符流，跳过空白，把字符串切成带类型的 Token 序列，如 price * (1 - discount) 变成 [('IDENT', 'price'), ('OP', '*'), ('LPAREN', '('), ('NUM', '1'), ...]，遇到非法字符立即抛 ValueError。\n"
        + "第二段是「递归下降解析器（Recursive Descent Parser）」，它的精妙之处在于**用函数调用层级天然表达运算符优先级**：\n"
        + "1) parse_expr 处理最低优先级的加减：term (('+' | '-') term)*，用 while 循环保证左结合（如 10 - 3 - 2 算成 (10 - 3) - 2 = 5）；\n"
        + "2) parse_term 处理中等优先级的乘除：factor (('*' | '/') factor)*，除法前先拦截除零抛 ZeroDivisionError；\n"
        + "3) parse_factor 处理最高优先级：一元正负号（递归调用 parse_factor()）、数字字面量、变量名查 env（缺变量抛 KeyError），以及括号子表达式 '(' parse_expr() ')'！\n"
        + "核心：主入口 parse() 算完 parse_expr() 后，务必检查 self.pos == len(self.tokens)，防止 \"2 + 3 )\" 或 \"2 3\" 这类多余尾部 Token 蒙混过关。再加上一个 run_script(lines, init_env) 按行执行 变量 = 表达式，你就亲手造出了属于自己的迷你规则脚本语言！",
      example: {
        code: "import re\n\n"
          + "TOKEN_RE = re.compile(\n"
          + "    r\"(?P<NUM>\\d+(?:\\.\\d+)?)|(?P<OP>[+\\-*/])|(?P<LPAREN>\\()|(?P<RPAREN>\\))|(?P<SKIP>\\s+)|(?P<BAD>.)\"\n"
          + ")\n\n\n"
          + "def mini_tokenize(text: str) -> list[tuple[str, str]]:\n"
          + "    tokens = []\n"
          + "    for m in TOKEN_RE.finditer(text):\n"
          + "        kind = m.lastgroup\n"
          + "        val = m.group()\n"
          + "        if kind == \"SKIP\":\n"
          + "            continue\n"
          + "        if kind == \"BAD\":\n"
          + "            raise ValueError(f\"unexpected char: {val}\")\n"
          + "        tokens.append((kind, val))\n"
          + "    return tokens\n\n\n"
          + "class MiniParser:\n"
          + "    def __init__(self, tokens: list[tuple[str, str]]):\n"
          + "        self.tokens = tokens\n"
          + "        self.pos = 0\n\n"
          + "    def peek(self):\n"
          + "        return self.tokens[self.pos] if self.pos < len(self.tokens) else None\n\n"
          + "    def parse_expr(self) -> float:\n"
          + "        val = self.parse_term()\n"
          + "        while self.peek() in ((\"OP\", \"+\"), (\"OP\", \"-\")):\n"
          + "            _, op = self.tokens[self.pos]\n"
          + "            self.pos += 1\n"
          + "            rhs = self.parse_term()\n"
          + "            val = val + rhs if op == \"+\" else val - rhs\n"
          + "        return val\n\n"
          + "    def parse_term(self) -> float:\n"
          + "        val = self.parse_factor()\n"
          + "        while self.peek() in ((\"OP\", \"*\"), (\"OP\", \"/\")):\n"
          + "            _, op = self.tokens[self.pos]\n"
          + "            self.pos += 1\n"
          + "            rhs = self.parse_factor()\n"
          + "            val = val * rhs if op == \"*\" else val / rhs\n"
          + "        return val\n\n"
          + "    def parse_factor(self) -> float:\n"
          + "        tok = self.peek()\n"
          + "        if tok is None:\n"
          + "            raise ValueError(\"unexpected end\")\n"
          + "        kind, val = tok\n"
          + "        if kind == \"NUM\":\n"
          + "            self.pos += 1\n"
          + "            return float(val)\n"
          + "        if kind == \"LPAREN\":\n"
          + "            self.pos += 1\n"
          + "            inner = self.parse_expr()\n"
          + "            if self.peek() != (\"RPAREN\", \")\"):\n"
          + "                raise ValueError(\"missing ')'\")\n"
          + "            self.pos += 1\n"
          + "            return inner\n"
          + "        raise ValueError(f\"unexpected token: {tok}\")\n\n\n"
          + "for expr in (\"3 + 4 * 2\", \"(3 + 4) * 2\", \"20 / 4 - 1\"):\n"
          + "    ans = MiniParser(mini_tokenize(expr)).parse_expr()\n"
          + "    print(f\"{expr} = {ans}\")",
        output: "3 + 4 * 2 = 11.0\n(3 + 4) * 2 = 14.0\n20 / 4 - 1 = 4.0",
        explain: "这个迷你解析器展示了递归下降的精髓：因为 `parse_expr` 先调 `parse_term`，所以 `3 + 4 * 2` 会自动先算出 `4 * 2 = 8` 再加 3；遇到 `(` 时 `parse_factor` 递归回调最顶层的 `parse_expr`，括号内的加减便顺理成章获得最高优先级。\n"
          + "在毕业挑战中，你需要在这个骨架上补齐变量标识符 IDENT 与环境查找、一元正负号、除零与尾部冗余 Token 校验，以及多行 `变量 = 表达式` 规则脚本执行器！"
      },
      pitfalls: [
        "把加减乘除写成右递归而不是 `while` 循环：`10 - 3 - 2` 如果右递归会算成 `10 - (3 - 2) = 9` 而不是左结合的 `5`，同级二元运算必须用 `while` 循环累积。",
        "忘了在 `parse()` 结尾校验 `self.pos == len(self.tokens)`：输入 `\"1 + 2 )\"` 或 `\"1 + 2 3\"` 时，解析器读完 `1 + 2` 就返回 3，漏报明显的语法错误。",
        "没在 `parse_factor` 里支持一元负号：像 `\"-(10 + 2)\"` 或 `\"-price\"` 会因为开头不是数字也不是 `(` 而直接报错；遇到 `(\"OP\", \"-\")` 递归返回 `-self.parse_factor()` 即可优雅支持（连 `--5` 都能算对）。",
        "直接修改调用者传入的 `init_env` 字典：在 `run_script` 里应先 `env = dict(init_env)` 复制一份再写入中间变量，避免污染外部状态。",
        "图省事偷偷调用 `eval()`：不仅违背本关禁令，更会把任意代码执行漏洞直接埋进规则引擎。"
      ],
      takeaways: [
        "解释器经典两段式：Tokenizer 将源码切分为 Token 流，Recursive Descent Parser 按优先级递归求值",
        "用 expr → term → factor 三层递归 + while 左结合循环，天然且严谨地处理优先级与括号嵌套",
        "在 parse_factor 中支持一元正负号与受控变量字典 env，彻底告别危险的 eval / exec",
        "完整的错误防线涵盖非法字符、括号不匹配、尾部冗余 Token、除零与未定义变量",
        "在表达式引擎之上叠加逐行赋值 `name = expr`，即可优雅构建安全可控的业务规则脚本解释器"
      ],
      questions: [
        {
          q: "在递归下降解析器中，`parse_expr` 处理 `+` / `-` 时为什么用 `while` 循环而不是写成 `return left - self.parse_expr()`？",
          options: [
            "因为 Python 函数不支持递归调用",
            "为了保证左结合性：`10 - 3 - 2` 应该算作 `(10 - 3) - 2 = 5`，右递归会错误算成 `10 - (3 - 2) = 9`",
            "因为 while 循环不能处理加法",
            "因为右递归无法支持整数"
          ],
          answer: 1,
          explain: "减法和除法都是左结合运算：`10 - 3 - 2` 必须先算 `10 - 3` 得 7 再减 2 得 5；若写成右递归 `left - parse_expr()` 会先算 `3 - 2 = 1`，得到错误结果 9，因此 B 正确。"
        },
        {
          q: "要让解析器正确支持 `-(10 + 2 * 5)` 和 `-x` 这类一元负号表达式，应该把一元负号处理放在哪一层？",
          options: [
            "放在 Tokenizer 里，把所有 `-` 直接删掉",
            "放在最高优先级的 `parse_factor` 里，消费 `-` 后递归调用 `return -self.parse_factor()`",
            "放在 `parse_expr` 结尾",
            "不需要处理，Python 会自动识别"
          ],
          answer: 1,
          explain: "一元正负号优先级高于乘除加减且可连续嵌套（如 `--5`、`- (a + b)`），放在 `parse_factor` 里递归调用自身即可自然且完整地支持，因此 B 对。"
        },
        {
          q: "为什么顶层入口 `parse()` 在调用完 `self.parse_expr()` 后，还必须检查 `self.pos == len(self.tokens)`？",
          options: [
            "为了释放 tokens 列表占用的内存",
            "防止像 `\"2 + 3 )\"` 或 `\"2 3\"` 这种后面残留未消费非法 Token 的错误表达式被静默放行",
            "因为 Python 要求类方法必须访问 self.pos 两次",
            "否则 `parse_expr()` 返回值会变成 None"
          ],
          answer: 1,
          explain: "`parse_expr()` 遇到不认识的后继 Token（如多余右括号 `)` 或多余数字 `3`）时会停止循环并返回当前结果，只有在入口检查全部 Token 都已消费完，才能捕获尾部语法错误，所以 B 正确。"
        }
      ],
      passRatio: 0.8,
      mission: "完成毕业大作：从零构建一个安全、零 eval 的迷你表达式求值与多行规则脚本解释器！\n"
        + "要求（本关严禁使用 `eval` 与 `exec`）：\n"
        + "1) 定义 `tokenize(text: str) -> list[tuple[str, str]]`：识别 `NUM`（整数或小数）、`IDENT`（变量名）、`OP`（`+ - * /`）、`LPAREN`（`(`）、`RPAREN`（`)`），跳过空白，遇到非法字符抛出 `ValueError`。\n"
        + "2) 定义递归下降解析器 `class Parser`：\n"
        + "   - `__init__(self, tokens, env)`：保存 `tokens`、`env` 与游标 `self.pos = 0`；\n"
        + "   - `parse(self) -> float`：调用 `parse_expr()` 后确认所有 Token 已被消费（否则抛 `ValueError`）；\n"
        + "   - `parse_expr(self) -> float`：左结合处理 `+` 和 `-`；\n"
        + "   - `parse_term(self) -> float`：左结合处理 `*` 和 `/`，除数为 0 时显式抛出 `ZeroDivisionError`；\n"
        + "   - `parse_factor(self) -> float`：支持一元 `+` / `-`（递归调用 `self.parse_factor()`）、数字 `NUM`、变量查找 `IDENT`（不在 `env` 中抛出 `KeyError`）以及括号子表达式 `'(' parse_expr() ')'`。\n"
        + "3) 定义 `eval_expr(text: str, env: dict[str, float] | None = None) -> float`：串联 `tokenize` 与 `Parser` 返回求值结果。\n"
        + "4) 定义 `run_script(lines: list[str], init_env: dict[str, float]) -> dict[str, float]`：复制 `init_env`，逐行跳过空行与 `#` 注释行，按 `name = expr` 求值并写入新环境字典，返回最终环境。\n"
        + "5) 运行以下 5 项验收并输出五行：\n"
        + "   - `env1 = {\"price\": 120.0, \"qty\": 3.0, \"discount\": 0.15}`：\n"
        + "     求值 `\"price * qty * (1 - discount)\"` 输出 `expr1=306.00`；\n"
        + "     求值 `\"-(10 + 2 * 5) / 4\"` 输出 `expr2=-5.00`；\n"
        + "     捕获 `\"10 / (5 - 5)\"` 的 `ZeroDivisionError` 输出 `div0=ERROR:ZeroDivisionError`；\n"
        + "     捕获 `\"tax + 1\"` 的 `KeyError` 输出 `undef=ERROR:KeyError`；\n"
        + "   - 用 `init_env = {\"base\": 200.0, \"vip_off\": 0.2, \"shipping\": 15.0}` 执行规则脚本：\n"
        + "     `discounted = base * (1 - vip_off)`、`tax = discounted * 0.1`、`final_total = discounted + tax + shipping`，输出：\n"
        + "     `script: discounted=160.00 tax=16.00 final_total=191.00`",
      starter: "import re\n\n"
        + "# TODO: 定义覆盖 NUM, IDENT, OP, LPAREN, RPAREN, SKIP, BAD 的正则\n\n\n"
        + "def tokenize(text: str) -> list[tuple[str, str]]:\n"
        + "    # TODO: 切分 Token 列表，非法字符抛 ValueError\n"
        + "    pass\n\n\n"
        + "class Parser:\n"
        + "    # TODO: 实现 __init__, parse, parse_expr, parse_term, parse_factor\n"
        + "    pass\n\n\n"
        + "def eval_expr(text: str, env: dict[str, float] | None = None) -> float:\n"
        + "    # TODO: 串联 tokenize 和 Parser.parse()\n"
        + "    pass\n\n\n"
        + "def run_script(lines: list[str], init_env: dict[str, float]) -> dict[str, float]:\n"
        + "    # TODO: 复制 init_env，逐行执行 name = expr 规则并返回最终环境\n"
        + "    pass\n\n\n"
        + "# TODO: 运行题目给定的 5 项验收测试并按格式打印五行\n",
      hint: "在 parse_factor 中先判断当前 token 是否为 ('OP', '+') 或 ('OP', '-')：若是，消费该符号后直接 `return self.parse_factor()` 或 `return -self.parse_factor()`；若是 IDENT，先检查 `if val not in self.env: raise KeyError(val)` 再返回 `float(self.env[val])`。run_script 中对每行去空白后，若空或以 '#' 开头就跳过，否则 `name, expr_str = stripped.split(\"=\", 1)`。",
      check: {
        forbid: ["eval", "exec"],
        calls: ["tokenize", "eval_expr", "run_script"],
        require: {
          class: ["Parser"],
          methods: ["parse", "parse_expr", "parse_term", "parse_factor"],
          funcs: ["tokenize", "eval_expr", "run_script"],
          dict: true,
          raise: true,
          try: true,
          except: true,
          recursion: true
        },
        minLines: 55,
        message: "本关禁止使用 eval/exec；需要完整实现 tokenize、递归下降解析器 Parser（含 parse/parse_expr/parse_term/parse_factor 及真正递归）、eval_expr 与 run_script，并做好异常验证。",
        ok: "毕业大作圆满通关！你已经亲手用纯 Python 造出了安全可控的表达式与规则脚本解释器！"
      },
      expectedOutput: "expr1=306.00\n"
        + "expr2=-5.00\n"
        + "div0=ERROR:ZeroDivisionError\n"
        + "undef=ERROR:KeyError\n"
        + "script: discounted=160.00 tax=16.00 final_total=191.00",
      solution: "import re\n\n"
        + "TOKEN_RE = re.compile(\n"
        + "    r\"(?P<NUM>\\d+(?:\\.\\d+)?)\"\n"
        + "    r\"|(?P<IDENT>[A-Za-z_][A-Za-z0-9_]*)\"\n"
        + "    r\"|(?P<OP>[+\\-*/])\"\n"
        + "    r\"|(?P<LPAREN>\\()\"\n"
        + "    r\"|(?P<RPAREN>\\))\"\n"
        + "    r\"|(?P<SKIP>\\s+)\"\n"
        + "    r\"|(?P<BAD>.)\"\n"
        + ")\n\n\n"
        + "def tokenize(text: str) -> list[tuple[str, str]]:\n"
        + "    tokens = []\n"
        + "    for m in TOKEN_RE.finditer(text):\n"
        + "        kind = m.lastgroup\n"
        + "        val = m.group()\n"
        + "        if kind == \"SKIP\":\n"
        + "            continue\n"
        + "        if kind == \"BAD\":\n"
        + "            raise ValueError(f\"unexpected char: {val}\")\n"
        + "        tokens.append((kind, val))\n"
        + "    return tokens\n\n\n"
        + "class Parser:\n"
        + "    def __init__(self, tokens: list[tuple[str, str]], env: dict[str, float]):\n"
        + "        self.tokens = tokens\n"
        + "        self.env = env\n"
        + "        self.pos = 0\n\n"
        + "    def peek(self):\n"
        + "        return self.tokens[self.pos] if self.pos < len(self.tokens) else None\n\n"
        + "    def consume(self):\n"
        + "        tok = self.tokens[self.pos]\n"
        + "        self.pos += 1\n"
        + "        return tok\n\n"
        + "    def parse(self) -> float:\n"
        + "        result = self.parse_expr()\n"
        + "        if self.pos != len(self.tokens):\n"
        + "            raise ValueError(f\"unexpected trailing token: {self.peek()}\")\n"
        + "        return result\n\n"
        + "    def parse_expr(self) -> float:\n"
        + "        val = self.parse_term()\n"
        + "        while self.peek() in ((\"OP\", \"+\"), (\"OP\", \"-\")):\n"
        + "            _, op = self.consume()\n"
        + "            rhs = self.parse_term()\n"
        + "            val = val + rhs if op == \"+\" else val - rhs\n"
        + "        return val\n\n"
        + "    def parse_term(self) -> float:\n"
        + "        val = self.parse_factor()\n"
        + "        while self.peek() in ((\"OP\", \"*\"), (\"OP\", \"/\")):\n"
        + "            _, op = self.consume()\n"
        + "            rhs = self.parse_factor()\n"
        + "            if op == \"/\":\n"
        + "                if rhs == 0:\n"
        + "                    raise ZeroDivisionError(\"division by zero\")\n"
        + "                val = val / rhs\n"
        + "            else:\n"
        + "                val = val * rhs\n"
        + "        return val\n\n"
        + "    def parse_factor(self) -> float:\n"
        + "        tok = self.peek()\n"
        + "        if tok is None:\n"
        + "            raise ValueError(\"unexpected end of expression\")\n"
        + "        kind, val = tok\n"
        + "        if kind == \"OP\" and val in (\"+\", \"-\"):\n"
        + "            self.consume()\n"
        + "            operand = self.parse_factor()\n"
        + "            return operand if val == \"+\" else -operand\n"
        + "        if kind == \"NUM\":\n"
        + "            self.consume()\n"
        + "            return float(val)\n"
        + "        if kind == \"IDENT\":\n"
        + "            self.consume()\n"
        + "            if val not in self.env:\n"
        + "                raise KeyError(f\"unknown variable: {val}\")\n"
        + "            return float(self.env[val])\n"
        + "        if kind == \"LPAREN\":\n"
        + "            self.consume()\n"
        + "            inner = self.parse_expr()\n"
        + "            if self.peek() != (\"RPAREN\", \")\"):\n"
        + "                raise ValueError(\"missing closing ')'\")\n"
        + "            self.consume()\n"
        + "            return inner\n"
        + "        raise ValueError(f\"unexpected token: {tok}\")\n\n\n"
        + "def eval_expr(text: str, env: dict[str, float] | None = None) -> float:\n"
        + "    tokens = tokenize(text)\n"
        + "    return Parser(tokens, env or {}).parse()\n\n\n"
        + "def run_script(lines: list[str], init_env: dict[str, float]) -> dict[str, float]:\n"
        + "    env = dict(init_env)\n"
        + "    for raw in lines:\n"
        + "        line = raw.strip()\n"
        + "        if not line or line.startswith(\"#\"):\n"
        + "            continue\n"
        + "        if \"=\" not in line:\n"
        + "            raise ValueError(f\"invalid rule line: {line}\")\n"
        + "        name, expr_str = line.split(\"=\", 1)\n"
        + "        env[name.strip()] = eval_expr(expr_str, env)\n"
        + "    return env\n\n\n"
        + "env1 = {\"price\": 120.0, \"qty\": 3.0, \"discount\": 0.15}\n"
        + "print(f\"expr1={eval_expr('price * qty * (1 - discount)', env1):.2f}\")\n"
        + "print(f\"expr2={eval_expr('-(10 + 2 * 5) / 4', env1):.2f}\")\n\n"
        + "try:\n"
        + "    eval_expr(\"10 / (5 - 5)\", env1)\n"
        + "except ZeroDivisionError:\n"
        + "    print(\"div0=ERROR:ZeroDivisionError\")\n\n"
        + "try:\n"
        + "    eval_expr(\"tax + 1\", env1)\n"
        + "except KeyError:\n"
        + "    print(\"undef=ERROR:KeyError\")\n\n"
        + "rules = [\n"
        + "    \"# pricing rule script\",\n"
        + "    \"discounted = base * (1 - vip_off)\",\n"
        + "    \"tax = discounted * 0.1\",\n"
        + "    \"final_total = discounted + tax + shipping\",\n"
        + "]\n"
        + "final_env = run_script(rules, {\"base\": 200.0, \"vip_off\": 0.2, \"shipping\": 15.0})\n"
        + "print(\n"
        + "    f\"script: discounted={final_env['discounted']:.2f} \"\n"
        + "    f\"tax={final_env['tax']:.2f} final_total={final_env['final_total']:.2f}\"\n"
        + ")",
      mastery: [
        "能独立实现基于正则的词法分析器，将源码转为类型明确的 Token 流",
        "能用递归下降法严谨处理四则运算优先级、左结合性、括号嵌套与一元负号",
        "能在零 eval 的前提下构建支持受控变量环境与多行赋值的安全规则解释器"
      ]
    }
  ]
});
