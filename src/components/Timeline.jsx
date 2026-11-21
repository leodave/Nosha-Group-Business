import Reveal from '@/components/Reveal';
import s from '@/styles/About.module.css';

export default function Timeline({ items }) {
  return (
    <ol className={s.timeline}>
      {items.map((item, i) => (
        <Reveal as="li" key={item.year} className={s.event} delay={i * 120}>
          <span className={s.year}>{item.year}</span>
          <span className={s.dot} />
          <h3 className={s.eventTitle}>{item.title}</h3>
          <p className={s.eventText}>{item.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}
