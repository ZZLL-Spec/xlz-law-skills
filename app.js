const categories = {
  all: {
    label: "全部",
    short: "ALL",
    accent: "#b44931",
  },
  search: {
    label: "检索与证据",
    short: "FIND",
    accent: "#b44931",
  },
  interpret: {
    label: "理解与解释",
    short: "THINK",
    accent: "#4d6558",
  },
  read: {
    label: "阅读与提炼",
    short: "READ",
    accent: "#916f3b",
  },
  write: {
    label: "写作与交付",
    short: "WRITE",
    accent: "#31596d",
  },
  learn: {
    label: "学习与成长",
    short: "LEARN",
    accent: "#65516f",
  },
};

const skills = [
  {
    id: "deep-research",
    name: "深度研究",
    slug: "deep-research",
    category: "search",
    summary:
      "针对复杂、开放且需要多来源交叉验证的问题，建立可暂停、可追溯、可复查的研究过程。",
    input: "一个范围明确的复杂问题、时间范围与交付类型。",
    output: "带来源、证据记录、冲突检查与引用链的研究成果。",
    tags: ["多来源", "证据追踪", "可恢复"],
    wide: true,
  },
  {
    id: "case-retrieval",
    name: "案例检索",
    slug: "case-retrieval",
    category: "search",
    summary:
      "根据事实模式与争议焦点寻找类似案例、裁判规则和司法立场，并比较不同法院与时期的差异。",
    input: "案情要点、争议焦点、地域与时间要求。",
    output: "候选案例、裁判要旨、相似点与差异点。",
    tags: ["类案", "裁判规则", "司法趋势"],
  },
  {
    id: "pkulaw-mcp-legal-research",
    name: "法宝 MCP 总路由",
    slug: "pkulaw-mcp-legal-research",
    category: "search",
    summary:
      "面向法规、案例、法条核验和跨库研究，按任务选择成本合适的法宝原生 MCP 能力。",
    input: "法律问题、法条、案号或待核验引用。",
    output: "经过工具返回验证的法规、案例、引用与链接。",
    tags: ["北大法宝", "MCP", "成本感知"],
  },
  {
    id: "pkulaw-legal-search",
    name: "法宝网页补查",
    slug: "pkulaw-legal-search",
    category: "search",
    summary:
      "在 MCP 结果不足、需要登录详情、使用机构权限或操作网页筛选时，承担网页检索与核验。",
    input: "待补查的检索词、引用信息或 MCP 未覆盖的页面。",
    output: "网页核验结果、详情页信息与可追溯 URL。",
    tags: ["网页检索", "机构登录", "补查"],
  },
  {
    id: "find-cite",
    name: "精准引证",
    slug: "find-cite",
    category: "search",
    summary:
      "只为一个法律、学说或实证命题寻找少量真正支持的权威来源，并给出可放入脚注的定位。",
    input: "一句待支持的命题，以及法域、年代或材料偏好。",
    output: "2–4 个按适配度排序的权威来源与 pinpoint。",
    tags: ["脚注", "权威来源", "命题支持"],
  },
  {
    id: "build-zotero-library",
    name: "文献库构建",
    slug: "build-zotero-library",
    category: "search",
    summary:
      "围绕研究项目建立经过核验的 Zotero 集合，补充开放全文并记录字段级来源、去重与写后审计。",
    input: "研究主题、文献类型、已有馆藏或开放 PDF 线索。",
    output: "去重、可追溯且经过回读验证的 Zotero 集合。",
    tags: ["Zotero", "文献管理", "PDF"],
  },
  {
    id: "political-legal-open-data",
    name: "政法开放数据",
    slug: "political-legal-open-data",
    category: "search",
    summary:
      "为政治学、法学和犯罪学研究选择官方政策、法律文本、统计年鉴与开放数据接口。",
    input: "研究对象、地区、时间范围和分析单位。",
    output: "数据来源、字段说明、正文定位与查询记录。",
    tags: ["开放数据", "统计", "可核验"],
  },
  {
    id: "legal-concept-comprehension",
    name: "法律概念理解",
    slug: "legal-concept-comprehension",
    category: "interpret",
    summary:
      "解释、辨析和拆解法律概念，从构成要件、规范效果与事实涵摄三个层面建立判断。",
    input: "术语、概念比较或一组具体事实。",
    output: "定义、要件、边界、效果与适用分析。",
    tags: ["概念", "要件", "涵摄"],
  },
  {
    id: "systematic-interpretation",
    name: "体系解释",
    slug: "systematic-interpretation",
    category: "interpret",
    summary:
      "当文义产生多种可能时，结合规范所在位置、关联条款与法律整体秩序确定其含义。",
    input: "存在歧义的规范、争点和可能的解释方案。",
    output: "体系位置、关联规范、解释结论与边界说明。",
    tags: ["规范解释", "体系位置", "法律秩序"],
  },
  {
    id: "inductive-reasoning",
    name: "归纳推理",
    slug: "inductive-reasoning",
    category: "interpret",
    summary:
      "从个案、判决和事实模式中提炼一般性法律规则，同时保留反例、例外与适用条件。",
    input: "一组案例或判决及希望提炼的问题。",
    output: "共同规则、裁判理由、适用边界与反例。",
    tags: ["类案归纳", "规则提炼", "例外"],
  },
  {
    id: "legal-document-summarization",
    name: "法律文书摘要",
    slug: "legal-document-summarization",
    category: "read",
    summary:
      "把判决、裁定、调解、仲裁或行政处罚文书转化为忠实原文的结构化摘要与裁判要旨。",
    input: "一份或多份法律文书。",
    output: "案件信息、争议焦点、说理、裁判结果与依据。",
    tags: ["判决", "摘要", "裁判要旨"],
  },
  {
    id: "multi-document-summarization",
    name: "多文档综合",
    slug: "multi-document-summarization",
    category: "read",
    summary:
      "跨判决、合同、规范或论文建立关联分析，识别共同观点、冲突和规范演变。",
    input: "多份相关文档及其比较目标。",
    output: "统一概览、共性与差异、冲突点和综合洞见。",
    tags: ["跨文档", "比较", "冲突识别"],
  },
  {
    id: "law-to-markdown",
    name: "法条转 Markdown",
    slug: "law-to-markdown",
    category: "read",
    summary:
      "将 TXT、DOCX 或 PDF 法律规范整理为 Markdown，并保留条文层级与后续核验入口。",
    input: "法律、规范文件或法条汇编。",
    output: "结构清晰、可检索、可继续编辑的 Markdown 文本。",
    tags: ["格式转换", "规范文件", "Markdown"],
  },
  {
    id: "legal-research-memo",
    name: "法律研究备忘",
    slug: "legal-research-memo",
    category: "write",
    summary:
      "处理开放法律问题，完成从争点、权威检索、规则综合到事实适用的可审计研究备忘。",
    input: "法律问题、关键事实、法域和预期读者。",
    output: "结构完整、来源核验、推理透明的法律或学术备忘。",
    tags: ["研究备忘", "法律适用", "可审计"],
    wide: true,
  },
  {
    id: "legal-journal-style",
    name: "法学期刊写作",
    slug: "legal-journal-style",
    category: "write",
    summary:
      "以中文法学核心期刊的表达和引注规范，起草、改写或审校标题、摘要、正文与脚注。",
    input: "观点、材料、初稿和目标文体。",
    output: "问题清楚、术语准确、引注规范的中文法学文本。",
    tags: ["法学论文", "核心期刊", "引注"],
  },
  {
    id: "legal-homework-formatter",
    name: "法学作业排版",
    slug: "legal-homework-formatter",
    category: "write",
    summary:
      "按课程模板处理 Word 作业中的标题、段落、目录、脚注和法律文件引用格式。",
    input: "WPS/Word 作业文档与课程格式要求。",
    output: "版式统一、目录可用、脚注规范的提交文档。",
    tags: ["Word", "脚注", "目录"],
  },
  {
    id: "internal-proofread",
    name: "内部校对",
    slug: "internal-proofread",
    category: "write",
    summary:
      "对长篇法律、学术或政策文本执行全稿缺陷检查，覆盖标题、编号、脚注、交叉引用和重复缺词。",
    input: "DOCX、Markdown 或纯文本长稿。",
    output: "经过独立复核的校对报告或带修订标记的文档。",
    tags: ["校对", "交叉引用", "全稿检查"],
  },
  {
    id: "pkulaw-mcp-doc-link",
    name: "法宝超链增强",
    slug: "pkulaw-mcp-doc-link",
    category: "write",
    summary:
      "把已有文书中的法规与案例引用转换为来自当次工具返回结果的可追溯链接。",
    input: "已有法律文书、答复、备忘或研究材料。",
    output: "保留原文结构、引用可点击且来源可追踪的版本。",
    tags: ["超链接", "引用追溯", "交付增强"],
  },
  {
    id: "calculus-tutor-law",
    name: "法学微积分辅导",
    slug: "calculus-tutor-law",
    category: "learn",
    summary:
      "面向法学本科课程，以直觉、例题、分级练习和错题诊断为路径学习指定微积分教材。",
    input: "教材章节、课程问题、作业或错题。",
    output: "概念讲解、教材定位、例题步骤与针对性练习。",
    tags: ["课程学习", "例题", "错题诊断"],
  },
];

