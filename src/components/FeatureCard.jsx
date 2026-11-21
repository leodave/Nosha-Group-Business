import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import s from '@/styles/Features.module.css';

export default function FeatureCard({ icon, number, title, text, delay = 0 }) {
  return (
    <Reveal className={s.card} delay={delay}>
      <div className={s.cardTop}>
        <span className={s.icon}>
          <Icon name={icon} size={24} />
        </span>
        {number && <span className={s.number}>{number}</span>}
      </div>
      <h3 className={s.cardTitle}>{title}</h3>
      <p className={s.cardText}>{text}</p>
    </Reveal>
  );
}
