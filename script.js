/* ============================================================
 * redpig315.github.io —— script.js
 * 仓库列表手动维护；AI热点通过 rss2json 实时抓取 RSS。
 * 主题：龙猫 × 罗小黑 双IP融合（森林里的大猫与黑猫）。
 * ============================================================ */

/* ---------- 仓库数据（按 GitHub 最近更新排序，可自行增删） ---------- */
const repositories = [
  { name: "sparrowork", description: "SparrowWork：面向本地 GGUF 小模型的桌面 Code Agent，Tauri 2 + FastAPI，内网离线优先。", language: "Python", url: "https://github.com/redpig315/sparrowork" },
  { name: "PKH", description: "Personal Knowledge Hub：离线个人知识库智能体，入库→归类→混合检索→RAG问答→字段回填一条龙。", language: "Python", url: "https://github.com/redpig315/PKH" },
  { name: "redpig315.github.io", description: "我的个人主页与博客：AI热点、项目、茶歇与年终总结。", language: "CSS", url: "https://github.com/redpig315/redpig315.github.io" },
  { name: "traefik", description: "The Cloud Native Application Proxy", language: "未注明", url: "https://github.com/redpig315/traefik" },
  { name: "op-note", description: "该仓库已迁移至我的博客 https://github.com/shfshanyue/blog/tree/master/op", language: "未注明", url: "https://github.com/redpig315/op-note" },
  { name: "manba", description: "HTTP API Gateway", language: "Go", url: "https://github.com/redpig315/manba" },
  { name: "jidandan", description: "我的脚本库", language: "Python", url: "https://github.com/redpig315/jidandan" },
  { name: "retailbook", description: "想做点和微信、银行相关的应用——这个念头一直都在。", language: "C", url: "https://github.com/redpig315/retailbook" },
  { name: "Hyperledger-Fabric", description: "Hyperledger Fabric 中文文档，翻译自官方 release-1.1 文档。", language: "未注明", url: "https://github.com/redpig315/Hyperledger-Fabric" },
  { name: "webshell", description: "This is a webshell open source project", language: "PHP", url: "https://github.com/redpig315/webshell" },
  { name: "CTF2019", description: "use this repository to save ctf info", language: "未注明", url: "https://github.com/redpig315/CTF2019" }
];

/* ---------- AI 热点：RSS 抓取配置 ---------- */
const FEEDS = [
  { name: "量子位", url: "https://www.qbitai.com/feed" },
  { name: "Solidot", url: "https://www.solidot.org/index.rss" },
  { name: "少数派", url: "https://sspai.com/feed" }
];

const AI_PATTERN = /AI|人工智能|大模型|LLM|GPT|AGI|智能体|Agent|机器学习|深度学习|神经网络|多模态|扩散模型|OpenAI|Claude|Gemini|DeepSeek|文心|通义/i;

const fallbackNews = [
  { title: "机器之心：人工智能领域前沿资讯与研究解读", source: "兜底推荐", date: "", url: "https://www.jiqizhixin.com/" },
  { title: "HuggingFace：开源大模型、数据集与 AI 社区动态", source: "兜底推荐", date: "", url: "https://huggingface.co/" },
  { title: "arXiv cs.AI：最新人工智能学术论文", source: "兜底推荐", date: "", url: "https://arxiv.org/list/cs.AI/recent" },
  { title: "量子位：AI 行业动态与产品评测", source: "兜底推荐", date: "", url: "https://www.qbitai.com/" },
  { title: "罗小黑战记2：关于「我所期望的未来」", source: "兜底推荐", date: "", url: "https://luoxiaohei-movie.com/2nd/" }
];

