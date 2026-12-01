import './styles/global.css';
import { capabilities, navItems, projects } from './data/site';

const app = document.querySelector<HTMLDivElement>('#app');
const page = document.body.dataset.page ?? 'home';

if (!app) throw new Error('找不到应用挂载节点 #app');

function header(): string {
  const links = navItems
    .map(
      (item) =>
        `<a href="${item.href}" class="${(page === 'home' && item.href.includes('index')) || item.href.includes(`${page}.html`) ? 'active' : ''}">${item.label}</a>`,
    )
    .join('');
  return `<header class="site-header"><div class="container nav-wrap">
    <a class="brand" href="./index.html"><span class="brand-mark">D</span><span>Developer Workspace<small>BUILD · CREATE · EXPLORE</small></span></a>
    <nav class="nav-links" id="primary-nav" aria-label="主导航">${links}</nav>
    <a class="nav-cta" href="./about.html#contact">联系我 ↗</a>
    <button class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="primary-nav">菜单</button>
  </div></header>`;
}

function footer(): string {
  return `<footer class="site-footer"><div class="container footer-inner"><span>© ${new Date().getFullYear()} Developer Workspace</span><span>持续构建 · 持续探索 · 让想法落地</span></div></footer>`;
}

function capabilityCard(item: (typeof capabilities)[number]): string {
  return `<article class="cap-card"><div class="card-icon" aria-hidden="true">${item.icon}</div><div class="card-kicker">${item.eyebrow}</div><h3>${item.title}</h3><p>${item.description}</p><div class="tag-list">${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}</div><a class="card-link" href="./${item.slug}.html">了解更多 <span aria-hidden="true">→</span></a></article>`;
}

function projectCard(project: (typeof projects)[number]): string {
  const icon =
    project.category === 'desktop'
      ? '▣'
      : project.category === 'admin'
        ? '▦'
        : project.category === 'ssr'
          ? '◉'
          : project.category === 'rag'
            ? '⌘'
            : '✳';
  return `<article class="project-card" data-category="${project.category}"><div class="project-visual" aria-hidden="true">${icon}</div><span class="status">${project.status}</span><h3>${project.title}</h3><p>${project.description}</p><div class="tag-list">${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}</div></article>`;
}

function home(): string {
  return `<main>
    <section class="hero"><div class="container hero-grid"><div>
      <span class="eyebrow">PERSONAL DEVELOPER WORKSPACE</span>
      <h1>构建数字产品，<br /><span class="gradient-text">探索 AI 的无限可能。</span></h1>
      <p class="hero-copy">专注于软件应用、Web 系统与 AI 工程实践。从产品构想到技术落地，打造实用、高效、可扩展的数字解决方案。</p>
      <div class="hero-actions"><a class="button-primary" href="./capabilities.html">探索开发能力 ↗</a><a class="button-secondary" href="./projects.html">浏览项目作品</a></div>
      <div class="hero-tags"><span class="pill">Full-stack Development</span><span class="pill">AI Engineering</span><span class="pill">Product Building</span></div>
    </div><div class="hero-art" aria-label="抽象科技视觉装饰"><div class="orbit"></div><div class="art-core">✳</div><div class="float-card float-one">AI Engineering<span>RAG · Agent · LLM</span></div><div class="float-card float-two">Web & Software<span>Build useful products</span></div><div class="float-card float-three">Developer Tools</div></div></div></section>
    <section class="section" id="capabilities"><div class="container"><div class="section-heading"><div><span class="eyebrow">WHAT I BUILD</span><h2>核心开发能力</h2></div><p>覆盖桌面软件、Web 系统与 AI 应用的多个技术方向，以实际问题为出发点，探索合适的技术方案。</p></div><div class="card-grid">${capabilities.map(capabilityCard).join('')}</div></div></section>
    <section class="section section-soft"><div class="container"><div class="section-heading"><div><span class="eyebrow">SELECTED WORK</span><h2>项目实践与探索</h2></div><p>以下为演示与概念项目展示位，可逐步替换为真实作品、截图和在线体验地址。</p></div><div class="card-grid">${projects.slice(0, 3).map(projectCard).join('')}</div><div style="margin-top:24px"><a class="button-secondary" href="./projects.html">查看全部项目 →</a></div></div></section>
    <section class="section"><div class="container"><div class="section-heading"><div><span class="eyebrow">TECH TOOLBOX</span><h2>技术栈与工程实践</h2></div></div><div class="tech-grid"><div class="tech-box"><h3>前端开发</h3><p>HTML · CSS · JavaScript<br />TypeScript · Vite · Responsive UI</p></div><div class="tech-box"><h3>服务与数据</h3><p>Node.js · REST API<br />数据库 · 身份认证</p></div><div class="tech-box"><h3>AI 工程</h3><p>LLM · RAG · Embedding<br />Vector Search · AI Agent</p></div><div class="tech-box"><h3>工程化</h3><p>Git · GitHub Actions<br />ESLint · Prettier · pnpm</p></div></div></div></section>
    <section class="section"><div class="container"><div class="cta-panel"><div><h2>有想法，欢迎一起把它实现。</h2><p>这里是一个持续迭代的开发工作站，欢迎交流技术、产品与 AI 应用实践。</p></div><a class="button-secondary" href="./about.html#contact">了解更多 / 联系方式 ↗</a></div></div></section>
  </main>`;
}

