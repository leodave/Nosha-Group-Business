import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import useTranslation from '@/hooks/useTranslation';
import images from '@/data/images';
import { offices, whatsappLink } from '@/data/site';
import s from '@/styles/Card.module.css';
import btn from '@/styles/Button.module.css';

export default function ProductCard({ product, subLabel }) {
  const { t, pick } = useTranslation();
  const name = pick(product.name);
  const waText = t('contact.waProduct').replace('{product}', name);

  return (
    <article className={s.product}>
      <div className={s.productMedia}>
        <Image
          src={images[product.image]}
          alt={name}
          fill
          placeholder="blur"
          sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw"
          className={s.image}
        />
        {subLabel && <span className={s.badge}>{subLabel}</span>}
      </div>
      <div className={s.productBody}>
        <h3 className={s.productTitle}>{name}</h3>
        <p className={s.productText}>{pick(product.desc)}</p>
        <div className={s.productActions}>
          <Link
            href={{ pathname: '/contact', query: { category: product.sub, product: product.id } }}
            className={`${btn.button} ${btn.primary} ${btn.small}`}
          >
            <span>{t('common.requestQuote')}</span>
          </Link>
          <a
            href={whatsappLink(offices[0].whatsapp, waText)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn.button} ${btn.whatsapp} ${btn.small}`}
          >
            <Icon name="whatsapp" />
            <span>{t('common.whatsapp')}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
