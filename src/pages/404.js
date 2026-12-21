import Seo from '@/components/Seo';
import PageHeader from '@/components/PageHeader';
import Button from '@/components/Button';
import useTranslation from '@/hooks/useTranslation';
import section from '@/styles/Section.module.css';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <>
      <Seo title={t('notFound.title')} description={t('notFound.text')} />
      <PageHeader title={t('notFound.title')} subtitle={t('notFound.text')} image="catConstruction" crumbs={[{ label: '404' }]} />
      <section className={section.section}>
        <div className={`${section.container} ${section.center}`} style={{ textAlign: 'center' }}>
          <Button href="/" icon="arrowRight">
            {t('notFound.cta')}
          </Button>
        </div>
      </section>
    </>
  );
}
