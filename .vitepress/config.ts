import { defineConfig } from 'vitepress';
// import { resolve } from 'path';

export default defineConfig({
  title: 'My Brain Docs',
  description: 'Brain-style documentation',

  themeConfig: {
    // ... other config
  },

  // Tự động transform frontmatter cho folder brain
  async transformPageData(pageData, ctx) {
    // Kiểm tra nếu file trong folder brain
    if (pageData.relativePath.startsWith('brain/')) {
      // Set layout mặc định là brain
      pageData.frontmatter = pageData.frontmatter || {};
      pageData.frontmatter.layout = pageData.frontmatter.layout || 'brain';
    }
  },
});