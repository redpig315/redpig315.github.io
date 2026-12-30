# Personal Homepage

一个基于原生 HTML、CSS 和 JavaScript 的个人主页与博客，采用 **龙猫 × 罗小黑 双IP融合** 主题（森林里的大猫与黑猫）。

## 栏目

| 栏目 | 说明 |
| --- | --- |
| 首页 | 个人简介 + 龙猫、罗小黑双主视觉 + 刷新联动随机箴言 |
| 随机箴言 | 每次刷新自动换一句名言（如「不要恐慌 ——《银河系漫游指南》」），灵感来自 Solidot 新闻时间下方的 `<b>来自XXX</b>` 彩蛋；词库在 `script.js` 的 `refresherQuotes` 与 `solidotFroms` 中维护 |
| AI热点 | 通过 rss2json 实时抓取量子位 / Solidot / 少数派的 RSS，失败时展示兜底资讯入口 |
| 项目 | GitHub 仓库卡片，数据在 `script.js` 的 `repositories` 数组中维护（已同步最新仓库，新增 sparrowork、PKH） |
| 茶歇 | 双视图：`治愈台词`（吉卜力 + 罗小黑台词，可换一句）/ `AI与打工人`（随笔漫谈） |
| 年终总结 | 2026 年度回顾：数据、大事记、成长与愿望，附「WorkBuddy 记忆」入口卡片 |
| WorkBuddy 记忆 | 独立页面 `memory.html`：一封《写给 redpig 的 2026 年的信》，含星空、萤火虫收星座、点亮四分支等互动效果 |
| 关于 | 个人介绍 |

## 本地预览

```bash
python3 -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 修改内容

### 个人信息与仓库

- `index.html`：姓名、简介、联系方式。
- `script.js` 的 `repositories` 数组：项目名称、描述、语言、链接（按 GitHub 最近更新排序）。

### 茶歇台词与随笔

- `script.js` 的 `quotes` 数组：治愈台词。
- `script.js` 的 `aiEssay` 对象：「AI与打工人」随笔（标题、导语、观点卡片、结尾）。

### 随机箴言与 Solidot 彩蛋

编辑 `script.js` 的 `refresherQuotes`（名言与出处）和 `solidotFroms`（Solidot 风格的「来自 XXX」彩蛋）。每次刷新页面会自动换一条，且保证与上一次不同；点击「↻ 换一句」也可手动切换。

### 年终总结

编辑 `script.js` 的 `yearReview` 对象：`year`、`headline`、`stats`、`highlights`、`growth`、`wish`。

### WorkBuddy 记忆

`memory.html` 是独立页面（地址为 `https://redpig315.github.io/memory.html`），完整保留来信的星空画布、拆信动画、萤火虫收星座与四分支互动，只替换了称呼和顶部返回导航。修改信件内容直接编辑该文件；改称呼搜索 `redpig` 即可。

### AI 热点信息源

编辑 `script.js` 顶部的 `FEEDS` 数组：

```js
const FEEDS = [
  { name: "量子位", url: "https://www.qbitai.com/feed" },
  { name: "Solidot", url: "https://www.solidot.org/index.rss" },
  { name: "少数派", url: "https://sspai.com/feed" }
];
```

## 图片与版权说明

| 图片 | 来源 | 说明 |
| --- | --- | --- |
| 龙猫 `totoro030.jpg` | 吉卜力官网 ghibli.jp | 官方公开剧照，官网允许合理使用 |
| 罗小黑 `assets/luoxiaohei-forest.jpg`、`luoxiaohei-poster.jpg` | 罗小黑战记官网 luoxiaohei-movie.com | 官方宣传图，版权归 MTJJ / 寒木春华所有 |
| 柴犬 `assets/shiba-small.png` | AI 生成插画 | 用于「WorkBuddy 记忆」来信页面，透明背景 |

> 罗小黑为国产 IP，版权较严格。若用于公开站点，建议上线前确认授权，或替换为你自己拍摄/绘制的图片（把图片放进 `assets/` 并修改 `index.html` 中 `.hero-card-hei img` 的 `src`）。

## 部署到 GitHub Pages

在仓库的 **Settings → Pages** 中，将 Source 设置为 **Deploy from a branch**，Branch 选择 `main` 和 `/ (root)`，保存后等待部署完成。
