import Image from 'next/image';
import Link from 'next/link';
import useTranslation from '@/hooks/useTranslation';
import images from '@/data/images';
import s from '@/styles/PageHeader.module.css';

// crumbs: [{ label, href? }] — Home is added automatically
export default function PageHeader({ title, subtitle, image, crumbs = [] }) {
  const { t } = useTranslation();
  const trail = [{ label: t('common.home'), href: '/' }, ...crumbs];

  return (
    <section className={s.header}>
      <Image src={images[image]} alt="" fill priority placeholder="blur" sizes="100vw" className={s.bg} />
      <div className={s.overlay} />
      <div className={s.content}>
        <nav aria-label="Breadcrumb" className={s.breadcrumb}>
          {trail.map((crumb, i) => (
            <span key={crumb.label} className={s.crumb}>
              {crumb.href && i < trail.length - 1 ? <Link href={crumb.href}>{crumb.label}</Link> : <span>{crumb.label}</span>}
            </span>
          ))}
        </nav>
        <h1 className={s.title}>{title}</h1>
        {subtitle && <p className={s.subtitle}>{subtitle}</p>}
      </div>
    </section>
  );
}
