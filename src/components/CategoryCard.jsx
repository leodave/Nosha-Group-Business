import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import useTranslation from '@/hooks/useTranslation';
import images from '@/data/images';
import s from '@/styles/Card.module.css';

export default function CategoryCard({ category, index, featured = false }) {
  const { t, pick } = useTranslation();

  return (
    <Link href={`/products/${category.slug}`} className={`${s.category} ${featured ? s.featured : ''}`}>
      <Image
        src={images[category.image]}
        alt={pick(category.name)}
        fill
        placeholder="blur"
        sizes={featured ? '(max-width: 860px) 100vw, 45vw' : '(max-width: 860px) 100vw, 28vw'}
        className={s.image}
      />
      <div className={s.shade} />
      <span className={s.index}>{String(index + 1).padStart(2, '0')}</span>
      <div className={s.body}>
        <h3 className={s.categoryTitle}>{pick(category.name)}</h3>
        <p className={s.categoryText}>{pick(category.short)}</p>
        <span className={s.more}>
          {t('common.explore')}
          <Icon name="arrowRight" size={16} />
        </span>
      </div>
    </Link>
  );
}
