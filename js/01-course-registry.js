/* ============================================================================
 * 01-course-registry.js — 课程注册表：把 content/c、content/python、content/cet4 的数据汇总成关卡列表，定义 COURSES 与进度存储键
 * 加载顺序 1/12：依赖：所有 content/*.js 已先加载，提供 window.C_MODULES / window.PYTHON_MODULES / window.CET4_MODULES
 * 注意：本站是经典 <script>（非 ES Module），所有 js/ 文件共享同一个全局作用域，
 *       编号即加载顺序；调整顺序或拆合并文件前请先读 docs/ARCHITECTURE.md。
 * ========================================================================== */

const cModules=Array.isArray(window.C_MODULES)?window.C_MODULES:[];
const cLevels=[];
cModules.forEach(function(m){(m.levels||[]).forEach(function(l){l.course="c";l.lang="c";l.module=m.name;l.stage=m.name;cLevels.push(l)})});
const cGroups=cModules.map(function(m){return m.name});
cLevels.forEach(function(l){l.course="c";l.lang="c";l.type="code"});
const pyModules=Array.isArray(window.PYTHON_MODULES)?window.PYTHON_MODULES:[];
const pyLevels=[];
pyModules.forEach(function(m){(m.levels||[]).forEach(function(l){l.course="python";l.lang="python";l.type="code";l.module=m.name;l.stage=m.name;pyLevels.push(l)})});
const pyGroups=pyModules.map(function(m){return m.name});
/* ===== 课程注册表：C 语言 + Python + 英语四级（进度各自独立存储） ===== */
const COURSES=[
 {id:"c",name:"C 语言",glyph:"C",sub:"86 关吃透 C：语法 → 指针与内存 → 数据结构 → 工程实践 → 综合项目",store:"cquest.master.v1",chip:"核心课程",
  heroTitle:"动手实践，<br>写出你自己的程序。",
  heroCopy:"86 关，把 C 语言从第一行代码讲到能独立写项目：起步上路 8 关 + 流程控制 8 + 函数与程序结构 8 + 数组与字符串 8 + 指针与内存 10 + 自定义类型与数据结构 8 + 文件与输入输出 6 + 预处理器与工程实践 8 + 数据结构与算法 10 + 系统与底层 6 + 综合项目 6。每一关先讲透原理，再给可编译运行的示例，最后自己动手写：先过结构检查，再在本机编译运行、把真实输出粘回来做逐行比对（涉及 sizeof、地址等平台相关数值的关卡以结构检查为主）。",
  routeNote:"起步 → 流程控制 → 函数 → 数组与字符串 → 指针与内存 → 自定义类型 → 文件 → 工程实践 → 算法 → 系统底层 → 综合项目",
  mapNote:"每关：读讲解 → 看示例（可直接编译运行）→ 躲开常见陷阱 → 答知识快问 → 写代码并通过结构检查与运行结果比对。",
  footNote:"示例与标准答案均在 TDM-GCC 4.9（Dev-C++ 自带）下用 -std=c11 -Wall 编译验证；代码挑战在本机浏览器做结构检查，正式提交前请用编译器实际运行确认。｜内容仅供学习参考，详见「关于 / 许可」。Copyright © 2026 学习工具，免费供个人学习使用，禁止商用与修改后分发。"},
 {id:"python",name:"Python",glyph:"Py",sub:"75 关零基础到精通：基础语法 → 核心容器 → 函数闭包 → 面向对象 → 元编程与异步 → 综合项目",store:"cquest.python.v1",chip:"零基础到精通",
  heroTitle:"优雅表达，<br>用 Python 解决真实问题。",
  heroCopy:"75 关，把 Python 3 从第一行 print 讲到能独立写出工程级项目：起步上路 8 关 + 流程控制 8 + 核心数据结构 8 + 函数与作用域 8 + 文件、异常与模块工程 7 + 面向对象编程 8 + Pythonic 进阶与元编程 8 + 标准库、算法与并发 8 + 工程化、测试与性能调优 6 + 综合实战项目 6。前四模块与面向对象入门内置「零基础拆解」四栏卡片；每关示例与标准答案均在 Python 3 下实跑校验，先过浏览器语法与结构检查，再在本机运行并粘贴真实输出逐行比对。",
  routeNote:"起步 → 流程控制 → 核心容器 → 函数与作用域 → 文件与异常 → 面向对象 → 进阶与元编程 → 标准库与并发 → 工程化与测试 → 综合实战",
  mapNote:"每关：读讲解 → 看可运行示例 → 躲开常见陷阱 → 答知识快问 → 写 Python 代码并通过语法结构检查与本机运行输出比对。",
  footNote:"示例与标准答案均在 Python 3（3.10+）标准库环境下真实运行验证；代码挑战在浏览器端做 Python 缩进、语法与结构检查，正式完成前请在本机运行确认。｜内容仅供学习参考，详见「关于 / 许可」。Copyright © 2026 学习工具，免费供个人学习使用，禁止商用与修改后分发。"},
 {id:"cet4",name:"英语四级",glyph:"英",sub:"听说读写 62 关 · 通关即具备上考场能力",store:"cquest.cet4.v1",chip:"四级全程",
  heroTitle:"听懂、说出口，<br>再把它写下来。",
  heroCopy:"从基础起步，62 关把听力、阅读、写作、翻译、口语一关一关练过去：地基 8 关 + 听力 12 + 阅读 14 + 写作 8 + 翻译 8 + 口语 10 + 全真模考 2。通关即具备上考场的能力，也能直接用在日常、校园、职场与出国场景。",
  routeNote:"地基 → 听力 → 阅读 → 写作 → 翻译 → 口语 → 全真模考",
  mapNote:"每关先学要点，再做听力/阅读题或写作/口语任务；通关后解锁下一站。",
  footNote:"题目为按四级大纲自编的仿真题；音频由语音合成生成，最终请以真题材料为准。｜通过课程不等于通过考试，详见「关于 / 许可」。Copyright © 2026 学习工具，免费供个人学习使用，禁止商用与修改后分发。"}
];
const courseKey="cquest.course.v1";
const resetPasswordKey="codesword.reset.password.v1";
const themeKey="codesword.theme.v1";
const cet4Modules=Array.isArray(window.CET4_MODULES)?window.CET4_MODULES:[];
const cet4Levels=[];
cet4Modules.forEach(function(m){(m.levels||[]).forEach(function(l){l.course="cet4";l.module=m.name;l.stage=m.name;cet4Levels.push(l)})});
const cet4Groups=cet4Modules.map(function(m){return m.name});
const courseLevels={c:cLevels,python:pyLevels,cet4:cet4Levels};
const courseGroups={c:cGroups,python:pyGroups,cet4:cet4Groups};
function hasCourse(id){return !!(courseLevels[id]&&courseLevels[id].length)}
let activeCourse="c";
try{activeCourse=localStorage.getItem(courseKey)||"c"}catch(e){/* 隐私模式等环境下读取失败时退回默认课程 */}
if(!hasCourse(activeCourse))activeCourse="c";
let levels=courseLevels[activeCourse],groups=courseGroups[activeCourse];
function courseById(id){return COURSES.filter(function(c){return c.id===id})[0]}
function currentCourse(){return courseById(activeCourse)||COURSES[0]}
