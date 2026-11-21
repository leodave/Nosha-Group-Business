import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import useTranslation from '@/hooks/useTranslation';
import s from '@/styles/Products.module.css';
import card from '@/styles/Card.module.css';

export default function ProductGallery({ category, products }) {
  const { t, pick } = useTranslation();
  const [filter, setFilter] = useState('all');

  // Only show filter chips for subcategories that have products
  const subs = category.subs.filter((sub) => products.some((p) => p.sub === sub.id));
  const visible = filter === 'all' ? products : products.filter((p) => p.sub === filter);
  const subLabel = (id) => pick(category.subs.find((sub) => sub.id === id));

  return (
    <>
      <div className={s.toolbar}>
        <div className={s.filters} role="tablist">
          {[{ id: 'all' }, ...subs].map((sub) => {
            const count = sub.id === 'all' ? products.length : products.filter((p) => p.sub === sub.id).length;
            return (
              <button
                key={sub.id}
                role="tab"
                aria-selected={filter === sub.id}
                className={`${s.filter} ${filter === sub.id ? s.filterActive : ''}`}
                onClick={() => setFilter(sub.id)}
              >
                {sub.id === 'all' ? t('categoryPage.filterAll') : pick(sub)}
                <span className={s.count}>{count}</span>
              </button>
            );
          })}
        </div>
        <p className={s.showing}>
          {t('categoryPage.showing')} {visible.length} {t('common.products')}
        </p>
      </div>

      <div className={card.productGrid} key={filter}>
        {visible.map((product, i) => (
          <Reveal key={product.id} delay={(i % 3) * 80}>
            <ProductCard product={product} subLabel={subLabel(product.sub)} />
          </Reveal>
        ))}
      </div>
    </>
  );
}
