import SectionHeading from '@/components/SectionHeading';
import FeatureCard from '@/components/FeatureCard';
import Reveal from '@/components/Reveal';
import useTranslation from '@/hooks/useTranslation';
import section from '@/styles/Section.module.css';
import s from '@/styles/Features.module.css';

const icons = ['award', 'globe', 'shield', 'search', 'fileText', 'ship'];

export default function WhyChoose() {
  const { t } = useTranslation();

  return (
    <section className={section.section}>
      <div className={section.container}>
        <SectionHeading eyebrow={t('why.eyebrow')} title={t('why.title')} text={t('why.text')} center />
        <div className={s.grid}>
          {t('why.items').map((item, i) => (
            <FeatureCard key={item.title} icon={icons[i]} title={item.title} text={item.text} delay={(i % 3) * 80} />
          ))}
        </div>
        <Reveal as="blockquote" className={s.quote}>
          {t('why.quote')}
        </Reveal>
      </div>
    </section>
  );
}
