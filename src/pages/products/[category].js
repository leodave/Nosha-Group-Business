import Link from 'next/link';
import Seo from '@/components/Seo';
import PageHeader from '@/components/PageHeader';
import ProductGallery from '@/components/ProductGallery';
import CtaBanner from '@/components/CtaBanner';
import Icon from '@/components/Icon';
import useTranslation from '@/hooks/useTranslation';
import categories, { getCategory } from '@/data/categories';
import { getProductsByCategory } from '@/data/products';
import section from '@/styles/Section.module.css';
import s from '@/styles/Products.module.css';

export default function CategoryPage({ slug }) {
  const { t, pick } = useTranslation();
  const category = getCategory(slug);
  const products = getProductsByCategory(slug);
  const others = categories.filter((c) => c.slug !== slug);

  return (
    <>
      <Seo title={pick(category.name)} description={pick(category.short)} />
      <PageHeader
        title={pick(category.name)}
        subtitle={pick(category.short)}
        image={category.image}
        crumbs={[{ label: t('nav.products'), href: '/products' }, { label: pick(category.name) }]}
      />

      <section className={section.section}>
        <div className={section.container}>
          <ProductGallery key={slug} category={category} products={products} />
        </div>
      </section>

      <CtaBanner title={t('categoryPage.ctaTitle')} text={t('categoryPage.ctaText')} />

      <section className={`${section.section} ${section.beige}`}>
        <div className={section.container}>
          <div className={section.headingRow}>
            <h2 className={section.title}>{t('categoryPage.otherCategories')}</h2>
          </div>
          <div className={s.others}>
            {others.map((other) => (
              <Link key={other.slug} href={`/products/${other.slug}`} className={s.other}>
                {pick(other.name)}
                <Icon name="arrowRight" size={18} />
              </Link>
            ))}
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
