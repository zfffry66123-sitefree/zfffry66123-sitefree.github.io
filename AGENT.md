# AGENT.md — 项目开发规范

## 一、项目说明

本项目是一个基于 GitHub Pages 免费静态托管的多页面前端项目。

项目使用 Vite 作为构建工具，TypeScript 作为主要开发语言，pnpm 作为唯一包管理工具，采用多 HTML 入口（MPA）模式。

开发目标：

- 使用 TypeScript 严格模式，保证类型安全。
- 使用 Vite 管理多 HTML 页面开发与生产构建。
- 使用 pnpm 统一管理依赖。
- 使用 ESLint 和 Prettier 统一代码质量与格式。
- 使用 Husky 和 lint-staged 实现轻量级 Git 提交检查。
- 确保项目可以稳定部署到 GitHub Pages。

所有 AI 编程助手在修改项目之前，必须先阅读本文档。

## 二、技术栈与工具

| 工具         | 用途                 |
| ------------ | -------------------- |
| Vite         | 开发服务器、生产构建 |
| TypeScript   | 主要开发语言         |
| HTML5        | 页面结构和多页面入口 |
| CSS3         | 页面样式             |
| ESLint       | 代码质量检查         |
| Prettier     | 代码格式化           |
| Husky        | Git Hooks 管理       |
| lint-staged  | 暂存文件检查         |
| pnpm         | 唯一包管理工具       |
| GitHub Pages | 静态网站托管         |

约束：

1. 业务逻辑优先使用 TypeScript。
2. 不使用已停止维护的 TSLint。
3. 不使用 npm 或 yarn 管理依赖。
4. 所有依赖安装、更新和删除均通过 pnpm 执行。
5. Vite 是项目唯一构建工具。
6. 不引入没有明确需求的框架或依赖。
7. TypeScript 开启 `strict: true`。
8. 不通过滥用 `any` 或忽略错误来绕过类型检查。

## 三、目录规范

```text
project/
├── public/
├── src/
│   ├── assets/
│   ├── scripts/
│   ├── styles/
│   └── types/
├── index.html
├── about.html
├── contact.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── eslint.config.js
├── .prettierrc.json
├── .prettierignore
├── .lintstagedrc.json
├── .npmrc
├── .gitignore
├── .husky/
│   └── pre-commit
├── .github/
│   └── workflows/
│       └── deploy.yml
├── package.json
├── pnpm-lock.yaml
├── AGENT.md
└── README.md
```

目录职责：

- `public/`：无需构建处理的静态资源。
- `src/assets/`：需要由 Vite 处理的资源。
- `src/scripts/`：TypeScript 页面逻辑和公共模块。
- `src/styles/`：公共 CSS。
- `src/types/`：公共类型定义。
- 根目录 HTML：独立页面入口。
- `dist/`：Vite 自动生成的生产构建目录，不提交到源码仓库。

不要重复创建目录，也不要为了简单功能建立过深的目录层级。

## 四、多 HTML 页面规范

本项目采用 Vite Multi-Page Application（MPA）模式。

1. 每个独立页面使用单独的 HTML 文件。
2. 每个页面可以拥有自己的 TypeScript 入口。
3. 多个页面可以复用公共 TypeScript 模块和 CSS。
4. 不强制采用 SPA 架构。
5. 新增 HTML 页面时，必须同步更新 `vite.config.ts` 的 `build.rollupOptions.input`。
6. 每个页面必须设置正确的字符编码、viewport 和独立 title。
7. 所有页面必须参与生产构建。
8. 页面资源路径必须兼容 GitHub Pages 的部署路径。

## 五、TypeScript 规范

TypeScript 是项目主要开发语言。

- 开启严格模式 `strict: true`。
- 优先使用明确的类型定义。
- 避免不必要的 `any`。
- 公共数据结构使用 `interface` 或 `type` 定义。
- 函数参数和返回值尽可能明确。
- 使用 ES Module。
- 优先使用 `const`。
- 避免不必要的全局变量和类型断言。
- 类型定义应复用，避免重复声明。
- 不为了使用 TypeScript 而建立复杂的类型体系。

修改 TypeScript 代码后，应执行 `pnpm typecheck`。

## 六、Vite 规范

使用 `vite.config.ts` 管理 Vite 配置。

- 支持多个 HTML 入口。
- 生产构建统一输出到 `dist/`。
- 正确处理 TypeScript、CSS 和静态资源。
- 根据 GitHub Pages 仓库路径正确配置 `base`。
- 不引入第二套构建工具。
- 不依赖生产环境 Node.js 服务。

GitHub Pages 普通项目仓库通常使用 `/<仓库名称>/`；个人或组织主页仓库通常使用 `/`。

## 七、ESLint 与 Prettier 规范

ESLint 负责代码质量和潜在错误检查；Prettier 负责代码格式化。

- 使用 ESLint Flat Config。
- 使用 typescript-eslint 检查 TypeScript。
- 按需启用推荐规则。
- Prettier 统一 TypeScript、HTML、CSS、JSON 和 Markdown 格式。
- 避免 ESLint 与 Prettier 规则冲突。
- 不配置过多影响正常开发的规则。

## 八、pnpm 包管理规范

pnpm 是唯一允许使用的包管理工具。

- 使用 `pnpm install` 安装依赖。
- 使用 `pnpm add` 安装生产依赖。
- 使用 `pnpm add -D` 安装开发依赖。
- 使用 `pnpm remove` 删除依赖。
- 必须提交 `pnpm-lock.yaml`。
- 不提交 `node_modules/`。
- 不提交 npm 或 yarn 的锁文件。
- 不允许混用包管理工具。
- 新增依赖前先检查是否可以复用现有依赖或原生 API。
- CI 使用 `pnpm install --frozen-lockfile`。

