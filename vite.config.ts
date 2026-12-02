import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const rootDir = fileURLToPath(new URL('.', import.meta.url));

function getBasePath(): string {
  if (process.env.GITHUB_ACTIONS !== 'true') {
    return '/';
  }

  const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1];

  if (!repositoryName || repositoryName.endsWith('.github.io')) {
    return '/';
  }

  return `/${repositoryName}/`;
}

export default defineConfig({
  base: getBasePath(),
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(rootDir, 'index.html'),
        about: resolve(rootDir, 'about.html'),
        contact: resolve(rootDir, 'contact.html'),
        capabilities: resolve(rootDir, 'capabilities.html'),
        projects: resolve(rootDir, 'projects.html'),
        desktop: resolve(rootDir, 'desktop.html'),
        admin: resolve(rootDir, 'admin.html'),
        ssr: resolve(rootDir, 'ssr.html'),
        'ai-apps': resolve(rootDir, 'ai-apps.html'),
        rag: resolve(rootDir, 'rag.html'),
        'ai-customer-service': resolve(rootDir, 'ai-customer-service.html'),
      },
    },
  },
});
