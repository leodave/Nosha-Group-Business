import SectionHeading from '@/components/SectionHeading';
import OfficeCard from '@/components/OfficeCard';
import OfficeMap from '@/components/OfficeMap';
import InquiryForm from '@/components/InquiryForm';
import Reveal from '@/components/Reveal';
import useTranslation from '@/hooks/useTranslation';
import { offices } from '@/data/site';
import section from '@/styles/Section.module.css';
import s from '@/styles/Contact.module.css';

export default function ContactSection({ showMap = false, showHeading = true, defaultCategory, defaultMessage }) {
  const { t } = useTranslation();

  return (
    <section className={`${section.section} ${section.beige}`} id="inquiry">
      <div className={section.container}>
        {showHeading && (
          <SectionHeading eyebrow={t('contact.eyebrow')} title={t('contact.title')} text={t('contact.text')} />
        )}
        <div className={s.layout}>
          <div className={s.info}>
            <Reveal>
              <h3 className={s.blockTitle}>{t('contact.officesTitle')}</h3>
              <div className={s.offices}>
                {offices.map((office) => (
                  <OfficeCard key={office.id} office={office} />
                ))}
              </div>
            </Reveal>
            {showMap && (
              <Reveal delay={100}>
                <h3 className={s.blockTitle}>{t('contact.mapTitle')}</h3>
                <OfficeMap />
              </Reveal>
            )}
          </div>

          <Reveal className={s.formCard} delay={120}>
            <h3 className={s.formTitle}>{t('contact.formTitle')}</h3>
            <InquiryForm defaultCategory={defaultCategory} defaultMessage={defaultMessage} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
