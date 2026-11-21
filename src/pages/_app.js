import { Cormorant_Garamond, Inter, Noto_Sans_Ethiopic, Noto_Sans_SC } from 'next/font/google';
import Layout from '@/components/Layout';
import '@/styles/globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const ethiopic = Noto_Sans_Ethiopic({
  subsets: ['ethiopic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ethiopic',
  display: 'swap',
  preload: false,
});

const chinese = Noto_Sans_SC({
  weight: ['400', '500', '700'],
  variable: '--font-sc',
  display: 'swap',
  preload: false,
});

export default function App({ Component, pageProps }) {
  const fontClasses = [cormorant.variable, inter.variable, ethiopic.variable, chinese.variable].join(' ');

  return (
    <div className={`app ${fontClasses}`}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </div>
  );
}
