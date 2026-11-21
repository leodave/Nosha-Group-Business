import Seo from '@/components/Seo';
import PageHeader from '@/components/PageHeader';
import SplitSection from '@/components/SplitSection';
import SectionHeading from '@/components/SectionHeading';
import Timeline from '@/components/Timeline';
import FeatureCard from '@/components/FeatureCard';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icon';
import Button from '@/components/Button';
import CtaBanner from '@/components/CtaBanner';
import useTranslation from '@/hooks/useTranslation';
import section from '@/styles/Section.module.css';
import split from '@/styles/Split.module.css';
import features from '@/styles/Features.module.css';
import s from '@/styles/About.module.css';

const valueIcons = ['shield', 'award', 'clock', 'heart', 'briefcase', 'link'];

export default function About() {
  const { t } = useTranslation();

  return (
    <>
      <Seo title={t('meta.aboutTitle')} description={t('meta.aboutDesc')} />
      <PageHeader
        title={t('aboutPage.title')}
        subtitle={t('aboutPage.subtitle')}
        image="aboutPort"
        crumbs={[{ label: t('nav.about') }]}
      />

      <SplitSection image="aboutPartnership" secondaryImage="catFurniture" alt="Business partnership handshake">
        <span className={section.eyebrow}>{t('aboutPage.storyEyebrow')}</span>
        <h2 className={section.title}>{t('aboutPage.storyTitle')}</h2>
        {t('aboutPage.story').map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className={split.paragraph}>
            {paragraph}
          </p>
        ))}
      </SplitSection>

      <section className={`${section.section} ${section.beige}`}>
        <div className={section.container}>
          <Timeline items={t('aboutPage.timeline')} />
        </div>
      </section>

      <section className={section.section}>
        <div className={`${section.container} ${s.purpose}`}>
          <Reveal className={s.purposeCard}>
            <span className={s.purposeIcon}>
              <Icon name="eye" size={26} />
            </span>
            <h2 className={s.purposeTitle}>{t('aboutPage.visionTitle')}</h2>
            <p className={s.purposeText}>{t('aboutPage.vision')}</p>
          </Reveal>
          <Reveal className={s.purposeCard} delay={120}>
            <span className={s.purposeIcon}>
              <Icon name="target" size={26} />
            </span>
            <h2 className={s.purposeTitle}>{t('aboutPage.missionTitle')}</h2>
            <p className={s.purposeText}>{t('aboutPage.mission')}</p>
          </Reveal>
        </div>
      </section>

      <section className={`${section.section} ${section.beige}`}>
        <div className={section.container}>
          <SectionHeading eyebrow={t('aboutPage.valuesEyebrow')} title={t('aboutPage.valuesTitle')} center />
          <div className={features.grid}>
            {t('aboutPage.values').map((value, i) => (
              <FeatureCard
                key={value.title}
                icon={valueIcons[i]}
                number={String(i + 1).padStart(2, '0')}
                title={value.title}
                text={value.text}
                delay={(i % 3) * 80}
              />
            ))}
          </div>
        </div>
      </section>

      <SplitSection image="jCommercial" alt="Commercial buildings" reverse>
        <span className={section.eyebrow}>{t('aboutPage.marketsEyebrow')}</span>
        <h2 className={section.title}>{t('aboutPage.marketsTitle')}</h2>
        <p className={split.paragraph}>{t('aboutPage.marketsText')}</p>
        <ul className={s.customers}>
          {t('aboutPage.customers').map((customer, i) => (
            <li key={customer}>
              <span className={s.customerNumber}>{String(i + 1).padStart(2, '0')}</span>
              {customer}
            </li>
          ))}
        </ul>
        <Button href="/services" variant="dark" icon="arrowRight">
          {t('nav.services')}
        </Button>
      </SplitSection>

      <CtaBanner />
    </>
  );
}