## 九、Husky 与 lint-staged 规范

Git 提交前只检查当前暂存区中的文件。

推荐流程：

1. 开发人员暂存需要提交的文件。
2. Husky 触发 `pre-commit`。
3. lint-staged 对暂存文件执行 ESLint 和 Prettier。
4. 检查通过后完成提交。

约束：

- 不在 pre-commit 中执行完整项目构建。
- 不在 pre-commit 中执行全量测试。
- 不重复执行 ESLint 或 Prettier。
- 保持 Git Hooks 快速、简单、稳定。
- 检查失败时应阻止提交。
- 不自动绕过检查。

## 十、常用命令

| 命令                | 用途                   |
| ------------------- | ---------------------- |
| `pnpm dev`          | 启动开发服务器         |
| `pnpm build`        | 类型检查并执行生产构建 |
| `pnpm preview`      | 预览生产构建           |
| `pnpm lint`         | ESLint 检查            |
| `pnpm typecheck`    | TypeScript 类型检查    |
| `pnpm format`       | Prettier 格式化        |
| `pnpm format:check` | 检查代码格式           |

所有项目脚本统一通过 pnpm 执行。

## 十一、GitHub Pages 部署规范

- 使用 GitHub Actions 自动部署。
- 构建产物输出到 `dist/`。
- CI 使用 pnpm 安装依赖。
- CI 使用 `pnpm install --frozen-lockfile`。
- 部署前执行格式检查、ESLint、TypeScript 类型检查和生产构建。
- 确保所有 HTML 页面和静态资源均正确输出。
- 不依赖生产环境 Node.js 服务。
- 不提交 `node_modules/` 和 `dist/`。

## 十二、AI 编程助手执行规范

### 修改之前

1. 检查项目目录结构。
2. 阅读相关代码和配置。
3. 确认现有依赖和页面关系。
4. 不随意更换技术栈。

### 修改过程中

1. 优先使用 TypeScript。
2. 使用 pnpm 管理依赖。
3. 优先复用现有代码。
4. 不擅自引入框架或第三方依赖。
5. 不随意升级依赖。
6. 不删除已有业务功能。
7. 不创建无意义的抽象层。
8. 新增页面时同步更新 Vite 多入口配置。
9. 修改公共样式或脚本时检查其他页面。

### 修改之后

1. 执行 `pnpm lint`。
2. 执行 `pnpm typecheck`。
3. 执行 `pnpm format:check`。
4. 执行 `pnpm build`。
5. 检查所有 HTML 页面是否正确输出。
6. 检查 GitHub Pages 资源路径。
7. 需要提交时，按「十三、Git 提交规范」书写提交信息，并保持一次提交只做一件事。

无法执行的检查必须明确说明原因，不得声称已经通过。

## 十三、Git 提交规范

提交信息遵循 [Conventional Commits 1.0.0](https://www.conventionalcommits.org/zh-hans/v1.0.0/)。

### 消息格式

```text
<type>(<scope>): <subject>

<body>

<footer>
```

- `type` 必填，使用下表中的英文类型。
- `scope` 可选，使用小写英文，表示受影响的模块，例如 `build`、`pages`、`ci`。
- `subject` 必填，使用中文祈使句，说明这次提交做了什么；不以句号结尾，建议不超过 50 个字符。
- `body` 可选，空一行后书写，说明原因、影响范围和必要背景。
- `footer` 可选，用于 `BREAKING CHANGE:` 或关联 issue，例如 `Closes #12`。

标题行示例：

```text
fix(build): 将全部 HTML 页面纳入生产构建入口
```

### type

| type     | 用途                               |
| -------- | ---------------------------------- |
| feat     | 新增功能                           |
| fix      | 修复缺陷                           |
| docs     | 只修改文档                         |
| style    | 只调整格式，不改变逻辑             |
| refactor | 重构，不改变外部行为               |
| perf     | 性能优化                           |
| test     | 新增或修改测试                     |
| build    | 构建系统或依赖变更                 |
| ci       | CI 与部署流程变更                  |
| chore    | 杂项维护，不影响业务代码和构建逻辑 |
| revert   | 回退某次提交                       |

不破坏兼容的构建配置修复使用 `fix`。仅当变更的重点是构建工具或依赖本身时使用 `build`。

### 提交约束

1. 一次提交只做一件事，不把无关修改放进同一次提交。
2. 提交前通过 Husky 与 lint-staged，不使用 `--no-verify` 绕过检查。
3. 不提交 `node_modules/`、`dist/`、密钥、凭据和本地环境文件。
4. 不提交空提交。
5. 已推送到远程的提交不使用 `git commit --amend` 改写，除非明确要求且确认可以安全改写。
6. 不向 `main` 执行 force push。
7. 新增或删除 HTML 页面时，页面文件与 `vite.config.ts` 的 `build.rollupOptions.input` 登记放在同一次提交。
8. 破坏性变更必须在 footer 写明 `BREAKING CHANGE:`，并说明迁移方式。

## 十四、核心原则

- TypeScript 优先，严格类型检查。
- pnpm 统一管理依赖。
- Vite 负责开发和构建。
- 多 HTML 页面独立运行。
- ESLint 负责代码质量。
- Prettier 负责代码格式。
- Husky 和 lint-staged 保持轻量。
- GitHub Pages 使用静态部署。
- 简单优先，避免过度设计。

最终目标：建立一套基于 TypeScript、pnpm 和 Vite 的轻量级多页面前端工程体系，保证项目规范、易维护、易扩展，并能稳定部署到 GitHub Pages。
