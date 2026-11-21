import Image from 'next/image';
import Link from 'next/link';
import Seo from '@/components/Seo';
import PageHeader from '@/components/PageHeader';
import Button from '@/components/Button';
import Reveal from '@/components/Reveal';
import CtaBanner from '@/components/CtaBanner';
import useTranslation from '@/hooks/useTranslation';
import categories from '@/data/categories';
import { getProductsByCategory } from '@/data/products';
import images from '@/data/images';
import section from '@/styles/Section.module.css';
import s from '@/styles/Products.module.css';

export default function Products() {
  const { t, pick } = useTranslation();

  return (
    <>
      <Seo title={t('meta.productsTitle')} description={t('meta.productsDesc')} />
      <PageHeader
        title={t('productsPage.title')}
        subtitle={t('productsPage.subtitle')}
        image="heroLounge"
        crumbs={[{ label: t('nav.products') }]}
      />

      <section className={section.section}>
        <div className={section.container}>
          <Reveal className={s.intro}>
            <p>{t('productsPage.intro')}</p>
            <Button href="/contact" variant="dark" icon="arrowRight">
              {t('common.inquire')}
            </Button>
          </Reveal>

          <div className={s.rows}>
            {categories.map((category, i) => {
              const count = getProductsByCategory(category.slug).length;
              return (
                <div key={category.slug} className={s.row}>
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
                      <span className={s.rowNumber}>{String(i + 1).padStart(2, '0')}</span>
                    </Link>
                  </Reveal>
                  <Reveal delay={120}>
                    <h2 className={s.rowTitle}>{pick(category.name)}</h2>
                    <p className={s.rowText}>{pick(category.short)}</p>
                    <div className={s.tags}>
                      {category.subs.map((sub) => (
                        <span key={sub.id} className={s.tag}>
                          {pick(sub)}
                        </span>
                      ))}
                    </div>
                    <div className={s.rowFooter}>
                      <Button href={`/products/${category.slug}`} icon="arrowRight">
                        {t('common.viewCategory')}
                      </Button>
                      <span className={s.rowCount}>
                        {count} {t('common.products')}
                      </span>
                    </div>
                  </Reveal>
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
