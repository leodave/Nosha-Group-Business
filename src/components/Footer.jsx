import Link from 'next/link';
import Logo from '@/components/Logo';
import Icon from '@/components/Icon';
import SocialLinks from '@/components/SocialLinks';
import useTranslation from '@/hooks/useTranslation';
import categories from '@/data/categories';
import { offices, site } from '@/data/site';
import s from '@/styles/Footer.module.css';

export default function Footer() {
  const { t, pick } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className={s.footer}>
      <div className={s.top}>
        <div className={s.brand}>
          <Logo light />
          <p className={s.about}>{t('footer.about')}</p>
          <p className={s.followTitle}>{t('footer.follow')}</p>
          <SocialLinks />
        </div>

        <div className={s.col}>
          <h3 className={s.colTitle}>{t('footer.productsTitle')}</h3>
          <ul className={s.links}>
            {categories.map((cat) => (
              <li key={cat.slug}>
                <Link href={`/products/${cat.slug}`}>{pick(cat.name)}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={s.col}>
          <h3 className={s.colTitle}>{t('footer.companyTitle')}</h3>
          <ul className={s.links}>
            <li>
              <Link href="/about">{t('nav.about')}</Link>
            </li>
            <li>
              <Link href="/services">{t('nav.services')}</Link>
            </li>
            <li>
              <Link href="/products">{t('nav.products')}</Link>
            </li>
            <li>
              <Link href="/contact">{t('nav.contact')}</Link>
            </li>
          </ul>
        </div>

        <div className={s.col}>
          <h3 className={s.colTitle}>{t('footer.contactTitle')}</h3>
          <ul className={s.offices}>
            {offices.map((office) => (
              <li key={office.id}>
                <strong>{t(`common.${office.id}Office`)}</strong>
                <span className={s.line}>
                  <Icon name="mapPin" size={16} />
                  {office.address}
                </span>
                <a href={`tel:${office.phone.replace(/\s/g, '')}`} className={s.line}>
                  <Icon name="phone" size={16} />
                  {office.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={s.bottom}>
        <p>
          © {year} {site.name}. {t('footer.rights')}
        </p>
        <p>{t('footer.sister')}</p>
      </div>
    </footer>
  );
}
