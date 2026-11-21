/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  i18n: {
    locales: ['en', 'am', 'zh'],
    defaultLocale: 'en',
    localeDetection: false,
  },
};

export default nextConfig;
