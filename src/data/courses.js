export const courses = [
  {
    id: "what-is-python",
    order: 1,
    title: "Python 是什么",
    goals: ["认识 Python 的用途", "理解解释型语言的基本概念", "知道如何阅读简单代码"],
    explanation: [
      "Python 是一种语法清晰、适合初学者的编程语言。它常用于数据分析、人工智能、网站开发、自动化脚本和教学。",
      "Python 代码通常按顺序执行。你写下一条指令，解释器就理解并执行这条指令。",
      "学习 Python 时，不需要一开始记住所有语法。更重要的是理解输入、处理、输出这条思路。"
    ],
    example: "print('我正在学习 Python')",
    summary: ["Python 适合入门，也能完成真实项目。", "程序是给计算机的一组明确指令。", "先读懂简单代码，再逐步写出自己的程序。"],
    exercise: {
      id: "hello-python",
      title: "输出 Hello Python",
      description: "使用 print 输出 Hello Python。",
      starterCode: "print('')",
      hint: "把 Hello Python 放进引号中，并写在 print() 里面。",
      solution: "print('Hello Python')",
      requiredKeywords: ["print", "Hello Python"],
      simulatedOutput: "Hello Python"
    },
    quiz: [
      { id: "what-q1", question: "Python 常被认为适合初学者的主要原因是？", options: ["语法清晰易读", "只能做网页", "不需要逻辑思考", "不能运行程序"], answer: 0, explanation: "Python 的语法接近自然语言，阅读门槛较低。" },
      { id: "what-q2", question: "程序本质上是一组什么？", options: ["图片", "明确指令", "随机文字", "音乐文件"], answer: 1, explanation: "程序由一组让计算机执行的明确指令组成。" },
      { id: "what-q3", question: "Python 可以用于以下哪项工作？", options: ["数据分析", "自动化脚本", "人工智能", "以上都可以"], answer: 3, explanation: "Python 的生态丰富，可用于多种场景。" }
    ]
  },
  {
    id: "print-comments",
    order: 2,
    title: "print 输出与注释",
    goals: ["掌握 print() 的基本用法", "理解字符串需要引号", "会写单行注释"],
    explanation: [
      "print() 用来把内容显示到控制台，是最常见的输出方式。",
      "文本内容通常叫字符串，需要放在单引号或双引号中。",
      "以 # 开头的内容是注释，Python 会忽略它。注释用来解释代码意图。"
    ],
    example: "# 输出一句问候\nprint('你好，Python')",
    summary: ["print() 负责输出。", "字符串要写在引号中。", "# 后面的内容是注释，不会被执行。"],
    exercise: {
      id: "print-hello",
      title: "输出一句问候",
      description: "写一行代码，输出：Hello Python。",
      starterCode: "# 在下面写代码\n",
      hint: "使用 print('Hello Python')。",
      solution: "print('Hello Python')",
      requiredKeywords: ["print", "Hello Python"],
      simulatedOutput: "Hello Python"
    },
    quiz: [
      { id: "print-q1", question: "print() 的主要作用是？", options: ["输出内容", "创建变量", "定义循环", "结束程序"], answer: 0, explanation: "print() 用来把内容显示出来。" },
      { id: "print-q2", question: "Python 单行注释通常以什么开头？", options: ["//", "#", "<!--", "**"], answer: 1, explanation: "Python 使用 # 编写单行注释。" },
      { id: "print-q3", question: "下面哪个写法能输出文本？", options: ["print('Hi')", "print Hi", "show('Hi')", "say Hi"], answer: 0, explanation: "print('Hi') 是正确的函数调用写法。" }
    ]
  },
  {
    id: "variables-types",
    order: 3,
    title: "变量和数据类型",
    goals: ["理解变量用于保存数据", "认识字符串、整数和浮点数", "学会用变量参与输出"],
    explanation: [
      "变量像一个带名字的盒子，可以保存数据。比如 name = '小明' 会把文本保存到 name 中。",
      "常见数据类型包括 str 字符串、int 整数、float 小数和 bool 布尔值。",
      "变量名要尽量表达含义，例如 age 比 a 更容易理解。"
    ],
    example: "name = '小明'\nage = 18\nprint(name)\nprint(age)",
    summary: ["变量通过等号赋值。", "字符串、整数、小数是常见数据类型。", "清晰的变量名能让代码更好读。"],
    exercise: {
      id: "name-age",
      title: "创建变量 name 和 age",
      description: "创建变量 name 和 age，并分别输出它们。",
      starterCode: "name = ''\nage = 0\n",
      hint: "给 name 一个字符串，给 age 一个数字，然后用 print 输出。",
      solution: "name = '小明'\nage = 18\nprint(name)\nprint(age)",
      requiredKeywords: ["name", "age", "print"],
      simulatedOutput: "小明\n18"
    },
    quiz: [
      { id: "var-q1", question: "变量的主要用途是？", options: ["保存数据", "删除文件", "改变屏幕亮度", "连接电源"], answer: 0, explanation: "变量用于保存和复用数据。" },
      { id: "var-q2", question: "age = 18 中，18 通常是什么类型？", options: ["字符串", "整数", "注释", "函数"], answer: 1, explanation: "不带引号的 18 是整数 int。" },
      { id: "var-q3", question: "下面哪个变量名更清晰？", options: ["x", "n", "student_name", "q"], answer: 2, explanation: "student_name 能表达变量保存的是学生姓名。" }
    ]
  },
  {
    id: "if-condition",
    order: 4,
    title: "if 条件判断",
    goals: ["理解条件判断的作用", "会使用 if 和 else", "知道缩进表示代码块"],
    explanation: [
      "if 用来根据条件决定是否执行某段代码。例如分数大于等于 60 就输出及格。",
      "else 表示条件不满足时执行的分支。",
      "Python 使用缩进表示代码块，if 后面的代码必须缩进。"
    ],
    example: "score = 75\nif score >= 60:\n    print('及格')\nelse:\n    print('继续努力')",
    summary: ["if 后面写条件，条件后要加冒号。", "缩进表示属于 if 或 else 的代码块。", "条件判断让程序可以做选择。"],
    exercise: {
      id: "score-pass",
      title: "判断分数是否及格",
      description: "创建 score 变量，如果 score >= 60，输出 及格，否则输出 继续努力。",
      starterCode: "score = 75\n",
      hint: "使用 if score >= 60: 和 else:，注意缩进。",
      solution: "score = 75\nif score >= 60:\n    print('及格')\nelse:\n    print('继续努力')",
      requiredKeywords: ["score", "if", "else", "print", ">="],
      simulatedOutput: "及格"
    },
    quiz: [
      { id: "if-q1", question: "if 语句主要用于？", options: ["重复执行", "条件判断", "定义函数", "导入图片"], answer: 1, explanation: "if 根据条件决定执行哪个分支。" },
      { id: "if-q2", question: "Python 中 if 条件后面通常要写什么符号？", options: [":", ";", ",", "."], answer: 0, explanation: "if 条件后需要冒号。" },
      { id: "if-q3", question: "else 表示什么？", options: ["条件满足时", "条件不满足时", "循环开始", "函数返回"], answer: 1, explanation: "else 是条件不满足时的分支。" }
    ]
  },
  {
    id: "loops",
    order: 5,
    title: "for / while 循环",
    goals: ["理解循环用于重复任务", "会使用 for 遍历范围", "会使用 while 按条件循环"],
    explanation: [
      "循环用于重复执行相似任务。for 常用于明确次数的循环，例如输出 1 到 5。",
      "range(1, 6) 会生成 1、2、3、4、5，结束值 6 不包含在内。",
      "while 会在条件为 True 时持续执行，必须注意更新条件，避免无限循环。"
    ],
    example: "for i in range(1, 6):\n    print(i)\n\ntotal = 0\nn = 1\nwhile n <= 5:\n    total += n\n    n += 1\nprint(total)",
    summary: ["for 适合已知次数的重复。", "while 适合按条件持续执行。", "循环体需要缩进，while 中要更新条件。"],
    exercise: {
      id: "for-one-to-five",
      title: "使用 for 循环输出 1 到 5",
      description: "使用 for 和 range 输出 1 到 5，每个数字一行。",
      starterCode: "for i in range(1, 6):\n    ",
      hint: "在循环体中写 print(i)。",
      solution: "for i in range(1, 6):\n    print(i)",
      requiredKeywords: ["for", "range", "print"],
      simulatedOutput: "1\n2\n3\n4\n5"
    },
    quiz: [
      { id: "loop-q1", question: "循环的主要作用是？", options: ["重复执行代码", "只输出文本", "保存文件", "改变字体"], answer: 0, explanation: "循环用来重复执行一段代码。" },
      { id: "loop-q2", question: "range(1, 6) 会产生哪些数字？", options: ["1 到 5", "1 到 6", "0 到 6", "只有 6"], answer: 0, explanation: "range 的结束值不包含在结果中。" },
      { id: "loop-q3", question: "while 循环中最需要注意什么？", options: ["必须有图片", "避免条件永远为 True", "不能缩进", "不能使用变量"], answer: 1, explanation: "条件不更新可能导致无限循环。" }
    ]
  },
  {
    id: "functions",
    order: 6,
    title: "函数 def",
    goals: ["理解函数用于封装重复逻辑", "会定义简单函数", "会使用参数和 return"],
    explanation: [
      "函数是一段可以重复使用的代码。使用 def 定义函数。",
      "参数是传入函数的数据，return 用来把计算结果交还给调用位置。",
      "把逻辑写进函数可以让代码更清晰，也更容易复用和测试。"
    ],
    example: "def add(a, b):\n    return a + b\n\nresult = add(3, 5)\nprint(result)",
    summary: ["def 用来定义函数。", "参数让函数更灵活。", "return 返回结果，print 负责显示结果。"],
    exercise: {
      id: "add-function",
      title: "写一个 add(a, b) 函数",
      description: "定义 add(a, b)，返回 a + b，并输出 add(3, 5) 的结果。",
      starterCode: "def add(a, b):\n    \n\nprint(add(3, 5))",
      hint: "函数体中写 return a + b。",
      solution: "def add(a, b):\n    return a + b\n\nprint(add(3, 5))",
      requiredKeywords: ["def", "add", "return", "a + b", "print"],
      simulatedOutput: "8"
    },
    quiz: [
      { id: "func-q1", question: "定义函数使用哪个关键字？", options: ["func", "def", "function", "make"], answer: 1, explanation: "Python 使用 def 定义函数。" },
      { id: "func-q2", question: "return 的作用是？", options: ["输出到屏幕", "返回函数结果", "创建注释", "开始循环"], answer: 1, explanation: "return 将结果返回给函数调用处。" },
      { id: "func-q3", question: "函数参数的作用是？", options: ["传入数据", "停止程序", "改变文件名", "删除变量"], answer: 0, explanation: "参数让函数接收外部数据。" }
    ]
  }
];

export const getCourseIndex = (courseId) => courses.findIndex((course) => course.id === courseId);
