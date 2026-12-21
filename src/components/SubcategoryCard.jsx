import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import useTranslation from '@/hooks/useTranslation';
import images from '@/data/images';
import { getProductsByCategory } from '@/data/products';
import s from '@/styles/Card.module.css';
import btn from '@/styles/Button.module.css';

// Image card for one subcategory, with links to its products and a quote request.
// "View products" opens the group page with this subcategory's filter tab selected (?sub=…).
export default function SubcategoryCard({ sub, category }) {
  const { t, pick } = useTranslation();
  const name = pick(sub.name);
  const count = getProductsByCategory(category.slug).filter((p) => p.sub === sub.id).length;
  const viewHref = { pathname: `/products/${category.slug}`, query: { sub: sub.id }, hash: 'catalog' };

  return (
    <article className={s.sub}>
      <Link href={viewHref} className={s.subMedia} shallow>
        <Image
          src={images[sub.image]}
          alt={name}
          fill
          placeholder="blur"
          sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw"
          className={s.image}
        />
        <span className={s.badge}>{pick(category.name)}</span>
      </Link>
      <div className={s.subBody}>
        <h3 className={s.subTitle}>{name}</h3>
        <p className={s.subText}>{pick(sub.short)}</p>
        <div className={s.subFooter}>
          <Link href={viewHref} className={s.subLink} shallow>
            {t('common.viewProducts')} ({count})
            <Icon name="arrowRight" size={16} />
          </Link>
          <Link
            href={{ pathname: '/contact', query: { category: sub.id } }}
            className={`${btn.button} ${btn.primary} ${btn.small}`}
          >
            <span>{t('common.requestQuote')}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
