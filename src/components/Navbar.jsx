import { Fragment, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Logo from '@/components/Logo';
import Icon from '@/components/Icon';
import Button from '@/components/Button';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import useTranslation from '@/hooks/useTranslation';
import categories from '@/data/categories';
import images from '@/data/images';
import s from '@/styles/Navbar.module.css';

const links = [
  { href: '/', key: 'nav.home' },
  { href: '/about', key: 'nav.about' },
  { href: '/products', key: 'nav.products', mega: true },
  { href: '/services', key: 'nav.services' },
  { href: '/contact', key: 'nav.contact' },
];

const subHref = (category, sub) => ({ pathname: `/products/${category.slug}`, query: { sub: sub.id }, hash: 'catalog' });

// Products mega-menu: the three main groups with their subcategories, each with a thumbnail
function MegaMenu({ open, onClose }) {
  const { t, pick } = useTranslation();

  return (
    <div id="mega-menu" className={`${s.mega} ${open ? s.megaOpen : ''}`}>
      <div className={s.megaGrid}>
        {categories.map((category, i) => (
          <div key={category.slug} className={s.megaCol}>
            <Link href={`/products/${category.slug}`} className={s.megaGroup} onClick={onClose} tabIndex={open ? 0 : -1}>
              <span className={s.megaCover}>
                <Image src={images[category.image]} alt="" fill placeholder="blur" sizes="320px" className={s.megaImage} />
                <span className={s.megaIndex}>{String(i + 1).padStart(2, '0')}</span>
              </span>
              <span className={s.megaTitle}>{pick(category.name)}</span>
            </Link>
            <ul className={s.megaSubs}>
              {category.subs.map((sub) => (
                <li key={sub.id}>
                  <Link href={subHref(category, sub)} className={s.megaSub} onClick={onClose} tabIndex={open ? 0 : -1}>
                    <span className={s.megaThumb}>
                      <Image src={images[sub.image]} alt="" fill placeholder="blur" sizes="48px" className={s.megaImage} />
                    </span>
                    {pick(sub.name)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className={s.megaFooter}>
        <Link href="/products" onClick={onClose} tabIndex={open ? 0 : -1}>
          {t('common.allProducts')}
          <Icon name="arrowRight" size={16} />
        </Link>
        <Link href="/contact" onClick={onClose} tabIndex={open ? 0 : -1}>
          {t('common.requestQuote')}
          <Icon name="arrowRight" size={16} />
        </Link>
      </div>
    </div>
  );
}

export default function Navbar() {
  const { t, pick } = useTranslation();
  const { pathname, asPath } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const dropdownRef = useRef(null);
  const caretRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu and the mega-menu on navigation
  useEffect(() => {
    setOpen(false);
    setMegaOpen(false);
  }, [asPath]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!megaOpen) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      // Move focus back to the toggle so keyboard users aren't dropped onto <body>
      if (dropdownRef.current?.contains(document.activeElement)) caretRef.current?.focus();
      setMegaOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [megaOpen]);

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  const solid = scrolled || open || megaOpen;

  // Keep the mega-menu open while focus moves between its links
  const onMegaBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setMegaOpen(false);
  };

  return (
    <header className={`${s.header} ${solid ? s.solid : ''}`}>
      <div className={s.inner}>
        <Logo light={!solid} />

        <nav className={s.nav} aria-label="Main">
          {links.map((link) =>
            link.mega ? (
              <div
                key={link.href}
                ref={dropdownRef}
                className={s.dropdown}
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
                onBlur={onMegaBlur}
              >
                <Link href={link.href} className={`${s.link} ${isActive(link.href) ? s.active : ''}`}>
                  {t(link.key)}
                </Link>
                <button
                  ref={caretRef}
                  className={s.caret}
                  onClick={() => setMegaOpen((v) => !v)}
                  aria-expanded={megaOpen}
                  aria-controls="mega-menu"
                  aria-label={t('nav.productsMenu')}
                >
                  <Icon name="chevronDown" size={16} className={megaOpen ? s.chevronOpen : s.chevron} />
                </button>
                <MegaMenu open={megaOpen} onClose={() => setMegaOpen(false)} />
              </div>
            ) : (
              <Link key={link.href} href={link.href} className={`${s.link} ${isActive(link.href) ? s.active : ''}`}>
                {t(link.key)}
              </Link>
            )
          )}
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
            <Fragment key={link.href}>
              <Link
                href={link.href}
                className={`${s.drawerLink} ${isActive(link.href) ? s.active : ''}`}
                style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' }}
                tabIndex={open ? 0 : -1}
              >
                {t(link.key)}
                <Icon name="arrowRight" size={20} />
              </Link>
              {link.mega && (
                <div className={s.drawerGroups}>
                  {categories.map((category) => (
                    <div key={category.slug} className={s.drawerGroup}>
                      <Link href={`/products/${category.slug}`} className={s.drawerGroupTitle} tabIndex={open ? 0 : -1}>
                        {pick(category.name)}
                      </Link>
                      {category.subs.map((sub) => (
                        <Link key={sub.id} href={subHref(category, sub)} className={s.drawerSub} tabIndex={open ? 0 : -1}>
                          {pick(sub.name)}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </Fragment>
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
