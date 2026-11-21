import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Icon from '@/components/Icon';
import useTranslation from '@/hooks/useTranslation';
import { languages } from '@/data/site';
import s from '@/styles/Navbar.module.css';

export default function LanguageSwitcher() {
  const { asPath } = useRouter();
  const { t, locale } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = languages.find((l) => l.code === locale) || languages[0];

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div className={s.lang} ref={ref}>
      <button
        className={s.langButton}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={t('nav.language')}
      >
        <Icon name="globe" size={18} />
        <span>{current.short}</span>
        <Icon name="chevronDown" size={14} className={`${s.chevron} ${open ? s.chevronOpen : ''}`} />
      </button>

      <ul className={`${s.langMenu} ${open ? s.langMenuOpen : ''}`} role="listbox">
        {languages.map((lang) => (
          <li key={lang.code} role="option" aria-selected={lang.code === locale}>
            <Link
              href={asPath}
              locale={lang.code}
              scroll={false}
              className={`${s.langOption} ${lang.code === locale ? s.langActive : ''}`}
              onClick={() => setOpen(false)}
            >
              <span>{lang.label}</span>
              {lang.code === locale && <Icon name="check" size={16} />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
