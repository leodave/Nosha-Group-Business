import Link from 'next/link';
import s from '@/styles/Logo.module.css';

// Temporary wordmark — swap this component's contents for the official logo when provided.
export default function Logo({ light = false }) {
  return (
    <Link href="/" className={`${s.logo} ${light ? s.light : ''}`} aria-label="Nosha Home and Furnishing — Home">
      <span className={s.mark} aria-hidden="true">
        N
      </span>
      <span className={s.words}>
        <span className={s.name}>NOSHA</span>
        <span className={s.sub}>Home &amp; Furnishing</span>
      </span>
    </Link>
  );
}
