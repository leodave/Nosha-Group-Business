import { useRouter } from 'next/router';
import Seo from '@/components/Seo';
import PageHeader from '@/components/PageHeader';
import ContactSection from '@/components/ContactSection';
import useTranslation from '@/hooks/useTranslation';
import products from '@/data/products';

export default function Contact() {
  const { t, pick } = useTranslation();
  const { query } = useRouter();

  // Arriving from a product card: /contact?category=...&product=...
  const product = products.find((p) => p.id === query.product);
  const defaultMessage = product ? t('contact.waProduct').replace('{product}', pick(product.name)) : '';
  const defaultCategory = typeof query.category === 'string' ? query.category : '';

  return (
    <>
      <Seo title={t('meta.contactTitle')} description={t('meta.contactDesc')} />
      <PageHeader
        title={t('contact.title')}
        subtitle={t('contact.text')}
        image="contactShowroom"
        crumbs={[{ label: t('nav.contact') }]}
      />
      <ContactSection showMap showHeading={false} defaultCategory={defaultCategory} defaultMessage={defaultMessage} />
    </>
  );
}
