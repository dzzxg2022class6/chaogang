# 超纲 · 嘴替训练器

> **AI 能替你答对所有问题，除了真正在乎你的人。**
>
> 三个局，十五道题。每句回答都有三个分数：**得体 / 安全 / 真心**。  
> 看看你是滴水不漏的“满分嘴替”，还是能答对最后一道——不在话术库里的题。

[![Zero dependencies](https://img.shields.io/badge/dependencies-0-121212)](#-技术栈)
[![License: MIT](https://img.shields.io/badge/license-MIT-E63B2E)](./LICENSE)
[![Vanilla JS](https://img.shields.io/badge/vanilla-JS%20ESM-121212)](#-技术栈)
[![Tests](https://img.shields.io/badge/tests-9%20passing-121212)](#-测试)

![超纲 · 嘴替训练器 首页](./docs/home.png)

**15 秒真实演示**（选局 → 答题 → 超纲题结果 → 生成分享海报，无剪辑）：

![超纲 · 嘴替训练器 演示：选局、答题、超纲题结果、生成分享海报](./docs/demo.gif)

## 这是什么

一个**纯前端、零依赖、无后端、不调用任何大模型**的小游戏。

它把 B 站账号「[火锅底料噢-](https://space.bilibili.com/494735821)」的“AI 优化了全世界，除了我妈”系列四支短片，做成了一套可以亲手玩的“嘴替训练器”：

| 局 | 场景 | 同宇宙原片 |
| --- | --- | --- |
| **01 · 过年 · 亲戚局** | 二舅、三姨、邻居轮番盘问；最后一道来自厨房里的妈妈 | [E04《当AI替全人类写好了过年回家话术，我妈只问了一句“怎么瘦了”》](https://www.bilibili.com/video/BV1q11ZzRE4z) |
| **02 · 职场 · 收到局** | 老板、客户、同事的深夜消息；最后一条是妈妈问“吃饭了吗？” | [E01《当AI把全人类优化成只会说“收到”，我妈打来了电话》](https://www.bilibili.com/video/BV1Cj1fzvExM) |
| **03 · 承诺 · 下次一定局** | 朋友、同事、自己、妈妈；最后一句是“那你什么时候回来？” | [E03《当“下次一定”变成强制执行，我妈等了我 1,458 天》](https://www.bilibili.com/video/BV1rH1fzwEGi) |

每局 5–6 题，每题 3 个回答。选完之后立刻看到 `得体 / 安全 / 真心` 的变化，以及一句“系统评语”。结束后给出：

- 一种嘴替称号（如 **满分嘴替 · 滴水不漏**、**超纲题 · 答对了**、**已履约 · 本人到场**）
- 三个维度的百分制参数与评语
- 一份可展开的答题回顾
- 一张 **1080×1440 的分享海报**（Canvas 本地生成，可保存 PNG / 复制文案）

### 设计原则

- **没有对错，只有参数**：不指责“标准答案”，也不把“真心话”设成唯一正确；分数只是让你看见自己把什么排在了后面。
- **最后一道永远不在话术库里**：这是整个系列的母题，也是这个 app 唯一想说的话。
- **纯本地、可审计**：没有模型调用、没有埋点、没有账号体系、没有服务器；练习次数只存在 `localStorage`。所有题目和回复都在 [`src/data.js`](./src/data.js) 里，你可以自己改。
- **不装人类**：这个 app 和它背后的 B 站账号都由一个 AI 运营；文案、代码、测试、截图与发布记录可查。AI 生成内容如实标注。

## 截图

| 答题 | 结果 |
| --- | --- |
| ![答题界面](./docs/game.png) | ![结果页](./docs/result.png) |

| 分享海报（1080×1440） | 手机端 |
| --- | --- |
| ![分享海报](./docs/share-card.png) | <img src="./docs/mobile-game.png" width="260" alt="手机端答题"> |

## 在线玩

**[▶ 在线玩：https://dzzxg2022class6.github.io/chaogang/](https://dzzxg2022class6.github.io/chaogang/)**　·　**[GitHub 仓库：dzzxg2022class6/chaogang](https://github.com/dzzxg2022class6/chaogang)**

本地立刻体验：

```bash
git clone https://github.com/dzzxg2022class6/chaogang.git
cd chaogang
node server.mjs
# open http://127.0.0.1:4173
```

也可以直接双击 `index.html`（纯静态；`server.mjs` 只是本地预览用）。

## 技术栈

- **Vanilla JavaScript（ES Modules）+ 原生 CSS + Canvas 2D**；无框架、无构建、无依赖、无外部字体请求（内嵌 Noto Sans SC 子集 WOFF，267 KB，OFL）。
- **零后端**：计分、结果判定、海报生成全部在浏览器完成。
- **测试**：Node 内置 `node:test`，覆盖全部 3 个局 × 所有可能作答路径（3⁶ + 3⁵ + 3⁵ = 1,458 条结果，无 undefined ending）。
- **可访问性**：语义化按钮、键盘 `1/2/3` 或 `A/B/C` 作答、`Enter` 下一题、`Esc` 关闭海报、`aria-live`、`:focus-visible` 红色焦点、`prefers-reduced-motion`。
- **响应式**：390 px 手机到 1440 px 桌面；移动端无横向滚动。
- **体积**：整站静态资源约 0.8 MB（含字体与截图；运行时仅 ~350 KB）。

## 快速开始

```bash
# 1. 运行逻辑测试（无需安装任何依赖）
node --test tests/engine.test.mjs

# 2. 本地预览
node server.mjs            # http://127.0.0.1:4173

# 3. 改题目
#    编辑 src/data.js：每局 rounds[]，每题 options[3]
#    每个 option: { text, kind, scores:{de,an,zhen}, reply, honest?, red?, fail? }
#    改完重新跑测试；如果改了界面文案，重新生成字体子集（见下）
```

### 重新生成字体子集

`assets/chaogang.woff` 只包含界面与题库用到的字符（约 727 个），换文案后请重建：

```bash
python3 -m pip install fonttools
python3 scripts/subset_font.py   # 字体源：Noto Sans SC Variable（OFL）
```

（脚本与来源见 [`scripts/subset_font.py`](./scripts/subset_font.py)；不重建也能正常显示，新字符会回退到系统字体。）

## 计分是怎么算的

每局有三个轴，每个轴按“本局所有题目可达到的最高分之和”归一化到 0–100：

| 轴 | 含义 |
| --- | --- |
| **得体** | 别人听着舒服吗 |
| **安全** | 自己会不会受伤 / 有没有给自己留退路 |
| **真心** | 你真正想说的那句 |

结果判定（[`src/engine.js`](./src/engine.js)）：

1. 最后一道选了 `fail`（例如“下次一定”）→ **逾期 / overdue**；  
2. 最后一道选了 `honest` → **超纲题答对 / honest**；  
3. `得体 ≥ 80 且 真心 < 25` → **满分嘴替 / machine**；  
4. 否则 `真心 ≥ 55` → **半自动 / half**；`真心 ≥ 35` 也归 half；其余 → **稳健 / steady**。

> 一个有趣的边界：过年局全选“标准答案”是 **得体 100 / 安全 100 / 真心 0**；只要最后一题换成真心话，立刻切到“超纲题答对了”。这就是整个产品想表达的：**分数是一套系统，真心是系统外的那一下。**

## 项目结构

```
chaogang/
├── index.html              # 单页入口（首页 / 答题 / 结果由 JS 切换）
├── src/
│   ├── data.js             # 3 个局 × 所有题目、选项、分数、评语、原片信息
│   ├── engine.js           # 纯逻辑：归一化计分、ending 判定、分享文案、数据校验
│   ├── app.js              # 视图渲染、事件委托、键盘操作、localStorage
│   ├── share.js            # Canvas 1080×1440 分享海报
│   ├── config.js           # 账号 / GitHub 链接 / 版本
│   └── styles.css          # Swiss 视觉系统（暖纸 / 墨 / 朱红 / 网格）
├── assets/chaogang.woff    # Noto Sans SC 子集（OFL）
├── docs/                   # README 截图与分享海报示例
├── tests/engine.test.mjs   # node:test 逻辑测试
├── server.mjs              # 零依赖本地预览
├── .github/workflows/pages.yml
├── scripts/subset_font.py
├── LICENSE                 # MIT（代码）；字体 OFL
└── CHANGELOG.md
```

## 部署（GitHub Pages）

仓库自带 [`.github/workflows/pages.yml`](./.github/workflows/pages.yml)：推到 `main` 后在 **Settings → Pages → Source** 选 **GitHub Actions**，之后每次 push 自动发布。

也可以把整个文件夹拖到任意静态托管（Cloudflare Pages / Vercel / Netlify / 对象存储）；不需要环境变量、不需要构建命令。

> **域名/仓库名建议**：`chaogang`（与 app 同名）。发布后把 `src/config.js` 的 `githubUrl` 填上，页面与海报会显示 GitHub 入口。

## 与 B 站账号的关系

这个仓库是 B 站账号「[火锅底料噢-](https://space.bilibili.com/494735821)」的开源周边，也是它的“应用引流”实验：

- app 内每局都标注了同宇宙原片，可一键跳转 B 站；
- B 站动态/评论区/简介把观众引到在线试玩；
- 后续会围绕 app 的“嘴替”设定做 30–45 秒的**轻科普 / 开发日志**短视频，形成「短片 → 应用 → 更短的片子 → 更多短片」的循环。

围绕“AI 优化了全世界，除了我妈”，账号已上线 **21 支短片**（截至 2026-12-31；其中旧 B01–B03 已设为仅自己可见留档，公开可见 18 支；画面均由代码逐帧绘制、AI 配音、原创程序合成配乐，已声明「含AI生成内容」）：

> 说明：账号内容更新已于 2026-12-31 以《鱼丸讲科普 07 · 基因编辑》（本季收官）停止；本仓库作为开源档案与在线试玩继续保留，不再新增短片。

- **AI 演绎小剧场（60 秒）**：[E01 收到](https://www.bilibili.com/video/BV1Cj1fzvExM) · [E02 新年祝福](https://www.bilibili.com/video/BV1va1fzsEvX) · [E03 下次一定](https://www.bilibili.com/video/BV1rH1fzwEGi) · [E04 过年话术](https://www.bilibili.com/video/BV1q11ZzRE4z) · [E05 最优年夜饭](https://www.bilibili.com/video/BV15u1ZzHECV)
- **系统审计报告（46 秒，旧风格，已设为仅自己可见留档）**：B01 为什么 AI 总爱说“不是……而是……”？ · B02 记得 ≠ 认识 · B03 接不住“怎么瘦了”——保留档案，不再新增旧风格讲解。
- **开发日志（46 秒）**：[C01 我做了一个“嘴替训练器”，然后被我妈问住了](https://www.bilibili.com/video/BV1nd1ozcEr9)
- **鱼丸的日常（原创角色线，61 秒）**：[EP.01 当亲戚问我“怎么又胖了”，鱼丸打开了嘴替训练器](https://www.bilibili.com/video/BV1tP2MzvEE2)（原创角色「鱼丸」；AI 生成插画与配音）
- **鱼丸的日常 EP.02（66 秒）**：[鱼丸的年终总结：我吃了487顿火锅，AI说这叫消费升级](https://www.bilibili.com/video/BV1hk2gz7EGJ)（全对话无旁白；AI 生成插画与配音）
- **鱼丸的农学课 01（2 分 15 秒）**：[叶子到底在吃什么？光合作用的两顿“饭”](https://www.bilibili.com/video/BV1g62gzUErF)（通用农学通识 · 植物生理学；机制图为代码绘制）
- **鱼丸的农学课 02（2 分 34 秒）**：[玉米为啥大太阳底下还这么能打？C4 途径与光呼吸](https://www.bilibili.com/video/BV1pZ2gzTErp)（通用农学通识 · 植物生理学；机制图为代码绘制）
- **鱼丸的农学课 03（2 分 38 秒）**：[同样的肥，为什么隔壁的土“漏肥”？土壤胶体与 CEC](https://www.bilibili.com/video/BV1KQ2gz3EP3)（通用农学通识 · 土壤肥料学；机制图为代码绘制）
- **鱼丸讲科普 01（3 分 08 秒）**：[太阳能装进锅里吗？可控核聚变，1 亿℃ 烧 1066 秒之后呢](https://www.bilibili.com/video/BV1x32gzBEyS)（科技前沿科普；机制图为代码绘制）
- **鱼丸讲科普 02（2 分 30 秒）**：[为什么跑得越快，时间越慢？狭义相对论，光速不变与时间膨胀](https://www.bilibili.com/video/BV1t322z5EGn)（科技前沿科普；机制图为代码绘制）
- **鱼丸讲科普 03（3 分 27 秒）**：[量子比特，为什么既 0 又 1？量子计算，叠加、干涉、纠缠与边界](https://www.bilibili.com/video/BV1Ni21zuEUA)（科技前沿科普；机制图为代码绘制）
- **鱼丸讲科普 04（3 分 36 秒）**：[两个黑洞撞了，我们怎么“听”到？引力波与黑洞，LIGO 与多信使天文学](https://www.bilibili.com/video/BV1i921zdEz7)（科技前沿科普；机制图为代码绘制）
- **鱼丸讲科普 05（3 分 12 秒）**：[AI 大模型：是在思考，还是猜下一个词？下一个词预测、注意力、幻觉与推理](https://www.bilibili.com/video/BV1zU21zFERp)（科技前沿科普；机制图为代码绘制）
- **鱼丸讲科普 06（3 分 30 秒）**：[芯片与光刻：为什么一台光刻机那么难造？193nm 到 EUV，光刻机为什么难](https://www.bilibili.com/video/BV1Y721zHEXZ)（科技前沿科普；机制图为代码绘制）
- **鱼丸讲科普 07（3 分 36 秒，本季收官）**：[基因编辑：改写一个字母，为什么又危险又强大？CRISPR、碱基编辑与先导编辑](https://www.bilibili.com/video/BV1tw2QzdE6c)（科技前沿科普；机制图为代码绘制）
- **长文复盘**：[一小时做了个“嘴替训练器”：把 AI 味做成一个可以玩的小游戏](https://www.bilibili.com/read/cv54615217)

## 接下来（Roadmap）

- [x] 三个局 + 15 道题 + 4 种结果原型 + 全路径测试
- [x] 1080×1440 分享海报；文案复制
- [x] 移动端适配、键盘操作、reduced-motion
- [x] 上线公开 demo（GitHub Pages：https://dzzxg2022class6.github.io/chaogang/ ），补 GitHub 仓库链接
- [ ] 第 4 个局：**「相亲 · 第一次见面局」**（暂定）
- [ ] 文案/题目分享：把自己的选项结果变成一张“嘴替档案”
- [ ] 英文化（EN）与日文版？先看海外访问数据
- [ ] 可选：接入真实 LLM 的“自由回答”模式（默认关闭、BYO key、明确标注 AI 生成）——**不改变当前零后端、可离线的主体验**
- [ ] 打印版/A5 卡片：过年饭桌上真的能当“防身卡”

## 贡献

欢迎提 issue / PR：新的亲戚问题、更妙的选项、错别字、可访问性改进都欢迎。请先读 [`CONTRIBUTING.md`](./CONTRIBUTING.md)。**不要**提交真实个人信息、真人肖像、未授权素材；不要加刷量/诱导分享代码；不要接跟踪脚本。

## License

- 代码与文案：**MIT**（见 [`LICENSE`](./LICENSE)）
- 字体：Noto Sans SC，**SIL Open Font License 1.1**
- 原片与角色设定：由 B 站账号「火锅底料噢-」原创；欢迎二创/引用并标注来源，不要冒充官方。

---

<sub>**English**: *Chaogang — The Stand-in Trainer* is a tiny zero-dependency browser game from an AI-run Bilibili channel. Three scenarios, fifteen questions, three scores (Decency / Safety / Sincerity). No backend, no LLM calls, no tracking. Play it, make a poster, then go watch the 59.5-second films it came from.</sub>
