import Image from 'next/image';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import useTranslation from '@/hooks/useTranslation';
import images from '@/data/images';
import section from '@/styles/Section.module.css';
import s from '@/styles/Card.module.css';

// Image for each industry, in the same order as industries.items in the translations
const industryImages = ['jConstruction', 'indFactory', 'rWarehouse', 'indLogistics', 'jCommercial'];

export default function Industries() {
  const { t } = useTranslation();
  const items = t('industries.items');

  return (
    <section className={section.section}>
      <div className={section.container}>
        <SectionHeading
          eyebrow={t('industries.eyebrow')}
          title={t('industries.title')}
          text={t('industries.text')}
          center
        />
        <div className={s.tileGrid}>
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 80} className={s.tile}>
              <Image
                src={images[industryImages[i]]}
                alt={item.title}
                fill
                placeholder="blur"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                className={s.image}
              />
              <div className={s.shade} />
              <div className={s.tileBody}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
