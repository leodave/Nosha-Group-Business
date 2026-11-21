import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/Icon';
import useTranslation from '@/hooks/useTranslation';
import { offices, whatsappLink } from '@/data/site';
import s from '@/styles/WhatsAppFloat.module.css';

export default function WhatsAppFloat() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <div className={s.wrap} ref={ref}>
      <div className={`${s.panel} ${open ? s.panelOpen : ''}`} aria-hidden={!open}>
        <div className={s.panelHead}>
          <strong>{t('whatsappFloat.title')}</strong>
          <p>{t('whatsappFloat.text')}</p>
        </div>
        {offices.map((office) => (
          <a
            key={office.id}
            href={whatsappLink(office.whatsapp, t('contact.waGreeting'))}
            target="_blank"
            rel="noopener noreferrer"
            className={s.option}
            tabIndex={open ? 0 : -1}
          >
            <span className={s.optionIcon}>
              <Icon name="whatsapp" size={20} />
            </span>
            <span>
              <strong>{t(`common.${office.id}Office`)}</strong>
              <small>{office.phone}</small>
            </span>
            <Icon name="arrowUpRight" size={16} className={s.optionArrow} />
          </a>
        ))}
      </div>

      <button
        className={s.button}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={t('whatsappFloat.label')}
      >
        <Icon name={open ? 'close' : 'whatsapp'} size={28} strokeWidth={2} />
      </button>
    </div>
  );
}
