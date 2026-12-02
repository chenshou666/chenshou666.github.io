/* ============================================================================
 * HT Lab · Python 课程 · 模块 4 · 文件、异常与模块工程
 * 关卡 id：33–39（异常处理、自定义异常、文件读写、pathlib、json/csv、模块入口、正则表达式）
 * 每关示例代码与标准答案均在 Python 3.10+ 标准库下真实运行通过，output 为真实确定性输出。
 * ==========================================================================*/
window.PYTHON_MODULES = window.PYTHON_MODULES || [];
window.PYTHON_MODULES.push({
  id: "p4",
  name: "模块 4 · 文件、异常与模块工程",
  levels: [
    {
      id: 33,
      title: "异常处理：try / except / else / finally",
      minutes: 16,
      gist: "用四段式异常结构优雅地兜住运行时错误，理解 EAFP 哲学与只捕获具体异常的工程原则。",
      lesson: "程序在真实环境里随时会遇到意外：用户输入了字母却要转成整数、除数突然变成 0、网络超时、文件不存在。如果不加处理，Python 会立刻抛出「异常」并中止整个程序，同时打印一段调用栈（Traceback）。\n"
        + "Python 用四段式结构精细控制异常流：**try** 包住「可能出错的那几行最小代码」；**except 具体异常类型 as e** 只接住你能处理的错误（也可以写成元组 `except (ValueError, ZeroDivisionError) as e:` 同时捕获多种）；**else** 只有在 try 块==完全没有抛出异常==时才会执行，把后续正常逻辑放到 else 里能避免误捕无关代码抛出的同类异常；**finally** 无论有没有报错、甚至 try/except 里已经写了 return，都必然会执行，专门负责关闭句柄、释放锁或记录收尾日志。\n"
        + "Python 社区推崇「EAFP」哲学（Easier to Ask for Forgiveness than Permission，先试着做，出错再补救），而不是传统静态语言常见的「LBYL」（Look Before You Leap，先层层 if 预检查再做）。比如与其先用正则判断字符串是不是数字再转 float，不如直接放进 try 里调用 float() 并捕获 ValueError——不仅代码更简洁、兼容鸭子类型，在文件与并发场景下还能避免「检查完那一瞬间状态又变了」的竞态条件。\n"
        + "注意：!!绝对不要裸写 except:!! 裸写 except: 会连 Ctrl+C 触发的 KeyboardInterrupt 和退出的 SystemExit 一并吞掉，让程序卡死关不掉，还会把你代码里的拼写错误 NameError 也默默掩盖。永远明确写出要捕获的具体异常类型。\n"
        + "记住：多个 except 分支按**从上到下**的顺序匹配，子类异常必须写在父类前面（例如先写 ZeroDivisionError，再写 ArithmeticError），否则靠后的子类分支永远没有机会执行。",
      example: {
        code: "def safe_divide(a_text, b_text):\n"
          + "    try:\n"
          + "        a = float(a_text)\n"
          + "        b = float(b_text)\n"
          + "        result = a / b\n"
          + "    except ValueError as e:\n"
          + "        print(f\"VALUE_ERR: {a_text}, {b_text} ({type(e).__name__})\")\n"
          + "        return None\n"
          + "    except ZeroDivisionError:\n"
          + "        print(f\"ZERO_ERR: cannot divide {a_text} by 0\")\n"
          + "        return None\n"
          + "    else:\n"
          + "        print(f\"OK: {a_text} / {b_text} = {result:.2f}\")\n"
          + "        return result\n"
          + "    finally:\n"
          + "        print(f\"CLEANUP: ({a_text}, {b_text})\")\n\n"
          + "for pair in [(\"10\", \"4\"), (\"10\", \"0\"), (\"abc\", \"2\")]:\n"
          + "    safe_divide(pair[0], pair[1])",
        output: "OK: 10 / 4 = 2.50\nCLEANUP: (10, 4)\nZERO_ERR: cannot divide 10 by 0\nCLEANUP: (10, 0)\nVALUE_ERR: abc, 2 (ValueError)\nCLEANUP: (abc, 2)",
        explain: "safe_divide 完整演示了 try / except / else / finally 四段配合。第一组 (\"10\", \"4\") 没有报错，于是跳过两个 except，进入 else 打印结果，在 return 离开函数前依然执行 finally 收尾。\n"
          + "第二组触发 ZeroDivisionError，第三组在 float(\"abc\") 处触发 ValueError，两者都精准进入各自的 except 分支而跳过 else，但 finally 同样都会执行——这就保证了收尾动作绝不遗漏。"
      },
      pitfalls: [
        "裸写 `except:` 或吞掉一切 `except Exception: pass`：不仅吞掉 KeyboardInterrupt 导致无法中断，还会让真正的 Bug 静默消失、极难排查。",
        "把整段几十行业务逻辑全塞进 `try:`：容易误把不相关步骤抛出的同类异常（如 ValueError）当成预期错误处理，应只包裹真正可能出错的几行，把成功后的逻辑放到 `else:`。",
        "把父类异常写在子类前面：例如先写 `except Exception:` 再写 `except ValueError:`，后面的 ValueError 分支永远不会被触发。",
        "误以为 `return` 会跳过 `finally:`：其实 finally 一定会在函数真正返回之前执行；更不要在 finally 里再写 return，否则会悄悄覆盖 try/except 里的返回值甚至吞掉未捕获的异常。",
        "用 LBYL 写一堆易漏的 `if s.isdigit():` 代替 `try: int(s)`：`\"-5\".isdigit()` 返回 False，反而把合法负数拦掉了。"
      ],
      takeaways: [
        "try 只包最小高风险代码，except 精确指定异常类型，else 放无异常时的后续逻辑，finally 放必执行的收尾清理",
        "Python 推崇 EAFP（先做，出错再捕），往往比繁琐的 LBYL 预检查更简洁且更安全",
        "严禁裸写 except:，它会捕获 KeyboardInterrupt 和 SystemExit",
        "多分支 except 必须把更具体的子类异常写在父类异常之前",
        "即使 try 或 except 中执行了 return，finally 依然会在返回前运行"
      ],
      questions: [
        {
          q: "关于 `try / except / else / finally` 中的 `else` 分支，以下说法正确的是？",
          options: [
            "只要某个 except 分支没匹配上就会执行 else",
            "只有当 try 块完整执行且没有抛出任何异常时，才会执行 else",
            "无论 try 是否抛出异常，else 都会在 finally 之前执行",
            "else 分支必须在 finally 之后编写"
          ],
          answer: 1,
          explain: "B 正确：else 块专门在 try 块「零异常顺利跑完」后执行，随后再执行 finally。A 错：没匹配上的异常会继续向上抛出，不会进入 else。C 错：只要 try 抛出异常就会跳过 else。D 错：语法顺序固定为 try → except → else → finally。"
        },
        {
          q: "为什么工程规范严禁裸写 `except:`（不带任何异常类型）？",
          options: [
            "Python 3 已经从语法上删除了裸写 except:，运行会直接报 SyntaxError",
            "裸写 except: 的运行速度比指定异常类型慢几十倍",
            "裸写 except: 等价于捕获 BaseException，会连 KeyboardInterrupt 和 SystemExit 一并吞掉，还会掩盖拼写等程序 Bug",
            "裸写 except: 只能捕获 ValueError 和 TypeError"
          ],
          answer: 2,
          explain: "C 正确：裸写 except: 捕获的是最顶层 BaseException，连用户按 Ctrl+C（KeyboardInterrupt）和 sys.exit()（SystemExit）都会被拦截，也会掩盖 NameError 等逻辑错误。A 错：语法仍合法只是极不推荐。B、D 均不符合 Python 异常机制。"
        },
        {
          q: "下列哪种写法最符合 Python 倡导的「EAFP」风格？",
          options: [
            "先用 if key in data: 检查键是否存在，存在再取 data[key]",
            "先用 if os.path.exists(p): 检查文件是否存在，再调用 open(p)",
            "直接尝试 int(raw) 转换，并用 except ValueError 处理非数字输入",
            "把所有代码包在一个 except Exception: pass 里忽略全部错误"
          ],
          answer: 2,
          explain: "C 正确：EAFP（先做，出错再捕获具体异常）直接尝试 int(raw) 并只捕获 ValueError，能正确处理负号、空白等边界情况。A、B 属于先检查再操作的 LBYL 风格（尤其 B 在多进程下还有竞态条件）。D 属于盲目吞异常的反模式，不是 EAFP。"
        }
      ],
      passRatio: 0.8,
      mission: "编写一个比例解析函数 `parse_ratio(raw)`，练习完整的四段式异常处理：\n"
        + "1) 在 try 块里用 `a_str, b_str = raw.split(\"/\")` 拆分字符串，再将两部分转成 float 并计算 `result = float(a_str) / float(b_str)`；\n"
        + "2) 用 `except ValueError:` 打印 `BAD_FORMAT: {raw}` 并返回 None；\n"
        + "3) 用 `except ZeroDivisionError:` 打印 `ZERO_DIV: {raw}` 并返回 None；\n"
        + "4) 用 `else:` 打印 `OK: {raw} -> {result:.2f}` 并返回 result；\n"
        + "5) 用 `finally:` 打印 `DONE: {raw}`；\n"
        + "6) 用 for 循环依次对 `[\"9/4\", \"5/0\", \"bad\", \"7/2\"]` 调用 `parse_ratio`。\n"
        + "注意：不要裸写 except:，请使用 f-string 格式化输出。",
      starter: "def parse_ratio(raw):\n"
        + "    # 在这里编写 try / except ValueError / except ZeroDivisionError / else / finally\n"
        + "    pass\n\n"
        + "samples = [\"9/4\", \"5/0\", \"bad\", \"7/2\"]\n"
        + "# 遍历 samples 调用 parse_ratio\n",
      hint: "raw.split(\"/\") 遇到 \"bad\" 时只得到 1 个元素，解包成 a_str, b_str 会自动抛出 ValueError，刚好被 except ValueError 一并兜住；把成功时的 print 放在 else 里，把 DONE 放在 finally 里。",
      check: {
        require: {
          def: true,
          funcs: ["parse_ratio"],
          try: true,
          except: true,
          else: true,
          finally: true,
          return: true,
          for: true,
          fstring: true
        },
        forbidPattern: [
          ["^\\s*except\\s*:", "不要裸写 except:，请指明具体的异常类型（ValueError、ZeroDivisionError）。"]
        ],
        patterns: [
          ["except\\s+ValueError\\b", "需要显式捕获 ValueError。"],
          ["except\\s+ZeroDivisionError\\b", "需要显式捕获 ZeroDivisionError。"]
        ],
        minLines: 12,
        message: "需要定义 parse_ratio(raw)，完整使用 try / except ValueError / except ZeroDivisionError / else / finally，禁止裸写 except:，并循环测试四组数据。",
        ok: "四段式异常结构与具体异常捕获完全符合规范。"
      },
      expectedOutput: "OK: 9/4 -> 2.25\nDONE: 9/4\nZERO_DIV: 5/0\nDONE: 5/0\nBAD_FORMAT: bad\nDONE: bad\nOK: 7/2 -> 3.50\nDONE: 7/2",
      solution: "def parse_ratio(raw):\n"
        + "    try:\n"
        + "        a_str, b_str = raw.split(\"/\")\n"
        + "        result = float(a_str) / float(b_str)\n"
        + "    except ValueError:\n"
        + "        print(f\"BAD_FORMAT: {raw}\")\n"
        + "        return None\n"
        + "    except ZeroDivisionError:\n"
        + "        print(f\"ZERO_DIV: {raw}\")\n"
        + "        return None\n"
        + "    else:\n"
        + "        print(f\"OK: {raw} -> {result:.2f}\")\n"
        + "        return result\n"
        + "    finally:\n"
        + "        print(f\"DONE: {raw}\")\n\n"
        + "for item in [\"9/4\", \"5/0\", \"bad\", \"7/2\"]:\n"
        + "    parse_ratio(item)",
      mastery: [
        "能准确说出 try、except、else、finally 各自在正常与异常路径下的执行顺序",
        "能针对不同错误编写精准的 except 分支，彻底杜绝裸写 except:",
        "能在实际代码中运用 EAFP 风格替代冗长易错的 LBYL 预检查"
      ]
    },
    {
      id: 34,
      title: "主动抛出与自定义异常：raise、自定义类与异常链",
      minutes: 16,
      gist: "学会用 raise 主动拦截非法状态，设计分层自定义异常类，并用 raise ... from e 保留完整根因异常链。",
      lesson: "捕获异常只是前半场；写库函数或业务模块时，更关键的是在发现非法参数或违背业务规则的第一时间，用 **raise** 主动抛出清晰异常，实现「快速失败（Fail Fast）」，而不是默默返回 -1 或 None 让错误在几百行之后才爆炸。\n"
        + "对于通用错误，优先复用内置异常（例如参数值非法抛 ValueError、类型不对抛 TypeError）；但当业务领域有专属错误语义时（比如库存不足、配置端口无效），应该定义**自定义异常类**。标准做法是先定义一个模块级基类 `class AppError(Exception): pass`，再让更具体的子类继承它，并在 `__init__` 里保存结构化上下文属性（如错误字段、缺口数量），方便调用方既能按子类精细处理，也能用 `except AppError:` 统一兜底。\n"
        + "核心：当你在 except 块里把底层异常（如 ValueError）翻译成业务异常（如 InvalidPortError）时，一定要使用「异常链」写法 ==raise InvalidPortError(...) from e==。Python 会把原始异常挂到新异常的 `__cause__` 属性上，报错信息会清晰展示「先发生了什么底层错误，再引发了什么业务异常」；如果你只是记完日志想原封不动重新抛出当前异常，直接在 except 里写单独一个 `raise`（不要写 `raise e`），才能完整保留原始调用栈。\n"
        + "注意：自定义异常必须继承自 **Exception**，!!绝不能直接继承 BaseException!! 因为 BaseException 是给 SystemExit、KeyboardInterrupt 等系统级退出信号保留的，继承它会导致常规的 `except Exception:` 接不住你的业务异常。",
      example: {
        code: "class ConfigError(Exception):\n"
          + "    pass\n\n"
          + "class InvalidPortError(ConfigError):\n"
          + "    def __init__(self, raw_port, message):\n"
          + "        super().__init__(message)\n"
          + "        self.raw_port = raw_port\n\n"
          + "def parse_port(raw):\n"
          + "    try:\n"
          + "        port = int(raw)\n"
          + "    except ValueError as e:\n"
          + "        raise InvalidPortError(raw, f\"port is not an int: {raw}\") from e\n"
          + "    if not (1 <= port <= 65535):\n"
          + "        raise InvalidPortError(raw, f\"port out of range: {port}\")\n"
          + "    return port\n\n"
          + "for item in [\"8080\", \"http\", \"70000\"]:\n"
          + "    try:\n"
          + "        print(f\"PORT={parse_port(item)}\")\n"
          + "    except ConfigError as err:\n"
          + "        cause = type(err.__cause__).__name__ if err.__cause__ else \"None\"\n"
          + "        print(f\"ERR({type(err).__name__}): {err} | cause={cause}\")",
        output: "PORT=8080\nERR(InvalidPortError): port is not an int: http | cause=ValueError\nERR(InvalidPortError): port out of range: 70000 | cause=None",
        explain: "ConfigError 继承自 Exception，作为整个配置模块的统一异常基类；InvalidPortError 继承自 ConfigError 并额外保存 raw_port 属性。\n"
          + "处理 \"http\" 时，int(\"http\") 抛出 ValueError，parse_port 通过 raise InvalidPortError(...) from e 将其转换为领域异常，同时把根因 ValueError 保存在 err.__cause__ 中；处理 \"70000\" 时属于范围校验直接抛出，因此 __cause__ 为 None。外层只需捕获基类 ConfigError 就能统一接住。"
      },
      pitfalls: [
        "让自定义异常直接继承 `BaseException`：这会让它绕过常规的 `except Exception:`，破坏异常分层约定，正确基类永远是 `Exception`。",
        "在 except 里把底层异常转成业务异常时漏写 `from e`：虽然 Python 会记录隐式上下文 `__context__`，但只有显式 `raise NewError(...) from e` 才会建立明确的直接因果链 `__cause__`。",
        "自定义异常重写 `__init__` 时忘了调用 `super().__init__(message)`：会导致 `str(e)` 输出空字符串或异常参数 `e.args` 丢失。",
        "原样重抛异常时写成 `raise e` 而不是单独的 `raise`：单独的 `raise` 能保留最精准的原始回溯栈帧。",
        "捕获自定义异常层级时先写父类 `except OrderError:` 再写子类 `except OutOfStockError:`：子类分支会被父类截胡，永远执行不到。"
      ],
      takeaways: [
        "用 raise 尽早拦截非法输入和状态（Fail Fast），胜过返回含糊的魔法值 -1/None",
        "自定义异常应继承 Exception，并按「模块基类 + 具体子类」分层命名（以 Error 结尾）",
        "自定义异常可在 __init__ 中调用 super().__init__(msg) 并挂载结构化上下文属性",
        "翻译异常时使用 raise DomainError(...) from e，通过 __cause__ 保留根因异常链",
        "在 except 中原样重新抛出请写裸 raise，而非 raise e"
      ],
      questions: [
        {
          q: "定义业务自定义异常类时，应该继承哪个内置类？",
          options: [
            "object",
            "BaseException",
            "Exception",
            "StopIteration"
          ],
          answer: 2,
          explain: "C 正确：所有用户自定义异常都应直接或间接继承自 Exception。A 错：raise 只能抛出 BaseException 子类，直接继承 object 会报 TypeError。B 错：BaseException 保留给 KeyboardInterrupt、SystemExit 等系统退出异常。D 错：StopIteration 专用于迭代器结束协议。"
        },
        {
          q: "在 `except ValueError as e:` 块中执行 `raise OrderError(\"bad qty\") from e` 的作用是？",
          options: [
            "忽略 OrderError，直接抛出原来的 ValueError",
            "抛出 OrderError，并将原始的 ValueError 绑定到新异常的 __cause__ 属性形成显式异常链",
            "清空原始异常信息，只保留新消息",
            "语法错误，raise 后面不能跟 from"
          ],
          answer: 1,
          explain: "B 正确：raise ... from e 是 Python 3 的显式异常链语法，既对外暴露清晰的领域异常 OrderError，又在 __cause__ 中完整保留底层根因 ValueError。C 对应的是 `raise ... from None`（主动抑制上下文）。A、D 均错误。"
        },
        {
          q: "假设 `OutOfStockError` 继承自 `OrderError`，下面捕获顺序中能让两者分别生效的是？",
          options: [
            "先写 except OrderError:，再写 except OutOfStockError:",
            "先写 except Exception:，再写 except OutOfStockError:",
            "先写 except OutOfStockError:，再写 except OrderError:",
            "两种顺序完全一样，Python 会自动选最具体的"
          ],
          answer: 2,
          explain: "C 正确：Python 按代码书写顺序从上到下检查 isinstance(err, Cls)，一旦匹配就进入该分支，不会再往后找；因此子类 OutOfStockError 必须放在父类 OrderError 之前。A、B 会导致子类永远被父类抢先捕获，D 不符合 Python 匹配机制。"
        }
      ],
      passRatio: 0.8,
      mission: "实现一个带分层自定义异常与异常链的下单校验程序：\n"
        + "1) 定义异常层级：`class OrderError(Exception): pass`；\n"
        + "   `class InvalidQuantityError(OrderError)` 的 `__init__(self, raw, message)` 调用 `super().__init__(message)` 并保存 `self.raw = raw`；\n"
        + "   `class OutOfStockError(OrderError)` 的 `__init__(self, requested, available, message)` 调用 `super().__init__(message)` 并保存 `self.requested` 和 `self.available`；\n"
        + "2) 定义 `place_order(raw_qty, stock)`：\n"
        + "   - 先在 try 中执行 `qty = int(raw_qty)`，若捕获 `ValueError as e`，用异常链抛出 `raise InvalidQuantityError(raw_qty, f\"not an int: {raw_qty}\") from e`；\n"
        + "   - 若 `qty <= 0`，抛出 `InvalidQuantityError(raw_qty, f\"must be positive: {qty}\")`；\n"
        + "   - 若 `qty > stock`，抛出 `OutOfStockError(qty, stock, f\"need {qty}, only {stock} left\")`；\n"
        + "   - 否则返回 `stock - qty`；\n"
        + "3) 遍历 `[(\"3\", 10), (\"abc\", 10), (\"0\", 10), (\"15\", 10)]` 调用 `place_order`：\n"
        + "   - 成功时打印 `OK left={left}`；\n"
        + "   - 捕获 `InvalidQuantityError as e` 打印 `INVALID: {e} | cause={type(e.__cause__).__name__ if e.__cause__ else 'None'}`；\n"
        + "   - 捕获 `OutOfStockError as e` 打印 `STOCK: {e} | short={e.requested - e.available}`。",
      starter: "class OrderError(Exception):\n"
        + "    pass\n\n"
        + "# 定义 InvalidQuantityError 和 OutOfStockError\n\n"
        + "def place_order(raw_qty, stock):\n"
        + "    # 转换数量、校验正数与库存，并在类型转换失败时使用 raise ... from e\n"
        + "    pass\n\n"
        + "cases = [(\"3\", 10), (\"abc\", 10), (\"0\", 10), (\"15\", 10)]\n"
        + "# 遍历 cases 测试并打印结果\n",
      hint: "注意把 `except ValueError as e:` 后的异常链写成 `raise InvalidQuantityError(...) from e`；外层捕获时分别处理 `InvalidQuantityError` 和 `OutOfStockError`，并用 `e.requested - e.available` 计算缺货数量。",
      check: {
        require: {
          class: ["OrderError", "InvalidQuantityError", "OutOfStockError"],
          inheritance: ["OrderError", "Exception"],
          def: true,
          funcs: ["place_order"],
          raise: true,
          try: true,
          except: true,
          fstring: true
        },
        patterns: [
          ["class\\s+InvalidQuantityError\\s*\\(\\s*OrderError\\s*\\)", "InvalidQuantityError 需要继承自 OrderError。"],
          ["class\\s+OutOfStockError\\s*\\(\\s*OrderError\\s*\\)", "OutOfStockError 需要继承自 OrderError。"],
          ["\\braise\\b[^\\n]+\\bfrom\\s+[A-Za-z_]\\w*", "需要使用异常链 raise ... from e 保留原始异常原因。"]
        ],
        minLines: 18,
        message: "需要定义 OrderError 及其两个子类，实现 place_order 并使用 raise ... from e 异常链。",
        ok: "自定义异常层级、结构化上下文属性与异常链写法都非常地道。"
      },
      expectedOutput: "OK left=7\nINVALID: not an int: abc | cause=ValueError\nINVALID: must be positive: 0 | cause=None\nSTOCK: need 15, only 10 left | short=5",
      solution: "class OrderError(Exception):\n"
        + "    pass\n\n"
        + "class InvalidQuantityError(OrderError):\n"
        + "    def __init__(self, raw, message):\n"
        + "        super().__init__(message)\n"
        + "        self.raw = raw\n\n"
        + "class OutOfStockError(OrderError):\n"
        + "    def __init__(self, requested, available, message):\n"
        + "        super().__init__(message)\n"
        + "        self.requested = requested\n"
        + "        self.available = available\n\n"
        + "def place_order(raw_qty, stock):\n"
        + "    try:\n"
        + "        qty = int(raw_qty)\n"
        + "    except ValueError as e:\n"
        + "        raise InvalidQuantityError(raw_qty, f\"not an int: {raw_qty}\") from e\n"
        + "    if qty <= 0:\n"
        + "        raise InvalidQuantityError(raw_qty, f\"must be positive: {qty}\")\n"
        + "    if qty > stock:\n"
        + "        raise OutOfStockError(qty, stock, f\"need {qty}, only {stock} left\")\n"
        + "    return stock - qty\n\n"
        + "for raw_qty, stock in [(\"3\", 10), (\"abc\", 10), (\"0\", 10), (\"15\", 10)]:\n"
        + "    try:\n"
        + "        left = place_order(raw_qty, stock)\n"
        + "    except InvalidQuantityError as e:\n"
        + "        cause = type(e.__cause__).__name__ if e.__cause__ else \"None\"\n"
        + "        print(f\"INVALID: {e} | cause={cause}\")\n"
        + "    except OutOfStockError as e:\n"
        + "        print(f\"STOCK: {e} | short={e.requested - e.available}\")\n"
        + "    else:\n"
        + "        print(f\"OK left={left}\")",
      mastery: [
        "能设计「基类 + 子类」的自定义异常体系并挂载业务上下文属性",
        "能在跨层翻译异常时熟练运用 raise ... from e 保留根因异常链",
        "能区分裸 raise、raise ... from e 与 raise ... from None 的适用场景"
      ]
    },
    {
      id: 35,
      title: "上下文管理器与文件读写：with open(...) 实战",
      minutes: 16,
      gist: "掌握 with 上下文管理器的自动资源释放、UTF-8 编码规范与大文件逐行流式迭代，安全读写文本文件。",
      lesson: "打开文件会向操作系统申请宝贵的文件描述符和写入缓冲区；如果手动调用 `f = open(...)` 后中间代码抛了异常，后面的 `f.close()` 根本来不及执行，轻则数据卡在缓冲区没落盘，重则把系统文件句柄耗尽。\n"
        + "Python 的标准答案是「上下文管理器」**with**：`with open(path, \"r\", encoding=\"utf-8\") as f:` 会在进入缩进块时调用 `__enter__`，并在离开块时（无论正常结束、return 还是中途抛出异常）由 `__exit__` 自动冲刷缓冲区并关闭文件，相当于替你写好了滴水不漏的 try / finally。\n"
        + "常用打开模式有：==\"r\"== 只读（文件不存在会报 FileNotFoundError）、==\"w\"== 截断清空后写入（不存在则新建）、==\"a\"== 末尾追加写入、==\"x\"== 仅在不存在时独占创建；处理图片或音频等二进制数据时再拼上 `\"b\"`（如 `\"rb\"`）。\n"
        + "核心：打开**文本文件**时，务必显式传入 **encoding=\"utf-8\"**。在 Windows 上 Python 默认使用系统区域编码（简体中文常见 GBK / cp936），而在 macOS/Linux 上默认 UTF-8，省略 encoding 会让同一份代码换台电脑就报 UnicodeDecodeError。\n"
        + "读取大文件时，不要动不动就 `f.read()` 或 `f.readlines()` 把几个 GB 一次性塞进内存；文件对象本身就是惰性迭代器，直接写 **for line in f:** 每次只把一行载入内存，配合 `line.strip()` 去掉行尾换行符，内存占用恒为 O(1)。\n"
        + "注意：练习或自动化测试写文件时，用标准库 `tempfile.TemporaryDirectory()` 配合 with 创建临时目录，离开 with 块就会自动清理干净，绝不污染你的工作目录。",
      example: {
        code: "import os\n"
          + "import tempfile\n\n"
          + "with tempfile.TemporaryDirectory() as tmpdir:\n"
          + "    log_path = os.path.join(tmpdir, \"app.log\")\n\n"
          + "    with open(log_path, \"w\", encoding=\"utf-8\") as f:\n"
          + "        f.write(\"第一行：服务启动\\n\")\n"
          + "        f.write(\"\\n\")\n"
          + "        f.write(\"第二行：加载配置\\n\")\n\n"
          + "    with open(log_path, \"a\", encoding=\"utf-8\") as f:\n"
          + "        f.write(\"第三行：就绪完成\\n\")\n\n"
          + "    kept = 0\n"
          + "    with open(log_path, \"r\", encoding=\"utf-8\") as f:\n"
          + "        for lineno, line in enumerate(f, start=1):\n"
          + "            text = line.strip()\n"
          + "            if text:\n"
          + "                kept += 1\n"
          + "                print(f\"L{lineno}: {text}\")\n"
          + "    print(f\"NON_EMPTY={kept}\")",
        output: "L1: 第一行：服务启动\nL3: 第二行：加载配置\nL4: 第三行：就绪完成\nNON_EMPTY=3",
        explain: "外层 with tempfile.TemporaryDirectory() 创建一个用完即删的临时目录，保证每次运行都不残留垃圾文件且结果 100% 确定。\n"
          + "内层三次 with open(...) 分别演示了 \"w\" 新建写入、\"a\" 追加写入和 \"r\" 逐行流式读取，并全部显式声明 encoding=\"utf-8\" 保证中文跨平台不乱码。读取时用 for lineno, line in enumerate(f, start=1) 逐行迭代并跳过空行。"
      },
      pitfalls: [
        "在 Windows 上省略 `encoding=\"utf-8\"`：读取他人发来的 UTF-8 中文文件时直接报 UnicodeDecodeError，或写出 GBK 文件让其他系统读成乱码。",
        "直接 `f = open(...)` 不用 `with`：一旦中间代码报错，`f.close()` 不会执行，导致文件锁不释放或写入内容丢失。",
        "想追加日志却误用 `\"w\"` 模式：`\"w\"` 打开的瞬间就会把原文件清空成 0 字节，追加请一定用 `\"a\"`。",
        "用 `f.read()` 或 `f.readlines()` 读取几 GB 的大日志文件：会瞬间吃光内存导致进程 OOM，应该用 `for line in f:` 逐行流式处理。",
        "同一个文件句柄连续读两次却没重置指针：第一次 `for line in f:` 已经把读取游标移到文件末尾（EOF），第二次再读只会得到空内容。"
      ],
      takeaways: [
        "始终用 with open(..., encoding=\"utf-8\") as f: 打开文本文件，自动保障异常安全关闭",
        "明确区分 \"r\" 只读、\"w\" 清空重写、\"a\" 追加写入和 \"x\" 独占创建",
        "大文件处理坚持用 for line in f: 逐行流式迭代，内存占用 O(1)",
        "line.strip() 或 line.rstrip(\"\\r\\n\") 可干净去除文件每行末尾的换行符",
        "演示与测试文件 I/O 时配合 tempfile.TemporaryDirectory()，用完自动清理不留垃圾"
      ],
      questions: [
        {
          q: "在 `with open(path, \"w\", encoding=\"utf-8\") as f:` 代码块内部如果中途抛出了 `ValueError`，文件 `f` 会怎样？",
          options: [
            "文件会保持打开状态，必须手动在 except 里调用 f.close()",
            "with 语句的 __exit__ 会自动关闭文件，然后再让 ValueError 继续向外传播",
            "with 会自动吞掉 ValueError，程序装作无事发生继续运行",
            "文件会被操作系统自动删除"
          ],
          answer: 1,
          explain: "B 正确：上下文管理器保证无论代码块正常结束还是抛出异常，都会先执行 __exit__ 关闭文件句柄，且文件对象的 __exit__ 不会吞掉异常，错误仍会正常向外传播。A、C、D 均错误。"
        },
        {
          q: "为什么在 Python 中打开文本文件时强烈建议总是写上 `encoding=\"utf-8\"`？",
          options: [
            "不写 encoding 参数在 Python 3 中会直接报 SyntaxError",
            "不同操作系统的默认文本编码不同（Windows 常见 GBK，Linux/macOS 为 UTF-8），显式指定 UTF-8 才能保证跨平台不乱码",
            "UTF-8 是 Python 唯一支持的字符编码",
            "加上 encoding=\"utf-8\" 可以把二进制图片直接当文本读取"
          ],
          answer: 1,
          explain: "B 正确：省略 encoding 会依赖操作系统的 locale 设置，导致 Windows 与 macOS/Linux 之间读写中文文件频繁出现 UnicodeDecodeError。A 错：参数可选但依赖平台默认值；C 错：Python 支持多种编码；D 错：二进制文件应用 \"rb\" 模式。"
        },
        {
          q: "要统计一个 5 GB 纯文本日志文件中包含 `\"ERROR\"` 的行数，哪种读法内存占用最省且最 Pythonic？",
          options: [
            "len([x for x in f.readlines() if \"ERROR\" in x])",
            "f.read().count(\"ERROR\")",
            "sum(1 for line in f if \"ERROR\" in line)",
            "list(f).count(\"ERROR\")"
          ],
          answer: 2,
          explain: "C 正确：文件对象 f 是惰性迭代器，配合生成器表达式每次只在内存保留当前一行，O(1) 内存就能扫完 5 GB 日志。A、B、D 都会把整个 5 GB 文件全部加载进内存（且 B 还会把同一行出现两次 ERROR 算成两次，D 还会因为行尾换行符和整行匹配而完全算错）。"
        }
      ],
      passRatio: 0.8,
      mission: "使用 `tempfile.TemporaryDirectory()` 和 `os.path.join(tmpdir, \"notes.txt\")` 完成一次完整的写入、追加与流式读取：\n"
        + "1) 用 `with open(..., \"w\", encoding=\"utf-8\")` 写入 4 行：\n"
        + "   `INFO start\\n`、`WARN low memory\\n`、`ERROR disk full\\n`、`INFO done\\n`；\n"
        + "2) 用 `with open(..., \"a\", encoding=\"utf-8\")` 追加 1 行：`ERROR timeout\\n`；\n"
        + "3) 用 `with open(..., \"r\", encoding=\"utf-8\")` 逐行迭代（不要用 readlines），统计总行数 `total` 并筛选出 `.strip()` 后以 `\"ERROR\"` 开头的行：\n"
        + "   - 每遇到一条 ERROR 行，按命中序号（从 1 开始）打印 `ALERT #{idx}: {text}`；\n"
        + "   - 循环结束后打印 `TOTAL_LINES={total} ERRORS={error_count}`。",
      starter: "import os\n"
        + "import tempfile\n\n"
        + "with tempfile.TemporaryDirectory() as tmpdir:\n"
        + "    file_path = os.path.join(tmpdir, \"notes.txt\")\n"
        + "    # 1) 用 \"w\" 模式写入 4 行\n"
        + "    # 2) 用 \"a\" 模式追加 1 行\n"
        + "    # 3) 用 \"r\" 模式逐行迭代，筛选 ERROR 行并输出统计\n"
        + "    pass\n",
      hint: "三次操作各自放在一个 with open(file_path, 模式, encoding=\"utf-8\") as f: 块里；读取时维护 total 和 error_count 两个计数器，用 line.strip() 和 .startswith(\"ERROR\") 筛选。",
      check: {
        imports: ["tempfile", "os"],
        require: {
          with: true,
          for: true,
          fstring: true
        },
        calls: ["open", ".startswith"],
        callCounts: [["open", 3, 6]],
        forbid: ["readlines"],
        patternsRaw: [
          ["[\"']w[\"']", "需要用 \"w\" 模式写入初始内容。"],
          ["[\"']a[\"']", "需要用 \"a\" 模式追加写入。"],
          ["[\"']r[\"']", "需要用 \"r\" 模式读取文件。"],
          ["encoding\\s*=\\s*[\"']utf-8[\"']", "打开文本文件时必须显式指定 encoding=\"utf-8\"。"],
          ["\\.strip\\s*\\(", "需要调用 .strip() 去除每行首尾空白与换行符。"]
        ],
        minLines: 14,
        message: "需要结合 tempfile.TemporaryDirectory() 与三次 with open(..., encoding=\"utf-8\") 完成写入、追加与逐行流式读取（不要用 readlines）。",
        ok: "上下文管理器、UTF-8 编码规范与流式读取全都用到位了。"
      },
      expectedOutput: "ALERT #1: ERROR disk full\nALERT #2: ERROR timeout\nTOTAL_LINES=5 ERRORS=2",
      solution: "import os\n"
        + "import tempfile\n\n"
        + "with tempfile.TemporaryDirectory() as tmpdir:\n"
        + "    file_path = os.path.join(tmpdir, \"notes.txt\")\n\n"
        + "    with open(file_path, \"w\", encoding=\"utf-8\") as f:\n"
        + "        f.write(\"INFO start\\n\")\n"
        + "        f.write(\"WARN low memory\\n\")\n"
        + "        f.write(\"ERROR disk full\\n\")\n"
        + "        f.write(\"INFO done\\n\")\n\n"
        + "    with open(file_path, \"a\", encoding=\"utf-8\") as f:\n"
        + "        f.write(\"ERROR timeout\\n\")\n\n"
        + "    total = 0\n"
        + "    error_count = 0\n"
        + "    with open(file_path, \"r\", encoding=\"utf-8\") as f:\n"
        + "        for line in f:\n"
        + "            total += 1\n"
        + "            text = line.strip()\n"
        + "            if text.startswith(\"ERROR\"):\n"
        + "                error_count += 1\n"
        + "                print(f\"ALERT #{error_count}: {text}\")\n\n"
        + "    print(f\"TOTAL_LINES={total} ERRORS={error_count}\")",
      mastery: [
        "能用 with open(..., encoding=\"utf-8\") 安全完成文本读写与追加",
        "能用 for line in f: 流式扫描大文件而不一次性爆内存",
        "能借助 tempfile.TemporaryDirectory() 写出不污染工作目录的干净文件代码"
      ]
    },
    {
      id: 36,
      title: "现代路径操作：pathlib.Path 面向对象文件系统",
      minutes: 15,
      gist: "告别脆弱的字符串路径拼接：用 pathlib.Path 的 / 运算符、read_text/write_text、glob 与属性优雅管理文件与目录。",
      lesson: "老派 Python 代码常用 `os.path.join`、`os.path.dirname`、`os.path.splitext` 把路径当普通字符串一层层套娃调用，写起来冗长，一旦有人图省事手写 `dir + \"\\\\\" + name`，代码换到 macOS 或 Linux 立马崩溃。\n"
        + "现代 Python 3 的标准方案是 **pathlib.Path**：它把文件系统路径封装成一等对象，并重载了斜杠运算符 ==/==——写下 `base / \"logs\" / \"app.log\"` 时，Path 会自动按当前操作系统使用正确的分隔符，既优雅又 100% 跨平台。\n"
        + "Path 对象自带直观的拆解属性：假设 `p = Path(\"/data/reports/q1.csv\")`，那么 **p.name** 是 `\"q1.csv\"`（完整文件名），**p.stem** 是 `\"q1\"`（去掉最后扩展名的主干名），**p.suffix** 是 `\".csv\"`（带点的扩展名），**p.parent** 是上级目录 Path 对象。创建多级目录一行搞定：`p.mkdir(parents=True, exist_ok=True)`。\n"
        + "对于中小型文本文件，Path 还提供了开箱即用的快捷方法 `p.write_text(text, encoding=\"utf-8\")` 和 `p.read_text(encoding=\"utf-8\")`，内部自动用 with 打开并关闭文件；而大文件依然可以直接 `with p.open(\"r\", encoding=\"utf-8\") as f:` 逐行读取。\n"
        + "遍历匹配文件时，`dir_path.glob(\"*.py\")` 匹配当前目录，`dir_path.rglob(\"*.py\")` 递归匹配子目录。注意：!!操作系统返回目录项的顺序在不同平台并不保证有序!!，凡是需要确定顺序展示或处理的场景，务必套一层 **sorted(...)**。",
      example: {
        code: "from pathlib import Path\n"
          + "import tempfile\n\n"
          + "with tempfile.TemporaryDirectory() as tmp:\n"
          + "    docs = Path(tmp) / \"docs\"\n"
          + "    docs.mkdir(parents=True, exist_ok=True)\n\n"
          + "    (docs / \"api.md\").write_text(\"# API\\nEndpoints\\n\", encoding=\"utf-8\")\n"
          + "    (docs / \"guide.md\").write_text(\"# Guide\\n\", encoding=\"utf-8\")\n"
          + "    (docs / \"draft.txt\").write_text(\"todo\\n\", encoding=\"utf-8\")\n\n"
          + "    for md_file in sorted(docs.glob(\"*.md\")):\n"
          + "        content = md_file.read_text(encoding=\"utf-8\")\n"
          + "        print(f\"{md_file.stem} | {md_file.suffix} | chars={len(content)}\")",
        output: "api | .md | chars=16\nguide | .md | chars=8",
        explain: "Path(tmp) / \"docs\" 利用重载的 / 运算符拼接路径，docs.mkdir(parents=True, exist_ok=True) 幂等创建目录。\n"
          + "随后用 write_text 写入两个 Markdown 文件和一个普通文本文件；docs.glob(\"*.md\") 只挑出 .md 文件，外层 sorted(...) 保证在 Windows、macOS、Linux 上都严格按文件名升序输出，最后通过 .stem、.suffix 和 read_text 展示文件信息。"
      },
      pitfalls: [
        "硬编码反斜杠或斜杠字符串拼接路径（如 `base + \"\\\\a.txt\"`）：不仅跨平台出错，还容易触发转义符坑（如 `\"\\n\"`、`\"\\t\"`），一律改用 `Path / \"a.txt\"`。",
        "直接遍历 `p.glob(\"*.py\")` 不加 `sorted()`：在本地 Windows 看着有序，部署到 Linux 服务器后顺序随机打乱，导致测试偶发失败。",
        "调用 `p.mkdir()` 不传 `parents=True, exist_ok=True`：上级目录不存在会报 FileNotFoundError，目录已存在又会报 FileExistsError。",
        "调用 `p.write_text()` / `p.read_text()` 时省略 `encoding=\"utf-8\"`：和 open() 一样，它们在 Windows 上也会回退到系统默认编码。",
        "混淆 `.name`、`.stem` 和 `.suffix`：对 `report.tar.gz`，`.name` 是 `\"report.tar.gz\"`，`.suffix` 仅是最后一个 `\".gz\"`，`.stem` 是 `\"report.tar\"`（全部后缀看 `.suffixes`）。"
      ],
      takeaways: [
        "用 Path 对象的 / 运算符拼接路径，彻底告别手工字符串拼接与跨平台分隔符烦恼",
        ".name（全名）、.stem（去后缀主干）、.suffix（扩展名）、.parent（父目录）让路径解析一目了然",
        "创建嵌套目录标准写法：path.mkdir(parents=True, exist_ok=True)",
        "中小文件可用 write_text / read_text（记得 encoding=\"utf-8\"），大文件用 with p.open() 流式读写",
        "使用 glob / rglob / iterdir 时用 sorted(...) 确保跨平台确定性顺序"
      ],
      questions: [
        {
          q: "对于 `p = Path(\"/var/log/server.log\")`，表达式 `(p.name, p.stem, p.suffix)` 的结果是？",
          options: [
            "(\"server\", \"server.log\", \"log\")",
            "(\"server.log\", \"server\", \".log\")",
            "(\"/var/log/server.log\", \"server\", \".log\")",
            "(\"server.log\", \"/var/log/server\", \"log\")"
          ],
          answer: 1,
          explain: "B 正确：.name 是含扩展名的最后一段文件名 \"server.log\"，.stem 是去掉扩展名的主干 \"server\"，.suffix 是带前导点的扩展名 \".log\"。A、C、D 都把这三个属性混淆了。"
        },
        {
          q: "为什么在使用 `folder.glob(\"*.py\")` 收集文件列表时通常要套一层 `sorted(...)`？",
          options: [
            "不加 sorted() 会报 TypeError，因为 glob 返回值不可迭代",
            "glob() 默认按文件修改时间倒序排列",
            "glob() 返回的遍历顺序依赖底层操作系统和文件系统，不保证按名称排序，套 sorted() 才能跨平台确定有序",
            "sorted() 可以过滤掉空文件"
          ],
          answer: 2,
          explain: "C 正确：不同文件系统（NTFS、APFS、ext4）返回目录项的顺序各不相同，不排序会导致不同机器结果不一致。A 错：glob 返回生成器可直接迭代。B、D 均无此行为。"
        },
        {
          q: "想安全创建嵌套目录 `root / \"a\" / \"b\"`，且当目录已经存在时不要报错，应该怎么写？",
          options: [
            "path.mkdir()",
            "path.mkdir(parents=True)",
            "path.mkdir(exist_ok=True)",
            "path.mkdir(parents=True, exist_ok=True)"
          ],
          answer: 3,
          explain: "D 正确：parents=True 会把沿途缺失的父目录一起建好，exist_ok=True 保证目标目录已存在时不抛出 FileExistsError。A 两个条件都不满足；B 目录已存在会报错；C 父目录缺失会报错。"
        }
      ],
      passRatio: 0.8,
      mission: "在 `tempfile.TemporaryDirectory()` 中使用 `pathlib.Path` 管理一个微型项目目录：\n"
        + "1) 构造 `workspace = Path(tmp) / \"project\" / \"src\"`，并用 `mkdir(parents=True, exist_ok=True)` 创建目录；\n"
        + "2) 使用 `write_text(..., encoding=\"utf-8\")` 依次创建三个文件：\n"
        + "   - `workspace / \"app.py\"` 内容为 `\"print('app')\\n\"`\n"
        + "   - `workspace / \"utils.py\"` 内容为 `\"def add(a, b):\\n    return a + b\\n\"`\n"
        + "   - `workspace / \"README.md\"` 内容为 `\"# Demo\\n\"`\n"
        + "3) 用 `sorted(workspace.glob(\"*.py\"))` 按名称有序扫描所有 `.py` 文件，逐个用 `read_text(encoding=\"utf-8\").splitlines()` 统计行数并打印：\n"
        + "   `PY: stem={p.stem} suffix={p.suffix} lines={line_count}`；\n"
        + "4) 最后打印目录内全部文件总数：`TOTAL_FILES={len(list(workspace.iterdir()))}`。",
      starter: "from pathlib import Path\n"
        + "import tempfile\n\n"
        + "with tempfile.TemporaryDirectory() as tmp:\n"
        + "    # 1) 创建 workspace = Path(tmp) / \"project\" / \"src\"\n"
        + "    # 2) 用 write_text 写入 app.py、utils.py、README.md\n"
        + "    # 3) 用 sorted(workspace.glob(\"*.py\")) 输出每个 py 文件信息\n"
        + "    # 4) 打印 TOTAL_FILES\n"
        + "    pass\n",
      hint: "用括号括住路径拼接再调方法，例如 `(workspace / \"app.py\").write_text(..., encoding=\"utf-8\")`；读取行数用 `len(p.read_text(encoding=\"utf-8\").splitlines())`。",
      check: {
        imports: ["pathlib", "tempfile"],
        require: {
          with: true,
          for: true,
          fstring: true
        },
        calls: ["Path", ".mkdir", ".write_text", ".glob", "sorted"],
        patterns: [
          ["\\s/\\s", "需要使用 pathlib.Path 的 / 运算符拼接路径。"]
        ],
        patternsRaw: [
          ["\\.read_text\\s*\\(", "需要调用 Path.read_text() 读取文件内容。"],
          ["\\.stem\\b", "需要通过 Path 对象的 .stem 属性获取不含后缀的文件名。"],
          ["\\.suffix\\b", "需要通过 Path 对象的 .suffix 属性获取扩展名。"],
          ["encoding\\s*=\\s*[\"']utf-8[\"']", "调用 write_text / read_text 时必须显式指定 encoding=\"utf-8\"。"]
        ],
        minLines: 12,
        message: "需要使用 Path / 拼接路径、mkdir、write_text/read_text(encoding=\"utf-8\")、sorted(glob(\"*.py\")) 以及 .stem/.suffix。",
        ok: "现代 pathlib 路径操作简洁优雅，结构完全达标。"
      },
      expectedOutput: "PY: stem=app suffix=.py lines=1\nPY: stem=utils suffix=.py lines=2\nTOTAL_FILES=3",
      solution: "from pathlib import Path\n"
        + "import tempfile\n\n"
        + "with tempfile.TemporaryDirectory() as tmp:\n"
        + "    workspace = Path(tmp) / \"project\" / \"src\"\n"
        + "    workspace.mkdir(parents=True, exist_ok=True)\n\n"
        + "    (workspace / \"app.py\").write_text(\"print('app')\\n\", encoding=\"utf-8\")\n"
        + "    (workspace / \"utils.py\").write_text(\"def add(a, b):\\n    return a + b\\n\", encoding=\"utf-8\")\n"
        + "    (workspace / \"README.md\").write_text(\"# Demo\\n\", encoding=\"utf-8\")\n\n"
        + "    for p in sorted(workspace.glob(\"*.py\")):\n"
        + "        line_count = len(p.read_text(encoding=\"utf-8\").splitlines())\n"
        + "        print(f\"PY: stem={p.stem} suffix={p.suffix} lines={line_count}\")\n\n"
        + "    print(f\"TOTAL_FILES={len(list(workspace.iterdir()))}\")",
      mastery: [
        "能用 Path 和 / 运算符编写完全跨平台的路径逻辑",
        "能灵活组合 mkdir、write_text、read_text 与 glob/rglob 处理目录与文件",
        "清楚区分 .name、.stem、.suffix、.parent，并养成对目录遍历结果排序的习惯"
      ]
    },
    {
      id: 37,
      title: "结构化数据：json 与 csv 标准库实战",
      minutes: 18,
      gist: "用标准库 json 和 csv 在 Python 对象与通用数据格式之间无损互转，避开中文转义、逗号字段与换行陷阱。",
      lesson: "真实项目里的数据很少只是纯文本段落，最常见的两种通用交换格式是 **JSON**（接口通信、配置文件）和 **CSV**（表格报表、数据分析）。Python 标准库内置了 `json` 和 `csv`，无需安装任何第三方库就能稳健处理。\n"
        + "`json` 模块记住四兄弟的命名规律：带 `s` 的处理**字符串**（`json.dumps` 序列化成字符串、`json.loads` 从字符串反序列化），不带 `s` 的直接读写**文件对象**（`json.dump`、`json.load`）。处理中文时务必加上 ==ensure_ascii=False==，否则中文会被转成 `\\u4e2d\\u6587`；测试或生成可对比配置时加上 **sort_keys=True** 可保证键顺序确定一致。\n"
        + "注意 JSON 与 Python 的类型差异：JSON 的对象键**必须是字符串**，Python 里的 `tuple` 转 JSON 后会变成数组（反序列化回来变成 `list`），整数键 `{1: \"a\"}` 会变成 `{\"1\": \"a\"}`，而 `set` 和 `datetime` 默认无法直接序列化。\n"
        + "解析 CSV 时，!!绝不能手写 line.split(\",\")!! 一旦某个单元格本身带有逗号（例如姓名 `\"Lin, Mei\"` 或地址 `\"Beijing, CN\"`），手工 split 会立刻把整行切碎错位。标准做法是使用 **csv.DictReader** 和 **csv.DictWriter**，直接按表头列名访问字段，代码清晰又自动处理引号转义。\n"
        + "记住两个高频细节：第一，`csv.DictReader` 读出的所有字段值默认都是 **str**，数值列必须显式用 `int()` 或 `float()` 转换；第二，用 `open()` 写本地 CSV 文件时一定要传 `newline=\"\"`，避免 Windows 上多出空白隔行。而在内存管道或单元测试中，可以配合 `io.StringIO` 把字符串直接当文件对象传给 `csv`。",
      example: {
        code: "import csv\n"
          + "import io\n"
          + "import json\n\n"
          + "raw_csv = (\n"
          + "    \"name,dept,salary\\n\"\n"
          + "    '\"Zhang, Wei\",研发,18000\\n'\n"
          + "    \"Li Hua,设计,15000\\n\"\n"
          + ")\n\n"
          + "rows = []\n"
          + "for row in csv.DictReader(io.StringIO(raw_csv)):\n"
          + "    rows.append({\"name\": row[\"name\"], \"dept\": row[\"dept\"], \"salary\": int(row[\"salary\"])})\n\n"
          + "buf = io.StringIO()\n"
          + "writer = csv.DictWriter(buf, fieldnames=[\"name\", \"salary\"], lineterminator=\"\\n\")\n"
          + "writer.writeheader()\n"
          + "for item in rows:\n"
          + "    writer.writerow({\"name\": item[\"name\"], \"salary\": item[\"salary\"]})\n\n"
          + "summary = {\"count\": len(rows), \"total_salary\": sum(r[\"salary\"] for r in rows), \"first\": rows[0][\"name\"]}\n"
          + "payload = json.dumps(summary, ensure_ascii=False, sort_keys=True)\n"
          + "print(payload)\n"
          + "print(buf.getvalue().strip())",
        output: "{\"count\": 2, \"first\": \"Zhang, Wei\", \"total_salary\": 33000}\nname,salary\n\"Zhang, Wei\",18000\nLi Hua,15000",
        explain: "即使第一条记录的姓名 \"Zhang, Wei\" 内部自带逗号，csv.DictReader 依然能准确解析出完整的 name 字段；同时注意把字符串类型的 salary 转为 int 后再求和。\n"
          + "随后 csv.DictWriter 通过 io.StringIO 重新写出精简列（内存缓冲指定 lineterminator=\"\\n\" 避免在 Windows 打印到控制台时出现多余回车），遇到含逗号的值会自动补上双引号；json.dumps 配合 ensure_ascii=False 和 sort_keys=True 输出了干净、可读、键序确定的 JSON 字符串。"
      },
      pitfalls: [
        "用 `line.split(\",\")` 手动切 CSV：遇到带引号的逗号字段（如 `\"Lin, Mei\"`）或字段内换行时直接错列崩溃，必须使用 `csv` 模块。",
        "`json.dumps()` 忘记加 `ensure_ascii=False`：中文全部变成 `\\u5317\\u4eac` 形式的 ASCII 转义，日志和配置文件几乎没法直接看。",
        "用 `open(..., \"w\")` 写 CSV 文件时漏传 `newline=\"\"`：在 Windows 上 `csv.writer` 写入 `\\r\\n` 再被文本模式二次翻译成 `\\r\\r\\n`，打开文件每行之间全夹着空行。",
        "直接拿 `csv.DictReader` 读出的数字列做算术或比较：`row[\"score\"]` 是字符串 `\"92\"`，不转 `int()` 时 `\"92\" > \"100\"` 竟然会是 True！",
        "把 `json.dumps` 和 `json.dump` 搞混：`dumps` 返回字符串，`dump(obj, fp)` 直接写入文件对象并返回 None。"
      ],
      takeaways: [
        "json.dumps/loads 处理字符串，json.dump/load 处理文件对象（记住 s 代表 string）",
        "含中文的 JSON 输出加 ensure_ascii=False，需要稳定输出顺序时加 sort_keys=True",
        "永远用 csv.DictReader / DictWriter 处理 CSV，切忌手写 split(\",\")",
        "DictReader 读出的值全是 str，数值字段要显式转型；写真实 CSV 文件要传 newline=\"\"",
        "io.StringIO 能把字符串包装成内存文件对象，非常适合测试与流式管道"
      ],
      questions: [
        {
          q: "对 Python 数据 `obj = (1, 2)` 先执行 `s = json.dumps(obj)` 再执行 `json.loads(s)`，得到的结果是？",
          options: [
            "(1, 2)（仍是 tuple）",
            "[1, 2]（变成了 list）",
            "{1, 2}（变成了 set）",
            "抛出 TypeError，因为 tuple 无法被 JSON 序列化"
          ],
          answer: 1,
          explain: "B 正确：JSON 规范里只有数组（Array）一种序列类型，没有元组概念，因此 tuple 序列化成 [1, 2] 后，再 loads 回来一定是 list。A、C、D 均错误（注意 set 才会抛 TypeError）。"
        },
        {
          q: "为什么在 Windows 上配合 `csv.writer` 打开写入文件时，官方文档要求写 `open(path, \"w\", encoding=\"utf-8\", newline=\"\")`？",
          options: [
            "不写 newline=\"\" 会导致无法写入中文",
            "csv 模块自己管理行结束符，若不设 newline=\"\"，Windows 文本模式的换行转换会导致每行间多出空行",
            "newline=\"\" 可以把所有行合并成一行输出",
            "不写 newline=\"\" 会直接报 FileNotFoundError"
          ],
          answer: 1,
          explain: "B 正确：csv 模块默认写出 \\r\\n，如果 open() 不传 newline=\"\"，Windows 下文本层会再把 \\n 翻译成 \\r\\n，产生 \\r\\r\\n 造成隔行空白。A、C、D 均错误。"
        },
        {
          q: "用 `csv.DictReader` 读取包含 `name,score` 表头的 CSV 文件后，表达式 `row[\"score\"] + 10` 会发生什么？",
          options: [
            "正常返回整数加 10 的结果",
            "自动把 10 转成字符串并拼接成 \"9210\"",
            "抛出 TypeError，因为 DictReader 读出的所有字段值都是 str，不能直接与 int 相加",
            "返回 None"
          ],
          answer: 2,
          explain: "C 正确：CSV 本身是纯文本格式不带类型信息，csv.DictReader 不会猜测列类型，所有字段一律返回 str，str + int 在 Python 中会抛 TypeError，必须先写 int(row[\"score\"]) + 10。A、B、D 均错误。"
        }
      ],
      passRatio: 0.8,
      mission: "结合 `io.StringIO`、`csv.DictReader` 和 `json` 完成结构化数据清洗与序列化：\n"
        + "1) 定义 CSV 原始文本 `csv_data`（包含 1 行表头 `name,city,score` 和 3 条记录：`\"Lin, Mei\",北京,92`、`Chen,上海,85`、`Wang,成都,88`）；\n"
        + "2) 用 `csv.DictReader(io.StringIO(csv_data))` 逐行解析，把 `score` 转为 `int`，找出最高分学生姓名 `top_name`，计算所有学生平均分 `avg = round(total / count, 2)`，并收集去重排序后的城市列表 `sorted(...)`；\n"
        + "3) 构造汇总字典 `report = {\"avg\": avg, \"cities\": cities, \"count\": count, \"top\": top_name}`；\n"
        + "4) 用 `json.dumps(report, ensure_ascii=False, sort_keys=True)` 生成 JSON 字符串 `payload` 并打印；\n"
        + "5) 再用 `json.loads(payload)` 反序列化回字典 `loaded`，打印 `RELOAD: top={loaded['top']} avg={loaded['avg']}`。",
      starter: "import csv\n"
        + "import io\n"
        + "import json\n\n"
        + "csv_data = (\n"
        + "    \"name,city,score\\n\"\n"
        + "    '\"Lin, Mei\",北京,92\\n'\n"
        + "    \"Chen,上海,85\\n\"\n"
        + "    \"Wang,成都,88\\n\"\n"
        + ")\n\n"
        + "# 1) 使用 csv.DictReader(io.StringIO(csv_data)) 解析记录\n"
        + "# 2) 计算 avg、cities、count、top，并用 json.dumps 输出（ensure_ascii=False, sort_keys=True）\n"
        + "# 3) 用 json.loads 还原并打印 RELOAD 行\n",
      hint: "可以用 `max(records, key=lambda r: r[\"score\"])` 找出最高分记录；`sorted({r[\"city\"] for r in records})` 得到去重排序的城市列表；别忘了 `ensure_ascii=False` 和 `sort_keys=True`。",
      check: {
        imports: ["csv", "io", "json"],
        require: {
          for: true,
          dict: true,
          fstring: true
        },
        calls: ["csv.DictReader", "io.StringIO", "json.dumps", "json.loads"],
        patternsRaw: [
          ["ensure_ascii\\s*=\\s*False", "json.dumps 需要传入 ensure_ascii=False 以直接保留中文字符。"],
          ["sort_keys\\s*=\\s*True", "json.dumps 需要传入 sort_keys=True 以保证键顺序确定。"]
        ],
        minLines: 14,
        message: "需要用 csv.DictReader + io.StringIO 解析 CSV，并用 json.dumps(ensure_ascii=False, sort_keys=True) 与 json.loads 完成序列化与反序列化。",
        ok: "CSV 解析与 JSON 编解码的工程细节全都拿捏到位。"
      },
      expectedOutput: "{\"avg\": 88.33, \"cities\": [\"上海\", \"北京\", \"成都\"], \"count\": 3, \"top\": \"Lin, Mei\"}\nRELOAD: top=Lin, Mei avg=88.33",
      solution: "import csv\n"
        + "import io\n"
        + "import json\n\n"
        + "csv_data = (\n"
        + "    \"name,city,score\\n\"\n"
        + "    '\"Lin, Mei\",北京,92\\n'\n"
        + "    \"Chen,上海,85\\n\"\n"
        + "    \"Wang,成都,88\\n\"\n"
        + ")\n\n"
        + "records = []\n"
        + "for row in csv.DictReader(io.StringIO(csv_data)):\n"
        + "    records.append({\"name\": row[\"name\"], \"city\": row[\"city\"], \"score\": int(row[\"score\"])})\n\n"
        + "total = sum(r[\"score\"] for r in records)\n"
        + "top_record = max(records, key=lambda r: r[\"score\"])\n"
        + "cities = sorted({r[\"city\"] for r in records})\n"
        + "report = {\n"
        + "    \"avg\": round(total / len(records), 2),\n"
        + "    \"cities\": cities,\n"
        + "    \"count\": len(records),\n"
        + "    \"top\": top_record[\"name\"],\n"
        + "}\n"
        + "payload = json.dumps(report, ensure_ascii=False, sort_keys=True)\n"
        + "print(payload)\n"
        + "loaded = json.loads(payload)\n"
        + "print(f\"RELOAD: top={loaded['top']} avg={loaded['avg']}\")",
      mastery: [
        "能无障碍使用 json.dumps/loads/dump/load 并正确配置 ensure_ascii 与 sort_keys",
        "能用 csv.DictReader/DictWriter 正确处理带逗号引号的复杂表格数据",
        "能使用 io.StringIO 在内存中无缝测试文件型标准库接口"
      ]
    },
    {
      id: 38,
      title: "模块、包与入口守卫：if __name__ == \"__main__\":",
      minutes: 16,
      gist: "理解 Python 的模块加载、命名空间隔离与 __name__ 机制，写出既能被导入复用又能独立运行的模块化脚本。",
      lesson: "当程序超过几十行，把所有代码塞进一个文件很快会难以维护。在 Python 里，每一个 `.py` 文件天然就是一个「模块（Module）」，有自己独立的命名空间；把相关模块放进同一个文件夹（通常含一个 `__init__.py`）就组成了「包（Package）」。\n"
        + "导入模块时，推荐使用 `import math`（保留命名空间前缀，来源一目了然）、`import datetime as dt`（常用短别名）或精确导入 `from statistics import mean`。!!不要使用 from module import *!! 通配符导入会把对方所有名字一股脑倒进当前命名空间，既容易静默覆盖同名函数，也让静态检查工具和读代码的人找不到变量出处。\n"
        + "执行 `import foo` 时，Python 会按 `sys.path` 列表顺序查找：当前脚本目录优先于标准库目录。记住：千万别把自己的练习脚本命名为 `random.py`、`json.py` 或 `math.py`，否则它会「遮蔽（Shadow）」同名标准库，导入时自己导入了自己，报出莫名其妙的 AttributeError！\n"
        + "多人协作里另一个常见坑是「循环导入」：模块 A 顶层导入 B，B 顶层又导入 A，导致一方还没初始化完就被访问。治本之策是把两边共用的函数或数据模型抽到第三个基础模块 C，让依赖变成单向无环图。\n"
        + "核心：每个文件在被加载时，Python 都会自动设置内置变量 **__name__**。如果你直接运行 `python calc.py`，它的 `__name__` 就是 `\"__main__\"`；如果别的文件执行 `import calc`，它的 `__name__` 则是模块名 `\"calc\"`。因此把演示、命令行执行或测试入口统一放进 `if __name__ == \"__main__\":` 下，就能让同一个 `.py` 文件既能作为**工具库**被安全导入（不触发多余打印或副作用），又能作为**独立脚本**直接运行！",
      example: {
        code: "import math\n"
          + "from statistics import mean\n\n"
          + "def calc_bmi(weight_kg, height_m):\n"
          + "    return round(weight_kg / math.pow(height_m, 2), 2)\n\n"
          + "def batch_bmi(records):\n"
          + "    values = [calc_bmi(w, h) for w, h in records]\n"
          + "    return values, round(mean(values), 2)\n\n"
          + "def main():\n"
          + "    samples = [(65, 1.75), (72, 1.80), (54, 1.62)]\n"
          + "    values, avg = batch_bmi(samples)\n"
          + "    print(f\"MODULE={__name__}\")\n"
          + "    print(f\"BMIS={values}\")\n"
          + "    print(f\"AVG_BMI={avg:.2f}\")\n\n"
          + "if __name__ == \"__main__\":\n"
          + "    main()",
        output: "MODULE=__main__\nBMIS=[21.22, 22.22, 20.58]\nAVG_BMI=21.34",
        explain: "文件顶层只包含导入语句和纯函数定义（calc_bmi、batch_bmi、main），没有任何顶层 print 或副作用代码。\n"
          + "直接运行该脚本时，__name__ 的值为 \"__main__\"，入口守卫触发 main() 输出三行结果；如果未来另一个脚本执行 import 本模块，只加载函数而不会意外打印任何内容。"
      },
      pitfalls: [
        "把自己的脚本起名成标准库同名文件（如 `json.py`、`random.py`、`email.py`）：因为当前目录排在 sys.path 最前面，会遮蔽标准库导致导入失败。",
        "滥用 `from module import *`：会静默覆盖当前文件已有函数（比如把内置 `open` 或 `sum` 覆盖掉），极难排错。",
        "在模块顶层直接写 `print()`、文件写入或网络请求而不用入口守卫：别人一 `import` 你的模块就触发一堆意外副作用。",
        "两个模块互相在文件顶层 `import` 对方造成循环导入（ImportError: cannot import name ...）：应抽取公共模块打破环路。",
        "把入口守卫拼错成单下划线 `_name_` / `_main_` 或漏掉双引号：条件永远为 False，直接运行脚本时什么都不输出。"
      ],
      takeaways: [
        "每个 .py 文件都是独立命名空间的模块，优先使用显式导入，杜绝 from ... import *",
        "切勿用标准库名字（json.py、math.py、random.py 等）给自己的文件命名",
        "出现循环导入时，通过抽取公共底层模块把依赖整理为单向无环结构",
        "直接运行脚本时 __name__ 为 \"__main__\"，被导入时为模块名",
        "将可执行入口封装在 main() 并受 if __name__ == \"__main__\": 保护，兼顾复用与运行"
      ],
      questions: [
        {
          q: "假设 `utils.py` 被同目录下的 `app.py` 用 `import utils` 导入，导入执行期间 `utils.py` 内部的 `__name__` 值是什么？",
          options: [
            "\"__main__\"",
            "\"utils\"",
            "\"app\"",
            "None"
          ],
          answer: 1,
          explain: "B 正确：只有被命令行直接启动的入口脚本（这里是 app.py）的 __name__ 才是 \"__main__\"；被导入模块 utils.py 的 __name__ 是它的模块名 \"utils\"。A、C、D 均错误。"
        },
        {
          q: "新手建了一个叫 `random.py` 的练习文件并在里面写 `import random; print(random.randint(1, 6))`，运行时报 `AttributeError: module 'random' has no attribute 'randint'`，最可能的原因是？",
          options: [
            "Python 3 删除了 randint 函数",
            "random 模块必须先用 pip 安装",
            "当前脚本所在目录在 sys.path 最前面，import random 导入了你自己写的 random.py，遮蔽了标准库",
            "randint 只能接受三个参数"
          ],
          answer: 2,
          explain: "C 正确：sys.path[0] 是当前脚本所在目录，同名文件会优先于标准库被加载，导致自己导入了自己，找不到标准库里的 randint。把文件改名为 dice_demo.py 即可立刻恢复。A、B、D 均错误。"
        },
        {
          q: "为什么工程代码几乎总是把演示与执行逻辑放进 `if __name__ == \"__main__\":` 块里？",
          options: [
            "因为 Python 规定没有入口守卫的脚本不能直接运行",
            "为了让该文件被其他模块导入复用函数时，不会意外执行演示代码或产生副作用",
            "因为它可以让脚本执行速度翻倍",
            "因为不写它就无法导入标准库"
          ],
          answer: 1,
          explain: "B 正确：入口守卫实现了模块「可导入（无副作用）+ 可直接运行」的双重角色，这也是单元测试能安全导入你的函数的前提。A、C、D 都不符合事实。"
        }
      ],
      passRatio: 0.8,
      mission: "编写一个符合工程规范的双用途模块脚本：\n"
        + "1) 导入 `math` 以及 `from statistics import mean`（不要使用通配符导入）；\n"
        + "2) 定义 `circle_area(radius)`，返回 `round(math.pi * radius ** 2, 2)`；\n"
        + "3) 定义 `summarize_areas(radii)`，计算所有圆面积列表 `areas`，返回字典 `{\"areas\": areas, \"avg\": round(mean(areas), 2)}`；\n"
        + "4) 定义 `main()`，对 `[1, 2, 3]` 调用 `summarize_areas` 并依次打印三行：\n"
        + "   - `RUN_AS={__name__}`\n"
        + "   - `AREAS={report['areas']}`\n"
        + "   - `AVG={report['avg']:.2f}`\n"
        + "5) 用 `if __name__ == \"__main__\":` 守卫调用 `main()`。",
      starter: "import math\n"
        + "# 导入 mean\n\n"
        + "def circle_area(radius):\n"
        + "    pass\n\n"
        + "def summarize_areas(radii):\n"
        + "    pass\n\n"
        + "def main():\n"
        + "    pass\n\n"
        + "# 加上入口守卫调用 main()\n",
      hint: "在 summarize_areas 里用列表推导式 `[circle_area(r) for r in radii]` 生成面积列表，再调用 `mean(areas)` 求均值；最后用 `if __name__ == \"__main__\":` 调用 `main()`。",
      check: {
        imports: ["math", "statistics"],
        require: {
          def: true,
          funcs: ["circle_area", "summarize_areas", "main"],
          return: true,
          mainGuard: true,
          fstring: true
        },
        forbidPattern: [
          ["from\\s+[A-Za-z0-9_.]+\\s+import\\s+\\*", "不要使用 from ... import * 通配符导入，请显式导入需要的名字。"]
        ],
        calls: ["mean", "main"],
        minLines: 14,
        message: "需要显式导入 math 与 statistics.mean，定义 circle_area、summarize_areas、main 三个函数，并使用 if __name__ == \"__main__\": 入口守卫。",
        ok: "模块化拆分、显式导入与入口守卫全都干净规范。"
      },
      expectedOutput: "RUN_AS=__main__\nAREAS=[3.14, 12.57, 28.27]\nAVG=14.66",
      solution: "import math\n"
        + "from statistics import mean\n\n"
        + "def circle_area(radius):\n"
        + "    return round(math.pi * radius ** 2, 2)\n\n"
        + "def summarize_areas(radii):\n"
        + "    areas = [circle_area(r) for r in radii]\n"
        + "    return {\"areas\": areas, \"avg\": round(mean(areas), 2)}\n\n"
        + "def main():\n"
        + "    report = summarize_areas([1, 2, 3])\n"
        + "    print(f\"RUN_AS={__name__}\")\n"
        + "    print(f\"AREAS={report['areas']}\")\n"
        + "    print(f\"AVG={report['avg']:.2f}\")\n\n"
        + "if __name__ == \"__main__\":\n"
        + "    main()",
      mastery: [
        "能清晰解释模块、包、命名空间与 sys.path 查找顺序",
        "能规避同名遮蔽、通配符导入与循环导入三大工程坑",
        "养成给每个可执行脚本加上 main() 与 if __name__ == \"__main__\": 的习惯"
      ]
    },
    {
      id: 39,
      title: "正则表达式 re 模块实战：搜索、替换与命名分组",
      minutes: 18,
      gist: "掌握原始字符串 r\"...\"、re.compile、re.search/finditer/sub 与命名分组 (?P<name>...)，从非结构化文本精准提取信息。",
      lesson: "遇到日志解析、订单号提取、手机号脱敏这类规则化的文本处理任务时，单靠 `split()` 和 `find()` 很快会陷入一团乱麻，此时标准库 **re**（正则表达式）就是最锋利的手术刀。\n"
        + "核心：写正则模式时，!!务必使用原始字符串 r\"...\"!! 普通字符串里 `\\b` 会先被 Python 解释成退格符（ASCII 8），`\\n` 会变成换行符，根本传不到正则引擎；加上前缀 `r`（如 `r\"\\b\\d{4}\\b\"`），反斜杠才会原封不动交给 `re` 识别为词边界与数字。\n"
        + "分清几个常用入口函数：**re.search** 在整个字符串中找第一处匹配（最常用）；**re.match** 只从**字符串最开头**尝试匹配，哪怕前面多了一个空格都会返回 None；**re.findall** 返回所有匹配的字符串列表；**re.finditer** 惰性产出所有 `Match` 对象，最适合提取复杂记录；**re.sub** 用于按模式替换（支持用 `\\1`、`\\2` 反向引用分组做脱敏）。\n"
        + "当正则里有多个捕获括号时，靠数字下标 `m.group(3)` 取值既难读又脆弱，一改正则全错位。强烈推荐使用「命名分组」==(?P<name>...)==，随后通过 `m.group(\"name\")` 或 `m.groupdict()` 直接拿到字典，代码可读性瞬间拉满。\n"
        + "如果同一条正则要在循环里反复使用，用 **re.compile(r\"...\")** 预先编译成 Pattern 对象并起一个语义化常量名（如 `LOG_RE`），既复用编译结果又让意图自解释。另外记住量词默认「贪婪」（`.*` 会尽量多吃字符），需要最小匹配时在量词后加 `?` 变成非贪婪 `.*?`。",
      example: {
        code: "import re\n\n"
          + "LOG_RE = re.compile(r\"\\[(?P<level>INFO|WARN|ERROR)\\]\\s+user=(?P<user>\\w+)\\s+ms=(?P<ms>\\d+)\")\n"
          + "PHONE_RE = re.compile(r\"(\\d{3})\\d{4}(\\d{4})\")\n\n"
          + "logs = [\n"
          + "    \"[INFO] user=alice ms=42\",\n"
          + "    \"[ERROR] user=bob ms=315\",\n"
          + "    \"malformed line\",\n"
          + "]\n\n"
          + "for line in logs:\n"
          + "    m = LOG_RE.search(line)\n"
          + "    if m:\n"
          + "        d = m.groupdict()\n"
          + "        print(f\"{d['level']} -> {d['user']} ({d['ms']}ms)\")\n\n"
          + "contact = \"Call 13812345678 or 13900008888\"\n"
          + "print(PHONE_RE.sub(r\"\\1****\\2\", contact))",
        output: "INFO -> alice (42ms)\nERROR -> bob (315ms)\nCall 138****5678 or 139****8888",
        explain: "LOG_RE 通过 re.compile 预编译并定义了 level、user、ms 三个命名分组；遍历 logs 时先用 if m: 检查匹配成功（跳过畸形行 \"malformed line\"），再用 m.groupdict() 一次性拿到结构化字典。\n"
          + "最后 PHONE_RE.sub(r\"\\1****\\2\", contact) 利用反向引用保留手机号前 3 位与后 4 位，优雅地将中间 4 位脱敏为星号。"
      },
      pitfalls: [
        "忘记在正则模式前加 `r` 前缀：例如 `\"\\bcat\\b\"` 中的 `\\b` 被 Python 吃成了退格控制字符，导致死活匹配不到单词边界。",
        "误把 `re.match()` 当全串搜索用：`re.match(r\"\\d+\", \"id=42\")` 返回 None，因为它只检查第 0 个字符；全文查找请用 `re.search()`。",
        "不判断匹配结果就直接 `.group()`：一旦某行没匹配上返回 `None`，调用 `None.group()` 会直接抛出 `AttributeError`。",
        "忘记量词默认贪婪：对 `\"<a>1</a><a>2</a>\"` 用 `r\"<a>.*</a>\"` 会一口气吞掉整串，需改用非贪婪 `r\"<a>.*?</a>\"`。",
        "对含普通捕获括号的正则直接调用 `re.findall()`：`findall` 只返回括号里的内容（甚至元组列表）而不是完整匹配；此时应改用非捕获分组 `(?:...)` 或直接用 `re.finditer()`。"
      ],
      takeaways: [
        "编写正则表达式一律使用原始字符串 r\"...\"，防止反斜杠被 Python 字符串转义",
        "re.search 全文找首个匹配，re.match 只锚定开头，re.finditer 产出完整 Match 迭代器，re.sub 按模式替换",
        "用命名分组 (?P<name>...) 搭配 m.group(\"name\") 或 m.groupdict() 让提取结果清晰可维护",
        "高频复用的模式用 re.compile() 预编译并赋予有意义的常量名",
        "访问 Match 对象前永远先判空（if m:），并按需区分贪婪 .* 与非贪婪 .*?"
      ],
      questions: [
        {
          q: "执行 `re.match(r\"\\d+\", \"order 42\")` 和 `re.search(r\"\\d+\", \"order 42\")` 的区别是？",
          options: [
            "两者都会匹配到 \"42\"",
            "re.match 返回 None（只从字符串开头匹配），re.search 匹配到 \"42\"",
            "re.search 返回 None，re.match 匹配到 \"42\"",
            "两者都会返回列表 [\"42\"]"
          ],
          answer: 1,
          explain: "B 正确：re.match 隐含只在字符串索引 0 处匹配，而 \"order 42\" 以字母开头，故返回 None；re.search 会扫描整个字符串，成功找到 \"42\"。A、C、D 均错误。"
        },
        {
          q: "为什么建议写 `r\"\\bpython\\b\"` 而不是普通字符串 `\"\\bpython\\b\"`？",
          options: [
            "因为 re 模块只接受 raw string，传普通字符串会报 TypeError",
            "因为普通字符串里 \\b 会先被 Python 转义成退格符（ASCII 8），加 r 前缀才能把 \\b 原样传给正则引擎作为单词边界",
            "因为加 r 前缀会自动忽略英文大小写",
            "因为普通字符串不能包含字母和数字"
          ],
          answer: 1,
          explain: "B 正确：Python 在把字符串交给 re 之前会先解析普通字符串中的转义序列（如 \\b、\\t、\\n），原始字符串 r\"...\" 让反斜杠按字面保留，避免双重转义烦恼。A 错：re 接受普通 str 只是容易写错；C 错：忽略大小写要用 re.IGNORECASE；D 显然错。"
        },
        {
          q: "对文本 `\"[a][b]\"` 执行 `re.search(r\"\\[.*\\]\", \"[a][b]\").group()` 与 `re.search(r\"\\[.*?\\]\", \"[a][b]\").group()` 分别得到？",
          options: [
            "两者都是 \"[a]\"",
            "两者都是 \"[a][b]\"",
            "前者是 \"[a][b]\"（贪婪），后者是 \"[a]\"（非贪婪）",
            "前者是 \"[a]\"，后者是 \"[b]\""
          ],
          answer: 2,
          explain: "C 正确：.* 是贪婪量词，会从第一个 [ 一直吞到最后一个 ] 得到 \"[a][b]\"；.*? 是非贪婪（懒惰）量词，遇到第一个满足条件的 ] 就停止，得到 \"[a]\"。A、B、D 均错误。"
        }
      ],
      passRatio: 0.8,
      mission: "用 `re.compile`、命名分组与 `re.sub` 从杂乱订单日志中提取信息并脱敏手机号：\n"
        + "1) 原始文本 `text` 包含三行：\n"
        + "   `Order #A102: user=alice total=128.50 phone=13812345678`\n"
        + "   `Order #B209: user=bob total=45.00 phone=13987654321`\n"
        + "   `Noise line without order`\n"
        + "2) 使用原始字符串 `r\"...\"` 和 `re.compile` 定义模式 `ORDER_RE`，用命名分组 `(?P<oid>...)`、`(?P<user>...)`、`(?P<total>...)`、`(?P<phone>...)` 分别捕获订单号（如 A102）、用户名、金额和 11 位手机号；\n"
        + "3) 遍历匹配结果（推荐 `ORDER_RE.finditer(text)`），用 `re.sub(r\"(\\d{3})\\d{4}(\\d{4})\", r\"\\1****\\2\", phone)` 将手机号中间四位脱敏，逐条打印：\n"
        + "   `{oid} | {user} | {total} | {masked}`\n"
        + "4) 累加所有匹配订单的金额，最后打印 `SUM={total_sum:.2f}`。",
      starter: "import re\n\n"
        + "text = (\n"
        + "    \"Order #A102: user=alice total=128.50 phone=13812345678\\n\"\n"
        + "    \"Order #B209: user=bob total=45.00 phone=13987654321\\n\"\n"
        + "    \"Noise line without order\\n\"\n"
        + ")\n\n"
        + "# 1) 使用 re.compile 与命名分组 (?P<name>...) 定义 ORDER_RE\n"
        + "# 2) 提取每笔订单、用 re.sub 脱敏手机号并打印明细\n"
        + "# 3) 打印 SUM=...\n",
      hint: "命名分组模式参考：`r\"Order #(?P<oid>[A-Z]\\d+): user=(?P<user>\\w+) total=(?P<total>\\d+\\.\\d{2}) phone=(?P<phone>\\d{11})\"`；累加时记得把 `m.group(\"total\")` 转成 `float`。",
      check: {
        imports: ["re"],
        require: {
          for: true,
          fstring: true
        },
        calls: ["re.compile", "re.sub"],
        patternsRaw: [
          ["\\br[\"']", "正则表达式模式请使用原始字符串 r\"...\"。"],
          ["\\(\\?P<[A-Za-z_]\\w*>", "需要使用命名分组 (?P<name>...) 提取订单字段。"]
        ],
        minLines: 8,
        message: "需要导入 re，使用原始字符串与 re.compile 定义含命名分组的正则，并用 re.sub 完成手机号脱敏。",
        ok: "预编译正则、命名分组与反向引用脱敏运用得非常娴熟。"
      },
      expectedOutput: "A102 | alice | 128.50 | 138****5678\nB209 | bob | 45.00 | 139****4321\nSUM=173.50",
      solution: "import re\n\n"
        + "text = (\n"
        + "    \"Order #A102: user=alice total=128.50 phone=13812345678\\n\"\n"
        + "    \"Order #B209: user=bob total=45.00 phone=13987654321\\n\"\n"
        + "    \"Noise line without order\\n\"\n"
        + ")\n\n"
        + "ORDER_RE = re.compile(\n"
        + "    r\"Order #(?P<oid>[A-Z]\\d+): user=(?P<user>\\w+) total=(?P<total>\\d+\\.\\d{2}) phone=(?P<phone>\\d{11})\"\n"
        + ")\n\n"
        + "total_sum = 0.0\n"
        + "for m in ORDER_RE.finditer(text):\n"
        + "    info = m.groupdict()\n"
        + "    masked = re.sub(r\"(\\d{3})\\d{4}(\\d{4})\", r\"\\1****\\2\", info[\"phone\"])\n"
        + "    total_sum += float(info[\"total\"])\n"
        + "    print(f\"{info['oid']} | {info['user']} | {info['total']} | {masked}\")\n\n"
        + "print(f\"SUM={total_sum:.2f}\")",
      mastery: [
        "能熟练编写原始字符串正则并用 re.compile 组织可维护的匹配规则",
        "能用命名分组 (?P<name>...) 与 finditer/search 从复杂日志中抽取结构化数据",
        "能用 re.sub 和反向引用完成精准的文本清洗与敏感信息脱敏"
      ]
    }
  ]
});
