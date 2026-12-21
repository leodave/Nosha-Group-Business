import Link from 'next/link';
import s from '@/styles/Logo.module.css';

// Vector redraw of the Ninghua hexagon mark. The gold half stays gold; the dark half uses
// currentColor so it reads on both the transparent (white) and solid (black) header.
// Swap for the official vector logo file when it is provided.
function Mark() {
  return (
    <svg className={s.mark} viewBox="0 0 48 52" aria-hidden="true">
      {/* Hexagon: gold top half, dark bottom half */}
      <path d="M3.5 26V14.25L24 2.5l20.5 11.75V26" fill="none" stroke="var(--gold)" strokeWidth="3" />
      <path d="M44.5 26v11.75L24 49.5 3.5 37.75V26" fill="none" stroke="currentColor" strokeWidth="3" />
      {/* N in gold */}
      <path d="M11.5 37V15h4.2l6 11.5V15h3.6v22h-4.2l-6-11.5V37Z" fill="var(--gold)" />
      {/* H with an arrow crossbar */}
      <path d="M27 15h3.6v22H27Z M34.4 15H38v22h-3.6Z M30.6 23.6h2.4l2 2.4-2 2.4h-2.4Z" fill="currentColor" />
    </svg>
  );
}

export default function Logo({ light = false }) {
  return (
    <Link href="/" className={`${s.logo} ${light ? s.light : ''}`} aria-label="Ninghua Industrial Trading — Home">
      <Mark />
      <span className={s.words}>
        <span className={s.name}>NINGHUA</span>
        <span className={s.sub}>Industrial Trading</span>
      </span>
    </Link>
  );
}