/* ---------- 茶歇：治愈台词 ---------- */
const quotes = [
  { text: "生活坏到一定程度就会好起来，因为它无法更坏。努力过后，才知道许多事情，坚持坚持，就过来了。", from: "——《龙猫》 宫崎骏" },
  { text: "只有心里怀着纯真的人，才能看见龙猫。", from: "——《龙猫》 宫崎骏" },
  { text: "不管前方的路有多苦，只要走的方向正确，不管多么崎岖不平，都比站在原地更接近幸福。", from: "——《千与千寻》 宫崎骏" },
  { text: "我曾经以为，世上最安稳的是大地，最辽阔的是天空。后来才知道，最辽阔的是人的心。", from: "——《哈尔的移动城堡》 宫崎骏" },
  { text: "起风了，唯有努力生存。", from: "——《起风了》 宫崎骏" },
  { text: "根要扎在土壤里，和风一起生存，和种子一起过冬，和鸟儿一起歌颂春天。", from: "——《天空之城》 宫崎骏" },
  { text: "人和妖精只要互相理解，就能和平相处。", from: "——《罗小黑战记》 MTJJ" },
  { text: "我想有个家，一个不需要多大的地方。", from: "——《罗小黑战记》 MTJJ" },
  { text: "风息，这就是你的选择吗？——我想，我找到了我要守护的东西。", from: "——《罗小黑战记》 MTJJ" }
];

/* ---------- 茶歇随笔：AI 发展如何影响当下的打工人 ---------- */
const aiEssay = {
  title: "当 AI 坐进工位：打工人的 2026",
  lead: "这一年，AI 不再只是新闻里的大模型，它真成了工位旁边那位「不说话的同事」。有人松了口气，有人捏了把汗——而更多人在两者之间，慢慢找到了自己的节奏。",
  points: [
    { icon: "⚡", title: "效率被重新定价", text: "写周报、整会议纪要、查资料、写代码片段……过去占掉大半天的活，如今一个提示词就能起稿。省下来的时间，开始被用来做真正需要判断力的事。" },
    { icon: "🧭", title: "从「执行者」到「审阅者」", text: "当产出变得廉价，提问题、定标准、做验收的能力反而更值钱。会问问题的人，比会干活的人更难被替代——因为 AI 给你答案，但方向要你自己给。" },
    { icon: "🔒", title: "离线与隐私成了刚需", text: "银行、政企这类对数据敏感的行业，「本地小模型」「内网可用」从加分项变成必选项。数据不出网，既是合规红线，也是打工人的安全感。" },
    { icon: "🌱", title: "焦虑之外，是新的分工", text: "与其担心被替代，不如把 AI 当成嘿咻（小黑的尾巴）——它能分裂出好几个帮手，但主干始终是你。工具越聪明，越考验使用它的那个人。" }
  ],
  ending: "年底了，愿我们都能像小黑一样，在变化的世界里守住自己的节奏，找到想守护的那个「家」。技术会变，但认真生活的劲头不会。",
  signature: "—— 写于 2026 年末，一杯茶的时间"
};

/* ---------- 年终总结：2026 ---------- */
const yearReview = {
  year: "2026",
  headline: "这一年，代码与生活都在慢慢生长。",
  stats: [
    { num: "11+", label: "公开仓库" },
    { num: "2", label: "全新自研项目" },
    { num: "100%", label: "本地离线自由" },
    { num: "∞", label: "对技术的好奇" }
  ],
  highlights: [
    { date: "12月", title: "SparrowWork 诞生", text: "从零搭起本地小模型 Code Agent：Tauri 2 + FastAPI，权限沙箱、Plan 模式、技能与专家系统、MCP 接入，专为内网离线场景打造。" },
    { date: "12月", title: "PKH 个人知识库落地", text: "完成离线知识库智能体闭环：多格式入库、自动归类、混合检索、RAG 问答到 Excel 字段回填，全部本地运行、数据不出网。" },
    { date: "11月", title: "个人主页焕新", text: "把 GitHub 首页改成龙猫 × 罗小黑双IP主题，接入实时 AI 热点，新增茶歇与年终总结栏目。" },
    { date: "全年", title: "在银行一线写代码", text: "深耕金融业务前端与汇报，把复杂需求一点点做成可用的系统；也坚持学习 Open API，探索技术与业务的结合。" }
  ],
  growth: [
    "把「本地优先、数据不出网」从想法做成了能跑的系统",
    "更懂得在 AI 时代做「审阅者」和「提问的人」",
    "在技术之外，也更珍惜羽毛球与跑步带来的松弛感"
  ],
  wish: "2027，继续像龙猫一样温柔地守护热爱，像小黑一样坚定地找到方向。好好生活，热爱 coding，努力搞钱。"
};

