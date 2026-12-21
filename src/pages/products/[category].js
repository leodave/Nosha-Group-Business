import Seo from '@/components/Seo';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import SubcategoryCard from '@/components/SubcategoryCard';
import CategoryCard from '@/components/CategoryCard';
import ProductGallery from '@/components/ProductGallery';
import CtaBanner from '@/components/CtaBanner';
import Reveal from '@/components/Reveal';
import useTranslation from '@/hooks/useTranslation';
import categories, { getCategory } from '@/data/categories';
import { getProductsByCategory } from '@/data/products';
import section from '@/styles/Section.module.css';
import card from '@/styles/Card.module.css';
import s from '@/styles/Products.module.css';

export default function CategoryPage({ slug }) {
  const { t, pick } = useTranslation();
  const category = getCategory(slug);
  const products = getProductsByCategory(slug);

  return (
    <>
      <Seo title={pick(category.name)} description={pick(category.short)} />
      <PageHeader
        title={pick(category.name)}
        subtitle={pick(category.short)}
        image={category.image}
        crumbs={[{ label: t('nav.products'), href: '/products' }, { label: pick(category.name) }]}
      />

      <section className={`${section.section} ${section.beige}`}>
        <div className={section.container}>
          <SectionHeading eyebrow={pick(category.name)} title={t('categoryPage.subsTitle')} />
          <div className={card.subGrid}>
            {category.subs.map((sub, i) => (
              <Reveal key={sub.id} delay={(i % 4) * 80}>
                <SubcategoryCard sub={sub} category={category} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={section.section} id="catalog">
        <div className={section.container}>
          <SectionHeading eyebrow={t('nav.products')} title={t('categoryPage.productsTitle')} />
          <ProductGallery category={category} products={products} />
        </div>
      </section>

      <CtaBanner title={t('categoryPage.ctaTitle')} text={t('categoryPage.ctaText')} />

      <section className={`${section.section} ${section.beige}`}>
        <div className={section.container}>
          <div className={section.headingRow}>
            <h2 className={section.title}>{t('categoryPage.otherCategories')}</h2>
          </div>
          <div className={s.others}>
            {categories.map(
              (other, i) =>
                other.slug !== slug && (
                  <Reveal key={other.slug}>
                    <CategoryCard category={other} index={i} />
                  </Reveal>
                )
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export function getStaticPaths({ locales }) {
  const paths = categories.flatMap((category) =>
    locales.map((locale) => ({ params: { category: category.slug }, locale }))
  );
  return { paths, fallback: false };
}

export function getStaticProps({ params }) {
  return { props: { slug: params.category } };
}
