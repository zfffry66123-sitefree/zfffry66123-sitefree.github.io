# Vite + TypeScript + pnpm 多页面项目

基于 Vite、TypeScript 和 pnpm 的静态多页面网站初始化模板，可通过 GitHub Actions 部署到 GitHub Pages。

## 环境要求

- Node.js 20.19.0 或更高版本（推荐 Node.js 22）
- pnpm 10.8.1

项目已在 `package.json` 中声明 pnpm 版本和 Node.js 最低版本。

## 本地启动

```bash
pnpm install
pnpm dev
```

## 常用命令

```bash
pnpm dev           # 启动开发服务器
pnpm build         # 类型检查并构建生产文件
pnpm preview       # 本地预览 dist
pnpm lint          # ESLint 检查
pnpm typecheck     # TypeScript 类型检查
pnpm format        # 格式化项目文件
pnpm format:check  # 检查格式是否符合 Prettier
```

## 新增 HTML 页面

1. 在项目根目录新增 HTML 文件，例如 `services.html`。
2. 在 `src/scripts/` 新增对应的 TypeScript 入口，例如 `services.ts`。
3. 在 HTML 中通过 `<script type="module" src="./src/scripts/services.ts"></script>` 引入入口。
4. 在 `vite.config.ts` 的 `build.rollupOptions.input` 中登记该 HTML 文件。
5. 如有需要，在页面中添加导航链接。
6. 执行 `pnpm build` 验证构建结果。

## Git 提交检查

首次安装依赖时，`prepare` 脚本会初始化 Husky。提交前会由 Husky 调用 lint-staged，只检查暂存文件。

```bash
git add .
git commit -m "feat: 初始化项目"
```

## GitHub Pages 部署

1. 将项目推送到 GitHub 仓库的 `main` 分支。
2. 打开仓库 Settings → Pages。
3. 在 Build and deployment 中将 Source 设置为 **GitHub Actions**。
4. 确认仓库允许 GitHub Actions 部署 Pages。
5. 推送到 `main` 后，`.github/workflows/deploy.yml` 会自动检查、构建并部署。

Vite 配置会根据 GitHub Actions 的仓库名称自动设置 `base`：

- 普通项目仓库：`/<仓库名称>/`
- `用户名.github.io` 个人/组织主页仓库：`/`

如果使用自定义域名，请根据实际部署方式检查并调整 `vite.config.ts` 中的 `base`。

## 重要说明

- `pnpm-lock.yaml` 由 `pnpm install` 自动生成并提交，不要手工编写。
- `dist/` 和 `node_modules/` 不应提交到源码仓库。
- 新增 HTML 页面时必须同步更新 Vite 多入口配置。
- 本项目是静态网站模板，联系表单仅演示前端交互，不会实际发送数据。
