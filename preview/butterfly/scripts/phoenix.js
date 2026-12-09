'use strict';

const { stripHTML } = require('hexo-util');
const featuredTitles = [
  '对 muduo 网络库中的线程模型的思考与实践',
  'skynet 源码阅读笔记 —— 消息调度机制',
  '关于 C++ 智能指针的那些事'
];
const editorial = {
  [featuredTitles[0]]: { summary: '从线程标识与线程局部存储出发，分析 muduo 的线程模型，并尝试用 C++ 标准线程库重新实现。' },
  [featuredTitles[1]]: { summary: '沿着一条消息的旅程，理解二级消息队列、服务调度与 skynet 的多线程模型。', cover: '/img/skynet-message-queue/two-level-queue.svg' },
  [featuredTitles[2]]: { summary: '从所有权、引用计数到循环引用，梳理智能指针的实现，以及使用时容易忽视的细节。', cover: '/img/smart-pointers/shared-ptr-layout.svg' },
  'C++并发编程之内存模型': { summary: '理解可见性、指令重排与内存序：从硬件行为走向 C++ 并发程序的正确性。', cover: '/img/memory-model/multi-core-cache.svg' },
  '对 muduo 网络库中的进程监控方法的思考与实践': { summary: '从 HTTP 入口到运行时状态，探索 muduo 如何为服务提供可观察、可扩展的进程监控。', cover: '/img/muduo-inspect/http-inspector.svg' },
  '关于 C++ 的 lvalue、xvalue 和 prvalue': { cover: '/img/value-categories/expression-category-taxonomy.svg' }
};
const topics = [
  { name: 'muduo源码剖析', label: 'muduo', description: '网络库的设计与实践', series: true, startTitle: featuredTitles[0] },
  { name: 'skynet源码剖析', label: 'skynet', description: '消息、服务与调度', series: true, startTitle: featuredTitles[1] },
  { name: 'Libevent源码阅读笔记', label: 'Libevent', description: '事件驱动，从例子开始', series: true, startTitle: 'Libevent 源码阅读笔记(一)、从一个简单例子开始(上)' },
  { name: '算法笔记', label: '算法笔记', description: '拆解问题，理解方法', startTitle: 'Leetcode 337. 打家劫舍 III（树形 dp）' },
  { name: 'C++沉思录', label: 'C++ 沉思录', description: '语言机制与工程思考', startTitle: featuredTitles[2] },
  { name: '瑞士军刀', label: '工具笔记', description: '开发工具与方法', startTitle: 'googletest测试框架初探' },
  { name: '学而时嬉之', label: '学习与生活', description: '技术之外的思考', startTitle: '学习的奥义：刻意练习与相关方法' }
];

hexo.extend.filter.register('before_post_render', data => {
  data.mathjax = /\$\$|\$[^\n$]+\$/.test(data.content);
  return data;
});
hexo.extend.filter.register('after_post_render', data => {
  // Marked 15 decodes &amp; before forming IDs; retain this existing deep link.
  if (data.slug === '睡眠的奥秘-——-关于睡眠，你可能不知道的事') {
    data.content = data.content.replace('<h4 id="R90睡眠法-达芬奇睡眠法">', '<span id="R90睡眠法-amp-达芬奇睡眠法" aria-hidden="true"></span><h4 id="R90睡眠法-达芬奇睡眠法">');
  }
  return data;
});

// This theme has its own preview database; source Markdown is never rewritten.
hexo.extend.filter.register('before_generate', async () => {
  const categoryModel = hexo.model('Category');
  const typo = categoryModel.findOne({ name: 'skynet码剖析' });
  if (!typo) return;
  for (const post of typo.posts.toArray()) await post.setCategories(['skynet源码剖析']);
  await categoryModel.removeById(typo._id);
});

hexo.extend.generator.register('phoenix-tags', () => ({
  path: 'tags/index.html', layout: 'page', data: { title: '标签', type: 'tags', comments: false }
}));
hexo.extend.generator.register('phoenix-categories', () => ({
  path: 'categories/index.html', layout: 'category-index', data: { title: '分类', type: 'categories', aside: false, comments: false }
}));
const generateCategory = hexo.extend.generator.get('category');
hexo.extend.generator.register('category', async function (locals) {
  const routes = await generateCategory.call(this, locals);
  const algorithms = locals.categories.findOne({ name: '算法笔记' });
  if (!algorithms) return routes;

  const perPage = 25;
  const defaults = this.config.category_generator;
  const config = { ...this.config, category_generator: { ...defaults, per_page: perPage } };
  const pages = await generateCategory.call({ config }, { categories: [algorithms] });
  const result = routes.filter(route => route.data.category !== algorithms.name);
  for (const route of routes) {
    if (route.data.category !== algorithms.name || route.data.current <= pages.length) continue;
    // Point an old bookmark at the page containing its former first article.
    const offset = (route.data.current - 1) * defaults.per_page;
    const target = hexo.config.root + pages[Math.floor(offset / perPage)].path;
    result.push(categoryRedirect(route.path, target, algorithms.name));
  }
  return result.concat(pages);
});
function categoryRedirect(path, destination, label) {
  const target = encodeURI(destination);
  const canonical = new URL(target, hexo.config.url).href;
  const robots = hexo.config.butterfly_preview ? '<meta name="robots" content="noindex,nofollow">' : '';
  return {
    path,
    data: `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><title>分类已迁移</title><link rel="canonical" href="${canonical}">${robots}<meta http-equiv="refresh" content="0;url=${target}"></head><body><p>分类已迁移至 <a href="${target}">${label}</a>。</p></body></html>`
  };
}
hexo.extend.generator.register('phoenix-category-redirect', () =>
  categoryRedirect('categories/skynet码剖析/index.html', '/categories/skynet源码剖析/', 'skynet 源码剖析'));

hexo.extend.helper.register('ph_featured', function () {
  const posts = this.site.posts.toArray();
  return featuredTitles.map(title => posts.find(post => post.title === title)).filter(Boolean);
});
hexo.extend.helper.register('ph_summary', function (post) {
  if (editorial[post.title]?.summary) return editorial[post.title].summary;
  const text = stripHTML(post.excerpt || post.content || '').replace(/\s+/g, ' ').replace(/^(文前导读|问题描述|题目描述)\s*/, '').trim();
  return text.length > 145 ? text.slice(0, 145) + '…' : text;
});
hexo.extend.helper.register('ph_cover', post => editorial[post.title]?.cover || null);
hexo.extend.helper.register('ph_topics', function () {
  return topics.map(topic => {
    const category = this.site.categories.findOne({ name: topic.name });
    return category && { ...topic, path: category.path, count: category.length };
  }).filter(Boolean);
});
hexo.extend.helper.register('ph_series', function (post) {
  const names = post.categories.toArray().map(category => category.name);
  const topic = topics.find(topic => topic.series && names.includes(topic.name));
  if (!topic) return null;
  const category = this.site.categories.findOne({ name: topic.name });
  return { ...topic, path: category.path, posts: category.posts.sort('date', 1).toArray() };
});
hexo.extend.helper.register('ph_related', function (post) {
  const tags = new Set(post.tags.toArray().map(tag => tag.name));
  return this.site.posts.toArray().filter(candidate => candidate.path !== post.path)
    .map(candidate => ({ post: candidate, score: candidate.tags.toArray().filter(tag => tags.has(tag.name)).length }))
    .filter(item => item.score > 0).sort((a, b) => b.score - a.score).slice(0, 3).map(item => item.post);
});
