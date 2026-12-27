/* ============================================================
   个人作品集内容配置 —— 只需要改这一个文件，全站自动更新
   以下姓名、项目、经历均为示例，请替换成你自己的真实信息
   ============================================================ */

const SITE_DATA = {
  profile: {
    name: "你的名字",
    initials: "YN",
    role: "全栈开发工程师",
    tagline: "把复杂问题做成好用、好看、跑得稳的产品",
    intro:
      "专注于 Web 前后端开发与工程化实践，喜欢从需求拆解到上线交付完整闭环。写过高并发接口，也打磨过交互细节，习惯用数据验证方案、用文档沉淀经验。",
    location: "中国 · 可远程 / 可接受 relocation",
    email: "yourname@example.com",
    availability: "正在寻找全职机会 · 可随时面试",
    targetRoles: ["前端工程师", "全栈工程师", "Node.js / Go 后端"],
    links: {
      github: "https://github.com/yourname",
      resume: "#",
      blog: "#",
      linkedin: "#"
    }
  },

  /* 顶部数字，建议填真实可验证的数据 */
  stats: [
    { value: 12, suffix: "+", label: "完成项目" },
    { value: 14, suffix: "", label: "掌握技术栈" },
    { value: 3, suffix: " 年", label: "开发经验" },
    { value: 800, suffix: "+", label: "GitHub Commits" }
  ],

  /* 技术栈：category 可选 前端 / 后端 / 数据与云 / 工程工具
     level 为 0-100 的熟练度，仅用于进度条展示 */
  skills: [
    { name: "TypeScript", short: "TS", category: "前端", level: 92, note: "类型建模、泛型工具" },
    { name: "React", short: "Re", category: "前端", level: 90, note: "Hooks、状态管理、性能优化" },
    { name: "Vue 3", short: "V3", category: "前端", level: 85, note: "Composition API、组件库" },
    { name: "CSS / Tailwind", short: "CS", category: "前端", level: 90, note: "响应式、动效、设计系统" },
    { name: "Node.js", short: "No", category: "后端", level: 88, note: "Express / NestJS、REST & GraphQL" },
    { name: "Go", short: "Go", category: "后端", level: 78, note: "并发、微服务、CLI 工具" },
    { name: "Python", short: "Py", category: "后端", level: 82, note: "数据处理、FastAPI、自动化" },
    { name: "PostgreSQL", short: "PG", category: "数据与云", level: 84, note: "索引优化、事务、JSONB" },
    { name: "Redis", short: "Rd", category: "数据与云", level: 80, note: "缓存、限流、消息队列" },
    { name: "Docker", short: "Dk", category: "工程工具", level: 82, note: "镜像构建、Compose 编排" },
    { name: "Git / CI", short: "Gt", category: "工程工具", level: 90, note: "GitHub Actions、自动化发布" },
    { name: "Linux", short: "Lx", category: "工程工具", level: 76, note: "部署排障、Nginx、Shell" }
  ],

  /* 项目：category 用于筛选，cover 为封面配色编号 1-6
     highlights / challenge / outcome 会显示在详情弹窗里 */
  projects: [
    {
      id: "flowboard",
      title: "FlowBoard 任务协作平台",
      category: "Web 应用",
      year: "2026",
      cover: 1,
      featured: true,
      summary: "面向小团队的看板与任务流转系统，支持拖拽排期、实时协作与权限控制。",
      tags: ["React", "TypeScript", "NestJS", "PostgreSQL", "WebSocket"],
      highlights: [
        "设计看板拖拽与乐观更新机制，断网重连后自动合并状态",
        "基于 WebSocket 实现多人在线状态与任务变更实时推送",
        "RBAC 权限模型 + JWT 刷新令牌，覆盖项目/看板/任务三级权限"
      ],
      challenge:
        "多人同时拖动同一任务时容易出现状态覆盖。通过版本号乐观锁 + 服务端冲突检测解决，失败时回滚并提示用户，把并发冲突率降到接近 0。",
      outcome: "支撑 20+ 人团队日常协作，页面首屏加载 1.2s，核心接口 P95 延迟 48ms。",
      links: { demo: "#", repo: "https://github.com/yourname/flowboard" }
    },
    {
      id: "pulseviz",
      title: "PulseViz 实时数据看板",
      category: "数据可视化",
      year: "2025",
      cover: 2,
      featured: true,
      summary: "把接口日志与业务指标聚合成可交互的实时大屏，支持自定义图表与时间范围回放。",
      tags: ["Vue 3", "ECharts", "Node.js", "Redis", "WebSocket"],
      highlights: [
        "流式聚合百万级日志，前端按时间窗口增量渲染，避免整屏重绘",
        "可拖拽布局的图表卡片，配置持久化到浏览器与服务端",
        "异常指标自动高亮并触发浏览器通知"
      ],
      challenge:
        "高频推送导致主线程卡顿。改用定时批处理 + Web Worker 做数据归并，渲染帧率从 18fps 提升到稳定 60fps。",
      outcome: "单屏可稳定展示 12 类实时图表，日均处理约 300 万条事件。",
      links: { demo: "#", repo: "https://github.com/yourname/pulseviz" }
    },
    {
      id: "mdnotes",
      title: "Markdown 知识库编辑器",
      category: "Web 应用",
      year: "2025",
      cover: 3,
      featured: false,
      summary: "纯前端双栏 Markdown 编辑器，支持全文搜索、图谱视图与一键导出静态站点。",
      tags: ["TypeScript", "Vite", "IndexedDB", "Pagefind"],
      highlights: [
        "基于 IndexedDB 的本地优先存储，离线可写、自动版本快照",
        "构建时生成搜索索引，纯静态部署也能秒级全文检索",
        "支持 Mermaid 流程图与双向链接"
      ],
      challenge:
        "大文档输入时预览卡顿。通过防抖渲染 + 增量 AST 缓存，把 5000 字文档的键入延迟控制在 30ms 内。",
      outcome: "已部署为个人知识库，零服务器成本稳定运行。",
      links: { demo: "#", repo: "https://github.com/yourname/mdnotes" }
    },
    {
      id: "shipcli",
      title: "ShipCLI 一键发布工具",
      category: "工程工具",
      year: "2024",
      cover: 4,
      featured: false,
      summary: "用一条命令完成前端构建、静态托管发布与预览链接生成的命令行工具。",
      tags: ["Go", "Cobra", "GitHub API", "CI/CD"],
      highlights: [
        "自动识别项目框架并生成构建与部署配置",
        "内置预检查：环境变量、域名冲突、构建产物体积",
        "支持回滚到任意历史发布版本"
      ],
      challenge:
        "不同框架构建产物路径不一致。通过探测配置文件 + 用户可覆盖的声明式配置解决，覆盖 6 类主流前端框架。",
      outcome: "把团队发布流程从平均 15 分钟压缩到 40 秒。",
      links: { demo: "", repo: "https://github.com/yourname/shipcli" }
    },
    {
      id: "openui",
      title: "OpenUI 轻量组件库",
      category: "开源",
      year: "2024",
      cover: 5,
      featured: false,
      summary: "零依赖的原生 Web Components 组件集，含表单、弹窗、通知与主题系统。",
      tags: ["Web Components", "CSS Variables", "Vitest", "Storybook"],
      highlights: [
        "无框架依赖，可直接在 Vue / React / 原生 HTML 中使用",
        "完整的键盘导航与 ARIA 无障碍支持",
        "单元测试覆盖率 90%+，附在线文档与示例"
      ],
      challenge:
        "Shadow DOM 下主题变量穿透困难。采用 CSS 自定义属性 + 宿主继承方案，兼顾样式隔离与一键换肤。",
      outcome: "获得 120+ Stars，被 3 个内部项目采用。",
      links: { demo: "#", repo: "https://github.com/yourname/openui" }
    },
    {
      id: "algolab",
      title: "AlgoLab 算法可视化",
      category: "数据可视化",
      year: "2024",
      cover: 6,
      featured: false,
      summary: "把排序、图搜索、动态规划的执行过程做成可单步调试的交互动画。",
      tags: ["JavaScript", "Canvas", "JSXGraph", "Vite"],
      highlights: [
        "解释器生成执行帧，支持播放/暂停/单步/回退",
        "可自定义数据与速度，对比不同算法复杂度表现",
        "纯静态部署，适合教学与面试复盘"
      ],
      challenge:
        "回退操作需要完整状态快照，内存增长快。改为只记录状态差分，内存占用降低约 70%。",
      outcome: "收录 30+ 经典算法，作为社团学习资料持续使用。",
      links: { demo: "#", repo: "https://github.com/yourname/algolab" }
    }
  ],

  /* 经历 / 时间线：按时间倒序填写 */
  timeline: [
    {
      period: "2025.07 — 至今",
      title: "全栈开发实习 · 某科技公司",
      desc: "负责内部数据平台的看板前端与 Node.js 接口开发，参与设计组件规范与 CI 自动发布流程。"
    },
    {
      period: "2024.09 — 2025.06",
      title: "开源项目维护 · OpenUI",
      desc: "独立发起并维护轻量组件库，处理 issue、完善文档与测试，累计 120+ Stars。"
    },
    {
      period: "2022.09 — 2026.06",
      title: "计算机科学与技术 · 本科",
      desc: "主修数据结构、操作系统、计算机网络、软件工程；多次参与校内黑客松并获奖。"
    }
  ]
};
