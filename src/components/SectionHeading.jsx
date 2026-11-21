import Reveal from '@/components/Reveal';
import s from '@/styles/Section.module.css';

export default function SectionHeading({ eyebrow, title, text, center = false }) {
  return (
    <Reveal className={`${s.heading} ${center ? s.center : ''}`}>
      {eyebrow && <span className={s.eyebrow}>{eyebrow}</span>}
      <h2 className={s.title}>{title}</h2>
      {text && <p className={s.text}>{text}</p>}
    </Reveal>
  );
}
