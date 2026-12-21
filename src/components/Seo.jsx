import Head from 'next/head';
import { useRouter } from 'next/router';
import { site, languages } from '@/data/site';

// Pass `absolute` when the title already contains the brand name (e.g. the home page)
export default function Seo({ title, description, image = '/og-image.png', absolute = false }) {
  const { asPath, locale, defaultLocale } = useRouter();
  const path = asPath.split('?')[0].split('#')[0];
  const localePrefix = (code) => (code === defaultLocale ? '' : `/${code}`);
  const canonical = `${site.url}${localePrefix(locale)}${path === '/' ? '' : path}`;
  const fullTitle = absolute ? title : `${title} | ${site.name}`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      {site.url && <link rel="canonical" href={canonical} />}
      {site.url &&
        languages.map((lang) => (
          <link
            key={lang.code}
            rel="alternate"
            hrefLang={lang.code}
            href={`${site.url}${localePrefix(lang.code)}${path === '/' ? '' : path}`}
          />
        ))}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      {site.url && <meta property="og:url" content={canonical} />}
      {site.url && image && <meta property="og:image" content={`${site.url}${image}`} />}
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