/* ============================================================
 * 渲染：项目卡片
 * ============================================================ */
const projectGrid = document.querySelector("#project-grid");
if (projectGrid) {
  projectGrid.innerHTML = repositories.map((repo, i) => `
    <article class="project-card ${i < 3 ? "is-featured" : ""}">
      <div class="project-meta"><span>${i < 3 ? "精选 · GitHub 仓库" : "GitHub 仓库"}</span><span>${repo.language}</span></div>
      <h3>${repo.name}</h3>
      <p>${repo.description}</p>
      <div class="tags"><span>${repo.language}</span>${i < 2 ? "<span>本地离线</span><span>AI Agent</span>" : ""}</div>
      <a href="${repo.url}" target="_blank" rel="noreferrer">查看仓库 ↗</a>
    </article>
  `).join("");
}

/* ============================================================
 * 渲染：AI 热点
 * ============================================================ */
const newsGrid = document.querySelector("#news-grid");
const newsMeta = document.querySelector("#news-meta");

function formatDate(str) {
  if (!str) return "";
  const d = new Date(str.replace(" ", "T"));
  if (isNaN(d)) return "";
  return `${d.getMonth() + 1}月${d.getDate()}日`;
}

function renderNews(items, note) {
  if (!newsGrid) return;
  if (!items.length) {
    newsGrid.innerHTML = `<div class="news-loading">🍃 暂时没有抓到资讯，先去茶歇喝杯茶吧～</div>`;
    return;
  }
  newsGrid.innerHTML = items.map((item) => `
    <article class="news-card">
      <div class="news-card-top">
        <span class="news-source">${item.source}</span>
        ${AI_PATTERN.test(item.title) ? '<span class="news-badge-ai">AI</span>' : ""}
      </div>
      <h3><a href="${item.url}" target="_blank" rel="noreferrer">${item.title}</a></h3>
      <time>${formatDate(item.date)}</time>
    </article>
  `).join("");
  if (newsMeta) newsMeta.textContent = note;
}

