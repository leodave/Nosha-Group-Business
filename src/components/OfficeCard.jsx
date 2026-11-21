import Icon from '@/components/Icon';
import useTranslation from '@/hooks/useTranslation';
import { whatsappLink, mapDirectionsUrl } from '@/data/site';
import s from '@/styles/Contact.module.css';

export default function OfficeCard({ office }) {
  const { t } = useTranslation();

  return (
    <div className={s.office}>
      <div className={s.officeHead}>
        <span className={s.flag}>{office.id === 'ethiopia' ? 'ET' : 'CN'}</span>
        <h3>{t(`common.${office.id}Office`)}</h3>
      </div>
      <a href={mapDirectionsUrl(office.mapQuery)} target="_blank" rel="noopener noreferrer" className={s.officeLine}>
        <Icon name="mapPin" size={18} />
        {office.address}
      </a>
      <a href={`tel:${office.phone.replace(/\s/g, '')}`} className={s.officeLine}>
        <Icon name="phone" size={18} />
        {office.phone}
      </a>
      <div className={s.officeActions}>
        <a
          href={whatsappLink(office.whatsapp, t('contact.waGreeting'))}
          target="_blank"
          rel="noopener noreferrer"
          className={`${s.chip} ${s.chipWhatsapp}`}
        >
          <Icon name="whatsapp" size={16} />
          {t('common.whatsapp')}
        </a>
        <a href={`tel:${office.phone.replace(/\s/g, '')}`} className={s.chip}>
          <Icon name="phone" size={16} />
          {t('common.call')}
        </a>
      </div>
    </div>
  );
}
