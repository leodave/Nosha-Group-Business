import Seo from '@/components/Seo';
import Hero from '@/components/Hero';
import CategoryGrid from '@/components/CategoryGrid';
import AboutPreview from '@/components/AboutPreview';
import WhyChoose from '@/components/WhyChoose';
import ProcessSteps from '@/components/ProcessSteps';
import Industries from '@/components/Industries';
import ContactSection from '@/components/ContactSection';
import useTranslation from '@/hooks/useTranslation';

export default function Home() {
  const { t } = useTranslation();

  return (
    <>
      <Seo title={t('meta.homeTitle')} description={t('meta.homeDesc')} absolute />
      <Hero />
      <CategoryGrid />
      <AboutPreview />
      <WhyChoose />
      <ProcessSteps />
      <Industries />
      <ContactSection />
    </>
  );
}
