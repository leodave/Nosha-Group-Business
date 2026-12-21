import Image from 'next/image';
import Link from 'next/link';
import logoMark from '@/assets/images/logo-mark.png';
import logoMarkLight from '@/assets/images/logo-mark-light.png';
import s from '@/styles/Logo.module.css';

// Official Ninghua hexagon mark (cut from the company logo) beside a text wordmark.
// `light` swaps to the version whose black parts are white, for dark backgrounds.
export default function Logo({ light = false }) {
  return (
    <Link href="/" className={`${s.logo} ${light ? s.light : ''}`} aria-label="Ninghua Industrial Trading — Home">
      <Image src={light ? logoMarkLight : logoMark} alt="" className={s.mark} sizes="44px" priority />
      <span className={s.words}>
        <span className={s.name}>NINGHUA</span>
        <span className={s.sub}>Industrial Trading</span>
      </span>
    </Link>
  );
}
