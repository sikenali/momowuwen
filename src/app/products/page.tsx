import { getProducts } from '@/lib/content';
import { ProductsShell } from '@/components/products-shell';
import { ProductsExplorer } from '@/components/products-explorer';

export const metadata = {
  description: '墨墨梧文 · 品藏阁，查看全部产品与下载入口',
};

export default function ProductsPage() {
  const products = getProducts().sort(
    (a, b) =>
      (a.order ?? Infinity) - (b.order ?? Infinity) ||
      new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <ProductsShell>
      <ProductsExplorer products={products} initialSlug={products[0]?.slug} />
    </ProductsShell>
  );
}
