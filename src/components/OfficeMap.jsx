import { useState } from 'react';
import Icon from '@/components/Icon';
import useTranslation from '@/hooks/useTranslation';
import { offices, mapEmbedUrl, mapDirectionsUrl } from '@/data/site';
import s from '@/styles/Contact.module.css';

export default function OfficeMap() {
  const { t } = useTranslation();
  const [active, setActive] = useState(offices[0].id);
  const office = offices.find((o) => o.id === active);

  return (
    <div className={s.map}>
      <div className={s.mapTabs} role="tablist">
        {offices.map((o) => (
          <button
            key={o.id}
            role="tab"
            aria-selected={active === o.id}
            className={`${s.mapTab} ${active === o.id ? s.mapTabActive : ''}`}
            onClick={() => setActive(o.id)}
          >
            <Icon name="mapPin" size={16} />
            {t(`common.${o.id}Office`)}
          </button>
        ))}
      </div>
      <div className={s.mapFrame}>
        <iframe
          key={office.id}
          title={t(`common.${office.id}Office`)}
          src={mapEmbedUrl(office.mapQuery)}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <a href={mapDirectionsUrl(office.mapQuery)} target="_blank" rel="noopener noreferrer" className={s.directions}>
        {office.address}
        <span>
          {t('common.getDirections')}
          <Icon name="arrowUpRight" size={16} />
        </span>
      </a>
    </div>
  );
}