const state = {
  category: "all",
  query: "",
};

const grid = document.querySelector("#skillGrid");
const filters = document.querySelector("#categoryFilters");
const searchInput = document.querySelector("#skillSearch");
const resultCount = document.querySelector("#resultCount");
const clearFilters = document.querySelector("#clearFilters");
const emptyState = document.querySelector("#emptyState");
const dialog = document.querySelector("#skillDialog");
const dialogContent = document.querySelector("#dialogContent");
const dialogClose = document.querySelector("#dialogClose");
const themeToggle = document.querySelector("#themeToggle");
const readingProgress = document.querySelector("#readingProgress");

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute(
    "aria-label",
    theme === "dark" ? "切换日间模式" : "切换夜读模式",
  );
  themeToggle.title = theme === "dark" ? "切换日间模式" : "切换夜读模式";
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#191a17" : "#f2ede2");
}

function getPreferredTheme() {
  const saved = localStorage.getItem("xlz-theme");
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function renderFilters() {
  filters.innerHTML = Object.entries(categories)
    .map(([key, category]) => {
      const count =
        key === "all"
          ? skills.length
          : skills.filter((skill) => skill.category === key).length;
      return `
        <button
          class="filter-chip"
          type="button"
          data-category="${key}"
          aria-pressed="${state.category === key}"
        >
          ${category.label}<span>${String(count).padStart(2, "0")}</span>
        </button>
      `;
    })
    .join("");
}

function matches(skill) {
  const haystack = [
    skill.name,
    skill.slug,
    skill.summary,
    ...skill.tags,
    categories[skill.category].label,
  ]
    .join(" ")
    .toLowerCase();

  return (
    (state.category === "all" || skill.category === state.category) &&
    haystack.includes(state.query.toLowerCase().trim())
  );
}

function renderSkills() {
  const filtered = skills.filter(matches);
  grid.innerHTML = filtered
    .map((skill, index) => {
      const category = categories[skill.category];
      return `
        <button
          class="skill-card ${skill.wide && filtered.length > 1 ? "is-wide" : ""}"
          type="button"
          data-id="${skill.id}"
          data-category="${skill.category}"
          aria-label="查看${skill.name}详情"
          style="--card-accent: ${category.accent}"
        >
          <span class="skill-card-top">
            <span class="skill-number">${String(index + 1).padStart(2, "0")}</span>
            <span class="skill-category">${category.short}</span>
          </span>
          <span class="skill-title">${skill.name}</span>
          <span class="skill-slug">${skill.slug}</span>
          <span class="skill-summary">${skill.summary}</span>
          <span class="skill-tags">
            ${skill.tags.map((tag) => `<span>${tag}</span>`).join("")}
          </span>
        </button>
      `;
    })
    .join("");

  const hasFilters = state.category !== "all" || state.query.trim();
  resultCount.textContent = hasFilters
    ? `找到 ${filtered.length} 项技能`
    : `显示全部 ${skills.length} 项技能`;
  clearFilters.hidden = !hasFilters;
  emptyState.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;

  grid.querySelectorAll(".skill-card").forEach((card) => {
    card.addEventListener("click", () => openSkill(card.dataset.id));
  });
}

function openSkill(id) {
  const skill = skills.find((entry) => entry.id === id);
  if (!skill) return;

  const category = categories[skill.category];
  dialogContent.innerHTML = `
    <div class="dialog-inner" style="--dialog-accent: ${category.accent}">
      <span class="dialog-kicker">${category.short} / ${category.label}</span>
      <h2 class="dialog-title">${skill.name}</h2>
      <div class="dialog-slug">${skill.slug}</div>
      <p class="dialog-description">${skill.summary}</p>
      <dl class="dialog-facts">
        <div class="dialog-fact">
          <dt>适合输入</dt>
          <dd>${skill.input}</dd>
        </div>
        <div class="dialog-fact">
          <dt>典型输出</dt>
          <dd>${skill.output}</dd>
        </div>
      </dl>
      <div class="dialog-tags">
        ${skill.tags.map((tag) => `<span>${tag}</span>`).join("")}
      </div>
      <div class="dialog-source">
        <strong>本地技能源</strong><br />
        ~/.codex/skills/${skill.slug}/SKILL.md
      </div>
    </div>
  `;

  dialog.showModal();
  dialogClose.focus();
}

function clearAllFilters() {
  state.category = "all";
  state.query = "";
  searchInput.value = "";
  renderFilters();
  renderSkills();
}

filters.addEventListener("click", (event) => {
  const button = event.target.closest(".filter-chip");
  if (!button) return;
  state.category = button.dataset.category;
  renderFilters();
  renderSkills();
});

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderSkills();
});

clearFilters.addEventListener("click", clearAllFilters);

dialogClose.addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  const outside =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom;
  if (outside) dialog.close();
});

themeToggle.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  localStorage.setItem("xlz-theme", nextTheme);
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "/" &&
    !dialog.open &&
    !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)
  ) {
    event.preventDefault();
    searchInput.focus();
  }
});

window.addEventListener(
  "scroll",
  () => {
    const max =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
    readingProgress.style.width = `${progress}%`;
  },
  { passive: true },
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${index * 70}ms`;
  revealObserver.observe(element);
});

document.querySelector("#heroSkillCount").textContent = String(
  skills.length,
).padStart(2, "0");
document.querySelector("#year").textContent = new Date().getFullYear();

setTheme(getPreferredTheme());
renderFilters();
renderSkills();