function detail(slug: string): string {
  const item = capabilities.find((capability) => capability.slug === slug);
  if (!item) return notFound();
  return `<main><section class="page-hero"><div class="container"><span class="eyebrow">${item.eyebrow}</span><h1>${item.title}</h1><p>${item.description}</p></div></section>
  <section class="container detail-layout"><article class="detail-main"><h2>方向介绍</h2><p>${item.detail}</p><h2>应用场景</h2><ul>${item.scenarios.map((scenario) => `<li>${scenario}</li>`).join('')}</ul><h2>实现思路</h2><ul>${item.approach.map((approach) => `<li>${approach}</li>`).join('')}</ul></article><aside class="detail-aside"><h2>相关技术</h2><div class="tag-list">${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}</div><p style="color:#77758e;font-size:12px;line-height:1.8;margin-top:22px">此页面用于介绍技术方向与解决思路。具体技术选型会根据项目目标、运行环境和维护成本确定。</p><a class="card-link" href="./projects.html">查看相关项目 →</a></aside></section></main>`;
}

function projectsPage(): string {
  const filters = [
    { key: 'all', label: '全部' },
    ...capabilities.map((item) => ({ key: item.slug, label: item.title })),
  ];
  return `<main><section class="page-hero"><div class="container"><span class="eyebrow">PORTFOLIO</span><h1>项目作品</h1><p>记录软件开发与 AI 工程实践。当前内容为 Demo / Concept 展示模板，请按实际情况替换项目描述、图片与链接。</p></div></section><section class="container" style="padding-bottom:70px"><div class="filter-row" id="project-filters">${filters.map((filter, index) => `<button class="filter-button ${index === 0 ? 'active' : ''}" data-filter="${filter.key}">${filter.label}</button>`).join('')}</div><div class="card-grid" id="project-grid">${projects.map(projectCard).join('')}</div></section></main>`;
}

function aboutPage(): string {
  return `<main><section class="page-hero"><div class="container"><span class="eyebrow">ABOUT THIS WORKSPACE</span><h1>关于工作站</h1><p>一个持续迭代的软件开发与 AI 探索空间。这里用于整理技术实践、展示软件作品，并记录 AI 技术在实际场景中的应用方式。</p></div></section><section class="container detail-layout"><article class="detail-main"><h2>工作站关注什么</h2><p>从清晰的问题出发，选择合适的技术路径，重视可维护性、真实使用体验与长期迭代。</p><h2>主要探索方向</h2><ul><li>桌面端软件与效率工具</li><li>业务管理系统与 Web 产品</li><li>大语言模型、RAG 与智能工作流</li></ul><h2>内容说明</h2><p>网站中的演示项目和概念方案用于说明能力方向，不代表已交付的商业项目或真实客户案例。</p></article><aside class="detail-aside" id="contact"><h2>联系与交流</h2><p style="color:#77758e;font-size:12px;line-height:1.8">请在 <code>src/data/site.ts</code> 中补充你的 GitHub、邮箱或其他主页链接，再将对应入口放到这里。</p><a class="card-link" href="https://github.com/" target="_blank" rel="noreferrer">GitHub ↗</a></aside></section></main>`;
}

function notFound(): string {
  return `<main class="container page-hero"><span class="eyebrow">PAGE NOT FOUND</span><h1>暂时找不到这个页面</h1><p>请返回首页继续浏览。</p><a class="button-primary" href="./index.html">返回首页</a></main>`;
}

let content = '';
if (page === 'home') content = home();
else if (page === 'projects') content = projectsPage();
else if (page === 'about') content = aboutPage();
else if (page === 'capabilities')
  content = `<main><section class="page-hero"><div class="container"><span class="eyebrow">CAPABILITIES</span><h1>开发能力</h1><p>从桌面应用到 AI 系统，探索不同技术方向的应用场景与实现思路。</p></div></section><section class="container" style="padding-bottom:70px"><div class="card-grid">${capabilities.map(capabilityCard).join('')}</div></section></main>`;
else content = detail(page);

app.innerHTML = `${header()}${content}${footer()}`;

const menuButton = document.querySelector<HTMLButtonElement>('#menu-toggle');
const nav = document.querySelector<HTMLElement>('#primary-nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav?.classList.toggle('open') ?? false;
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll<HTMLAnchorElement>('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    nav?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const filterContainer = document.querySelector<HTMLDivElement>('#project-filters');
filterContainer?.addEventListener('click', (event: MouseEvent) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;
  const filter = target.dataset.filter ?? 'all';
  filterContainer
    .querySelectorAll('button')
    .forEach((button) => button.classList.toggle('active', button === target));
  document.querySelectorAll<HTMLElement>('#project-grid [data-category]').forEach((card) => {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
  });
});
