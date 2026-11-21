import SectionHeading from '@/components/SectionHeading';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import useTranslation from '@/hooks/useTranslation';
import section from '@/styles/Section.module.css';
import s from '@/styles/Process.module.css';

const icons = ['message', 'search', 'fileText', 'truck', 'users'];

export default function ProcessSteps() {
  const { t } = useTranslation();

  return (
    <section className={`${section.section} ${section.dark}`}>
      <div className={section.container}>
        <SectionHeading eyebrow={t('process.eyebrow')} title={t('process.title')} text={t('process.text')} center />
        <ol className={s.steps}>
          {t('process.steps').map((step, i) => (
            <Reveal as="li" key={step.title} className={s.step} delay={i * 110}>
              <div className={s.marker}>
                <span className={s.circle}>
                  <Icon name={icons[i]} size={24} />
                </span>
                <span className={s.number}>{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className={s.title}>{step.title}</h3>
              <p className={s.text}>{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
