import { useRouter } from 'next/router';
import ProductCard from '@/components/ProductCard';
import Button from '@/components/Button';
import Reveal from '@/components/Reveal';
import useTranslation from '@/hooks/useTranslation';
import s from '@/styles/Products.module.css';
import card from '@/styles/Card.module.css';

// The active filter tab lives in the URL (?sub=steel) so the navbar and subcategory cards can link to it
export default function ProductGallery({ category, products }) {
  const { t, pick } = useTranslation();
  const router = useRouter();

  // Only show filter tabs for subcategories that have products
  const subs = category.subs.filter((sub) => products.some((p) => p.sub === sub.id));
  const filter = subs.some((sub) => sub.id === router.query.sub) ? router.query.sub : 'all';
  const visible = filter === 'all' ? products : products.filter((p) => p.sub === filter);
  const subLabel = (id) => pick(category.subs.find((sub) => sub.id === id).name);

  const setFilter = (id) => {
    const query = { category: category.slug, ...(id === 'all' ? {} : { sub: id }) };
    router.replace({ pathname: router.pathname, query }, undefined, { shallow: true, scroll: false });
  };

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
                {sub.id === 'all' ? t('categoryPage.filterAll') : pick(sub.name)}
                <span className={s.count}>{count}</span>
              </button>
            );
          })}
        </div>
        <div className={s.toolbarEnd}>
          <p className={s.showing}>
            {t('categoryPage.showing')} {visible.length} {t('common.products')}
          </p>
          {filter !== 'all' && (
            <Button href={{ pathname: '/contact', query: { category: filter } }} size="small">
              {t('common.requestQuote')}: {subLabel(filter)}
            </Button>
          )}
        </div>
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
