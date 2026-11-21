// Product gallery. To add a product: add its photo to src/data/images.js,
// then add one entry below with its category slug and sub id.

const products = [
  /* ---------- Furniture & Home Furnishing ---------- */
  {
    id: 'sofas',
    category: 'furniture-home',
    sub: 'living',
    image: 'pLivingSofa',
    name: { en: 'Contemporary Sofas', am: 'ዘመናዊ ሶፋዎች', zh: '现代沙发' },
    desc: {
      en: 'Velvet, fabric and leather sofas and sectionals in a wide range of sizes and finishes.',
      am: 'በተለያዩ መጠኖችና አጨራረሶች የሚገኙ የቬልቬት፣ የጨርቅና የቆዳ ሶፋዎች።',
      zh: '丝绒、布艺及皮革沙发与组合沙发，尺寸与款式多样。',
    },
  },
  {
    id: 'armchairs',
    category: 'furniture-home',
    sub: 'living',
    image: 'pArmchair',
    name: { en: 'Accent Armchairs', am: 'ነጠላ ወንበሮች', zh: '休闲单椅' },
    desc: {
      en: 'Statement lounge chairs that add colour and comfort to living and reception areas.',
      am: 'ለሳሎንና ለእንግዳ መቀበያ ቦታዎች ውበትና ምቾት የሚጨምሩ ወንበሮች።',
      zh: '为客厅和接待区增添色彩与舒适感的设计单椅。',
    },
  },
  {
    id: 'bedroom-sets',
    category: 'furniture-home',
    sub: 'bedroom',
    image: 'pBedroom',
    name: { en: 'Bedroom Sets', am: 'የመኝታ ቤት ዕቃዎች', zh: '卧室套装' },
    desc: {
      en: 'Beds, headboards, nightstands and dressers for homes, apartments and hotels.',
      am: 'ለመኖሪያ ቤቶች፣ ለአፓርታማዎችና ለሆቴሎች አልጋዎች፣ የአልጋ ራስጌዎች፣ የምሽት ጠረጴዛዎችና ቁም ሳጥኖች።',
      zh: '适用于住宅、公寓和酒店的床、床头板、床头柜及梳妆台。',
    },
  },
  {
    id: 'dining',
    category: 'furniture-home',
    sub: 'dining',
    image: 'pDining',
    name: { en: 'Dining Tables & Chairs', am: 'የመመገቢያ ጠረጴዛዎችና ወንበሮች', zh: '餐桌椅' },
    desc: {
      en: 'Dining sets in solid wood, marble and modern finishes for every space.',
      am: 'ለማንኛውም ቦታ የሚሆኑ በእንጨት፣ በእብነ በረድና በዘመናዊ አጨራረስ የተሰሩ የመመገቢያ ዕቃዎች።',
      zh: '实木、大理石及现代饰面的餐桌椅套装，适合各种空间。',
    },
  },
  {
    id: 'office',
    category: 'furniture-home',
    sub: 'office',
    image: 'pOffice',
    name: { en: 'Office Workstations', am: 'የቢሮ ዕቃዎች', zh: '办公工作站' },
    desc: {
      en: 'Desks, ergonomic chairs, meeting tables and storage for modern workplaces.',
      am: 'ለዘመናዊ የሥራ ቦታዎች ጠረጴዛዎች፣ ምቹ ወንበሮች፣ የስብሰባ ጠረጴዛዎችና ማከማቻዎች።',
      zh: '为现代办公空间提供办公桌、人体工学椅、会议桌及收纳柜。',
    },
  },
  {
    id: 'cabinets',
    category: 'furniture-home',
    sub: 'storage',
    image: 'pCabinets',
    name: { en: 'Kitchen Cabinets & Storage', am: 'የኩሽና ካቢኔቶችና ማከማቻዎች', zh: '厨柜与收纳' },
    desc: {
      en: 'Kitchen cabinetry, wardrobes and built-in storage solutions made to specification.',
      am: 'በፍላጎትዎ መሠረት የሚዘጋጁ የኩሽና ካቢኔቶች፣ የልብስ ቁም ሳጥኖችና የግድግዳ ማከማቻዎች።',
      zh: '按需定制的橱柜、衣柜及嵌入式收纳方案。',
    },
  },
  {
    id: 'side-tables',
    category: 'furniture-home',
    sub: 'living',
    image: 'pSideTable',
    name: { en: 'Side & Coffee Tables', am: 'የጎን እና የሻይ ጠረጴዛዎች', zh: '边几与茶几' },
    desc: {
      en: 'Occasional tables in natural wood, metal and glass to complete any room.',
      am: 'ማንኛውንም ክፍል የሚያሟሉ ከእንጨት፣ ከብረትና ከመስታወት የተሰሩ ጠረጴዛዎች።',
      zh: '天然木材、金属及玻璃材质的边几与茶几，完善每个空间。',
    },
  },
  {
    id: 'home-accents',
    category: 'furniture-home',
    sub: 'accessories',
    image: 'pAccessories',
    name: { en: 'Mirrors & Home Accents', am: 'መስታወቶችና የቤት ማስዋቢያዎች', zh: '镜子与家居饰品' },
    desc: {
      en: 'Decorative mirrors, rugs, cushions and accessories that finish a space.',
      am: 'ቦታን የሚያጠናቅቁ የማስዋቢያ መስታወቶች፣ ምንጣፎች፣ ትራሶችና መለዋወጫዎች።',
      zh: '装饰镜、地毯、靠垫等饰品，为空间画龙点睛。',
    },
  },

  /* ---------- Decorative & Interior Materials ---------- */
  {
    id: 'wood-wall-panels',
    category: 'decorative-interior',
    sub: 'wall',
    image: 'dWallPanels',
    name: { en: 'Wood Wall Panels', am: 'የእንጨት ግድግዳ ፓነሎች', zh: '木饰面墙板' },
    desc: {
      en: 'Wood veneer, slatted and WPC wall panels for warm, architectural interiors.',
      am: 'ለሞቃታማና ለዘመናዊ የውስጥ ገጽታ የእንጨት ቬኒየር፣ የስላት እና የWPC ግድግዳ ፓነሎች።',
      zh: '木皮、格栅及WPC墙板，打造温暖而富有建筑感的室内空间。',
    },
  },
  {
    id: 'wall-coverings',
    category: 'decorative-interior',
    sub: 'wall',
    image: 'dWallDecor',
    name: { en: 'Decorative Wall Coverings', am: 'የማስዋቢያ ግድግዳ መሸፈኛዎች', zh: '装饰墙面材料' },
    desc: {
      en: 'Wallpapers, textured coverings and decorative wall finishes.',
      am: 'የግድግዳ ወረቀቶች፣ ልዩ ገጽታ ያላቸው መሸፈኛዎችና የማስዋቢያ አጨራረሶች።',
      zh: '墙纸、肌理墙面材料及装饰性墙面饰面。',
    },
  },
  {
    id: 'flooring',
    category: 'decorative-interior',
    sub: 'flooring',
    image: 'catDecorative',
    name: { en: 'Wood & Laminate Flooring', am: 'የእንጨትና ላሚኔት ወለሎች', zh: '实木与复合地板' },
    desc: {
      en: 'Herringbone, engineered wood, laminate, SPC and vinyl flooring options.',
      am: 'የሄሪንግቦን፣ የኢንጂነርድ እንጨት፣ ላሚኔት፣ SPC እና ቪኒል ወለል አማራጮች።',
      zh: '人字拼、多层实木、复合、SPC及乙烯基地板。',
    },
  },
  {
    id: 'ceilings',
    category: 'decorative-interior',
    sub: 'ceiling',
    image: 'dCeiling',
    name: { en: 'Ceiling Systems', am: 'የኮርኒስ ሲስተሞች', zh: '吊顶系统' },
    desc: {
      en: 'Gypsum, PVC, aluminium and feature ceiling systems with integrated lighting.',
      am: 'የጂፕሰም፣ PVC፣ አሉሚኒየምና መብራት የተገጠመላቸው ልዩ የኮርኒስ ሲስተሞች።',
      zh: '石膏、PVC、铝制及集成照明的造型吊顶系统。',
    },
  },
  {
    id: 'decorative-lighting',
    category: 'decorative-interior',
    sub: 'lighting',
    image: 'dLighting',
    name: { en: 'Decorative Lighting', am: 'የማስዋቢያ መብራቶች', zh: '装饰灯具' },
    desc: {
      en: 'Pendant lights, chandeliers, wall lights and floor lamps for every style.',
      am: 'ለማንኛውም ዲዛይን የሚሆኑ ተንጠልጣይ መብራቶች፣ ሻንደሊየሮች፣ የግድግዳና የወለል መብራቶች።',
      zh: '吊灯、水晶灯、壁灯及落地灯，满足各类风格。',
    },
  },
  {
    id: 'feature-pendants',
    category: 'decorative-interior',
    sub: 'lighting',
    image: 'dPendants',
    name: { en: 'Kitchen & Feature Pendants', am: 'የኩሽናና ልዩ ተንጠልጣይ መብራቶች', zh: '厨房与造型吊灯' },
    desc: {
      en: 'Glass, metal and rattan pendants to highlight kitchens, bars and dining areas.',
      am: 'ኩሽናዎችን፣ ባሮችንና መመገቢያዎችን የሚያደምቁ የመስታወት፣ የብረትና የቀርከሃ መብራቶች።',
      zh: '玻璃、金属及藤编吊灯，点亮厨房、吧台与餐厅。',
    },
  },
  {
    id: 'interior-finishing',
    category: 'decorative-interior',
    sub: 'finishing',
    image: 'dFinishing',
    name: { en: 'Interior Finishing Products', am: 'የውስጥ ማጠናቀቂያ ምርቶች', zh: '室内装修产品' },
    desc: {
      en: 'Mouldings, skirting, paints, doors and finishing details that complete a project.',
      am: 'ፕሮጀክትን የሚያጠናቅቁ ሞልዲንጎች፣ ስከርቲንጎች፣ ቀለሞች፣ በሮችና የማጠናቀቂያ ዝርዝሮች።',
      zh: '线条、踢脚线、涂料、门及其他装修细节产品。',
    },
  },

  /* ---------- Raw Materials ---------- */
  {
    id: 'mdf-plywood',
    category: 'raw-materials',
    sub: 'boards',
    image: 'rBoards',
    name: { en: 'MDF & Plywood', am: 'MDF እና ፕላይውድ', zh: '中密度板与胶合板' },
    desc: {
      en: 'Raw and melamine-faced MDF and plywood sheets in standard and custom thicknesses.',
      am: 'በመደበኛና በተፈለገው ውፍረት የሚገኙ ጥሬና ሜላሚን የተለበጡ MDF እና ፕላይውድ ሉሆች።',
      zh: '素板及三聚氰胺饰面中密度板、胶合板，提供标准及定制厚度。',
    },
  },
  {
    id: 'particle-boards',
    category: 'raw-materials',
    sub: 'boards',
    image: 'rWarehouse',
    name: { en: 'Particle Boards', am: 'ፓርቲክል ቦርዶች', zh: '刨花板' },
    desc: {
      en: 'Bulk particle board supply for furniture production lines and wholesalers.',
      am: 'ለቤት ዕቃ ማምረቻዎችና ለጅምላ ነጋዴዎች በብዛት የሚቀርቡ ፓርቲክል ቦርዶች።',
      zh: '为家具生产线及批发商大批量供应刨花板。',
    },
  },
  {
    id: 'hardware-fittings',
    category: 'raw-materials',
    sub: 'hardware',
    image: 'rHardware',
    name: { en: 'Furniture Hardware & Fittings', am: 'የቤት ዕቃ ሃርድዌርና መገጣጠሚያዎች', zh: '家具五金配件' },
    desc: {
      en: 'Hinges, drawer slides, handles, connectors and tools for furniture makers.',
      am: 'ለቤት ዕቃ አምራቾች ማጠፊያዎች፣ የመሳቢያ ሀዲዶች፣ እጀታዎች፣ ማገናኛዎችና መሳሪያዎች።',
      zh: '铰链、抽屉滑轨、拉手、连接件及工具，服务家具制造商。',
    },
  },
  {
    id: 'edge-banding',
    category: 'raw-materials',
    sub: 'edge',
    image: 'rEdgeTools',
    name: { en: 'Edge Banding & Accessories', am: 'ኤጅ ባንዲንግና መለዋወጫዎች', zh: '封边条及辅料' },
    desc: {
      en: 'PVC, ABS and melamine edge banding matched to board colours, plus adhesives.',
      am: 'ከቦርድ ቀለሞች ጋር የሚጣጣሙ PVC፣ ABS እና ሜላሚን ኤጅ ባንዲንጎችና ማጣበቂያዎች።',
      zh: '与板材颜色匹配的PVC、ABS及三聚氰胺封边条，以及胶粘剂。',
    },
  },
  {
    id: 'upholstery',
    category: 'raw-materials',
    sub: 'upholstery',
    image: 'rUpholstery',
    name: { en: 'Upholstery Materials', am: 'የጨርቅ ቁሳቁሶች', zh: '软包面料' },
    desc: {
      en: 'Fabrics, velvets, leathers and leatherette for sofas, chairs and beds.',
      am: 'ለሶፋዎች፣ ለወንበሮችና ለአልጋዎች ጨርቆች፣ ቬልቬቶች፣ ቆዳዎችና አርቲፊሻል ቆዳዎች።',
      zh: '适用于沙发、椅子和床的布料、丝绒、真皮及人造革。',
    },
  },
  {
    id: 'foam',
    category: 'raw-materials',
    sub: 'upholstery',
    image: 'catRawMaterials',
    name: { en: 'Foam & Production Materials', am: 'ፎምና የማምረቻ ቁሳቁሶች', zh: '海绵及生产材料' },
    desc: {
      en: 'High-density foam, springs, webbing and other furniture production materials.',
      am: 'ከፍተኛ ጥግግት ያለው ፎም፣ ስፕሪንጎች፣ ዌቢንግና ሌሎች የቤት ዕቃ ማምረቻ ቁሳቁሶች።',
      zh: '高密度海绵、弹簧、绑带及其他家具生产材料。',
    },
  },

  /* ---------- Sanitary Ware & Bathroom ---------- */
  {
    id: 'basins-vanities',
    category: 'sanitary-bathroom',
    sub: 'basins',
    image: 'sVanity',
    name: { en: 'Sinks, Basins & Vanities', am: 'የእጅ መታጠቢያዎችና ቫኒቲዎች', zh: '洗手盆与浴室柜' },
    desc: {
      en: 'Countertop, wall-hung and pedestal basins with matching vanity units.',
      am: 'ከተጣጣሚ ቫኒቲ ካቢኔቶች ጋር የጠረጴዛ ላይ፣ የግድግዳና የቋሚ እጅ መታጠቢያዎች።',
      zh: '台上盆、挂墙盆及立柱盆，配套浴室柜。',
    },
  },
  {
    id: 'toilets',
    category: 'sanitary-bathroom',
    sub: 'toilets',
    image: 'sToilet',
    name: { en: 'Toilets', am: 'መፀዳጃዎች', zh: '马桶' },
    desc: {
      en: 'One-piece, two-piece and wall-hung toilets with water-saving flush systems.',
      am: 'ውሃ ቆጣቢ የማጠቢያ ሲስተም ያላቸው አንድ-ቁራጭ፣ ሁለት-ቁራጭና የግድግዳ መፀዳጃዎች።',
      zh: '连体、分体及壁挂式马桶，配备节水冲水系统。',
    },
  },
  {
    id: 'showers',
    category: 'sanitary-bathroom',
    sub: 'showers',
    image: 'sShower',
    name: { en: 'Shower Systems', am: 'የሻወር ሲስተሞች', zh: '淋浴系统' },
    desc: {
      en: 'Rain showers, thermostatic mixers, enclosures and glass partitions.',
      am: 'የዝናብ ሻወሮች፣ የሙቀት መቆጣጠሪያ ሚክሰሮች፣ የሻወር ክፍሎችና የመስታወት መከፋፈያዎች።',
      zh: '顶喷花洒、恒温混水阀、淋浴房及玻璃隔断。',
    },
  },
  {
    id: 'faucets',
    category: 'sanitary-bathroom',
    sub: 'faucets',
    image: 'catSanitary',
    name: { en: 'Faucets & Fittings', am: 'ቧንቧዎችና መገጣጠሚያዎች', zh: '水龙头与配件' },
    desc: {
      en: 'Basin, bath and kitchen faucets in chrome, matte black and brushed gold.',
      am: 'በክሮም፣ በጥቁርና በወርቃማ ቀለም የሚገኙ የእጅ መታጠቢያ፣ የገንዳና የኩሽና ቧንቧዎች።',
      zh: '镀铬、哑光黑及拉丝金色的面盆、浴缸及厨房龙头。',
    },
  },
  {
    id: 'bath-accessories',
    category: 'sanitary-bathroom',
    sub: 'accessories',
    image: 'sAccessories',
    name: { en: 'Bathroom Accessories', am: 'የመታጠቢያ ቤት መለዋወጫዎች', zh: '浴室配件' },
    desc: {
      en: 'Mirrors, towel rails, shelves, holders and coordinated accessory sets.',
      am: 'መስታወቶች፣ የፎጣ መስቀያዎች፣ መደርደሪያዎች፣ መያዣዎችና የተቀናጁ መለዋወጫዎች።',
      zh: '浴室镜、毛巾架、置物架、挂件及成套配件。',
    },
  },
  {
    id: 'bathtubs',
    category: 'sanitary-bathroom',
    sub: 'accessories',
    image: 'sBathtub',
    name: { en: 'Bathtubs & Other Sanitary Products', am: 'የመታጠቢያ ገንዳዎችና ሌሎች ምርቶች', zh: '浴缸及其他卫浴产品' },
    desc: {
      en: 'Freestanding and built-in bathtubs and other sanitary products on request.',
      am: 'ራሳቸውን የቻሉና የተገጠሙ የመታጠቢያ ገንዳዎችና በጥያቄ የሚቀርቡ ሌሎች ምርቶች።',
      zh: '独立式及嵌入式浴缸，以及其他按需供应的卫浴产品。',
    },
  },

  /* ---------- Customized Sourcing & Project Supply ---------- */
  {
    id: 'residential-projects',
    category: 'project-supply',
    sub: 'residential',
    image: 'jConstruction',
    name: { en: 'Residential Housing Projects', am: 'የመኖሪያ ቤት ፕሮጀክቶች', zh: '住宅项目' },
    desc: {
      en: 'Complete furniture, finishing and sanitary packages for apartments and villas.',
      am: 'ለአፓርታማዎችና ለቪላዎች የተሟላ የቤት ዕቃ፣ የማጠናቀቂያና የንፅህና ምርቶች አቅርቦት።',
      zh: '为公寓及别墅提供完整的家具、装修及卫浴配套。',
    },
  },
  {
    id: 'commercial-buildings',
    category: 'project-supply',
    sub: 'commercial',
    image: 'jCommercial',
    name: { en: 'Commercial Buildings', am: 'የንግድ ሕንፃዎች', zh: '商业建筑' },
    desc: {
      en: 'Interior materials and fit-out supply for malls, towers and mixed-use buildings.',
      am: 'ለገበያ ማዕከላት፣ ለከፍተኛ ሕንፃዎችና ለሁለገብ ሕንፃዎች የውስጥ ቁሳቁሶች አቅርቦት።',
      zh: '为商场、写字楼及综合体建筑提供室内材料及装修供应。',
    },
  },
  {
    id: 'hotels',
    category: 'project-supply',
    sub: 'hospitality',
    image: 'jHotel',
    name: { en: 'Hotels & Hospitality', am: 'ሆቴሎችና መስተንግዶ', zh: '酒店与服务业' },
    desc: {
      en: 'Guest room, lobby, restaurant and bathroom supply for hotels and resorts.',
      am: 'ለሆቴሎችና ለሪዞርቶች የእንግዳ ክፍል፣ የሎቢ፣ የምግብ ቤትና የመታጠቢያ ቤት አቅርቦት።',
      zh: '为酒店及度假村提供客房、大堂、餐厅及卫浴供应。',
    },
  },
  {
    id: 'office-fitout',
    category: 'project-supply',
    sub: 'commercial',
    image: 'jOffice',
    name: { en: 'Office Furnishing Projects', am: 'የቢሮ ማደራጃ ፕሮጀክቶች', zh: '办公室家具项目' },
    desc: {
      en: 'Workstations, meeting rooms, reception and finishing for corporate offices.',
      am: 'ለድርጅት ቢሮዎች የሥራ ጠረጴዛዎች፣ የስብሰባ ክፍሎች፣ የእንግዳ መቀበያና ማጠናቀቂያ።',
      zh: '为企业办公室提供工位、会议室、前台及装修配套。',
    },
  },
  {
    id: 'manufacturer-supply',
    category: 'project-supply',
    sub: 'business',
    image: 'rBoards',
    name: { en: 'Furniture Manufacturers', am: 'የቤት ዕቃ አምራቾች', zh: '家具制造商' },
    desc: {
      en: 'Reliable, recurring supply of boards, hardware and materials for production.',
      am: 'ለምርት የሚያስፈልጉ ቦርዶች፣ ሃርድዌርና ቁሳቁሶች አስተማማኝና ቀጣይነት ያለው አቅርቦት።',
      zh: '稳定、持续地供应生产所需的板材、五金及材料。',
    },
  },
  {
    id: 'wholesale',
    category: 'project-supply',
    sub: 'business',
    image: 'aboutPort',
    name: { en: 'Wholesale & Bulk Purchasing', am: 'ጅምላና በብዛት ግዢ', zh: '批发与大宗采购' },
    desc: {
      en: 'Container-load sourcing, consolidation and shipping for wholesalers and distributors.',
      am: 'ለጅምላ ነጋዴዎችና ለአከፋፋዮች በኮንቴይነር ደረጃ ግዢ፣ ማሰባሰብና ማጓጓዝ።',
      zh: '为批发商和分销商提供整柜采购、集货及运输服务。',
    },
  },
];

export default products;

export const getProductsByCategory = (slug) => products.filter((p) => p.category === slug);
