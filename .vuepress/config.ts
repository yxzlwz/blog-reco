import { defineUserConfig } from 'vuepress';
import recoTheme from 'vuepress-theme-reco';
import katex from 'markdown-it-katex';
import { viteBundler } from '@vuepress/bundler-vite';
import { googleAnalyticsPlugin } from '@vuepress/plugin-google-analytics';
// import { seoPlugin } from '@vuepress/plugin-seo';
import { sitemapPlugin } from '@vuepress/plugin-sitemap';

const hostname = 'https://blog.yxzl.dev';

export default defineUserConfig({
  bundler: viteBundler(),
  title: '异想之旅のBlog',
  shouldPrefetch: false,
  head: [
    ['link', { rel: 'stylesheet', href: '/css/katex.min.css' }],
    ['link', { rel: 'stylesheet', href: '/css/github-markdown.min.css' }],
    [
      'meta',
      {
        name: 'description',
        content: '异想之旅官网 异想之旅王子的技术分享博客',
      },
    ],
  ],
  lang: 'zh-CN',
  theme: recoTheme({
    author: '异想之旅王子',
    authorAvatar: '/head.png',
    repo: 'yxzlwz/blog',
    docsBranch: 'master',
    series: {
      //   '/docs/yxzl/projects/': [
      //     'services',
      //     'cloudreve',
      //     'lightmysql',
      //     'netdist',
      //   ],
    },
    navbar: [
      { text: 'Home', link: '/' },
      { text: 'About', link: '/docs/about/' },
      { text: 'Friend Link', link: '/docs/friendlink' },
      { text: 'Python Docs', link: 'https://python.yxzl.dev/' },
    ],
    commentConfig: {
      type: 'giscus',
      options: {
        repo: 'yxzlwz/blog',
        repoId: 'R_kgDOJq1RYg',
        category: 'Announcements',
        categoryId: 'DIC_kwDOJq1RYs4CW7t8',
      },
    },
    // algolia: {
    //   appId: '6T04KIYWWA',
    //   apiKey: 'bf499ff2ef33bee13e00afc00af7dd93',
    //   indexName: 'blog-crawler',
    // },
  }),
  plugins: [
    // docsearchPlugin({
    //   appId: '6T04KIYWWA',
    //   apiKey: 'bf499ff2ef33bee13e00afc00af7dd93',
    //   indexName: 'blog-crawler',
    // }),
    googleAnalyticsPlugin({
      id: 'G-YNWN3VVCTL',
    }),
    // seoPlugin({
    //   hostname: hostname,
    //   author: {
    //     name: '异想之旅',
    //     email: 'mail@yixiangzhilv.com',
    //   },
    // }),
    sitemapPlugin({
      hostname: hostname,
      changefreq: 'weekly',
    }),
  ],
  extendsMarkdown: md => {
    md.set({ html: true });
    md.use(katex);
  },
});
