import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Logo from '@/components/Logo';
import Icon from '@/components/Icon';
import Button from '@/components/Button';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import useTranslation from '@/hooks/useTranslation';
import s from '@/styles/Navbar.module.css';

const links = [
  { href: '/', key: 'nav.home' },
  { href: '/about', key: 'nav.about' },
  { href: '/products', key: 'nav.products' },
  { href: '/services', key: 'nav.services' },
  { href: '/contact', key: 'nav.contact' },
];

export default function Navbar() {
  const { t } = useTranslation();
  const { pathname, asPath } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on navigation
  useEffect(() => setOpen(false), [asPath]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  const solid = scrolled || open;

  return (
    <header className={`${s.header} ${solid ? s.solid : ''}`}>
      <div className={s.inner}>
        <Logo light={!solid} />

        <nav className={s.nav} aria-label="Main">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={`${s.link} ${isActive(link.href) ? s.active : ''}`}>
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className={s.actions}>
          <LanguageSwitcher />
          <Button href="/contact" size="small" className={s.cta}>
            {t('nav.cta')}
          </Button>
          <button
            className={s.burger}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? t('nav.close') : t('nav.menu')}
          >
            <Icon name={open ? 'close' : 'menu'} size={26} />
          </button>
        </div>
      </div>

      <div className={`${s.drawer} ${open ? s.drawerOpen : ''}`} aria-hidden={!open}>
        <nav className={s.drawerNav} aria-label="Mobile">
          {links.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${s.drawerLink} ${isActive(link.href) ? s.active : ''}`}
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' }}
              tabIndex={open ? 0 : -1}
            >
              {t(link.key)}
              <Icon name="arrowRight" size={20} />
            </Link>
          ))}
        </nav>
        <div className={s.drawerFooter}>
          <Button href="/contact" full tabIndex={open ? 0 : -1}>
            {t('nav.cta')}
          </Button>
        </div>
      </div>
    </header>
  );
}
