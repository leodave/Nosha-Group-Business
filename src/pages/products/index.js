import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Seo from '@/components/Seo';
import PageHeader from '@/components/PageHeader';
import Button from '@/components/Button';
import Reveal from '@/components/Reveal';
import SubcategoryCard from '@/components/SubcategoryCard';
import CtaBanner from '@/components/CtaBanner';
import useTranslation from '@/hooks/useTranslation';
import categories, { subcategories } from '@/data/categories';
import { getProductsByCategory } from '@/data/products';
import images from '@/data/images';
import section from '@/styles/Section.module.css';
import card from '@/styles/Card.module.css';
import s from '@/styles/Products.module.css';

export default function Products() {
  const { t, pick } = useTranslation();
  const router = useRouter();

  // Catalog filter tabs: All + the three main groups, kept in the URL (?group=…)
  const group = categories.some((c) => c.slug === router.query.group) ? router.query.group : 'all';
  const visible = group === 'all' ? categories : categories.filter((c) => c.slug === group);
  const setGroup = (slug) =>
    router.replace({ pathname: '/products', query: slug === 'all' ? {} : { group: slug } }, undefined, {
      shallow: true,
      scroll: false,
    });

  return (
    <>
      <Seo title={t('meta.productsTitle')} description={t('meta.productsDesc')} />
      <PageHeader
        title={t('productsPage.title')}
        subtitle={t('productsPage.subtitle')}
        image="pageProducts"
        crumbs={[{ label: t('nav.products') }]}
      />

      <section className={section.section}>
        <div className={section.container}>
          <Reveal className={s.intro}>
            <p>{t('productsPage.intro')}</p>
            <Button href="/contact" icon="arrowRight">
              {t('common.requestQuote')}
            </Button>
          </Reveal>

          <div className={s.toolbar}>
            <div className={s.filters} role="tablist">
              {[{ slug: 'all' }, ...categories].map((category) => (
                <button
                  key={category.slug}
                  role="tab"
                  aria-selected={group === category.slug}
                  className={`${s.filter} ${group === category.slug ? s.filterActive : ''}`}
                  onClick={() => setGroup(category.slug)}
                >
                  {category.slug === 'all' ? t('categoryPage.filterAll') : pick(category.name)}
                  <span className={s.count}>{category.slug === 'all' ? subcategories.length : category.subs.length}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={s.rows} key={group}>
            {visible.map((category) => {
              const index = categories.indexOf(category);
              const count = getProductsByCategory(category.slug).length;
              return (
                <div key={category.slug} className={s.group}>
                  <div className={s.row}>
                    <Reveal>
                      <Link href={`/products/${category.slug}`} className={s.rowMedia}>
                        <Image
                          src={images[category.image]}
                          alt={pick(category.name)}
                          fill
                          placeholder="blur"
                          sizes="(max-width: 960px) 100vw, 55vw"
                          className={s.rowImage}
                        />
                        <span className={s.rowNumber}>{String(index + 1).padStart(2, '0')}</span>
                      </Link>
                    </Reveal>
                    <Reveal delay={120}>
                      <h2 className={s.rowTitle}>{pick(category.name)}</h2>
                      <p className={s.rowText}>{pick(category.short)}</p>
                      <div className={s.rowFooter}>
                        <Button href={`/products/${category.slug}`} variant="dark" icon="arrowRight">
                          {t('common.viewCategory')}
                        </Button>
                        <span className={s.rowCount}>
                          {category.subs.length} {t('common.subcategories')} · {count} {t('common.products')}
                        </span>
                      </div>
                    </Reveal>
                  </div>

                  <div className={card.subGrid}>
                    {category.subs.map((sub, i) => (
                      <Reveal key={sub.id} delay={(i % 4) * 80}>
                        <SubcategoryCard sub={sub} category={category} />
                      </Reveal>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
