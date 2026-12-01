export interface Capability {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  detail: string;
  icon: string;
  tags: string[];
  scenarios: string[];
  approach: string[];
}

export const capabilities: Capability[] = [
  {
    slug: 'desktop',
    title: '桌面端应用',
    eyebrow: 'DESKTOP APPLICATIONS',
    description: '打造高效、稳定、体验流畅的跨平台桌面软件。',
    detail: '围绕桌面端真实使用场景，整合本地文件、系统能力与 Web 技术，构建轻量且易维护的应用。',
    icon: '▣',
    tags: ['Electron', 'Tauri', 'TypeScript', '系统集成'],
    scenarios: ['内部效率工具', '本地数据管理', '跨平台业务客户端'],
    approach: ['明确本地能力与权限边界', '设计清晰的桌面交互流程', '关注安装、更新与运行稳定性'],
  },
  {
    slug: 'admin',
    title: '管理系统',
    eyebrow: 'MANAGEMENT SYSTEMS',
    description: '构建清晰易用的业务后台、权限系统与数据看板。',
    detail: '从业务流程和角色权限出发，设计可扩展的管理界面与一致的数据操作体验。',
    icon: '▦',
    tags: ['Dashboard', 'RBAC', 'CRUD', '数据可视化'],
    scenarios: ['企业运营后台', '内容管理系统', '业务数据管理平台'],
    approach: ['梳理角色与权限模型', '统一表格、表单和反馈规范', '建立可复用的业务组件'],
  },
  {
    slug: 'ssr',
    title: 'SSR 网站',
    eyebrow: 'SERVER-SIDE RENDERING',
    description: '兼顾内容呈现、搜索引擎友好度与页面性能。',
    detail: '面向内容型与品牌型网站，重视信息架构、语义化内容和首屏体验。',
    icon: '◉',
    tags: ['SSR', 'SEO', 'Web Performance', 'Responsive'],
    scenarios: ['品牌展示网站', '内容门户', '产品营销页面'],
    approach: ['规划语义化页面结构', '优化资源加载与图片体验', '完善页面元信息与分享信息'],
  },
  {
    slug: 'ai-apps',
    title: 'AI 应用',
    eyebrow: 'AI APPLICATIONS',
    description: '把大语言模型能力转化为可交互、可落地的产品功能。',
    detail: '通过模型 API、提示词设计和工具调用，将 AI 融入具体任务与工作流。',
    icon: '✳',
    tags: ['LLM', 'Prompt', 'AI Agent', 'Tool Calling'],
    scenarios: ['智能内容助手', '工作流自动化', '自然语言交互工具'],
    approach: ['定义清晰的任务边界', '设计提示词与工具接口', '关注结果可解释性和异常处理'],
  },
  {
    slug: 'rag',
    title: 'RAG 知识库',
    eyebrow: 'RETRIEVAL AUGMENTED GENERATION',
    description: '让 AI 能够检索私有资料，并基于知识内容回答问题。',
    detail: '从文档解析、切片、向量化到检索与生成，构建可持续维护的知识问答链路。',
    icon: '⌘',
    tags: ['RAG', 'Embedding', 'Vector Search', 'Document Parsing'],
    scenarios: ['企业内部知识库', '产品文档问答', '资料检索助手'],
    approach: ['设计文档导入与更新流程', '优化切片和检索策略', '提供来源引用与答案边界'],
  },
  {
    slug: 'ai-customer-service',
    title: 'AI 智能客服',
    eyebrow: 'AI CUSTOMER SERVICE',
    description: '结合知识检索与对话流程，提升常见问题响应效率。',
    detail: '将意图识别、知识检索、对话上下文与人工转接组合成完整的服务体验。',
    icon: '☏',
    tags: ['AI Chatbot', 'RAG', 'Conversation', 'Workflow'],
    scenarios: ['产品售前咨询', '售后问题解答', '内部服务台'],
    approach: ['梳理常见问题和服务流程', '结合知识库生成有依据的回答', '为不确定问题设计人工兜底'],
  },
];

export interface Project {
  title: string;
  category: string;
  description: string;
  tags: string[];
  status: 'Demo' | 'Concept';
}

export const projects: Project[] = [
  {
    title: '桌面效率工作台',
    category: 'desktop',
    description: '将常用工具与本地工作流程整合在一个桌面界面中。',
    tags: ['Tauri', 'TypeScript'],
    status: 'Concept',
  },
  {
    title: '运营管理控制台',
    category: 'admin',
    description: '包含概览指标、数据列表与角色权限的后台界面示例。',
    tags: ['Dashboard', 'RBAC'],
    status: 'Demo',
  },
  {
    title: '内容展示网站',
    category: 'ssr',
    description: '强调内容层级、响应式排版与搜索展示基础的站点概念。',
    tags: ['SEO', 'Responsive'],
    status: 'Concept',
  },
  {
    title: 'AI 内容助手',
    category: 'ai-apps',
    description: '通过自然语言输入辅助整理内容与生成结构化结果。',
    tags: ['LLM', 'Prompt'],
    status: 'Demo',
  },
  {
    title: '产品文档知识库',
    category: 'rag',
    description: '面向产品文档的检索增强问答流程概念。',
    tags: ['RAG', 'Vector Search'],
    status: 'Concept',
  },
  {
    title: '智能客服对话台',
    category: 'ai-customer-service',
    description: '展示问题分类、知识检索与人工服务衔接的交互原型。',
    tags: ['Chatbot', 'Workflow'],
    status: 'Demo',
  },
];

export const navItems = [
  { href: './index.html', label: '首页' },
  { href: './capabilities.html', label: '开发能力' },
  { href: './projects.html', label: '项目作品' },
  { href: './about.html', label: '关于' },
];
