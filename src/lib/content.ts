import { posts as allPosts, projects as allProjects, products as allProducts } from '../../.velite'
import type { Post, Project, Product } from '../../.velite'

export function getPosts(): Post[] {
  return allPosts.filter((post) => !post.draft)
}

export function getPostBySlug(slug: string): Post | undefined {
  return allPosts.find((post) => post.slug === slug && !post.draft)
}

export function getProjects(): Project[] {
  return allProjects.filter((project) => !project.draft)
}

export function getProjectBySlug(slug: string): Project | undefined {
  return allProjects.find((project) => project.slug === slug && !project.draft)
}

export function getProducts(): Product[] {
  return allProducts.filter((product) => !product.draft)
}

export function getProductBySlug(slug: string): Product | undefined {
  return allProducts.find((product) => product.slug === slug && !product.draft)
}

export type { Post, Project, Product }
