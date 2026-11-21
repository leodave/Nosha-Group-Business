import Seo from '@/components/Seo';
import PageHeader from '@/components/PageHeader';
import SplitSection from '@/components/SplitSection';
import SectionHeading from '@/components/SectionHeading';
import FeatureCard from '@/components/FeatureCard';
import ProcessSteps from '@/components/ProcessSteps';
import Industries from '@/components/Industries';
import CtaBanner from '@/components/CtaBanner';
import Icon from '@/components/Icon';
import useTranslation from '@/hooks/useTranslation';
import section from '@/styles/Section.module.css';
import split from '@/styles/Split.module.css';
import features from '@/styles/Features.module.css';

const serviceIcons = ['search', 'message', 'fileText', 'ship', 'building', 'package'];

export default function Services() {
  const { t } = useTranslation();

  return (
    <>
      <Seo title={t('meta.servicesTitle')} description={t('meta.servicesDesc')} />
      <PageHeader
        title={t('servicesPage.title')}
        subtitle={t('servicesPage.subtitle')}
        image="aboutShipping"
        crumbs={[{ label: t('nav.services') }]}
      />

      <SplitSection image="rWarehouse" secondaryImage="aboutPartnership" alt="Warehouse with consolidated goods">
        <span className={section.eyebrow}>{t('servicesPage.introEyebrow')}</span>
        <h2 className={section.title}>{t('servicesPage.introTitle')}</h2>
        <p className={split.paragraph}>{t('servicesPage.introText')}</p>
        <ul className={split.points}>
          {t('why.items')
            .slice(0, 4)
            .map((item) => (
              <li key={item.title}>
                <span className={split.check}>
                  <Icon name="check" size={16} strokeWidth={2} />
                </span>
                {item.title}
              </li>
            ))}
        </ul>
      </SplitSection>

      <section className={`${section.section} ${section.beige}`}>
        <div className={section.container}>
          <SectionHeading eyebrow={t('nav.services')} title={t('why.title')} text={t('why.text')} center />
          <div className={features.grid}>
            {t('servicesPage.services').map((service, i) => (
              <FeatureCard
                key={service.title}
                icon={serviceIcons[i]}
                number={String(i + 1).padStart(2, '0')}
                title={service.title}
                text={service.text}
                delay={(i % 3) * 80}
              />
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps />
      <Industries />
      <CtaBanner />
    </>
  );
}
