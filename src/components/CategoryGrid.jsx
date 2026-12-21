import CategoryCard from '@/components/CategoryCard';
import SubcategoryCard from '@/components/SubcategoryCard';
import SectionHeading from '@/components/SectionHeading';
import Button from '@/components/Button';
import Reveal from '@/components/Reveal';
import useTranslation from '@/hooks/useTranslation';
import categories, { subcategories } from '@/data/categories';
import section from '@/styles/Section.module.css';
import s from '@/styles/Card.module.css';

// Homepage showcase: the three main groups, then every subcategory as its own image card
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
            <Reveal key={category.slug} delay={i * 80}>
              <CategoryCard category={category} index={i} />
            </Reveal>
          ))}
        </div>

        <div className={`${section.headingRow} ${section.subHeadingRow}`}>
          <SectionHeading eyebrow={t('categories.subEyebrow')} title={t('categories.subTitle')} />
        </div>

        <div className={s.subGrid}>
          {subcategories.map((sub, i) => (
            <Reveal key={sub.id} delay={(i % 4) * 80}>
              <SubcategoryCard sub={sub} category={sub.category} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
