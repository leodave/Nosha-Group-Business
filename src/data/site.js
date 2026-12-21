// Central company details — edit here and the whole site updates.

export const site = {
  name: 'Ninghua Industrial Trading',
  shortName: 'Ninghua',
  sisterCompany: 'Welin Trading PLC',
  // Production domain, e.g. 'https://www.example.com' (no trailing slash). While empty, canonical/hreflang/og:url
  // tags are left out so search engines are not pointed at the wrong site. TODO: set before launch.
  url: '',
  email: '',
};

export const offices = [
  {
    id: 'ethiopia',
    address: 'Bole Atlas, Addis Ababa, Ethiopia',
    phone: '+251 960 606 970',
    whatsapp: '251960606970',
    mapQuery: 'Bole Atlas, Addis Ababa, Ethiopia',
  },
  {
    id: 'china',
    address: 'Taojin, Guangzhou, Guangdong, China',
    phone: '+86 156 2396 3803',
    whatsapp: '8615623963803',
    mapQuery: 'Taojin, Yuexiu, Guangzhou, Guangdong, China',
  },
];

// Leave a URL empty ('') to hide that icon everywhere.
export const socialLinks = [
  { id: 'facebook', label: 'Facebook', url: 'https://facebook.com/' },
  { id: 'instagram', label: 'Instagram', url: 'https://instagram.com/' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/' },
  { id: 'tiktok', label: 'TikTok', url: 'https://tiktok.com/' },
  { id: 'telegram', label: 'Telegram', url: 'https://t.me/' },
];

export const languages = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'am', label: 'አማርኛ', short: 'አማ' },
  { code: 'zh', label: '简体中文', short: '中文' },
];

export const whatsappLink = (number, text = '') =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const mapEmbedUrl = (query) =>
  `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;

export const mapDirectionsUrl = (query) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
