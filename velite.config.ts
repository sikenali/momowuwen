import { defineCollection, defineConfig, s } from 'velite';
import rehypeImageGrid from './src/lib/rehype-image-grid';
import rehypeSectionDivider from './src/lib/rehype-section-divider';

const posts = defineCollection({
  name: 'Post',
  pattern: 'posts/**/*.md',
  schema: s.object({
    title: s.string().max(200),
    date: s.isodate(),
    description: s.string().max(500),
    tags: s.array(s.string()).default([]),
    category: s.string().default('随笔'),
    cover: s.string().optional(),
    draft: s.boolean().default(false),
    publishAt: s.string().optional(),
    slug: s.slug(),
    content: s.markdown(),
    metadata: s.metadata(),
    excerpt: s.excerpt(),
    toc: s.toc(),
  }),
});

const downloadPlatform = s.object({
  platform: s.string().max(50),
  icon: s.string().default(''),
  version: s.string().default(''),
  requirement: s.string().default(''),
  buttonText: s.string().default(''),
  buttonIcon: s.string().default(''),
  url: s.string().url().optional(),
  comingSoon: s.boolean().default(false),
  secondaryLabel: s.string().optional(),
  secondaryUrl: s.string().url().optional(),
});

const products = defineCollection({
  name: 'Product',
  pattern: 'products/**/*.md',
  schema: s.object({
    title: s.string().max(200),
    date: s.isodate(),
    slug: s.slug(),
    tagline: s.string().default(''),
    version: s.string().default(''),
    description: s.string().max(500),
    cover: s.string().optional(),
    downloads: s.array(downloadPlatform).default([]),
    draft: s.boolean().default(false),
    repo: s.string().default(''),
    order: s.number().optional(),
    content: s.markdown(),
    metadata: s.metadata(),
    excerpt: s.excerpt(),
    toc: s.toc(),
  }),
});

const projects = defineCollection({
  name: 'Project',
  pattern: 'projects/**/*.md',
  schema: s.object({
    title: s.string().max(200),
    date: s.isodate(),
    description: s.string().max(500),
    tags: s.array(s.string()).default([]),
    category: s.string().default('项目'),
    series: s.string().default(''),
    cover: s.string().optional(),
    link: s.string().url().optional(),
    site: s.string().url().optional(),
    order: s.number().optional(),
    comingSoon: s.boolean().default(false),
    draft: s.boolean().default(false),
    slug: s.slug(),
    content: s.markdown(),
    metadata: s.metadata(),
    excerpt: s.excerpt(),
    toc: s.toc(),
  }),
});

export default defineConfig({
  collections: { posts, projects, products },
  root: 'content',
  markdown: {
    rehypePlugins: [rehypeImageGrid, rehypeSectionDivider],
  },
});