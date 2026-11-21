// The five main product categories from the brief.
// `subs` drive the filter chips on each category page.

const categories = [
  {
    slug: 'furniture-home',
    image: 'catFurniture',
    name: {
      en: 'Furniture & Home Furnishing',
      am: 'የቤት ዕቃዎችና የቤት ማስዋቢያዎች',
      zh: '家具与家居用品',
    },
    short: {
      en: 'Living, bedroom, dining and office furniture, storage and home accessories.',
      am: 'የሳሎን፣ የመኝታ፣ የመመገቢያና የቢሮ ዕቃዎች፣ የማከማቻ መፍትሄዎችና የቤት መለዋወጫዎች።',
      zh: '客厅、卧室、餐厅及办公家具，收纳方案与家居配饰。',
    },
    subs: [
      { id: 'living', en: 'Living room', am: 'ሳሎን', zh: '客厅家具' },
      { id: 'bedroom', en: 'Bedroom', am: 'መኝታ ቤት', zh: '卧室家具' },
      { id: 'dining', en: 'Dining room', am: 'መመገቢያ', zh: '餐厅家具' },
      { id: 'office', en: 'Office', am: 'ቢሮ', zh: '办公家具' },
      { id: 'storage', en: 'Cabinets & storage', am: 'ካቢኔቶችና ማከማቻ', zh: '橱柜与收纳' },
      { id: 'accessories', en: 'Home accessories', am: 'የቤት መለዋወጫዎች', zh: '家居配饰' },
    ],
  },
  {
    slug: 'decorative-interior',
    image: 'catDecorative',
    name: {
      en: 'Decorative & Interior Materials',
      am: 'የማስዋቢያና የውስጥ ዲዛይን ቁሳቁሶች',
      zh: '装饰与室内材料',
    },
    short: {
      en: 'Wall panels and coverings, flooring, ceilings, decorative lighting and finishing products.',
      am: 'የግድግዳ ፓነሎችና መሸፈኛዎች፣ የወለል፣ የኮርኒስ ቁሳቁሶች፣ የማስዋቢያ መብራቶችና የማጠናቀቂያ ምርቶች።',
      zh: '墙面装饰板与墙面覆盖材料、地板、吊顶、装饰灯具及室内装修产品。',
    },
    subs: [
      { id: 'wall', en: 'Wall panels & coverings', am: 'የግድግዳ ፓነሎች', zh: '墙板与墙面材料' },
      { id: 'flooring', en: 'Flooring', am: 'የወለል ቁሳቁሶች', zh: '地板材料' },
      { id: 'ceiling', en: 'Ceiling', am: 'የኮርኒስ ቁሳቁሶች', zh: '吊顶材料' },
      { id: 'lighting', en: 'Decorative lighting', am: 'የማስዋቢያ መብራቶች', zh: '装饰灯具' },
      { id: 'finishing', en: 'Interior finishing', am: 'የውስጥ ማጠናቀቂያ', zh: '室内装修产品' },
    ],
  },
  {
    slug: 'raw-materials',
    image: 'catRawMaterials',
    name: {
      en: 'Raw Materials for Manufacturers',
      am: 'ለቤት ዕቃ አምራቾች ጥሬ ዕቃዎች',
      zh: '家具制造原材料',
    },
    short: {
      en: 'MDF, plywood, particle boards, hardware, edge banding, upholstery and foam.',
      am: 'MDF፣ ፕላይውድ፣ ፓርቲክል ቦርድ፣ ሃርድዌር፣ ኤጅ ባንዲንግ፣ የጨርቅ ቁሳቁሶችና ፎም።',
      zh: '中密度板、胶合板、刨花板、五金配件、封边条、软包面料及海绵。',
    },
    subs: [
      { id: 'boards', en: 'MDF, plywood & boards', am: 'MDF፣ ፕላይውድና ቦርዶች', zh: '板材' },
      { id: 'hardware', en: 'Hardware & fittings', am: 'ሃርድዌርና መገጣጠሚያዎች', zh: '五金配件' },
      { id: 'edge', en: 'Edge banding', am: 'ኤጅ ባንዲንግ', zh: '封边条' },
      { id: 'upholstery', en: 'Upholstery & foam', am: 'የጨርቅ ቁሳቁሶችና ፎም', zh: '软包面料与海绵' },
    ],
  },
  {
    slug: 'sanitary-bathroom',
    image: 'catSanitary',
    name: {
      en: 'Sanitary Ware & Bathroom',
      am: 'የንፅህና መጠበቂያና የመታጠቢያ ቤት ምርቶች',
      zh: '卫浴洁具与浴室产品',
    },
    short: {
      en: 'Sinks and basins, toilets, shower systems, faucets, fittings and bathroom accessories.',
      am: 'የእጅ መታጠቢያዎች፣ መፀዳጃዎች፣ የሻወር ሲስተሞች፣ ቧንቧዎች፣ መገጣጠሚያዎችና የመታጠቢያ ቤት መለዋወጫዎች።',
      zh: '洗手盆、马桶、淋浴系统、水龙头、配件及浴室配饰。',
    },
    subs: [
      { id: 'basins', en: 'Sinks & basins', am: 'የእጅ መታጠቢያዎች', zh: '洗手盆' },
      { id: 'toilets', en: 'Toilets', am: 'መፀዳጃዎች', zh: '马桶' },
      { id: 'showers', en: 'Shower systems', am: 'የሻወር ሲስተሞች', zh: '淋浴系统' },
      { id: 'faucets', en: 'Faucets & fittings', am: 'ቧንቧዎችና መገጣጠሚያዎች', zh: '水龙头与配件' },
      { id: 'accessories', en: 'Accessories & more', am: 'መለዋወጫዎችና ሌሎች', zh: '配饰及其他' },
    ],
  },
  {
    slug: 'project-supply',
    image: 'catProjects',
    name: {
      en: 'Customized Sourcing & Project Supply',
      am: 'ብጁ የግዢ አገልግሎትና የፕሮጀክት አቅርቦት',
      zh: '定制采购与项目供应',
    },
    short: {
      en: 'Complete supply for housing, commercial, hospitality, office and wholesale projects.',
      am: 'ለመኖሪያ ቤት፣ ለንግድ፣ ለሆቴል፣ ለቢሮና ለጅምላ ፕሮጀክቶች የተሟላ አቅርቦት።',
      zh: '为住宅、商业、酒店、办公及批发项目提供一站式供应。',
    },
    subs: [
      { id: 'residential', en: 'Residential', am: 'መኖሪያ ቤት', zh: '住宅项目' },
      { id: 'commercial', en: 'Commercial', am: 'ንግድ', zh: '商业项目' },
      { id: 'hospitality', en: 'Hotels & hospitality', am: 'ሆቴልና መስተንግዶ', zh: '酒店项目' },
      { id: 'business', en: 'Manufacturers & wholesale', am: 'አምራቾችና ጅምላ', zh: '制造商与批发' },
    ],
  },
];

export default categories;

export const getCategory = (slug) => categories.find((c) => c.slug === slug);
