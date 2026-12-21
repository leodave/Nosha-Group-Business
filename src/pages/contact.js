import { useRouter } from 'next/router';
import Seo from '@/components/Seo';
import PageHeader from '@/components/PageHeader';
import ContactSection from '@/components/ContactSection';
import useTranslation from '@/hooks/useTranslation';
import products from '@/data/products';
import { getSubcategory } from '@/data/categories';

export default function Contact() {
  const { t, pick } = useTranslation();
  const { query } = useRouter();

  // Arriving from a "Request a Quote" button: /contact?category=<subcategory id>&product=<product id>
  const product = products.find((p) => p.id === query.product);
  const sub = getSubcategory(query.category);
  const quoteFor = product ? pick(product.name) : sub && pick(sub.name);
  const defaultMessage = quoteFor ? t('contact.waProduct').replace('{product}', quoteFor) : '';
  const defaultCategory = sub ? sub.id : '';

  return (
    <>
      <Seo title={t('meta.contactTitle')} description={t('meta.contactDesc')} />
      <PageHeader
        title={t('contact.title')}
        subtitle={t('contact.text')}
        image="jCommercial"
        crumbs={[{ label: t('nav.contact') }]}
      />
      <ContactSection showMap showHeading={false} defaultCategory={defaultCategory} defaultMessage={defaultMessage} />
    </>
  );
}
