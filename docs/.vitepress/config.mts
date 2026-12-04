import { defineConfig } from 'vitepress'

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const isGitHubActions = process.env.GITHUB_ACTIONS === 'true'
const pagesBasePath = process.env.GITHUB_PAGES_BASE_PATH
// Pages 的自定义域使用空基础路径，默认仓库地址则继续使用仓库名作为前缀。
const normalizedPagesBase = pagesBasePath?.replace(/^\/+|\/+$/g, '')
const base = normalizedPagesBase === undefined
  ? (isGitHubActions && repoName ? `/${repoName}/` : '/')
  : normalizedPagesBase ? `/${normalizedPagesBase}/` : '/'

export default defineConfig({
  lang: 'zh-CN',
  title: 'ourship Tools',
  description: '一个持续进化的 AI 工具库、工作流档案和个人技术写作站点。',
  base,
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    logo: '/mark.svg',
    siteTitle: 'ourship Tools',
    nav: [
      { text: '首页', link: '/' },
      { text: '工具栈', link: '/stack/' },
      { text: '工作流', link: '/workflows/' },
      { text: '博客', link: '/blog/' },
      { text: '指南', link: '/guide/' }
    ],
    sidebar: {
      '/guide/': [
        {
          text: '开始',
          items: [
            { text: '站点说明', link: '/guide/' },
            { text: '发布到 GitHub Pages', link: '/guide/publish' }
          ]
        }
      ],
      '/stack/': [
        {
          text: '工具栈',
          items: [
            { text: '总览', link: '/stack/' },
            { text: '模型与聊天', link: '/stack/llm-stack' },
            { text: '终端与编码', link: '/stack/dev-stack' },
            { text: '自动化与发布', link: '/stack/automation-stack' }
          ]
        }
      ],
      '/workflows/': [
        {
          text: '工作流',
          items: [
            { text: '总览', link: '/workflows/' },
            { text: '选题到发布', link: '/workflows/publish-pipeline' }
          ]
        }
      ],
      '/blog/': [
        {
          text: '文章',
          items: [
            { text: '博客首页', link: '/blog/' },
            { text: 'AI 编码台搭建', link: '/blog/ai-coding-desk' },
            { text: '一条内容工作流', link: '/blog/content-loop' },
            { text: 'Git Worktree 指南', link: '/blog/git-worktree-guide' },
            { text: '终端工作流速查表', link: '/blog/terminal-workflow-stack' },
            { text: 'Yazi 入门与我的配置', link: '/blog/yazi-setup' },
            { text: 'zoxide 使用指南', link: '/blog/zoxide-guide' },
            { text: 'Obsidian 免费同步方案', link: '/blog/obsidian-free-sync' }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/outhsics/ai-workflow-library' }
    ],
    footer: {
      message: 'Built with VitePress and shipped through GitHub Pages.',
      copyright: 'Copyright © 2026 ourship'
    },
    search: {
      provider: 'local'
    },
    outline: {
      level: [2, 3],
      label: '页面目录'
    },
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    lastUpdated: {
      text: '最近更新'
    }
  }
})
