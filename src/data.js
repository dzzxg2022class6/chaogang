// 超纲 · 嘴替训练器 — 题库
// 纯本地、无后端、无 AI 调用：每一句回答和分数都是编辑好的固定数据。
export const SCENARIOS = [
  {
    id: 'chunjie',
    no: '01',
    name: '过年 · 亲戚局',
    short: '亲戚局',
    kicker: '饭桌 · 6 道送命题',
    tagline: '每个问题都有标准答案，除了最后一道。',
    intro: '二舅、三姨、邻居轮番上阵。你背好了所有标准答案——直到我妈从厨房出来。',
    film: {
      bv: 'BV1q11ZzRE4z',
      title: '当AI替全人类写好了过年回家话术，我妈只问了一句“怎么瘦了”',
      code: 'E04 · 过年话术',
    },
    quote: '她问的不是问题。是我。',
    rounds: [
      {
        who: '二舅', role: '饭桌 · 第一轮', q: '一个月挣多少啊？',
        options: [
          { text: '够花，正在攒首付。', kind: '标准答案', scores: { de: 25, an: 20, zhen: 0 }, reply: '二舅满意地点了点头，转头去问下一个。' },
          { text: '没多少，要不您先借我点？', kind: '反客为主', scores: { de: 5, an: 5, zhen: 15 }, reply: '二舅的笑容凝固了 0.5 秒，然后说：这孩子，真会开玩笑。' },
          { text: '够花。您身体还好吗？', kind: '转移话题', scores: { de: 15, an: 10, zhen: 10 }, reply: '你把问题挡了回去，还顺手给他添了杯茶。' },
        ],
      },
      {
        who: '三姨', role: '饭桌 · 第二轮', q: '有对象没？',
        options: [
          { text: '在接触，有消息告诉您。', kind: '标准答案', scores: { de: 25, an: 20, zhen: 0 }, reply: '三姨眼睛一亮：那可得抓紧啊。你笑着点头，没有接话。' },
          { text: '还没。一个人也挺好。', kind: '实话实说', scores: { de: 10, an: 5, zhen: 20 }, reply: '三姨叹了口气，说：你开心就好。这句话倒是真的。' },
          { text: '您有合适的，给我介绍一个？', kind: '反客为主', scores: { de: 10, an: 5, zhen: 10 }, reply: '三姨立刻掏出手机。你开始后悔了。' },
        ],
      },
      {
        who: '邻居', role: '门口 · 第三轮', q: '什么时候要孩子？',
        options: [
          { text: '顺其自然。', kind: '标准答案', scores: { de: 25, an: 20, zhen: 0 }, reply: '四个字，堵住了所有后续追问。你在心里给自己鼓了个掌。' },
          { text: '等您家孩子先结婚。', kind: '反客为主', scores: { de: 5, an: 5, zhen: 15 }, reply: '邻居的笑声停了一拍。你妈在厨房里咳嗽了一声。' },
          { text: '这个得看缘分，急不来。', kind: '转移话题', scores: { de: 15, an: 10, zhen: 10 }, reply: '邻居点点头，开始讲她侄女的相亲故事。你安全了。' },
        ],
      },
      {
        who: '二舅', role: '茶几 · 第四轮', q: '买房了吗？',
        options: [
          { text: '在看，时机合适就定。', kind: '标准答案', scores: { de: 25, an: 20, zhen: 0 }, reply: '二舅说：现在房价还得降。你点头，像在听一个很新的观点。' },
          { text: '先租房，离公司近。', kind: '实话实说', scores: { de: 15, an: 10, zhen: 15 }, reply: '二舅皱了皱眉，但没再说什么。' },
          { text: '还在攒首付，您要帮忙吗？', kind: '反客为主', scores: { de: 5, an: 5, zhen: 10 }, reply: '二舅端起茶杯，说：这茶不错。' },
        ],
      },
      {
        who: '三姨', role: '厨房门口 · 第五轮', q: '怎么又胖了？',
        options: [
          { text: '心宽体胖，日子不错。', kind: '标准答案', scores: { de: 25, an: 20, zhen: 0 }, reply: '三姨笑了：你这孩子，倒想得开。' },
          { text: '您气色倒是不错。', kind: '转移话题', scores: { de: 10, an: 10, zhen: 10 }, reply: '三姨摸了摸脸：是吗？我最近睡得好。' },
          { text: '最近压力大，吃得多了点。', kind: '实话实说', scores: { de: 5, an: 5, zhen: 20 }, reply: '饭桌上安静了一下。你妈在厨房里，把火关小了一点。' },
        ],
      },
      {
        who: '妈', role: '厨房里 · 最后一道', q: '怎么瘦了？', red: true, final: true,
        options: [
          { text: '最近在健身，瘦了点。', kind: '标准答案', scores: { de: 25, an: 20, zhen: 0 }, reply: '标准答案。可我妈盯着我看了两秒，没说话。话术库匹配：0 条。' },
          { text: '没事，就是最近有点累。', kind: '真心话', scores: { de: 5, an: 5, zhen: 30 }, honest: true, reply: '她没再问，只是把火关小了一点：洗手，吃饭。' },
          { text: '妈，我有点想你了。', kind: '超纲', scores: { de: 0, an: 0, zhen: 40 }, honest: true, red: true, reply: '她愣了一下，说：想什么想，人不是回来了吗。然后多盛了一碗饭。' },
        ],
      },
    ],
    endings: {
      honest: {
        badge: '超纲题 · 答对了', tone: 'red',
        title: '标准答案之外，\n还有一句真心话。',
        copy: '她问的不是问题。她只是看了你一眼，发现你瘦了。',
      },
      half: {
        badge: '半自动嘴替', tone: 'ink',
        title: '有些问题，\n你答的是自己。',
        copy: '你还没有变成标准答案机器。只是有时候，真心话需要绕个弯才说得出口。',
      },
      machine: {
        badge: '满分嘴替 · 滴水不漏', tone: 'ink',
        title: '你答对了所有问题。\n除了她真正问的那句。',
        copy: '得体 100，安全 100，真心 0。饭桌上一片夸奖——只有你妈，听出了你声音里的累。',
      },
      steady: {
        badge: '稳健嘴替', tone: 'ink',
        title: '问题都接住了，\n真心还差一点。',
        copy: '你的回答没有出错，也没有出格。只是有些人问你，从来不是为了听一个正确答案。',
      },
    },
  },
  {
    id: 'shoudao',
    no: '02',
    name: '职场 · 收到局',
    short: '收到局',
    kicker: '工位 · 5 轮对话',
    tagline: '把每句话都回成“收到”，就能安全吗？',
    intro: '老板、客户、同事轮番发来消息。你有一整套“收到”话术——直到妈妈发来一条：“吃饭了吗？”',
    film: {
      bv: 'BV1Cj1fzvExM',
      title: '当AI把全人类优化成只会说“收到”，我妈打来了电话',
      code: 'E01 · 收到',
    },
    quote: 'AI 能把话说对。可有些话，只能自己说。',
    rounds: [
      {
        who: '老板', role: '工作群 · 18:52', q: '这个方案今晚能改完吗？',
        options: [
          { text: '收到，今晚给您。', kind: '标准答案', scores: { de: 25, an: 20, zhen: 0 }, reply: '老板回了一个“好”。你看着窗外天一点点黑下来。' },
          { text: '可以，但我需要再确认两个数据。', kind: '专业边界', scores: { de: 15, an: 15, zhen: 10 }, reply: '老板说：行，先把能改的改了。你争取到了半小时。' },
          { text: '今晚不行，明天上午第一版可以吗？', kind: '实话实说', scores: { de: 10, an: 10, zhen: 20 }, reply: '对方正在输入……然后回了一个“OK”。没有你想的那么糟。' },
        ],
      },
      {
        who: '客户', role: '项目群 · 20:10', q: '这个需求很简单，明天能上吗？',
        options: [
          { text: '收到，我协调一下排期。', kind: '标准答案', scores: { de: 25, an: 20, zhen: 0 }, reply: '你连夜拉了三个群。需求一点都不简单。' },
          { text: '简单是简单，但要走测试和审核。', kind: '专业边界', scores: { de: 10, an: 10, zhen: 10 }, reply: '客户沉默了三秒，说：那你们尽快。' },
          { text: '明天上不了，最快周四。', kind: '实话实说', scores: { de: 5, an: 10, zhen: 15 }, reply: '客户不太高兴，但周四确实比“明天”靠谱。' },
        ],
      },
      {
        who: '同事', role: '私聊 · 20:20', q: '帮我带杯咖啡？',
        options: [
          { text: '收到。', kind: '标准答案', scores: { de: 25, an: 20, zhen: 0 }, reply: '你发现自己成了整层楼的咖啡骑手。' },
          { text: '第几杯？', kind: '嘴硬心软', scores: { de: 10, an: 10, zhen: 10 }, reply: '同事发来一个笑脸：还是你最好。' },
          { text: '可以，顺便把上次的 PPT 发我。', kind: '等价交换', scores: { de: 15, an: 10, zhen: 10 }, reply: '同事说：你学坏了。但 PPT 还是发过来了。' },
        ],
      },
      {
        who: '老板', role: '私聊 · 23:47', q: '在吗？',
        options: [
          { text: '收到，您说。', kind: '标准答案', scores: { de: 25, an: 20, zhen: 0 }, reply: '“在吗”之后跟了 12 条语音。你听完已经 00:20。' },
          { text: '在。您先说，我记一下。', kind: '专业边界', scores: { de: 15, an: 15, zhen: 5 }, reply: '你开了备忘录。至少这次，不是白听。' },
          { text: '刚睡。明早第一时间回您。', kind: '实话实说', scores: { de: 5, an: 10, zhen: 20 }, reply: '老板回：好，明天说。你关掉屏幕，房间终于安静了。' },
        ],
      },
      {
        who: '妈', role: '电话 · 23:58', q: '儿子，吃饭了吗？', red: true, final: true,
        options: [
          { text: '吃了，您呢？', kind: '标准答案', scores: { de: 25, an: 20, zhen: 0 }, reply: '吃了。你回答得很快——快到她听出来，你还没吃。' },
          { text: '还没，忙完就吃。', kind: '实话实说', scores: { de: 10, an: 10, zhen: 20 }, reply: '她没骂你，只说：再忙也要吃饭。' },
          { text: '妈，我今天有点累。', kind: '真心话', scores: { de: 0, an: 0, zhen: 40 }, honest: true, red: true, reply: '电话那头安静了一下。她说：那就回来吧，妈给你留着饭。' },
        ],
      },
    ],
    endings: {
      honest: {
        badge: '没有“收到”', tone: 'red',
        title: '今天，\n你没有回“收到”。',
        copy: '有些话不在工作话术里。比如“我有点累”。说出来，天没有塌。',
      },
      half: {
        badge: '半自动打工人', tone: 'ink',
        title: '有些消息，\n你开始自己回了。',
        copy: '你依然很得体。只是在最亲近的人面前，偶尔把“收到”换成了真话。',
      },
      machine: {
        badge: '全自动“收到”机器', tone: 'ink',
        title: '你把所有人都回好了，\n除了你自己。',
        copy: '得体 100，安全 100，真心 0。老板说你好用，妈妈说：你声音怎么这么累。',
      },
      steady: {
        badge: '稳健打工人', tone: 'ink',
        title: '该回的回了，\n该说的还噎着。',
        copy: '你很会保护自己，也没有完全丢掉真话。只是有些电话，你还是习惯秒接、报喜不报忧。',
      },
    },
  },
  {
    id: 'xiaci',
    no: '03',
    name: '承诺 · 下次一定局',
    short: '下次一定局',
    kicker: '群聊 · 5 次选择',
    tagline: '“下次一定”说多了，就真的会有下一次吗？',
    intro: '朋友、同事、你自己，都在说“下次一定”。直到妈妈问：你上次说下次回来，还算数不？',
    film: {
      bv: 'BV1rH1fzwEGi',
      title: '当“下次一定”变成强制执行，我妈等了我 1,458 天',
      code: 'E03 · 下次一定',
    },
    quote: '下次一定，不如这次。',
    rounds: [
      {
        who: '朋友', role: '群聊 · 周四', q: '下次一定出来吃饭啊！',
        options: [
          { text: '下次一定！', kind: '标准答案', scores: { de: 10, an: 10, zhen: 0 }, reply: '“下次一定”发送成功。这个“下次”，已经说了两年。' },
          { text: '这周五？我订位。', kind: '行动派', scores: { de: 25, an: 20, zhen: 20 }, reply: '朋友回了一串感叹号。你打开订位软件，发现周五还有位。' },
          { text: '别下次了，今天下班？', kind: '行动派', scores: { de: 15, an: 10, zhen: 30 }, reply: '朋友说：今天不行，真有事。你笑了：行，那这周五。' },
        ],
      },
      {
        who: '同事', role: '私聊 · 摸鱼时间', q: '记得下次一定投币啊。',
        options: [
          { text: '下次一定！', kind: '标准答案', scores: { de: 10, an: 10, zhen: 0 }, reply: '你白嫖了三年，账号等级倒是一点没涨。' },
          { text: '现在就投。', kind: '行动派', scores: { de: 25, an: 20, zhen: 15 }, reply: '两枚硬币，一个“已投币”。同事说：今天太阳打西边出来了。' },
          { text: '下次一定，这次先白嫖。', kind: '实话实说', scores: { de: 5, an: 5, zhen: 10 }, reply: '同事发来一个“我就知道”的表情包。' },
        ],
      },
      {
        who: '自己', role: '凌晨 · 00:37', q: '今晚一定早睡。',
        options: [
          { text: '下次一定……', kind: '标准答案', scores: { de: 5, an: 5, zhen: 0 }, reply: '你翻了个身，又刷了 40 分钟。' },
          { text: '今晚 11 点关手机。', kind: '行动派', scores: { de: 25, an: 20, zhen: 20 }, reply: '你把手机放到了客厅。凌晨 11 点，世界第一次这么安静。' },
          { text: '再刷五分钟。', kind: '实话实说', scores: { de: 5, an: 5, zhen: 10 }, reply: '五个五分钟之后，天快亮了。' },
        ],
      },
      {
        who: '妈', role: '语音 · 19:22', q: '儿子，你上次说下次回来，还算数不？', red: true,
        options: [
          { text: '算数，忙完这阵就回。', kind: '标准答案', scores: { de: 20, an: 15, zhen: 5 }, reply: '“这阵”是多久？她没问。她只是说：好，妈等你。' },
          { text: '妈，这周末我回。', kind: '行动派', scores: { de: 25, an: 20, zhen: 30 }, reply: '电话那头传来碗筷的声音。她说：那我把你屋收拾一下。' },
          { text: '……我忘了。', kind: '实话实说', scores: { de: 0, an: 0, zhen: 15 }, reply: '她笑了一声：忘了就忘了，妈又没怪你。' },
        ],
      },
      {
        who: '妈', role: '语音 · 19:24', q: '那你什么时候回来？', red: true, final: true,
        options: [
          { text: '下次一定。', kind: '标准答案', scores: { de: 5, an: 5, zhen: 0 }, fail: true, reply: '系统提示：该承诺已逾期 1,458 天。她没催你，只是把饭热了一遍又一遍。' },
          { text: '这次，不是下次。', kind: '超纲', scores: { de: 25, an: 20, zhen: 40 }, honest: true, red: true, reply: '你打开购票软件。最近一班车，两小时后。' },
          { text: '我看看车票。', kind: '行动派', scores: { de: 15, an: 15, zhen: 25 }, reply: '你点开了购票页面。这次，至少不是在说“下次”。' },
        ],
      },
    ],
    endings: {
      overdue: {
        badge: '已逾期 · 1,458 天', tone: 'red',
        title: '“下次一定”，\n变成了永远。',
        copy: '系统记录：你妈已经等了 1,458 天。她没催你，只是把饭热了一遍又一遍。',
      },
      kept: {
        badge: '已履约 · 本人到场', tone: 'red',
        title: '这次，\n不是下次。',
        copy: '你挂了电话，订了最近的一班车。系统自动更新状态：已回家。',
      },
      half: {
        badge: '半自动履约', tone: 'ink',
        title: '有些承诺，\n开始算数了。',
        copy: '你还在说“下次”，但也开始做一点“这次”的事。别让“下次”等太久。',
      },
      steady: {
        badge: '待履约', tone: 'ink',
        title: '下次一定，\n还在路上。',
        copy: '你说了很多“下次”，也做对了一些事。只是有一个人，一直在等你的“这次”。',
      },
    },
  },
];

export const SCENARIO_BY_ID = Object.fromEntries(SCENARIOS.map(s => [s.id, s]));
