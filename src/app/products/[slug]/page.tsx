import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getProducts, getProductBySlug } from '@/lib/content';
import { ProductsShell } from '@/components/products-shell';
import { ProductsExplorer } from '@/components/products-explorer';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: '产品未找到' };
  return {
    title: product.title,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const products = getProducts().sort(
    (a, b) =>
      (a.order ?? Infinity) - (b.order ?? Infinity) ||
      new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <ProductsShell>
      <ProductsExplorer products={products} initialSlug={slug} />
    </ProductsShell>
  );
}
