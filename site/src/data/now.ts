export type NowDoingItem = {
  title: string;
  tag: string;
  period: string;
  summary: string;
};

export type NowReadingItem = {
  category: string;
  title: string;
  source: string;
  date: string;
  url: string;
  note: string;
};

export type NowWatchingItem = {
  num: string;
  title: string;
  summary: string;
};

export const NOW_UPDATED = "2026.12";

/** 最近在做（2026.10–12 真实工作与个人实验） */
export const NOW_DOING: NowDoingItem[] = [
  {
    title: "汽车品牌短视频矩阵与多智能体流水线",
    tag: "当前工作",
    period: "2026.11–至今",
    summary: "在东风日产数据有限公司做新车传播与短视频内容生产。把写稿、配音、镜头编排、自动化包装与「剪辑不自审」的独立多模态审片拆成多 Agent 流水线，用本地离线语音转写和校验脚本把返工拦在出片之前。",
  },
  {
    title: "纯代码生成的动画与历史短片",
    tag: "个人实验",
    period: "2026.12",
    summary: "试着用代码直接做片子：用 Python、Swift/CoreGraphics 和程序化配乐做广西桂林兴安《灵渠》历史科普短片；用 Swift + Metal 着色器离屏渲染 20 秒机械羽翼短片《PELAGO — OFF SHIFT》，全片不依赖外部模型与现成素材。",
  },
  {
    title: "互动叙事网页与 2.5D 视差实验",
    tag: "个人实验",
    period: "2026.12",
    summary: "做了《漓碗 LI BOWL · 桂林卤菜粉》互动叙事站——锁定棚拍机位生成连续分镜，抽成 WebP 序列绑在全屏 Canvas 上随滚轮正反推进；也在试跑 4K 多图层 2.5D 视差叙事工作流，把镜头调度搬进网页。",
  },
  {
    title: "上游导演与审镜 Skill 沉淀",
    tag: "工具沉淀",
    period: "2026.10–12",
    summary: "新写了 video-shot-director：在提交 AI 视频提示词前先锁定时间推进语法、空间基准和景别阶梯，再做一轮「唱反调」排雷审查；同时把几十个跨工具 Skill 收进共用中央库，Codex、Antigravity 与 Claude Code 共用一份。",
  },
];

/** 最近在看（真实读过、收藏并影响近期实践的公开文章与讨论） */
export const NOW_READING: NowReadingItem[] = [
  {
    category: "多智能体",
    title: "Why We Need Multi-Agents?",
    source: "Blog",
    date: "2026-12",
    url: "https://youngy620.github.io/blog/why-multi-agents",
    note: "讲清楚了复杂任务为什么不该塞给单个大 Prompt，而是拆成各守边界的角色——正好对照我把写稿、剪辑与独立审片分开的做法。",
  },
  {
    category: "路线讨论",
    title: "Coding 还是 Diffusion：视频与图像生成的两条路",
    source: "Bojie Li · X",
    date: "2026-12",
    url: "https://x.com/bojie_li/status/2131654849741918658",
    note: "代码路线赢在确定与可控，扩散模型擅长真实质感；最近两条路都在动手做，摸清各自适合什么题材。",
  },
  {
    category: "交互叙事",
    title: "Maison Crumb：锁机位序列帧与滚轮 Canvas 叙事",
    source: "X",
    date: "2026-12",
    url: "https://x.com/b1rkh0ff/status/2130636074946871445",
    note: "把固定机位分镜抽成序列帧交给滚轮控制时间轴，看完当天就动手仿着做了一版《漓碗》桂林米粉交互页。",
  },
  {
    category: "AI 短片",
    title: "即梦首个剧本模型：用短剧结构做科普视频",
    source: "公众号",
    date: "2026-12",
    url: "https://mp.weixin.qq.com/s/LRDAw3OSF2LlFZLU1aSQHw",
    note: "把科普信息放进短剧冲突和节奏里讲，比平铺直叙的解说更容易留住前 5 秒。",
  },
  {
    category: "提示词方法",
    title: "AI 人物为什么总是演得太用力？",
    source: "Super-I",
    date: "2026-10",
    url: "https://www.super-i.cn/info-3042.html",
    note: "拆解 AI 视频表演过猛与「塑料感」的根因：少堆抽象情绪词，给足具体动作、光影和物理依据。",
  },
  {
    category: "知识系统",
    title: "编译式个人知识库：LLM Wiki 与 Garry Tan 的 gbrain",
    source: "GitHub",
    date: "持续实践",
    url: "https://github.com/garrytan/gbrain",
    note: "相比只把资料丢进搜索框，持续把看过的文章编译、回填到 Obsidian 笔记和审美术语库里，更容易长成自己的判断。",
  },
];

/** 最近在关注（2026.10–12 持续琢磨的四个方向） */
export const NOW_WATCHING: NowWatchingItem[] = [
  {
    num: "01",
    title: "代码生成影像与扩散模型的边界",
    summary: "什么时候该用代码写死几何、运动和版式（Swift/Metal、Canvas 序列帧、HyperFrames），什么时候交给即创、Google Flow 或即梦生成真实世界画面，以及两条路怎么混用。",
  },
  {
    num: "02",
    title: "多智能体分工与独立审片闸门",
    summary: "把内容流水线拆成编排、写稿、生产与独立多模态审片，搭配本地离线语音转写（Cohere ASR）和确定性脚本，减少反复人工盯盘。",
  },
  {
    num: "03",
    title: "上游分镜审美与跨界视觉词汇",
    summary: "把功夫前移到按下生成之前：单镜单任务、景别阶梯与动作因果；平时也在 Obsidian 攒「审美与术语库」，从建筑（空间序列）和古典光影（明暗对照法）里补画面语言。",
  },
  {
    num: "04",
    title: "无感的个人工具与创作环境",
    summary: "讨厌多余的外壳和反复切换。把高频动作沉淀成跨工具共用的 Skill，让工具在后台安静跑完，把注意力留给叙事、节奏和取舍。",
  },
];
