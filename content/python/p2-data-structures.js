/* ============================================================================
 * HT Lab · Python 课程 · 模块 2 · 核心数据结构
 * 关卡 id：17–24（每关内置零基础拆解卡 beginner）
 * 每关示例代码与标准答案均在 Python 3 标准库环境下真实运行验证。
 * ==========================================================================*/
window.PYTHON_MODULES = window.PYTHON_MODULES || [];
window.PYTHON_MODULES.push({
  id: "p2",
  name: "模块 2 · 核心数据结构",
  levels: [
    {
      id: 17,
      title: "列表 list 基础：增删改查与切片",
      minutes: 15,
      gist: "掌握 Python 最常用的有序可变容器 list：学会正负索引、切片截取与反转，以及 append、extend、insert、pop、remove 等增删改操作。",
      lesson: "在 Python 里，当你需要按顺序保存一组数据时，首选容器就是「列表」（list）。用方括号把元素隔开写出来，比如 nums = [10, 20, 30]，就是一个列表。列表是**有序且可变**的：元素按放入顺序编号，创建后随时可以增删改。\n"
        + "访问单个元素用下标索引：正索引从 0 开始，负索引从末尾倒数（-1 表示最后一个元素）。如果想一次取出一段连续元素，就用「切片」：==lst[start:stop:step]== 遵循「左闭右开」规则，包含 start 而不包含 stop，且会返回一个**全新的列表**。省略边界时极其顺手：lst[:3] 取前 3 项，lst[-2:] 取后 2 项，lst[::-1] 直接得到反转副本。\n"
        + "列表的常用修改方法各有分工：append(x) 在末尾追加**单个元素**；extend(seq) 把另一个序列里的元素**逐个展开**拼到末尾；insert(i, x) 把元素插到索引 i 处，后面的元素整体后移；remove(x) 按**值**删除第一个匹配项（找不到会报 ValueError）；pop(i) 按**索引**弹出并**返回**该元素，不传参默认弹出最后一个。\n"
        + "切片不仅能读，还能直接赋值修改原列表，例如 lst[1:3] = ['x', 'y', 'z'] 可以原地替换一段区间，甚至改变列表长度。\n"
        + "注意：append、extend、insert、remove 都是!!原地修改!!列表，它们的返回值都是 None！新手最容易写出 nums = nums.append(4)，结果把整个列表覆盖成了 None。\n"
        + "记住：想「接一个元素」用 append，想「合并另一串元素」用 extend；要拿走并继续使用被删的值，用 pop()。",
      beginner: {
        idea: "把列表想成一排带编号的储物格：从左往右是 0、1、2，从右往左是 -1、-2；append 在队尾加一格，extend 把另一排格子接过来，切片则是按区间拍一张新照片。",
        read: [
          "先看前四行：依次演示 append（末尾加 1 项）、extend（末尾合并多 项）和 insert（插队到指定位置），每次打印都能看到列表原地变长。",
          "再看 pop 和 remove：pop() 会把弹出的元素交回来，所以可以用变量接住；remove 按内容删，没有返回值。",
          "接着看切片：items[1:3] 含下标 1 不含下标 3，items[::-1] 用步长 -1 倒着走一遍得到反转新列表。",
          "最后看切片赋值 items[1:3] = [...]：它直接把原列表里对应的那一小段换掉。"
        ],
        steps: [
          "保留框架里的 tasks 初始列表，按题目顺序逐行调用 append、extend、insert、remove。",
          "调用 tasks.pop() 时记得用变量 last 接住返回值，后面打印要用到它。",
          "用切片 tasks[:3] 取出前 3 项存入 top3，用 tasks[::-1] 得到反转列表存入 rev。",
          "按题目要求的 4 行前缀格式打印，在本机运行并与预期输出逐字核对。"
        ],
        pitfall: "千万别写 tasks = tasks.append('deploy')！append 和 remove 的返回值都是 None，直接单独写成一行 tasks.append('deploy') 就行。"
      },
      example: {
        code: "items = [\"a\", \"b\", \"c\"]\n"
          + "items.append(\"d\")\n"
          + "items.extend([\"e\", \"f\"])\n"
          + "items.insert(1, \"x\")\n"
          + "print(\"after add:\", items)\n\n"
          + "removed = items.pop()\n"
          + "items.remove(\"x\")\n"
          + "print(\"popped:\", removed, \"now:\", items)\n\n"
          + "print(\"slice 1:4 ->\", items[1:4])\n"
          + "print(\"reversed ->\", items[::-1])\n\n"
          + "items[1:3] = [\"B\", \"C\", \"C2\"]\n"
          + "print(\"replaced:\", items)",
        output: "after add: ['a', 'x', 'b', 'c', 'd', 'e', 'f']\npopped: f now: ['a', 'b', 'c', 'd', 'e']\nslice 1:4 -> ['b', 'c', 'd']\nreversed -> ['e', 'd', 'c', 'b', 'a']\nreplaced: ['a', 'B', 'C', 'C2', 'd', 'e']",
        explain: "第 1–4 行展示了三种添加方式：append 把 'd' 放队尾，extend 把 ['e', 'f'] 拆开拼进队尾，insert(1, 'x') 插到下标 1 处。\n"
          + "第 7–8 行对比了两种删除：pop() 默认弹出队尾 'f' 并返回给变量 removed；remove('x') 按值删除第一个 'x'。\n"
          + "第 11–12 行演示切片读取：items[1:4] 取下标 1、2、3 三个元素；items[::-1] 生成反转新列表，不会改乱原列表 items。\n"
          + "第 14–15 行用切片赋值把下标 1、2 两个位置原地替换成了 3 个新元素，列表长度随之自动调整。"
      },
      pitfalls: [
        "把原地修改方法当成有返回值：写出 nums = nums.append(5) 或 nums = nums.remove(2)，导致 nums 变成 None。",
        "混淆 append 和 extend：对 [1, 2] 调用 append([3, 4]) 会得到嵌套列表 [1, 2, [3, 4]]，而不是 [1, 2, 3, 4]。",
        "切片越界恐惧与索引越界混淆：直接取 lst[99] 会报 IndexError，但切片 lst[:99] 不会报错，只会自动截到末尾。",
        "remove 删除不存在的值会直接抛 ValueError；不确定元素是否存在时应先用 x in lst 判断。",
        "以为 lst[::-1] 会原地反转原列表：切片总是返回新列表，原地反转请用 lst.reverse()。"
      ],
      takeaways: [
        "list 是有序可变容器，支持正索引（0 起）和负索引（-1 为末尾）",
        "append 加单个元素、extend 合并可迭代对象、insert 指定位置插入，均原地修改并返回 None",
        "pop 按索引弹出并返回值，remove 按值删首个匹配项",
        "切片 lst[start:stop:step] 左闭右开且返回新列表，lst[::-1] 可快速反转，切片赋值可原地替换区间"
      ],
      questions: [
        {
          q: "执行代码 nums = [1, 2]; res = nums.append([3, 4]) 后，nums 和 res 分别是？",
          options: [
            "nums 为 [1, 2, 3, 4]，res 为 [1, 2, 3, 4]",
            "nums 为 [1, 2, [3, 4]]，res 为 None",
            "nums 为 [1, 2, 3, 4]，res 为 None",
            "nums 为 [1, 2]，res 为 [1, 2, [3, 4]]"
          ],
          answer: 1,
          explain: "append 会把实参 [3, 4] 当成「单个元素」原样追加到末尾，因此 nums 变成嵌套列表 [1, 2, [3, 4]]；同时 append 原地修改列表且返回 None，所以 res 是 None。A 和 C 混淆了 append 与 extend 的效果；D 误以为 append 不改原列表而返回新列表。"
        },
        {
          q: "已知 data = [10, 20, 30, 40, 50]，表达式 data[1:4] 的结果是？",
          options: [
            "[10, 20, 30, 40]",
            "[20, 30, 40, 50]",
            "[20, 30, 40]",
            "[20, 30]"
          ],
          answer: 2,
          explain: "Python 索引从 0 开始，下标 1 是 20、下标 2 是 30、下标 3 是 40；切片 [1:4] 遵循左闭右开规则，包含下标 1 但不包含下标 4（50），所以结果是 [20, 30, 40]。A 误从 1 开始计数；B 把右边界当成了闭区间；D 少算了下标 3。"
        },
        {
          q: "想删掉列表末尾元素，并且把被删掉的值存进变量 last，最合适的写法是？",
          options: [
            "last = lst.remove(-1)",
            "last = lst.pop()",
            "last = del lst[-1]",
            "last = lst[:-1]"
          ],
          answer: 1,
          explain: "lst.pop() 默认删除列表最后一个元素并将其作为返回值交回，正好满足需求。A 错：remove 按元素「值」删除（会去找值等于 -1 的项）且返回 None；C 错：del 是语句不是表达式，不能写在赋值右边；D 错：切片返回去掉末尾元素后的剩余列表，既没改原列表也不是被删的末尾值。"
        }
      ],
      passRatio: 0.8,
      mission: "模拟一个待办清单的增删改查流程，起点为 tasks = [\"read\", \"code\", \"test\"]：\n"
        + "1) 用 append 在末尾添加 \"deploy\"；\n"
        + "2) 用 extend 合并列表 [\"review\", \"docs\"]；\n"
        + "3) 用 insert 在索引 1 的位置插入 \"design\"；\n"
        + "4) 用 remove 删除 \"test\"；\n"
        + "5) 用 pop() 弹出最后一个元素并存入变量 last；\n"
        + "6) 用切片取得前 3 项 top3 = tasks[:3] 和反转副本 rev = tasks[::-1]；\n"
        + "7) 按以下 4 行格式打印结果：\n"
        + "tasks: ['read', 'design', 'code', 'deploy', 'review']\n"
        + "popped: docs\n"
        + "top3: ['read', 'design', 'code']\n"
        + "rev: ['review', 'deploy', 'code', 'design', 'read']",
      starter: "tasks = [\"read\", \"code\", \"test\"]\n\n"
        + "# 1. 使用 append / extend / insert / remove / pop 修改 tasks\n\n"
        + "# 2. 使用切片得到 top3 和 rev，并按要求打印 4 行\n",
      hint: "注意操作顺序：先 append(\"deploy\")，再 extend([\"review\", \"docs\"])，再 insert(1, \"design\")，再 remove(\"test\")，最后 last = tasks.pop()。切片写法分别是 tasks[:3] 和 tasks[::-1]。",
      check: {
        require: { list: true, slice: true },
        calls: [".append", ".extend", ".insert", ".remove", ".pop", "print"],
        minLines: 8,
        message: "需要按题目要求依次使用 append、extend、insert、remove、pop、切片和 print。",
        ok: "列表增删改和切片操作全都到位，结构清晰。"
      },
      expectedOutput: "tasks: ['read', 'design', 'code', 'deploy', 'review']\npopped: docs\ntop3: ['read', 'design', 'code']\nrev: ['review', 'deploy', 'code', 'design', 'read']",
      solution: "tasks = [\"read\", \"code\", \"test\"]\n"
        + "tasks.append(\"deploy\")\n"
        + "tasks.extend([\"review\", \"docs\"])\n"
        + "tasks.insert(1, \"design\")\n"
        + "tasks.remove(\"test\")\n"
        + "last = tasks.pop()\n"
        + "top3 = tasks[:3]\n"
        + "rev = tasks[::-1]\n\n"
        + "print(\"tasks:\", tasks)\n"
        + "print(\"popped:\", last)\n"
        + "print(\"top3:\", top3)\n"
        + "print(\"rev:\", rev)",
      mastery: [
        "能准确区分 append 与 extend、pop 与 remove 的行为与返回值差异",
        "能熟练使用正负索引、区间切片、[::-1] 反转与切片赋值",
        "不再犯 lst = lst.append(...) 把列表覆盖成 None 的错误"
      ]
    },
    {
      id: 18,
      title: "列表排序、拷贝与别名陷阱",
      minutes: 16,
      gist: "分清 sort() 原地排序与 sorted() 返回新列表，学会用 key 自定义排序规则，并彻底搞懂别名、浅拷贝与深拷贝的区别。",
      lesson: "给列表排序时，Python 提供了一对极易混淆的双胞胎：==list.sort()== 会**原地修改**原列表并返回 None；内置函数 ==sorted(iterable)== 绝不改动原数据，而是返回一个排好序的新列表（而且元组、集合、字典都能传给 sorted）。两者都支持 reverse=True 降序，以及最强大的 key 参数。\n"
        + "参数 key 接收一个「提取比较依据的函数」，Python 会先把每个元素交给 key 函数算一个评分，再按评分排序。比如按字符串长度排序写 sorted(words, key=len)，忽略大小写写 key=str.lower。Python 底层使用稳定的「Timsort」算法：当两个元素的 key 值相同时，会严格保持它们原来的先后顺序。\n"
        + "接下来是 Python 新手必踩的「别名陷阱」：写下 b = a 时，Python **并不会复制列表**，只是给内存里同一个列表贴了第二张名字标签（此时 b is a 为 True）。往 b 里改元素，a 会跟着一起变！\n"
        + "要真正复制一份独立列表，一维列表可以用「浅拷贝」：a.copy()、a[:] 或 list(a)。但如果列表里还套着子列表（二维表格、嵌套结构），浅拷贝只复制了最外层的「壳」，里面的子列表依然是共享引用！改内层元素时，原表和浅拷贝副本还是会互相串味。\n"
        + "核心：只要存在嵌套可变容器并需要彻底隔离修改，就导入标准库 copy 模块，使用 ==copy.deepcopy(a)== 进行「深拷贝」，递归复制每一层对象。\n"
        + "记住：保留原列表用 sorted()，节省内存原地排用 .sort()；一维复制用 .copy()，嵌套隔离用 copy.deepcopy()。",
      beginner: {
        idea: "把 b = a 想成同一把钥匙配了两个标签；浅拷贝是换了个新书包但里面的文具盒还是公用的；深拷贝才是连书包带文具盒全都买一套新的。",
        read: [
          "先看排序两行：sorted(words, key=len) 生成了新列表 by_len，原列表 words 纹丝不动；而 nums.sort(reverse=True) 直接把 nums 自己改成了降序。",
          "再看别名与浅拷贝对比：alias = grid 后修改 alias[0][0]，grid 跟着变；shallow = grid.copy() 后虽然外层是新列表，改内层 shallow[0][0] 依然会波及 grid。",
          "最后看 deep = copy.deepcopy(grid)：之后无论怎么改 grid[0][0]，deep 都稳如泰山。"
        ],
        steps: [
          "先在文件顶部写 import copy，准备好深拷贝工具。",
          "用 sorted(words, key=len) 算出 by_len，再用 alpha = words.copy() 复制一份后对 alpha 调用 .sort(reverse=True)。",
          "用 backup = copy.deepcopy(grid) 备份二维成绩表，然后把 grid[0][1] 改成 100。",
          "按题目给定的 5 行标签依次打印 words、by_len、alpha、grid 和 backup，确认 words 和 backup 都没有被改动。"
        ],
        pitfall: "别把 alpha = words.sort(reverse=True) 当成能拿到排序结果的写法——sort() 返回 None！应该先 alpha = words.copy()，下一行再写 alpha.sort(reverse=True)。"
      },
      example: {
        code: "import copy\n\n"
          + "words = [\"cat\", \"hippo\", \"dog\", \"ant\"]\n"
          + "by_len = sorted(words, key=len)\n"
          + "print(\"origin:\", words)\n"
          + "print(\"by_len:\", by_len)\n\n"
          + "nums = [3, 1, 4, 2]\n"
          + "nums.sort(reverse=True)\n"
          + "print(\"desc:\", nums)\n\n"
          + "grid = [[1, 2], [3, 4]]\n"
          + "shallow = grid.copy()\n"
          + "deep = copy.deepcopy(grid)\n"
          + "grid[0][0] = 99\n"
          + "print(\"grid:\", grid)\n"
          + "print(\"shallow:\", shallow)\n"
          + "print(\"deep:\", deep)",
        output: "origin: ['cat', 'hippo', 'dog', 'ant']\nby_len: ['cat', 'dog', 'ant', 'hippo']\ndesc: [4, 3, 2, 1]\ngrid: [[99, 2], [3, 4]]\nshallow: [[99, 2], [3, 4]]\ndeep: [[1, 2], [3, 4]]",
        explain: "第 4 行 sorted(words, key=len) 按长度升序排，三个长度为 3 的词仍保留原来的先后顺序 cat → dog → ant，体现了 Python 排序的稳定性，且原列表 words 未变。\n"
          + "第 9 行 nums.sort(reverse=True) 原地把 nums 排成降序。\n"
          + "第 12–18 行直观对比了浅拷贝和深拷贝：修改 grid[0][0] = 99 后，shallow 的第一个子列表也被改成了 99（因为共享内层列表引用），只有 deep 保持 [[1, 2], [3, 4]] 不受影响。"
      },
      pitfalls: [
        "写出 res = nums.sort()：sort() 原地排序后返回 None，想要返回新列表必须用 sorted(nums)。",
        "写 key=len() 而不是 key=len：key 要的是函数对象本身，加上括号会立刻调用 len() 并报 TypeError。",
        "用 b = a 以为复制了列表：其实只是起别名，对 b 的 append 或赋值会直接改坏 a。",
        "用 a.copy() 或 a[:] 拷贝二维嵌套列表：浅拷贝只复制外层列表，内层子列表依然共享，修改内层元素仍会互相影响。",
        "在嵌套矩阵初始化时写 [[0] * 3] * 2：两行其实是同一个子列表的两次引用，改一行全表跟着变，正确写法是用列表推导式 [[0] * 3 for _ in range(2)]。"
      ],
      takeaways: [
        "sort() 原地排序返回 None；sorted() 不改原对象，返回排好序的新列表",
        "key= 传入函数对象（如 key=len），Python 排序稳定，同 key 保持原顺序",
        "b = a 只是别名共享同一对象；.copy() / [:] 是浅拷贝，仅隔离最外层",
        "嵌套可变容器必须用 copy.deepcopy() 深拷贝才能彻底隔离修改"
      ],
      questions: [
        {
          q: "执行 a = [3, 1, 2]; b = a.sort() 后，a 和 b 的值分别是？",
          options: [
            "a 为 [3, 1, 2]，b 为 [1, 2, 3]",
            "a 为 [1, 2, 3]，b 为 [1, 2, 3]",
            "a 为 [1, 2, 3]，b 为 None",
            "代码会报 TypeError"
          ],
          answer: 2,
          explain: "list.sort() 会原地把 a 改成 [1, 2, 3]，并固定返回 None，所以 b 接到的是 None。A 把 sort() 当成了 sorted()；B 误以为既原地修改又返回排序后的列表；D 错，整数列表完全可以正常排序。"
        },
        {
          q: "执行 m = [[1, 2], [3, 4]]; s = m.copy(); s[0].append(9) 后，m 的值是？",
          options: [
            "[[1, 2], [3, 4]]",
            "[[1, 2, 9], [3, 4]]",
            "[[1, 2], [3, 4], 9]",
            "报错，因为浅拷贝列表只读"
          ],
          answer: 1,
          explain: "m.copy() 是浅拷贝，s 和 m 虽然是两个外层列表，但 s[0] 和 m[0] 指向同一个内层列表对象 [1, 2]。对 s[0] 调用 append(9) 会直接修改那个共享的内层列表，因此 m 也变成 [[1, 2, 9], [3, 4]]。A 是深拷贝 deepcopy 的结果；C 混淆了 s.append(9) 和 s[0].append(9)；D 错，浅拷贝出来的列表完全可写。"
        },
        {
          q: "想把 words = ['bb', 'a', 'ccc', 'dd'] 按长度升序排，且不修改 words 原列表，正确的写法是？",
          options: [
            "words.sort(key=len)",
            "sorted(words, key=len())",
            "sorted(words, key=len)",
            "words.sorted(key=len)"
          ],
          answer: 2,
          explain: "sorted(words, key=len) 不修改原列表，返回新列表 ['a', 'bb', 'dd', 'ccc']，且传入函数对象 len 而不是调用结果。A 会原地修改 words；B 在 len 后加了括号会立刻报错；D 错，列表没有 .sorted() 方法，sorted 是内置函数。"
        }
      ],
      passRatio: 0.8,
      mission: "完成下面的排序与拷贝隔离实验：\n"
        + "1) 导入 copy 模块；\n"
        + "2) 给定 words = [\"pear\", \"fig\", \"apple\", \"kiwi\", \"banana\"]：\n"
        + "   - 用 sorted(..., key=len) 生成按长度升序的新列表 by_len（不得修改 words）；\n"
        + "   - 用 words.copy() 复制出 alpha，再对 alpha 原地调用 .sort(reverse=True) 按字母降序排；\n"
        + "3) 给定嵌套成绩表 grid = [[80, 90], [70, 85]]：\n"
        + "   - 用 copy.deepcopy(grid) 得到完全独立的副本 backup；\n"
        + "   - 将 grid[0][1] 修改为 100；\n"
        + "4) 按以下 5 行格式打印：\n"
        + "words: ['pear', 'fig', 'apple', 'kiwi', 'banana']\n"
        + "by_len: ['fig', 'pear', 'kiwi', 'apple', 'banana']\n"
        + "alpha: ['pear', 'kiwi', 'fig', 'banana', 'apple']\n"
        + "grid: [[80, 100], [70, 85]]\n"
        + "backup: [[80, 90], [70, 85]]",
      starter: "import copy\n\n"
        + "words = [\"pear\", \"fig\", \"apple\", \"kiwi\", \"banana\"]\n"
        + "grid = [[80, 90], [70, 85]]\n\n"
        + "# 1. 用 sorted(..., key=len) 生成 by_len，用 copy() + sort(reverse=True) 生成 alpha\n\n"
        + "# 2. 用 copy.deepcopy(grid) 生成 backup，再改 grid[0][1] = 100，最后打印 5 行\n",
      hint: "by_len = sorted(words, key=len)；alpha = words.copy() 后另起一行写 alpha.sort(reverse=True)；深拷贝写 backup = copy.deepcopy(grid)，先深拷贝再改 grid[0][1] = 100。",
      check: {
        imports: ["copy"],
        require: { list: true },
        calls: ["sorted", ".sort", ".copy", "deepcopy", "print"],
        patterns: [
          ["\\bkey\\s*=", "sorted() 需要传入 key= 参数指定按长度排序。"],
          ["\\breverse\\s*=\\s*True", "alpha.sort() 需要传入 reverse=True 实现降序排序。"]
        ],
        minLines: 10,
        message: "需要导入 copy，使用 sorted(key=...)、copy()、sort(reverse=True) 与 deepcopy()。",
        ok: "排序与深浅拷贝隔离全部正确实现。"
      },
      expectedOutput: "words: ['pear', 'fig', 'apple', 'kiwi', 'banana']\nby_len: ['fig', 'pear', 'kiwi', 'apple', 'banana']\nalpha: ['pear', 'kiwi', 'fig', 'banana', 'apple']\ngrid: [[80, 100], [70, 85]]\nbackup: [[80, 90], [70, 85]]",
      solution: "import copy\n\n"
        + "words = [\"pear\", \"fig\", \"apple\", \"kiwi\", \"banana\"]\n"
        + "by_len = sorted(words, key=len)\n"
        + "alpha = words.copy()\n"
        + "alpha.sort(reverse=True)\n\n"
        + "grid = [[80, 90], [70, 85]]\n"
        + "backup = copy.deepcopy(grid)\n"
        + "grid[0][1] = 100\n\n"
        + "print(\"words:\", words)\n"
        + "print(\"by_len:\", by_len)\n"
        + "print(\"alpha:\", alpha)\n"
        + "print(\"grid:\", grid)\n"
        + "print(\"backup:\", backup)",
      mastery: [
        "能根据是否需要保留原数据，在 sort() 与 sorted() 之间做出正确选择",
        "能用 key= 函数对象和 reverse=True 灵活定制排序规则",
        "能清晰解释别名、浅拷贝与深拷贝的内存引用差异，并在嵌套场景下正确使用 deepcopy"
      ]
    },
    {
      id: 19,
      title: "元组 tuple 与序列解包",
      minutes: 14,
      gist: "理解不可变序列 tuple 的设计价值，避开单元素元组忘写逗号的坑，并用多值交换与星号解包写出优雅的 Python 代码。",
      lesson: "「元组」（tuple）和列表一样是有序序列，支持下标索引、切片和 len()，但核心区别在于元组是**不可变**的：创建之后不能增删元素，也不能给某个位置重新赋值。正因为不可变，元组特别适合表达「结构固定的一条记录」，比如二维坐标 (3, 5)、RGB 颜色 (255, 128, 0)，并且当内部元素全部不可变时，元组还能直接当作字典的键。\n"
        + "创建元组时有一个极其经典的语法细节：==真正定义元组的是逗号，而不是圆括号==！写 (42) 得到的只是一个带括号的整数 int，必须加上逗号写成 ==(42,)== 才是单元素元组；空元组写成 () 或 tuple()。\n"
        + "配合元组，Python 最优雅的日常技巧就是「序列解包」（Unpacking）：把右边序列里的元素按位置一次性拆给左边的多个变量，例如 x, y = (10, 20)。由此衍生出 Python 标志性的**多值交换**写法：a, b = b, a，背后其实先悄悄打包成临时元组 (b, a)，再解包回 a 和 b，完全不需要中间变量 temp。\n"
        + "当序列长度不固定，只想抓两头、把中间打包时，就用「星号解包」：first, *middle, last = seq。无论中间剩下几个元素（哪怕是 0 个或 1 个），带星号的变量永远会收到一个 ==list==。\n"
        + "注意：同一条解包赋值语句中!!最多只能有一个带星号的变量!!；如果元组里套了一个列表，比如 t = ([1, 2], 3)，t[0] 不能换成别的对象，但 t[0].append(9) 仍会修改那个内层列表。\n"
        + "记住：单元素元组一定要补逗号 (x,)；不想用的解包占位符习惯用下划线 _ 表示。",
      beginner: {
        idea: "把元组想成「塑封起来的档案卡」：内容定型不能涂改，安全又省内存；序列解包则是把档案卡上的字段一键拆到对应变量里。",
        read: [
          "先看前两行对比：(42) 类型是 int，加了一个逗号的 (42,) 才是 tuple。",
          "再看坐标解包和值交换：x, y = point 一次拆出两个数，a, b = b, a 一行完成交换。",
          "接着看星号解包 head, *body, tail = nums：首尾各拿一个，中间剩余的 20、30、40 自动收进列表 body。",
          "最后看元组作字典键：坐标元组 (2, 3) 可以放进字典里记录地图格子，换成列表 [2, 3] 则会报错。"
        ],
        steps: [
          "先创建单元素元组 single = (\"Py\",)，千万别漏掉括号里末尾那个英文逗号。",
          "定义 left, right = \"A\", \"B\"，下一行直接写 left, right = right, left 完成交换。",
          "把 scores = (95, 88, 91, 76, 84) 用 first, *middle, last = scores 星号解包。",
          "用 sum(middle) / len(middle) 算出中间元素平均值，按题目要求的 4 行格式打印。"
        ],
        pitfall: "把 single = (\"Py\") 漏写了逗号，打印出来就会是 Py str 而不是 ('Py',) tuple；此外，平均值记得保留 1 位小数（如 f\"{avg:.1f}\"）。"
      },
      example: {
        code: "not_tuple = (42)\n"
          + "one_tuple = (42,)\n"
          + "print(type(not_tuple).__name__, type(one_tuple).__name__, one_tuple)\n\n"
          + "point = (10, 25)\n"
          + "x, y = point\n"
          + "x, y = y, x\n"
          + "print(\"swapped:\", x, y)\n\n"
          + "nums = (10, 20, 30, 40, 50)\n"
          + "head, *body, tail = nums\n"
          + "print(\"head:\", head, \"body:\", body, \"tail:\", tail)\n\n"
          + "board = {(0, 0): \"start\", (2, 3): \"goal\"}\n"
          + "print(\"cell:\", board[(2, 3)])",
        output: "int tuple (42,)\nswapped: 25 10\nhead: 10 body: [20, 30, 40] tail: 50\ncell: goal",
        explain: "第 1–3 行一眼看穿单元素元组陷阱：(42) 只是普通算术括号里的 int，只有带逗号的 (42,) 才是 tuple。\n"
          + "第 5–8 行先把 point 解包给 x 和 y，再用 x, y = y, x 无临时变量交换它们的值。\n"
          + "第 10–12 行演示星号解包：虽然 nums 是元组，但被 *body 吸收的中间部分始终是列表 [20, 30, 40]。\n"
          + "第 14–15 行展示了不可变元组的一大优势：可以直接作为字典的键来建立坐标映射。"
      },
      pitfalls: [
        "单元素元组漏写逗号：写成 t = (1) 实际得到整数 1，必须写成 t = (1,) 才是元组。",
        "尝试直接修改元组元素：t[0] = 99 会报 TypeError，确实需要改时应转成列表或拼出新元组。",
        "解包数量不匹配：把 3 个元素的元组拆给 2 个普通变量 a, b = (1, 2, 3) 会报 ValueError，长度不确定时请用星号解包。",
        "以为 *rest 解包出来也是元组：不管原序列是 tuple、str 还是 range，带星号的目标变量永远收到一个 list。",
        "在一条赋值里写两个星号（如 *a, *b = seq）：语法不允许，直接报 SyntaxError。"
      ],
      takeaways: [
        "tuple 是有序不可变序列，适合固定结构记录，且全不可变元素时可作 dict 的键",
        "单元素元组必须带尾逗号 (x,)，定义元组的关键是逗号而非圆括号",
        "序列解包支持多变量同时赋值与 a, b = b, a 优雅交换",
        "星号解包 first, *mid, last = seq 会把剩余元素打包为 list，每条赋值最多一个 *"
      ],
      questions: [
        {
          q: "下面四个表达式中，哪一个的结果类型是 tuple？",
          options: [
            "(\"hello\")",
            "(\"hello\",)",
            "[\"hello\",]",
            "{\"hello\"}"
          ],
          answer: 1,
          explain: "单元素元组必须包含逗号，所以 (\"hello\",) 的类型是 tuple。A 只是带括号的字符串 str；C 是单元素列表 list；D 是单元素集合 set。"
        },
        {
          q: "执行 a, *mid, b = (1, 2) 后，变量 mid 的值和类型是？",
          options: [
            "None（NoneType）",
            "()（空 tuple）",
            "[]（空 list）",
            "报错 ValueError：元素不够解包"
          ],
          answer: 2,
          explain: "a 拿到 1，b 拿到 2，中间没有剩余元素，星号解包会把 0 个剩余元素打包成空列表 []（list 类型），不会报错。A 和 B 错在星号解包结果恒为 list；D 错，只有连必填变量 a 和 b 都分不够（如只有 1 个元素）时才会报 ValueError。"
        },
        {
          q: "关于元组的「不可变性」，下面哪句话最准确？",
          options: [
            "元组里绝对不能放列表或字典",
            "元组不能被重新赋值给同名变量",
            "元组每个位置指向的对象引用不能改，但若内部存了列表，该列表自身内容仍可原地修改",
            "元组不支持切片操作"
          ],
          answer: 2,
          explain: "元组不可变指的是「元组的长度和各个槽位绑定的引用不可变更」，但槽位里如果放着可变列表（如 ([1], 2)），仍可通过 t[0].append(9) 修改那个列表内部。A 错，元组语法上允许放任意对象；B 错，变量名本身随时可以重绑到新对象；D 错，元组完全支持切片，且切片返回新元组。"
        }
      ],
      passRatio: 0.8,
      mission: "按顺序完成下面的元组与序列解包任务：\n"
        + "1) 定义单元素元组 single = (\"Py\",)，并用 type(single).__name__ 获取其类型名；\n"
        + "2) 初始化 left, right = \"A\", \"B\"，用序列解包一行交换两者的值；\n"
        + "3) 给定 scores = (95, 88, 91, 76, 84)，用星号解包拆成 first, *middle, last；\n"
        + "4) 计算 middle 的平均值 avg = sum(middle) / len(middle)，按以下 4 行格式打印（avg 保留 1 位小数）：\n"
        + "single: ('Py',) tuple\n"
        + "swapped: B A\n"
        + "ends: 95 84\n"
        + "middle: [88, 91, 76] avg=85.0",
      starter: "# 1. 定义单元素元组 single\n\n"
        + "left, right = \"A\", \"B\"\n"
        + "# 2. 用序列解包一行交换 left 和 right\n\n"
        + "scores = (95, 88, 91, 76, 84)\n"
        + "# 3. 用星号解包拆出 first, *middle, last，计算平均值并打印 4 行\n",
      hint: "单元素元组写成 single = (\"Py\",)；交换写成 left, right = right, left；星号解包写成 first, *middle, last = scores；平均值格式化用 f\"avg={avg:.1f}\"。",
      check: {
        require: { tuple: true },
        calls: ["type", "sum", "len", "print"],
        patterns: [
          ["\\([^(),\\n]+,\\s*\\)", "需要写出带尾逗号的单元素元组（如 ('Py',)）。"],
          ["\\*[A-Za-z_]\\w*\\s*,|,\\s*\\*[A-Za-z_]\\w*", "需要用到星号解包（如 first, *middle, last = scores）。"]
        ],
        minLines: 8,
        message: "需要写出单元素元组、解包交换、星号解包并按格式打印 4 行。",
        ok: "单元素元组与星号解包写得非常地道。"
      },
      expectedOutput: "single: ('Py',) tuple\nswapped: B A\nends: 95 84\nmiddle: [88, 91, 76] avg=85.0",
      solution: "single = (\"Py\",)\n"
        + "left, right = \"A\", \"B\"\n"
        + "left, right = right, left\n"
        + "scores = (95, 88, 91, 76, 84)\n"
        + "first, *middle, last = scores\n"
        + "avg = sum(middle) / len(middle)\n\n"
        + "print(\"single:\", single, type(single).__name__)\n"
        + "print(\"swapped:\", left, right)\n"
        + "print(\"ends:\", first, last)\n"
        + "print(f\"middle: {middle} avg={avg:.1f}\")",
      mastery: [
        "能一眼识别单元素元组为何必须加逗号，不再把 (x) 误当元组",
        "能熟练运用多值解包、无临时变量交换与星号解包处理任意长度序列",
        "能说清元组的不可变性边界，以及为何全不可变元素的元组可以做字典键"
      ]
    },
    {
      id: 20,
      title: "字典 dict 基础：键值对映射与安全访问",
      minutes: 16,
      gist: "掌握键到值的映射容器 dict：学会用 get/setdefault 安全读写、用 items/keys/values 遍历，以及用 | 运算符优雅合并字典。",
      lesson: "当你需要通过「名字」而不是数字下标查数据时，就要用到「字典」（dict）。字典保存一组「键（key）→ 值（value）」的映射，用花括号写成 {\"host\": \"localhost\", \"port\": 8000}。字典的键必须唯一且「可哈希」（如 str、int、tuple，不能用 list 或 dict 当键）；从 Python 3.7 起，字典正式保证**按插入顺序**保留键值对。\n"
        + "用方括号 d[k] 读取不存在的键会立刻抛出 KeyError 导致程序崩溃。安全访问请用 ==d.get(k, 默认值)==：键存在就返回对应值，不存在就平稳返回默认值（不传默认返回 None），且不会修改原字典。\n"
        + "做「按类别分组」时，==d.setdefault(k, 默认值)== 非常趁手：如果键 k 还没出现，它会先往字典里写入 k: 默认值 再返回该值；如果 k 已经存在，则直接返回原来的值。一行 groups.setdefault(cat, []).append(item) 就能省去繁琐的 if/else 初始化。\n"
        + "遍历字典有三个视图方法：keys() 看所有键，values() 看所有值，==items()== 同时拿到 (键, 值) 对。配合解包写 for k, v in d.items(): 是最地道的遍历方式。删除键并取值用 d.pop(k, 默认值)。\n"
        + "合并两个字典在 Python 3.9+ 极其优雅：用 ==d1 | d2== 会生成新字典，遇到同名键时右侧 d2 覆盖左侧 d1，两个原字典都完好无损；想原地合并则用 d1 |= d2 或 d1.update(d2)。\n"
        + "注意：表达式 x in d 检查的是 x 是否在字典的!!键!!里，而不是值里！想查值是否存在请写 x in d.values()。",
      beginner: {
        idea: "把字典想成一本「通讯录」：键是唯一的姓名，值是电话或资料；get() 是查不到人时礼貌返回默认值而不发脾气，| 则是把两本通讯录合并成新版。",
        read: [
          "先看库存字典 stock 和 get()：stock.get('pear', 0) 在找不到 'pear' 时安全返回 0，不会报错。",
          "再看 setdefault 分组循环：每遇到一个新水果分类，自动建好空列表再把名字追加进去。",
          "接着看 items() 遍历：for k, v in merged.items() 把每个键和值依次拆出来打印。",
          "最后看 d1 | d2：生成新字典，同名键 'apple' 的值被右侧的新值覆盖，原字典不受影响。"
        ],
        steps: [
          "先定义 base 和 override 两个配置字典，用 config = base | override 合并它们。",
          "用 config.get(\"timeout\", 30) 安全读取缺失的超时设置，存入 timeout。",
          "准备空字典 groups = {}，遍历 pairs，在循环里用 groups.setdefault(cat, []).append(item) 完成分组。",
          "用 for k, v in config.items(): 打印每条配置，再打印 timeout 和 groups，核对 5 行输出。"
        ],
        pitfall: "别把 setdefault 和 get 搞混：get() 查不到时只是返回默认值，不会改字典；setdefault() 查不到时会把默认值真正插进字典里。"
      },
      example: {
        code: "stock = {\"apple\": 5, \"banana\": 3}\n"
          + "print(\"apple:\", stock.get(\"apple\", 0))\n"
          + "print(\"pear:\", stock.get(\"pear\", 0))\n\n"
          + "incoming = {\"banana\": 8, \"orange\": 4}\n"
          + "merged = stock | incoming\n"
          + "for name, qty in merged.items():\n"
          + "    print(f\"{name} -> {qty}\")\n\n"
          + "tags = {}\n"
          + "for lang, kind in [(\"py\", \"script\"), (\"c\", \"system\"), (\"js\", \"script\")]:\n"
          + "    tags.setdefault(kind, []).append(lang)\n"
          + "print(\"tags:\", tags)",
        output: "apple: 5\npear: 0\napple -> 5\nbanana -> 8\norange -> 4\ntags: {'script': ['py', 'js'], 'system': ['c']}",
        explain: "第 2–3 行用 get() 安全访问库存，不存在的 'pear' 平稳返回默认值 0。\n"
          + "第 6–8 行用 | 合并字典：'banana' 被右侧的 8 覆盖，新键 'orange' 加入，且保留了插入顺序，接着用 items() 解包遍历打印。\n"
          + "第 10–13 行用 setdefault(kind, []) 在分组时自动为新类别建空列表，同一类别多次追加都落进同一个列表里。"
      },
      pitfalls: [
        "直接用 d[key] 读可能不存在的键：一旦缺失立刻抛 KeyError，改用 d.get(key, default) 更稳妥。",
        "拿列表当字典的键：写 {[1, 2]: 'a'} 会报 TypeError: unhashable type: 'list'，需要组合键请改用元组 (1, 2)。",
        "误以为 x in d 会检查字典的值：in 只检查键；要检查值必须写 x in d.values()。",
        "在遍历字典期间直接增删字典的键：会触发 RuntimeError: dictionary changed size during iteration，应遍历 list(d.keys()) 或构造新字典。",
        "混淆 d1 | d2 与 d1.update(d2)：| 返回新字典不改原件，update() 原地修改 d1 且返回 None。"
      ],
      takeaways: [
        "dict 保存唯一可哈希键到值的映射，Python 3.7+ 严格保持插入顺序",
        "用 d.get(k, default) 安全取值，避免缺失键触发 KeyError",
        "用 d.setdefault(k, []).append(x) 优雅实现按 key 分组",
        "遍历键值对首选 for k, v in d.items():，合并字典用 d1 | d2（右侧覆盖左侧）"
      ],
      questions: [
        {
          q: "已知 d = {\"a\": 1, \"b\": 2}，执行 v = d.get(\"c\", 99) 后，v 的值和 d 的内容分别是？",
          options: [
            "v 为 99，d 变为 {'a': 1, 'b': 2, 'c': 99}",
            "v 为 99，d 仍为 {'a': 1, 'b': 2}",
            "v 为 None，d 仍为 {'a': 1, 'b': 2}",
            "抛出 KeyError"
          ],
          answer: 1,
          explain: "get(k, default) 在键不存在时返回指定的默认值 99，而且绝不会往原字典里插入新键。A 描述的是 setdefault 的效果；C 是未传第二参数时 get('c') 的结果；D 是直接写 d['c'] 才会发生的错误。"
        },
        {
          q: "执行 merged = {\"x\": 1, \"y\": 2} | {\"y\": 20, \"z\": 30} 后，merged 是？",
          options: [
            "{'x': 1, 'y': 2, 'z': 30}",
            "{'x': 1, 'y': 20, 'z': 30}",
            "{'x': 1, 'y': 22, 'z': 30}",
            "报错：字典不支持 | 运算符"
          ],
          answer: 1,
          explain: "Python 3.9+ 支持用 | 合并两个字典并生成新字典，遇到同名键 'y' 时右侧字典的值（20）会覆盖左侧的值（2）。A 记反了覆盖方向；C 误以为会把数值相加；D 是 Python 3.8 及以前的旧情况。"
        },
        {
          q: "已知 scores = {\"Ada\": 95, \"Bo\": 88}，表达式 95 in scores 的结果是？",
          options: [
            "True，因为 95 在字典里",
            "False，因为 in 只检查字典的键",
            "抛出 KeyError",
            "抛出 TypeError"
          ],
          answer: 1,
          explain: "对字典使用 in 运算符时，Python 只检查它是否是字典的「键」（即 'Ada'、'Bo'），不会去翻值，因此 95 in scores 为 False。想检查值应该写 95 in scores.values()。in 运算符本身不会因找不到元素而抛异常，故 C、D 均错。"
        }
      ],
      passRatio: 0.8,
      mission: "完成配置合并、安全读取与数据分组任务：\n"
        + "1) 定义 base = {\"host\": \"localhost\", \"port\": 8000} 和 override = {\"port\": 9000, \"debug\": True}；\n"
        + "2) 用 | 运算符合并成新字典 config = base | override；\n"
        + "3) 用 config.get(\"timeout\", 30) 安全获取超时值并存入 timeout；\n"
        + "4) 给定 pairs = [(\"fruit\", \"apple\"), (\"veg\", \"carrot\"), (\"fruit\", \"pear\")]，建空字典 groups = {}，遍历 pairs 并用 groups.setdefault(cat, []).append(item) 完成分组；\n"
        + "5) 用 for k, v in config.items(): 逐行打印 k=v，最后再打印 timeout 和 groups，输出共 5 行：\n"
        + "host=localhost\n"
        + "port=9000\n"
        + "debug=True\n"
        + "timeout=30\n"
        + "groups={'fruit': ['apple', 'pear'], 'veg': ['carrot']}",
      starter: "base = {\"host\": \"localhost\", \"port\": 8000}\n"
        + "override = {\"port\": 9000, \"debug\": True}\n"
        + "pairs = [(\"fruit\", \"apple\"), (\"veg\", \"carrot\"), (\"fruit\", \"pear\")]\n\n"
        + "# 1. 用 | 合并成 config，并用 get 安全读取 timeout\n\n"
        + "# 2. 用 setdefault 对 pairs 分组到 groups\n\n"
        + "# 3. 用 config.items() 遍历打印配置，再打印 timeout 和 groups\n",
      hint: "合并写 config = base | override；安全读取写 timeout = config.get(\"timeout\", 30)；分组循环里写 for cat, item in pairs: groups.setdefault(cat, []).append(item)；遍历打印写 print(f\"{k}={v}\")。",
      check: {
        require: { dict: true, for: true },
        calls: [".get", ".setdefault", ".items", "print"],
        patterns: [
          ["\\|", "需要用 | 运算符合并两个字典（如 config = base | override）。"]
        ],
        minLines: 9,
        message: "需要用到字典合并 |、get()、setdefault()、items() 遍历和 print。",
        ok: "字典合并、安全访问与分组写得非常利落。"
      },
      expectedOutput: "host=localhost\nport=9000\ndebug=True\ntimeout=30\ngroups={'fruit': ['apple', 'pear'], 'veg': ['carrot']}",
      solution: "base = {\"host\": \"localhost\", \"port\": 8000}\n"
        + "override = {\"port\": 9000, \"debug\": True}\n"
        + "pairs = [(\"fruit\", \"apple\"), (\"veg\", \"carrot\"), (\"fruit\", \"pear\")]\n\n"
        + "config = base | override\n"
        + "timeout = config.get(\"timeout\", 30)\n\n"
        + "groups = {}\n"
        + "for cat, item in pairs:\n"
        + "    groups.setdefault(cat, []).append(item)\n\n"
        + "for k, v in config.items():\n"
        + "    print(f\"{k}={v}\")\n"
        + "print(f\"timeout={timeout}\")\n"
        + "print(f\"groups={groups}\")",
      mastery: [
        "能用 get() 与 setdefault() 优雅处理缺失键与分组初始化",
        "能用 items() 解包遍历字典并用 | 运算符合并配置",
        "清楚字典键必须可哈希，且 in 检查的是键而不是值"
      ]
    },
    {
      id: 21,
      title: "集合 set 与去重/集合运算",
      minutes: 15,
      gist: "用无序去重容器 set 秒做数据去重与交并差对称差运算，理解哈希查找 O(1) 的直觉与空集合的正确写法。",
      lesson: "如果你只关心「有哪些不重复的元素」或者「某个元素在不在里面」，「集合」（set）就是最趁手的工具。集合用花括号写出非空元素，比如 {\"py\", \"git\"}，或者用 set(iterable) 把任意序列瞬间**去重**。和字典的键一样，集合里的元素必须唯一且可哈希，而且集合本身是**无序**的，不能用 s[0] 按下标取值。\n"
        + "新手第一个必避大坑：!!空花括号 {} 创建的是空字典 dict，不是空集合!!想建空集合，必须明确写成 ==set()==。\n"
        + "增删元素有两个常用方法：s.add(x) 添加单个元素；删除时优先用 ==s.discard(x)==（元素不存在时静默忽略不报错），而 s.remove(x) 在元素不存在时会抛出 KeyError。\n"
        + "集合最爽的地方是内置了数学上的四大集合运算，用运算符一目了然：==a | b== 是**并集**（两边合起来去重），==a & b== 是**交集**（两边都有），==a - b== 是**差集**（只在 a 不在 b），==a ^ b== 是**对称差**（只出现在其中一边，不含共同部分）。判断子集还能直接写 a <= b。\n"
        + "为什么老手做成员判断 x in container 时总喜欢把列表转成集合？直觉很简单：在列表里找东西像逐页翻书，10 万条数据平均要看几万次（O(n)）；而集合底层是「哈希表」，直接算出元素该放哪一格、一步定位（平均 O(1)），数据量越大差距越悬殊。\n"
        + "记住：集合迭代顺序不固定，需要展示或比对输出时，先用 sorted(s) 排成有序列表再打印！",
      beginner: {
        idea: "把集合想成「不收重复成员的俱乐部名单」：丢进十个相同的名字也只留一个；查人在不在名单里几乎是瞬间完成，还能用 & | - ^ 一行算出两个俱乐部的重叠与差异。",
        read: [
          "先看 raw_tags 转 set(raw_tags)：重复的 'py' 自动合并成一个，再用 add 和 discard 增删元素。",
          "再看四大运算：& 找两边共有的，| 合并全部，- 找只在左边的，^ 找两边各自独有的。",
          "留意每行 print 里都包了一层 sorted(...)：因为集合无序，排完序再输出就能保证每次运行结果完全一致。"
        ],
        steps: [
          "把题目给的两个列表 team_a 和 team_b 分别用 set(...) 转成去重集合 a 和 b。",
          "依次用 a & b、a | b、a - b、a ^ b 计算共同技能、全部技能、仅 A 组技能和仅单边技能。",
          "把四个结果集合都传给 sorted(...)，按题目要求的 4 行格式打印并核对输出。"
        ],
        pitfall: "别直接 print(both) 而不套 sorted()！集合打印顺序可能随 Python 进程哈希种子变化，套上 sorted(both) 才能得到稳定的有序列表。"
      },
      example: {
        code: "raw_tags = [\"py\", \"web\", \"py\", \"sql\"]\n"
          + "s = set(raw_tags)\n"
          + "s.add(\"git\")\n"
          + "s.discard(\"missing\")\n"
          + "print(\"clean:\", sorted(s))\n\n"
          + "a = {\"py\", \"sql\", \"git\"}\n"
          + "b = {\"git\", \"docker\", \"py\"}\n"
          + "print(\"inter (&):\", sorted(a & b))\n"
          + "print(\"union (|):\", sorted(a | b))\n"
          + "print(\"diff  (-):\", sorted(a - b))\n"
          + "print(\"sym   (^):\", sorted(a ^ b))\n"
          + "print(\"empty type:\", type(set()).__name__, type({}).__name__)",
        output: "clean: ['git', 'py', 'sql', 'web']\ninter (&): ['git', 'py']\nunion (|): ['docker', 'git', 'py', 'sql']\ndiff  (-): ['sql']\nsym   (^): ['docker', 'sql']\nempty type: set dict",
        explain: "第 1–5 行演示用 set() 去重、add() 新增、discard() 安全删除不存在的元素，并用 sorted() 稳定打印。\n"
          + "第 7–12 行展示四大集合运算：& 取交集、| 取并集、- 取差集（在 a 不在 b）、^ 取对称差（不同时在两边）。\n"
          + "第 13 行再次印证：set() 才是空集合，{} 实际上是空字典 dict。"
      },
      pitfalls: [
        "用 s = {} 创建空集合：得到的其实是空字典 dict，调用 s.add(1) 会立刻报 AttributeError，必须写 s = set()。",
        "尝试用下标访问集合：s[0] 会报 TypeError: 'set' object is not subscriptable，因为集合无序。",
        "往集合里放列表等不可哈希对象：{[1, 2]} 会报 TypeError，需要放复合元素请用元组 {(1, 2)}。",
        "用 remove 删除可能不在集合里的元素：会抛 KeyError，不确定是否存在时应改用 discard()。",
        "直接依赖 set 的打印顺序：字符串等对象的哈希值在不同运行进程间会随机化，需要确定顺序必须用 sorted(s)。"
      ],
      takeaways: [
        "set 是无序、元素唯一、基于哈希表的容器，适合去重与平均 O(1) 快速成员判断",
        "创建空集合必须用 set()，{} 是空字典",
        "四大集合运算：并 |、交 &、差 -、对称差 ^；安全删除用 discard()",
        "输出或比对集合内容前，务必用 sorted(s) 获得确定顺序"
      ],
      questions: [
        {
          q: "执行 x = {} 后，表达式 type(x).__name__ 的结果是？",
          options: [
            "'set'",
            "'dict'",
            "'tuple'",
            "'NoneType'"
          ],
          answer: 1,
          explain: "Python 语法规定空花括号 {} 永远表示空字典 dict；要创建空集合必须写 set()。A 是最常见误区；C 空元组是 ()；D 错，{} 是实实在在的字典对象。"
        },
        {
          q: "已知 a = {1, 2, 3}、b = {3, 4, 5}，表达式 a ^ b 的结果是？",
          options: [
            "{3}",
            "{1, 2}",
            "{1, 2, 4, 5}",
            "{1, 2, 3, 4, 5}"
          ],
          answer: 2,
          explain: "^ 是对称差运算符，保留「只出现在 a 或只出现在 b 中」的元素，去掉共同元素 3，结果是 {1, 2, 4, 5}。A 是交集 a & b；B 是差集 a - b；D 是并集 a | b。"
        },
        {
          q: "在一个包含 10 万个用户 ID 的容器里反复执行 uid in users，为什么把 users 存成 set 比 list 快得多？",
          options: [
            "因为 set 自动把元素从小到大排好序了",
            "因为 set 底层使用哈希表，成员查找平均复杂度为 O(1)，而 list 需线性扫描 O(n)",
            "因为 set 只能存整数，所以比较更快",
            "因为 set 比 list 占用的内存更少"
          ],
          answer: 1,
          explain: "set 基于哈希表实现，判断 x in s 直接通过哈希值定位槽位，平均时间复杂度为 O(1)；而 list 需要从头到尾逐个比对，平均 O(n)。A 错，set 并不排序；C 错，set 可存任何可哈希对象；D 错，哈希表为了换取 O(1) 查找往往比同等元素数的 list 占更多内存。"
        }
      ],
      passRatio: 0.8,
      mission: "对两个技术小组的技能清单做去重和集合运算：\n"
        + "1) 给定 team_a = [\"python\", \"sql\", \"git\", \"python\"] 和 team_b = [\"git\", \"docker\", \"python\", \"linux\"]；\n"
        + "2) 用 set(...) 分别转为去重集合 a 和 b；\n"
        + "3) 用集合运算符算出：\n"
        + "   - both = a & b（共同技能）\n"
        + "   - all_skills = a | b（全部技能）\n"
        + "   - only_a = a - b（仅 A 组拥有）\n"
        + "   - exclusive = a ^ b（仅单边拥有）\n"
        + "4) 对每个结果用 sorted(...) 排序后按以下 4 行格式打印：\n"
        + "both: ['git', 'python']\n"
        + "all: ['docker', 'git', 'linux', 'python', 'sql']\n"
        + "only_a: ['sql']\n"
        + "exclusive: ['docker', 'linux', 'sql']",
      starter: "team_a = [\"python\", \"sql\", \"git\", \"python\"]\n"
        + "team_b = [\"git\", \"docker\", \"python\", \"linux\"]\n\n"
        + "# 1. 转成去重集合 a、b，再用 &、|、-、^ 计算四个集合\n\n"
        + "# 2. 用 sorted(...) 排序后按要求打印 4 行\n",
      hint: "先写 a = set(team_a) 和 b = set(team_b)；接着分别算 a & b、a | b、a - b、a ^ b；打印时写成 print(\"both:\", sorted(both)) 等 4 行。",
      check: {
        require: { set: true },
        calls: ["set", "sorted", "print"],
        patterns: [
          ["&", "需要用到交集运算符 &。"],
          ["\\|", "需要用到并集运算符 |。"],
          ["-", "需要用到差集运算符 -。"],
          ["\\^", "需要用到对称差运算符 ^。"]
        ],
        minLines: 8,
        message: "需要用 set() 去重、使用 & | - ^ 四种集合运算，并用 sorted() 排序输出。",
        ok: "去重与四大集合运算全部准确完成。"
      },
      expectedOutput: "both: ['git', 'python']\nall: ['docker', 'git', 'linux', 'python', 'sql']\nonly_a: ['sql']\nexclusive: ['docker', 'linux', 'sql']",
      solution: "team_a = [\"python\", \"sql\", \"git\", \"python\"]\n"
        + "team_b = [\"git\", \"docker\", \"python\", \"linux\"]\n\n"
        + "a = set(team_a)\n"
        + "b = set(team_b)\n\n"
        + "both = a & b\n"
        + "all_skills = a | b\n"
        + "only_a = a - b\n"
        + "exclusive = a ^ b\n\n"
        + "print(\"both:\", sorted(both))\n"
        + "print(\"all:\", sorted(all_skills))\n"
        + "print(\"only_a:\", sorted(only_a))\n"
        + "print(\"exclusive:\", sorted(exclusive))",
      mastery: [
        "能用 set() 快速去重并清楚 {} 与 set() 的本质区别",
        "能熟练运用 |、&、-、^ 完成各类集合交并差运算",
        "理解哈希表带来的 O(1) 查找优势，并养成打印集合前用 sorted() 的好习惯"
      ]
    },
    {
      id: 22,
      title: "列表、字典与集合推导式",
      minutes: 16,
      gist: "用一行优雅的推导式替代冗长的建容器循环：掌握列表、字典、集合推导式及条件过滤，学会把握可读性边界。",
      lesson: "在 Python 里，把「遍历 → 筛选 → 变换 → 装进新容器」四步合成清晰的一行表达式，就是最具代表性的「推导式」（Comprehension）。它不仅代码精炼，而且在底层省去了反复查找 append 方法的开销，通常比等价的手动 for 循环更快。\n"
        + "三种容器各有对应语法：列表推导式 ==[expr for x in seq if cond]==；字典推导式 =={k: v for k, v in pairs if cond}==（比如键值翻转 {v: k for k, v in d.items()}）；集合推导式 =={expr for x in seq if cond}==（自动去重，注意大括号里没有冒号）。\n"
        + "务必分清推导式里两种 if 的位置与含义：写在**末尾**的 if 是「过滤条件」，不满足的元素会被直接丢掉，例如 [x for x in nums if x > 0]；写在 **for 前面**的 A if cond else B 则是「条件表达式」，每个元素都会保留，只是按条件算出不同结果，例如 [x if x > 0 else 0 for x in nums]。\n"
        + "注意：推导式虽香，但也有可读性红线！!!一旦逻辑复杂或嵌套超过两层，就果断写回普通 for 循环!!，不要为了炫技把 5 层逻辑硬塞成一行天书。\n"
        + "记住：推导式是用来「构造新容器」的，千万不要为了执行打印或修改外部状态而写 [print(x) for x in xs]，那样会白白造出一个满是 None 的垃圾列表。",
      beginner: {
        idea: "把推导式想成「一句话描述工厂流水线」：最外层括号决定成品是列表、字典还是集合，中间写从哪取原料、要不要过滤，最前面写加工成什么样。",
        read: [
          "先看列表推导式：从 nums 逐个拿出 n，只保留 n > 0 的，然后算 n * 10 装进新列表。",
          "再看条件表达式版：if ... else 写在 for 前面，负数不会被丢弃，而是被替换成 0。",
          "接着看字典推导式：遍历 prices.items()，顺手把键和值互换，或者只留下价格达标的项。",
          "最后看集合推导式：花括号里没有冒号，结果自动去掉重复的单词长度。"
        ],
        steps: [
          "先用列表推导式写 even_sq = [n * n for n in nums if n % 2 == 0]，筛出偶数再求平方。",
          "再用字典推导式写 flipped = {v: k for k, v in codes.items()}，把键和值翻转过来。",
          "接着用集合推导式写 lens = {len(w) for w in words if len(w) > 1}，收集长度大于 1 的去重长度集合。",
          "按要求打印 3 行（lens 打印前用 sorted(lens) 排序），核对输出。"
        ],
        pitfall: "别把过滤条件 if 写到 for 前面，也别把 if ... else 写到 for 后面：过滤用 [... for x in xs if cond]，三元变换用 [a if cond else b for x in xs]。"
      },
      example: {
        code: "nums = [-2, 3, -1, 4, 0]\n"
          + "pos_ten = [n * 10 for n in nums if n > 0]\n"
          + "clamped = [n if n > 0 else 0 for n in nums]\n"
          + "print(\"pos_ten:\", pos_ten)\n"
          + "print(\"clamped:\", clamped)\n\n"
          + "prices = {\"pen\": 5, \"book\": 30, \"bag\": 80}\n"
          + "expensive = {k: v for k, v in prices.items() if v >= 20}\n"
          + "print(\"expensive:\", expensive)\n\n"
          + "words = [\"cat\", \"dog\", \"bird\", \"ant\"]\n"
          + "unique_lens = {len(w) for w in words}\n"
          + "print(\"unique_lens:\", sorted(unique_lens))",
        output: "pos_ten: [30, 40]\nclamped: [0, 3, 0, 4, 0]\nexpensive: {'book': 30, 'bag': 80}\nunique_lens: [3, 4]",
        explain: "第 2–3 行正面对比了两种 if：pos_ten 把 if 放末尾，丢掉了非正数；clamped 把 n if n > 0 else 0 放前面，保留了全部 5 个位置，只是把负数归零。\n"
          + "第 8 行用字典推导式从 prices 里筛出高价商品，结构紧凑清晰。\n"
          + "第 12 行用集合推导式统计出现过的单词长度，三个长度为 3 的词自动合并，最后用 sorted() 稳定输出 [3, 4]。"
      },
      pitfalls: [
        "把过滤 if 和条件表达式位置写反：[x if x > 0 for x in nums] 缺少 else 会直接报 SyntaxError。",
        "字典键值翻转时原字典有重复值：后出现的键会静默覆盖先出现的，翻转前要确认值唯一。",
        "为了副作用写推导式：例如 [lst.append(x) for x in data] 会白白构造一个全为 None 的列表，浪费内存又难读。",
        "把多层嵌套推导式写成一行长链：超过两层循环就极难维护，应当拆回普通 for 循环。",
        "误把 (x for x in nums) 当成「元组推导式」：圆括号推导得到的是惰性「生成器表达式」，不是 tuple，要元组需写 tuple(...)。"
      ],
      takeaways: [
        "列表 [... for ...]、字典 {k: v for ...}、集合 {... for ...} 三种推导式语义统一",
        "尾部 if 负责过滤元素；头部 A if cond else B 负责按条件变换元素值",
        "推导式只用于构造新容器，不要用于执行打印等副作用",
        "保持克制：嵌套或条件复杂时优先改写为清晰的普通 for 循环"
      ],
      questions: [
        {
          q: "想把列表 nums = [-3, 2, -1, 5] 里的负数都替换成 0、正数保持不变（结果 [0, 2, 0, 5]），正确的推导式是？",
          options: [
            "[n for n in nums if n > 0 else 0]",
            "[n if n > 0 else 0 for n in nums]",
            "[n if n > 0 for n in nums]",
            "{n if n > 0 else 0 for n in nums}"
          ],
          answer: 1,
          explain: "带 else 的条件表达式必须写在 for 前面，这样每个元素都会按条件求值并保留在列表里，选 B。A 语法错，尾部过滤 if 不能带 else；C 语法错，for 前面的 if 必须配 else；D 用了花括号会变成去重集合 {0, 2, 5}，不仅类型不对还丢了重复的 0。"
        },
        {
          q: "表达式 {x % 3 for x in range(10)} 的结果是什么类型、包含哪些元素？",
          options: [
            "字典 dict，共 10 个键值对",
            "列表 list，[0, 1, 2, 0, 1, 2, 0, 1, 2, 0]",
            "集合 set，{0, 1, 2}",
            "元组 tuple，(0, 1, 2)"
          ],
          answer: 2,
          explain: "花括号里没有冒号 k: v，因此这是「集合推导式」；0 到 9 对 3 取余只可能得到 0、1、2，集合自动去重得到 {0, 1, 2}。A 需要冒号才是字典；B 需要方括号；D 错，圆括号得到的是生成器。"
        },
        {
          q: "下面哪种做法违背了 Python 社区关于推导式的最佳实践？",
          options: [
            "用 {v: k for k, v in code_map.items()} 翻转值唯一的字典",
            "用 [s.strip() for s in lines if s.strip()] 清洗非空文本行",
            "用 [print(x) for x in items] 代替普通的 for 循环打印每个元素",
            "用 {w.lower() for w in words} 提取去重后的小写单词集合"
          ],
          answer: 2,
          explain: "推导式的目的是构造新容器，而 print() 返回 None，写 [print(x) for x in items] 只会为了打印副作用白白造出一个满是 None 的无用列表，既浪费内存又误导读代码的人。A、B、D 都是简洁清晰的经典推导式用法。"
        }
      ],
      passRatio: 0.8,
      mission: "分别使用列表推导式、字典推导式与集合推导式完成三个数据转换：\n"
        + "1) 给定 nums = [1, 2, 3, 4, 5, 6]，用列表推导式算出所有偶数的平方，存入 even_sq；\n"
        + "2) 给定 codes = {\"a\": 1, \"b\": 2, \"c\": 3}，用字典推导式做键值翻转，存入 flipped；\n"
        + "3) 给定 words = [\"go\", \"py\", \"rust\", \"c\", \"java\"]，用集合推导式提取所有长度大于 1 的单词长度，存入 lens；\n"
        + "4) 按以下 3 行格式打印（lens 用 sorted(lens) 排序输出）：\n"
        + "even_sq: [4, 16, 36]\n"
        + "flipped: {1: 'a', 2: 'b', 3: 'c'}\n"
        + "lens: [2, 4]",
      starter: "nums = [1, 2, 3, 4, 5, 6]\n"
        + "codes = {\"a\": 1, \"b\": 2, \"c\": 3}\n"
        + "words = [\"go\", \"py\", \"rust\", \"c\", \"java\"]\n\n"
        + "# 1. 列表推导式 even_sq\n\n"
        + "# 2. 字典推导式 flipped\n\n"
        + "# 3. 集合推导式 lens，并按格式打印 3 行\n",
      hint: "三条推导式分别是：[n * n for n in nums if n % 2 == 0]、{v: k for k, v in codes.items()} 和 {len(w) for w in words if len(w) > 1}。最后用 sorted(lens) 打印第三行。",
      check: {
        require: { comprehension: true, list: true, dict: true, set: true },
        calls: ["sorted", "print"],
        patterns: [
          ["\\[[^\\]\\n]+\\bfor\\b[^\\]\\n]+\\bin\\b", "需要用到列表推导式 [... for ... in ...]。"],
          ["\\{[^}:\\n]+:[^}\\n]+\\bfor\\b[^}\\n]+\\bin\\b", "需要用到字典推导式 {k: v for ... in ...}。"],
          ["\\{[^}:\\n]+\\bfor\\b[^}:\\n]+\\bin\\b[^}:\\n]+\\}", "需要用到集合推导式 {... for ... in ...}。"]
        ],
        minLines: 7,
        message: "需要同时写出列表推导式、字典推导式和集合推导式，并用 sorted() 输出集合结果。",
        ok: "三种推导式一气呵成，简洁又规范。"
      },
      expectedOutput: "even_sq: [4, 16, 36]\nflipped: {1: 'a', 2: 'b', 3: 'c'}\nlens: [2, 4]",
      solution: "nums = [1, 2, 3, 4, 5, 6]\n"
        + "codes = {\"a\": 1, \"b\": 2, \"c\": 3}\n"
        + "words = [\"go\", \"py\", \"rust\", \"c\", \"java\"]\n\n"
        + "even_sq = [n * n for n in nums if n % 2 == 0]\n"
        + "flipped = {v: k for k, v in codes.items()}\n"
        + "lens = {len(w) for w in words if len(w) > 1}\n\n"
        + "print(\"even_sq:\", even_sq)\n"
        + "print(\"flipped:\", flipped)\n"
        + "print(\"lens:\", sorted(lens))",
      mastery: [
        "能熟练写出列表、字典、集合三种推导式并正确放置过滤 if 与条件表达式",
        "能用字典推导式快速完成键值翻转与子集筛选",
        "清楚推导式的可读性边界，不在推导式里写副作用逻辑"
      ]
    },
    {
      id: 23,
      title: "字符串进阶与 UTF-8 编解码",
      minutes: 16,
      gist: "熟练运用 split、join、strip、replace 清洗文本，彻底分清文本 str 与字节串 bytes，并用 UTF-8 正确完成编码与解码。",
      lesson: "Python 的字符串 str 是**不可变**的 Unicode 字符序列：调用 strip()、lower()、replace() 等任何方法，都不会修改原字符串，而是返回一个**新字符串**，所以一定要用变量接住返回值。\n"
        + "日常清洗脏文本最常用的「四件套」是：==strip()== 去掉首尾空白（传参数如 strip(', ') 是按「字符集合」删首尾，想精准去前缀请用 removeprefix()）；==split()== 把字符串拆成列表（不传参数时会自动合并连续空格/换行并去掉首尾空白，传 ',' 则严格按逗号拆）；==replace(old, new)== 替换子串；==sep.join(seq)== 把字符串序列用分隔符拼回一个字符串，效率远高于在循环里反复 +=。\n"
        + "写文件或走网络传输时，必须彻底分清一对概念：**str 是给人读的 Unicode 文本，bytes 是给机器存和传的原始字节流**（字面量带 b 前缀，如 b'Py'）。两者在 Python 3 里严格区分，不能直接混拼。\n"
        + "核心：记住这条单向记忆口诀——**文本变字节**用 ==.encode(\"utf-8\")==（编码），**字节变文本**用 ==.decode(\"utf-8\")==（解码）。在最通用的 UTF-8 编码下，每个 ASCII 英文字母占 1 个字节，每个常见汉字占 3 个字节。\n"
        + "注意：用 UTF-8 编出来的字节，解码时也必须用 UTF-8！如果错用 GBK 等其他编码去解，轻则变成乱码，重则直接抛出 UnicodeDecodeError。",
      beginner: {
        idea: "把 str 想成写在纸上的文字，bytes 想成发报机里的 0/1 字节电码；encode 是把文字翻成电码发出去，decode 是把收到的电码还原回文字。",
        read: [
          "先看文本清洗流水线：先 strip 去头尾空格、split(',') 按逗号拆开，再对每项去空格转小写，最后用 ', '.join 拼回干净文本。",
          "再看 replace 把旧词换成新词：注意必须写成 text = text.replace(...) 接住新字符串。",
          "接着看 UTF-8 编解码：'你好Py' 只有 4 个字符，但 encode('utf-8') 后变成 8 个字节（2 个汉字各 3 字节 + 2 个字母各 1 字节）。",
          "最后调用 raw_bytes.decode('utf-8') 完整还原成原字符串。"
        ],
        steps: [
          "对 raw 先用 .strip().split(\",\") 拆成单项列表，再逐项做 .strip().lower() 并把 \"banana\" 替换成 \"blueberry\"。",
          "用 \" | \".join(...) 把清洗后的列表拼成 cleaned。",
          "对 msg = \"你好Python\" 调用 msg.encode(\"utf-8\") 存入 data，再调用 data.decode(\"utf-8\") 存入 restored。",
          "打印 cleaned、len(msg)、len(data) 以及 restored 和 restored == msg，核对 4 行输出。"
        ],
        pitfall: "别把 join 的主体和参数写反！正确写法是 \" | \".join(parts)（分隔符在前，列表在括号里），不是 parts.join(\" | \")；此外，encode 只能用在 str 上，decode 只能用在 bytes 上。"
      },
      example: {
        code: "line = \"  Python ,  C , Go  \"\n"
          + "parts = [item.strip().lower() for item in line.strip().split(\",\")]\n"
          + "joined = \" / \".join(parts).replace(\"c\", \"c11\")\n"
          + "print(\"joined:\", joined)\n\n"
          + "text = \"你好Py\"\n"
          + "raw = text.encode(\"utf-8\")\n"
          + "back = raw.decode(\"utf-8\")\n"
          + "print(\"chars:\", len(text), \"bytes:\", len(raw))\n"
          + "print(\"type:\", type(raw).__name__, \"back:\", back, back == text)",
        output: "joined: python / c11 / go\nchars: 4 bytes: 8\ntype: bytes back: 你好Py True",
        explain: "第 1–4 行组合了 strip、split、lower、join 和 replace 完成文本清洗：split(',') 先按逗号切分，列表推导式逐项去空格并转小写，再用 ' / '.join 拼好并把 'c' 替换为 'c11'。\n"
          + "第 6–10 行演示 str 与 bytes 转换：'你好Py' 的字符数 len(text) 是 4，UTF-8 编码后的字节数 len(raw) 是 8（两个汉字共 6 字节 + 两个英文共 2 字节），再 decode('utf-8') 就能无损还原。"
      },
      pitfalls: [
        "忘了字符串不可变：单独写一行 s.strip() 或 s.replace('a', 'b') 却不赋值，原变量 s 纹丝不动。",
        "写反 join 的调用顺序：写成 words.join(',') 会报 AttributeError，正确是 ','.join(words)，且列表里必须全是 str。",
        "把 strip('ab') 当成只删前缀 'ab'：strip 接收的是字符集合，会删掉首尾所有出现的 'a' 或 'b'；删固定前缀请用 removeprefix('ab')。",
        "把 encode 和 decode 用反：对 bytes 调用 encode 或对 str 调用 decode 都会报 AttributeError。",
        "把 str 和 bytes 直接相加（如 'hi' + b'!'）：Python 3 明确禁止隐式混拼，会报 TypeError，必须先统一类型。"
      ],
      takeaways: [
        "str 不可变，strip/split/replace/join 都返回新对象，务必用变量接收",
        "sep.join(seq) 是拼接大量字符串的首选方式，比循环 += 高效得多",
        "str 表示 Unicode 文本，bytes 表示原始字节流，两者严格区分",
        "文本转字节用 .encode('utf-8')，字节转文本用 .decode('utf-8')；UTF-8 中英文占 1 字节、常见汉字占 3 字节"
      ],
      questions: [
        {
          q: "执行 s = \"  a   b\\tc  \"; print(s.split()) 的结果是？",
          options: [
            "['', '', 'a', '', '', 'b', 'c', '', '']",
            "['a', 'b', 'c']",
            "['  a', 'b\\tc  ']",
            "['a   b\\tc']"
          ],
          answer: 1,
          explain: "split() 不传分隔符时，会自动去掉首尾所有空白，并把中间任意连续的空格、制表符 \\t、换行符都当作一次分隔，因此干净地得到 ['a', 'b', 'c']。A 是误以为和 split(' ') 一样保留空串；C 和 D 没理解无参 split 的空白折叠规则。"
        },
        {
          q: "将字符串 \"中文A\" 用 UTF-8 编码成 bytes 后，len(data) 的值是多少？",
          options: [
            "3",
            "5",
            "6",
            "7"
          ],
          answer: 3,
          explain: "在 UTF-8 编码中，每个常见汉字占 3 个字节，每个 ASCII 英文字母占 1 个字节。'中'(3) + '文'(3) + 'A'(1) = 7 个字节。A 是字符数 len(str)；B 把汉字误当成 UTF-16/GBK 的 2 字节；C 漏算了 'A'。"
        },
        {
          q: "想把列表 nums = [1, 2, 3] 拼成字符串 \"1-2-3\"，下面哪一种写法正确？",
          options: [
            "\"-\".join(nums)",
            "nums.join(\"-\")",
            "\"-\".join(str(n) for n in nums)",
            "str(nums).replace(\", \", \"-\")"
          ],
          answer: 2,
          explain: "join 要求序列里的每个元素都必须是 str，所以先用生成器表达式把整数逐个转成 str，再由 \"-\".join(...) 拼接，得到 '1-2-3'。A 错，直接传 int 列表会报 TypeError；B 错，列表没有 join 方法；D 会留着外面的方括号变成 '[1-2-3]'。"
        }
      ],
      passRatio: 0.8,
      mission: "完成文本清洗与 UTF-8 编解码任务：\n"
        + "1) 给定脏文本 raw = \"  apple , BANANA ,  cherry  \"：\n"
        + "   - 先用 strip() 与 split(\",\") 拆分；\n"
        + "   - 对每项做 strip().lower()，并把 \"banana\" 替换成 \"blueberry\"（使用 replace）；\n"
        + "   - 用 \" | \".join(...) 拼成 cleaned；\n"
        + "2) 给定 msg = \"你好Python\"：\n"
        + "   - 用 .encode(\"utf-8\") 编码成字节串 data；\n"
        + "   - 用 .decode(\"utf-8\") 解码回 restored；\n"
        + "3) 按以下 4 行格式打印：\n"
        + "cleaned: apple | blueberry | cherry\n"
        + "chars: 8\n"
        + "utf8_bytes: 12\n"
        + "restored: 你好Python True",
      starter: "raw = \"  apple , BANANA ,  cherry  \"\n"
        + "msg = \"你好Python\"\n\n"
        + "# 1. 使用 strip / split / lower / replace / join 得到 cleaned\n\n"
        + "# 2. 对 msg 做 utf-8 编解码得到 data 和 restored，并按格式打印 4 行\n",
      hint: "可以先 items = [x.strip().lower().replace(\"banana\", \"blueberry\") for x in raw.strip().split(\",\")]，再 cleaned = \" | \".join(items)；编解码写成 data = msg.encode(\"utf-8\") 与 restored = data.decode(\"utf-8\")，最后一行打印 restored 和 restored == msg。",
      check: {
        calls: [".strip", ".split", ".replace", ".join", [".encode", "utf-8"], [".decode", "utf-8"], "print"],
        minLines: 7,
        message: "需要用到 strip、split、replace、join 以及 utf-8 的 encode 与 decode。",
        ok: "文本清洗与 UTF-8 编解码完全符合规范。"
      },
      expectedOutput: "cleaned: apple | blueberry | cherry\nchars: 8\nutf8_bytes: 12\nrestored: 你好Python True",
      solution: "raw = \"  apple , BANANA ,  cherry  \"\n"
        + "parts = [x.strip().lower().replace(\"banana\", \"blueberry\") for x in raw.strip().split(\",\")]\n"
        + "cleaned = \" | \".join(parts)\n\n"
        + "msg = \"你好Python\"\n"
        + "data = msg.encode(\"utf-8\")\n"
        + "restored = data.decode(\"utf-8\")\n\n"
        + "print(\"cleaned:\", cleaned)\n"
        + "print(\"chars:\", len(msg))\n"
        + "print(\"utf8_bytes:\", len(data))\n"
        + "print(\"restored:\", restored, restored == msg)",
      mastery: [
        "能串联 strip、split、replace、join 高效清洗非规整文本",
        "能说清 str 与 bytes 的本质区别，不再混用 encode 与 decode",
        "能心算常见 ASCII 与中文字符在 UTF-8 下的字节长度差异"
      ]
    },
    {
      id: 24,
      title: "模块 2 实战：词频统计与嵌套通讯录查询",
      minutes: 20,
      gist: "综合运用 dict、set、list、推导式与多条件排序，独立写出词频排行榜与嵌套通讯录按标签检索程序。",
      lesson: "学完列表、元组、字典、集合和推导式，这一关我们把它们拧成一股绳，解决两个高频真实需求：**词频排行榜**与**嵌套通讯录检索**。\n"
        + "先看词频统计的经典三步：第一步把文本转小写并按空白拆分；第二步用一个「停用词集合」stop = {'is', 'and'} 做 O(1) 过滤，跳过没有信息量的虚词；第三步遍历有效单词，用 **freq[w] = freq.get(w, 0) + 1** 累计频次。整套流程不需要任何外部库，简洁又健壮。\n"
        + "排行榜里最常见的需求是「**按次数从高到低排，次数相同时按单词字母从 A 到 Z 排**」。直接传 reverse=True 会把字母也一起倒过来，怎么办？Python 的经典绝招是把**元组**作为 sorted 的排序键，例如 key 传入 ==lambda kv: (-kv[1], kv[0])==！因为数字取负后大数变小，所以第一关键字 -kv[1] 自动变成频次降序，第二关键字 kv[0] 保持字母升序，一次搞定「一降一升」。\n"
        + "再看嵌套容器：现实中的通讯录常写成「字典套字典再套集合」——外层键是人名，内层字典存 phone 和 tags（集合）。按标签筛选只需一条推导式配合集合成员判定 'work' in info['tags']；查询可能不存在的联系人时，连续两次链式安全访问 ==contacts.get('Bob', {}).get('phone', 'N/A')== 可以优雅避开 KeyError。\n"
        + "核心：写嵌套数据结构代码时，先在心里画清每一层的类型（dict → dict → set），缺失键一律用 get() 兜底，涉及集合或字典展示时记得用 sorted() 锁定顺序。",
      beginner: {
        idea: "这一关没有新语法，而是「组合拳」：用集合做快速过滤、用字典做计数和档案库、用元组 key 做多条件排行、用推导式做一行筛选。",
        read: [
          "先看上半段词频统计：lower().split() 拆词后，if w not in stop 跳过停用词，freq.get(w, 0) + 1 累计出现次数。",
          "再看 sorted 里的 (-kv[1], kv[0])：kv 是 (单词, 次数) 元组，负号让次数大的排前面，次数一样时再按单词字母先后排。",
          "最后看下半段嵌套查询：外层字典通过 .items() 遍历人名和资料字典，检查 'py' 是否在 info['tags'] 集合里，不存在的人用两次 .get() 安全兜底。"
        ],
        steps: [
          "先处理 text：转小写、拆分、跳过停用词 stop = {'is', 'and'}，用 freq[w] = freq.get(w, 0) + 1 建词频字典。",
          "用 sorted(freq.items(), key=lambda kv: (-kv[1], kv[0])) 生成排行榜 ranking。",
          "对嵌套字典 contacts，用推导式找出 tags 里包含 'work' 的人名并排序得到 work_names，再用字典推导式抽出他们的电话 work_phones。",
          "用链式 get() 查询不存在的 'Bob' 得到 'N/A'，按题目要求的 4 行格式打印并核对结果。"
        ],
        pitfall: "查不存在的联系人时，如果只写 contacts.get('Bob')['phone']，查不到时 get 返回 None，对 None 取 ['phone'] 会报 TypeError！正确写法是把第一层默认值设为空字典 {}：contacts.get('Bob', {}).get('phone', 'N/A')。"
      },
      example: {
        code: "text = \"Go fast and go clean with python and go\"\n"
          + "stop = {\"and\", \"with\"}\n"
          + "freq = {}\n"
          + "for w in text.lower().split():\n"
          + "    if w not in stop:\n"
          + "        freq[w] = freq.get(w, 0) + 1\n"
          + "top = sorted(freq.items(), key=lambda kv: (-kv[1], kv[0]))\n"
          + "print(\"top:\", top)\n\n"
          + "users = {\n"
          + "    \"Ming\": {\"role\": \"dev\", \"tags\": {\"py\", \"db\"}},\n"
          + "    \"Sara\": {\"role\": \"ops\", \"tags\": {\"linux\"}},\n"
          + "    \"Alan\": {\"role\": \"dev\", \"tags\": {\"py\", \"web\"}},\n"
          + "}\n"
          + "py_users = sorted([name for name, info in users.items() if \"py\" in info[\"tags\"]])\n"
          + "print(\"py_users:\", py_users)\n"
          + "print(\"guest:\", users.get(\"Guest\", {}).get(\"role\", \"none\"))",
        output: "top: [('go', 3), ('clean', 1), ('fast', 1), ('python', 1)]\npy_users: ['Alan', 'Ming']\nguest: none",
        explain: "第 1–8 行完成了完整的词频统计和排序：先统一小写并按空白拆词，用停用词集合过滤后计数，再用 (-kv[1], kv[0]) 让出现 3 次的 'go' 排第一，同为 1 次的词按字母顺序排列。\n"
          + "第 10–17 行展示了嵌套字典 + 集合的筛选与安全访问：列表推导式挑出标签含 'py' 的用户并排序，查不存在的 'Guest' 时通过链式 .get(..., {}) 平安返回 'none'。"
      },
      pitfalls: [
        "统计词频前忘了统一大小写：'Python' 和 'python' 会被当成两个不同的词分别计数。",
        "用 reverse=True 做词频排序：会导致同频词也按字母倒序（Z 到 A），一降一升必须用负号元组键 (-kv[1], kv[0])。",
        "链式读取嵌套字典时第一层没给空字典兜底：contacts.get('Bob').get('phone') 在 'Bob' 不存在时会对 None 调 .get() 报错。",
        "拿 list 当停用词表做大文本过滤：改用 set 存储停用词，每次判断 w not in stop 都是 O(1)。",
        "忘了给嵌套筛选出的名字列表排序：不同插入或集合顺序可能导致展示结果不稳定，显式 sorted() 最保险。"
      ],
      takeaways: [
        "词频统计经典套路：lower().split() + set 停用词过滤 + freq.get(w, 0) + 1",
        "多条件「一降一升」排序用元组键：key=lambda kv: (-kv[1], kv[0])",
        "嵌套字典安全访问用链式兜底：d.get(k1, {}).get(k2, default)",
        "组合 dict、set 与推导式，能用极少代码清晰表达复杂查询逻辑"
      ],
      questions: [
        {
          q: "对 freq.items() 排序时，key=lambda kv: (-kv[1], kv[0]) 的排序效果是？",
          options: [
            "按单词字母降序，相同字母按频次升序",
            "按频次升序，频次相同按单词字母降序",
            "按频次降序，频次相同按单词字母升序",
            "会因为元组里有负号而报错"
          ],
          answer: 2,
          explain: "Python 默认升序比较元组，先比第 0 项再比第 1 项。-kv[1] 取负后，频次越大的数负值越小，因此排在最前（频次降序）；当频次相同时再比较 kv[0]，保持单词从 A 到 Z 的升序。A、B 颠倒了顺序或方向；D 错，元组完全支持放负数参与比较。"
        },
        {
          q: "嵌套字典 contacts 中没有键 'Bob'，下面哪种写法能安全拿到默认值 'N/A' 而不报错？",
          options: [
            "contacts['Bob'].get('phone', 'N/A')",
            "contacts.get('Bob').get('phone', 'N/A')",
            "contacts.get('Bob', {}).get('phone', 'N/A')",
            "contacts.get('Bob', 'N/A')['phone']"
          ],
          answer: 2,
          explain: "当 'Bob' 不存在时，外层 get('Bob', {}) 返回一个空字典 {}，再对这个空字典调用 .get('phone', 'N/A') 就平稳返回 'N/A'。A 在 contacts['Bob'] 立刻报 KeyError；B 外层返回 None，再调 .get 报 AttributeError；D 外层返回字符串 'N/A'，拿字符串当下标 ['phone'] 报 TypeError。"
        },
        {
          q: "对于单行英文句子统计词频，为什么建议先把停用词放到 set 里而不是 list 里？",
          options: [
            "list 不能存放字符串",
            "set 做成员判断 w not in stop 平均是 O(1)，文本和停用词变大时明显更快",
            "set 会自动把所有单词转成小写",
            "只有 set 能用在 if 条件里"
          ],
          answer: 1,
          explain: "集合底层是哈希表，检查 w not in stop 只需常数时间 O(1)，而列表要线性扫描 O(n)，语料和停用词表扩大后性能优势非常显著。A、C、D 均与事实不符。"
        }
      ],
      passRatio: 0.8,
      mission: "综合运用模块 2 全部核心容器，完成词频排行与嵌套通讯录查询：\n"
        + "1) 给定 text = \"Python code is clean and python is fun and clean\" 与停用词集合 stop = {\"is\", \"and\"}：\n"
        + "   - 转小写按空白拆词，跳过停用词，统计词频存入字典 freq；\n"
        + "   - 用 sorted(freq.items(), key=lambda kv: (-kv[1], kv[0])) 得到排行榜 ranking；\n"
        + "2) 给定嵌套通讯录 contacts：\n"
        + "   \"Lin\": {\"phone\": \"1001\", \"tags\": {\"work\", \"py\"}}\n"
        + "   \"Chen\": {\"phone\": \"1002\", \"tags\": {\"family\"}}\n"
        + "   \"Ada\": {\"phone\": \"1003\", \"tags\": {\"work\", \"ops\"}}\n"
        + "   - 用列表推导式筛选出 tags 中含 \"work\" 的姓名并按字母排序，存入 work_names；\n"
        + "   - 用字典推导式生成 work_phones（仅包含 work_names 中联系人的 姓名 -> 电话 映射）；\n"
        + "   - 用链式 .get() 安全查询不存在的 \"Bob\" 的电话（默认 \"N/A\"）存入 bob_phone；\n"
        + "3) 按以下 4 行格式打印：\n"
        + "ranking: [('clean', 2), ('python', 2), ('code', 1), ('fun', 1)]\n"
        + "work_names: ['Ada', 'Lin']\n"
        + "work_phones: {'Ada': '1003', 'Lin': '1001'}\n"
        + "bob: N/A",
      starter: "text = \"Python code is clean and python is fun and clean\"\n"
        + "stop = {\"is\", \"and\"}\n"
        + "contacts = {\n"
        + "    \"Lin\": {\"phone\": \"1001\", \"tags\": {\"work\", \"py\"}},\n"
        + "    \"Chen\": {\"phone\": \"1002\", \"tags\": {\"family\"}},\n"
        + "    \"Ada\": {\"phone\": \"1003\", \"tags\": {\"work\", \"ops\"}},\n"
        + "}\n\n"
        + "# 1. 统计词频 freq 并按 (-频次, 单词) 排序得到 ranking\n\n"
        + "# 2. 筛选 work_names、构造 work_phones，并链式 get 查询 Bob，最后打印 4 行\n",
      hint: "词频循环：for w in text.lower().split(): 若 w not in stop 则 freq[w] = freq.get(w, 0) + 1；筛选工作联系人写 work_names = sorted([name for name, info in contacts.items() if \"work\" in info[\"tags\"]])；查 Bob 写 contacts.get(\"Bob\", {}).get(\"phone\", \"N/A\")。",
      check: {
        require: { dict: true, set: true, comprehension: true, lambda: true },
        calls: [".get", ".items", "sorted", "print"],
        minLines: 11,
        message: "需要综合用到 dict、set、推导式、lambda 多条件排序、get() 安全查询和 items() 遍历。",
        ok: "模块 2 实战通关！多种核心容器配合得严丝合缝。"
      },
      expectedOutput: "ranking: [('clean', 2), ('python', 2), ('code', 1), ('fun', 1)]\nwork_names: ['Ada', 'Lin']\nwork_phones: {'Ada': '1003', 'Lin': '1001'}\nbob: N/A",
      solution: "text = \"Python code is clean and python is fun and clean\"\n"
        + "stop = {\"is\", \"and\"}\n"
        + "freq = {}\n"
        + "for w in text.lower().split():\n"
        + "    if w not in stop:\n"
        + "        freq[w] = freq.get(w, 0) + 1\n"
        + "ranking = sorted(freq.items(), key=lambda kv: (-kv[1], kv[0]))\n\n"
        + "contacts = {\n"
        + "    \"Lin\": {\"phone\": \"1001\", \"tags\": {\"work\", \"py\"}},\n"
        + "    \"Chen\": {\"phone\": \"1002\", \"tags\": {\"family\"}},\n"
        + "    \"Ada\": {\"phone\": \"1003\", \"tags\": {\"work\", \"ops\"}},\n"
        + "}\n"
        + "work_names = sorted([name for name, info in contacts.items() if \"work\" in info[\"tags\"]])\n"
        + "work_phones = {name: contacts[name][\"phone\"] for name in work_names}\n"
        + "bob_phone = contacts.get(\"Bob\", {}).get(\"phone\", \"N/A\")\n\n"
        + "print(\"ranking:\", ranking)\n"
        + "print(\"work_names:\", work_names)\n"
        + "print(\"work_phones:\", work_phones)\n"
        + "print(\"bob:\", bob_phone)",
      mastery: [
        "能独立组合 dict、set、list 与推导式完成真实文本分析与嵌套数据查询",
        "能灵活使用元组排序键解决多条件混合升降序排行问题",
        "能在多层嵌套字典中熟练运用链式 .get() 避免 KeyError 和 NoneType 崩溃"
      ]
    }
  ]
});
