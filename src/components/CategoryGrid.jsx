import CategoryCard from '@/components/CategoryCard';
import SectionHeading from '@/components/SectionHeading';
import Button from '@/components/Button';
import Reveal from '@/components/Reveal';
import useTranslation from '@/hooks/useTranslation';
import categories from '@/data/categories';
import section from '@/styles/Section.module.css';
import s from '@/styles/Card.module.css';

export default function CategoryGrid() {
  const { t } = useTranslation();

  return (
    <section className={section.section}>
      <div className={section.container}>
        <div className={section.headingRow}>
          <SectionHeading eyebrow={t('categories.eyebrow')} title={t('categories.title')} text={t('categories.text')} />
          <Reveal>
            <Button href="/products" variant="outline" icon="arrowRight">
              {t('common.allProducts')}
            </Button>
          </Reveal>
        </div>

        <div className={s.categoryGrid}>
          {categories.map((category, i) => (
            <Reveal key={category.slug} delay={i * 80} className={i === 0 ? s.featuredCell : ''}>
              <CategoryCard category={category} index={i} featured={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