async function fetchOneFeed(feed) {
  const api = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed.url)}&count=6`;
  const res = await fetch(api, { cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (data.status !== "ok") throw new Error("rss2json 返回异常");
  return data.items.map((it) => ({
    title: it.title,
    url: it.link,
    date: it.pubDate || "",
    source: feed.name
  }));
}

async function loadNews() {
  const results = await Promise.allSettled(FEEDS.map(fetchOneFeed));
  const items = results
    .filter((r) => r.status === "fulfilled")
    .flatMap((r) => r.value);

  if (items.length === 0) {
    renderNews(fallbackNews, "实时抓取失败，已展示常用 AI 资讯入口");
    return;
  }

  items.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
  const okCount = results.filter((r) => r.status === "fulfilled").length;
  renderNews(items.slice(0, 9), `已抓取 ${items.length} 条 · 来源 ${okCount}/${FEEDS.length} 个 · 更新于 ${new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })}`);
}

loadNews();

/* ============================================================
 * 渲染：茶歇（语录 / AI随笔 双视图切换）
 * ============================================================ */
const quoteText = document.querySelector("#quote-text");
const quoteFrom = document.querySelector("#quote-from");
const quoteCard = document.querySelector("#quote-card");
const quoteBtn = document.querySelector("#quote-btn");
let quoteIndex = Math.floor(Math.random() * quotes.length);

function showQuote(index) {
  quoteText.textContent = quotes[index].text;
  quoteFrom.textContent = quotes[index].from;
}

showQuote(quoteIndex);

if (quoteBtn) {
  quoteBtn.addEventListener("click", () => {
    let next;
    do {
      next = Math.floor(Math.random() * quotes.length);
    } while (quotes.length > 1 && next === quoteIndex);
    quoteIndex = next;
    quoteCard.classList.add("switching");
    setTimeout(() => {
      showQuote(quoteIndex);
      quoteCard.classList.remove("switching");
    }, 250);
  });
}

/* 茶歇视图切换：治愈语录 <-> AI随笔 */
const teaViews = document.querySelectorAll(".tea-tab");
const quoteView = document.querySelector("#tea-quotes");
const essayView = document.querySelector("#tea-essay");
teaViews.forEach((tab) => {
  tab.addEventListener("click", () => {
    teaViews.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const isEssay = tab.dataset.view === "essay";
    quoteView.classList.toggle("hidden", isEssay);
    essayView.classList.toggle("hidden", !isEssay);
  });
});

/* 渲染 AI 随笔 */
const essayBody = document.querySelector("#essay-body");
if (essayBody) {
  essayBody.innerHTML = `
    <h3 class="essay-title">${aiEssay.title}</h3>
    <p class="essay-lead">${aiEssay.lead}</p>
    <div class="essay-points">
      ${aiEssay.points.map((p) => `
        <div class="essay-point">
          <span class="essay-icon">${p.icon}</span>
          <div><h4>${p.title}</h4><p>${p.text}</p></div>
        </div>
      `).join("")}
    </div>
    <p class="essay-ending">${aiEssay.ending}</p>
    <p class="essay-sign">${aiEssay.signature}</p>
  `;
}

/* ============================================================
 * 渲染：年终总结
 * ============================================================ */
const reviewRoot = document.querySelector("#year-review");
if (reviewRoot) {
  reviewRoot.innerHTML = `
    <div class="review-top">
      <div class="review-year">${yearReview.year}</div>
      <div>
        <h3>${yearReview.headline}</h3>
        <div class="review-stats">
          ${yearReview.stats.map((s) => `<div class="review-stat"><b>${s.num}</b><span>${s.label}</span></div>`).join("")}
        </div>
      </div>
    </div>
    <div class="review-body">
      <div class="review-timeline">
        ${yearReview.highlights.map((h) => `
          <div class="review-item">
            <time>${h.date}</time>
            <div><h4>${h.title}</h4><p>${h.text}</p></div>
          </div>
        `).join("")}
      </div>
      <aside class="review-growth">
        <span class="note-label">MY GROWTH</span>
        <h4>今年，我学会了</h4>
        <ul>${yearReview.growth.map((g) => `<li>${g}</li>`).join("")}</ul>
        <p class="review-wish">${yearReview.wish}</p>
      </aside>
    </div>
  `;
}

/* ============================================================
 * 刷新联动的随机箴言
 * 灵感来源：Solidot 首页每条新闻时间下方的 <b>来自XXX</b> 彩蛋
 * （服务端从科幻/影视书名库中随机取一个，随新闻展示）
 * 这里做成每次刷新页面自动换一句，并可手动「换一句」。
 * ============================================================ */
const refresherQuotes = [
  { text: "不要恐慌", from: "《银河系漫游指南》" },
  { text: "生命、宇宙以及一切的终极答案是 42", from: "《银河系漫游指南》" },
  { text: "带上毛巾", from: "《银河系漫游指南》" },
  { text: "地球：基本无害", from: "《银河系漫游指南》" },
  { text: "可以丧，但不要恐慌", from: "《银河系漫游指南》" },
  { text: "在封面上用大而友善的字体写着「不要恐慌」", from: "《银河系漫游指南》" },
  { text: "生活坏到一定程度就会好起来，因为它无法更坏", from: "《龙猫》" },
  { text: "只有心里怀着纯真的人，才能看见龙猫", from: "《龙猫》" },
  { text: "人和妖精只要互相理解，就能和平相处", from: "《罗小黑战记》" },
  { text: "我想有个家，一个不需要多大的地方", from: "《罗小黑战记》" },
  { text: "不管前方的路有多苦，只要走的方向正确，就比站在原地更接近幸福", from: "《千与千寻》" },
  { text: "起风了，唯有努力生存", from: "《起风了》" },
  { text: "根要扎在土壤里，和风一起生存，和种子一起过冬", from: "《天空之城》" },
  { text: "不要对外表过分在意，最重要是心灵", from: "《魔女宅急便》" },
  { text: "最辽阔的不是天空，而是人的心", from: "《哈尔的移动城堡》" },
  { text: "对不起，我不能让你这么做", from: "《2001太空漫游》HAL 9000" },
  { text: "宇宙很大，生活更大", from: "《三体》" },
  { text: "弱小和无知不是生存的障碍，傲慢才是", from: "《三体》" },
  { text: "给岁月以文明，而不是给文明以岁月", from: "《三体》" },
  { text: "我们都是星尘", from: "卡尔·萨根" },
  { text: "在宇宙中，没有人能听见你恐慌", from: "《银河系漫游指南》梗" },
  { text: "程序要么能跑，要么不能跑，没有「差不多」", from: "编程日常" }
];

/* Solidot 首页真实出现的「来自 XXX」彩蛋词库 */
const solidotFroms = [
  "来自2001太空漫游", "来自2010太空漫游", "来自火星超人", "来自安德的首秀",
  "来自图夫航行记", "来自繁星若尘", "来自绿里", "来自计算群星",
  "来自帽子里的天空", "来自夜袭动物园", "来自猿朋豹友", "来自开普勒62号6：秘密",
  "来自忽然七日", "来自暗影徘徊", "来自巨龙之夜", "来自薄红天女",
  "来自向世界倾诉爱", "来自环游黑海历险记", "来自失忆者"
];

function pickDifferentIndex(length, prev) {
  if (length <= 1) return 0;
  let next = Math.floor(Math.random() * length);
  while (next === prev) next = Math.floor(Math.random() * length);
  return next;
}

const refresherText = document.querySelector("#refresher-quote");
const refresherFrom = document.querySelector("#refresher-from");
const solidotFromEl = document.querySelector("#solidot-from");
const refresherBtn = document.querySelector("#refresher-btn");

let lastQuoteIndex = -1;
try {
  const saved = sessionStorage.getItem("redpig_refresher_idx");
  if (saved !== null && !isNaN(Number(saved))) lastQuoteIndex = Number(saved);
} catch (e) { /* 隐私模式下忽略 storage 异常 */ }

function showRefresher(forceNew) {
  const idx = forceNew
    ? pickDifferentIndex(refresherQuotes.length, lastQuoteIndex)
    : (lastQuoteIndex >= 0 && lastQuoteIndex < refresherQuotes.length
        ? lastQuoteIndex
        : pickDifferentIndex(refresherQuotes.length, -1));
  lastQuoteIndex = idx;
  const item = refresherQuotes[idx];
  const from = solidotFroms[Math.floor(Math.random() * solidotFroms.length)];
  if (refresherText) refresherText.textContent = `「${item.text}」`;
  if (refresherFrom) refresherFrom.textContent = `来自${item.from}`;
  if (solidotFromEl) solidotFromEl.textContent = from;
  try { sessionStorage.setItem("redpig_refresher_idx", String(idx)); } catch (e) {}
}

/* 每次刷新页面都换一条（与上一次不同） */
showRefresher(true);

if (refresherBtn) {
  refresherBtn.addEventListener("click", () => {
    const card = refresherBtn.closest(".quote-strip");
    if (card) card.classList.add("switching");
    setTimeout(() => {
      showRefresher(true);
      if (card) card.classList.remove("switching");
    }, 180);
  });
}

/* ============================================================
 * 导航栏滚动状态
 * ============================================================ */
const header = document.querySelector(".site-header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
}, { passive: true });
