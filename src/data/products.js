// Product gallery. To add a product: add its photo to src/data/images.js,
// then add one entry below with its category slug and sub id.

const products = [
  /* ---------- Construction & Raw Materials · Steel ---------- */
  {
    id: 'rebar',
    category: 'construction-raw-materials',
    sub: 'steel',
    image: 'pRebar',
    name: { en: 'Steel Rebar', am: 'የኮንክሪት ብረት (ፌሮ)', zh: '螺纹钢筋' },
    desc: {
      en: 'Deformed reinforcing bars in standard diameters and grades for concrete structures.',
      am: 'ለኮንክሪት መዋቅሮች በተለያዩ ዲያሜትሮችና ደረጃዎች የሚገኝ የኮንክሪት ማጠናከሪያ ብረት።',
      zh: '多种标准直径和牌号的带肋钢筋，适用于混凝土结构。',
    },
  },
  {
    id: 'steel-coils',
    category: 'construction-raw-materials',
    sub: 'steel',
    image: 'pSteelCoils',
    name: { en: 'Steel Coils & Sheets', am: 'የብረት ጥቅልሎችና ሉሆች', zh: '钢卷与钢板' },
    desc: {
      en: 'Hot-rolled, cold-rolled and galvanized coils and sheets for fabrication and roofing.',
      am: 'ለብረታ ብረት ሥራና ለጣሪያ የሚሆኑ ሆት-ሮልድ፣ ኮልድ-ሮልድና ጋልቫናይዝድ ጥቅልሎችና ሉሆች።',
      zh: '热轧、冷轧及镀锌钢卷与钢板，适用于加工制造和屋面工程。',
    },
  },
  {
    id: 'steel-beams',
    category: 'construction-raw-materials',
    sub: 'steel',
    image: 'pSteelBeams',
    name: { en: 'Beams & Structural Sections', am: 'ቢሞችና የመዋቅር ብረቶች', zh: '钢梁与结构型钢' },
    desc: {
      en: 'H-beams, I-beams, channels, angles and hollow sections for structural steelwork.',
      am: 'ለብረት መዋቅር ሥራዎች H-ቢም፣ I-ቢም፣ ቻነሎች፣ አንግሎችና ባዶ ቱቦዎች።',
      zh: 'H型钢、工字钢、槽钢、角钢及空心型钢，用于钢结构工程。',
    },
  },

  /* ---------- Construction & Raw Materials · Aluminum ---------- */
  {
    id: 'aluminum-profiles',
    category: 'construction-raw-materials',
    sub: 'aluminum',
    image: 'pAluProfiles',
    name: { en: 'Aluminum Profiles & Extrusions', am: 'የአሉሚኒየም ፕሮፋይሎችና ኤክስትሩዥኖች', zh: '铝型材与挤压件' },
    desc: {
      en: 'Standard and custom extrusions for windows, doors, curtain walls and industrial frames.',
      am: 'ለመስኮቶች፣ ለበሮች፣ ለመስታወት ግድግዳዎችና ለኢንዱስትሪ ፍሬሞች መደበኛና ብጁ ፕሮፋይሎች።',
      zh: '用于门窗、幕墙及工业框架的标准和定制挤压铝型材。',
    },
  },
  {
    id: 'aluminum-sheets',
    category: 'construction-raw-materials',
    sub: 'aluminum',
    image: 'pAluSheets',
    name: { en: 'Aluminum Sheets & Plates', am: 'የአሉሚኒየም ሉሆችና ፕሌቶች', zh: '铝板与花纹板' },
    desc: {
      en: 'Plain, chequered and coated sheets and coils in a range of alloys and thicknesses.',
      am: 'በተለያዩ ቅይጦችና ውፍረቶች የሚገኙ ለስላሳ፣ ባለ ጥለትና የተቀቡ ሉሆችና ጥቅልሎች።',
      zh: '多种合金和厚度的平板、花纹板、涂层铝板及铝卷。',
    },
  },
  {
    id: 'aluminum-windows',
    category: 'construction-raw-materials',
    sub: 'aluminum',
    image: 'pAluWindows',
    name: { en: 'Aluminum Windows & Doors', am: 'የአሉሚኒየም መስኮቶችና በሮች', zh: '铝合金门窗' },
    desc: {
      en: 'Finished window and door systems for residential and commercial buildings.',
      am: 'ለመኖሪያና ለንግድ ሕንፃዎች የተዘጋጁ የመስኮትና የበር ሲስተሞች።',
      zh: '适用于住宅和商业建筑的成品门窗系统。',
    },
  },

  /* ---------- Construction & Raw Materials · Plywood & MDF ---------- */
  {
    id: 'plywood',
    category: 'construction-raw-materials',
    sub: 'plywood-mdf',
    image: 'pPlywood',
    name: { en: 'Plywood', am: 'ፕላይውድ', zh: '胶合板' },
    desc: {
      en: 'Commercial, marine and film-faced shuttering plywood in standard sheet sizes.',
      am: 'በመደበኛ የሉህ መጠኖች የሚገኙ የንግድ፣ ውሃ የማያስገቡና ለቅርጽ ሥራ የሚያገለግሉ ፕላይውዶች።',
      zh: '标准尺寸的商用胶合板、防水胶合板及覆膜建筑模板。',
    },
  },
  {
    id: 'mdf',
    category: 'construction-raw-materials',
    sub: 'plywood-mdf',
    image: 'pMdf',
    name: { en: 'MDF Boards', am: 'MDF ቦርዶች', zh: '中密度纤维板' },
    desc: {
      en: 'Raw, melamine-faced and moisture-resistant MDF for joinery, furniture and interiors.',
      am: 'ለአናጺነት፣ ለቤት ዕቃና ለውስጥ ሥራዎች ጥሬ፣ ሜላሚን የተለበጠና እርጥበት የሚቋቋም MDF።',
      zh: '素板、三聚氰胺饰面板及防潮中密度板，适用于木作、家具和室内装修。',
    },
  },
  {
    id: 'osb-particle-board',
    category: 'construction-raw-materials',
    sub: 'plywood-mdf',
    image: 'pOsb',
    name: { en: 'OSB & Particle Board', am: 'OSB እና ፓርቲክል ቦርድ', zh: '定向刨花板与刨花板' },
    desc: {
      en: 'Cost-effective engineered panels for sheathing, flooring, packaging and furniture.',
      am: 'ለግድግዳ መሸፈኛ፣ ለወለል፣ ለማሸጊያና ለቤት ዕቃ የሚሆኑ ተመጣጣኝ ዋጋ ያላቸው ፓነሎች።',
      zh: '经济实用的工程板材，适用于墙体覆板、地板、包装及家具。',
    },
  },

  /* ---------- Construction & Raw Materials · General Building Materials ---------- */
  {
    id: 'cement',
    category: 'construction-raw-materials',
    sub: 'building-materials',
    image: 'pCement',
    name: { en: 'Cement', am: 'ሲሚንቶ', zh: '水泥' },
    desc: {
      en: 'Bagged and bulk Portland cement for construction and precast production.',
      am: 'ለግንባታና ለቅድመ-ሙሌት ምርት በከረጢትና በጅምላ የሚቀርብ ፖርትላንድ ሲሚንቶ።',
      zh: '袋装及散装硅酸盐水泥，适用于建筑施工和预制构件生产。',
    },
  },
  {
    id: 'tiles',
    category: 'construction-raw-materials',
    sub: 'building-materials',
    image: 'pTiles',
    name: { en: 'Ceramic & Porcelain Tiles', am: 'የሴራሚክና የፖርሲሊን ንጣፎች', zh: '陶瓷砖与瓷质砖' },
    desc: {
      en: 'Floor and wall tiles in a wide range of sizes, finishes and designs.',
      am: 'በተለያዩ መጠኖች፣ አጨራረሶችና ዲዛይኖች የሚገኙ የወለልና የግድግዳ ንጣፎች።',
      zh: '多种尺寸、表面效果和款式的地砖与墙砖。',
    },
  },
  {
    id: 'finishing-hardware',
    category: 'construction-raw-materials',
    sub: 'building-materials',
    image: 'pHardware',
    name: { en: 'Fasteners & Finishing Hardware', am: 'ብሎኖችና የማጠናቀቂያ ሃርድዌር', zh: '紧固件与装修五金' },
    desc: {
      en: 'Bolts, screws, anchors, hinges, locks and handles for construction and fit-out.',
      am: 'ለግንባታና ለማጠናቀቂያ ሥራዎች ብሎኖች፣ ስፒኖች፣ መልህቆች፣ ማጠፊያዎች፣ ቁልፎችና እጀታዎች።',
      zh: '螺栓、螺钉、锚栓、合页、门锁及拉手，适用于建筑施工和装修。',
    },
  },

  /* ---------- Heavy Equipment & Power · Industrial Machinery ---------- */
  {
    id: 'metalworking-machinery',
    category: 'heavy-equipment-power',
    sub: 'industrial-machinery',
    image: 'pCnc',
    name: { en: 'CNC & Metalworking Machines', am: 'CNC እና የብረታ ብረት ማሽኖች', zh: '数控与金属加工机床' },
    desc: {
      en: 'CNC machining centers, lathes, laser cutters and press brakes for fabrication shops.',
      am: 'ለብረታ ብረት ወርክሾፖች CNC ማሽኖች፣ ላዝ ማሽኖች፣ የሌዘር መቁረጫዎችና ማጠፊያ ማሽኖች።',
      zh: '数控加工中心、车床、激光切割机及折弯机，适用于加工车间。',
    },
  },
  {
    id: 'construction-machinery',
    category: 'heavy-equipment-power',
    sub: 'industrial-machinery',
    image: 'pConstructionMachinery',
    name: { en: 'Construction Machinery', am: 'የግንባታ ማሽነሪዎች', zh: '工程机械' },
    desc: {
      en: 'Excavators, wheel loaders, bulldozers, cranes and concrete equipment.',
      am: 'ኤክስካቫተሮች፣ ሎደሮች፣ ዶዘሮች፣ ክሬኖችና የኮንክሪት መሣሪያዎች።',
      zh: '挖掘机、轮式装载机、推土机、起重机及混凝土设备。',
    },
  },
  {
    id: 'production-lines',
    category: 'heavy-equipment-power',
    sub: 'industrial-machinery',
    image: 'pProductionLines',
    name: { en: 'Production Lines & Plant Equipment', am: 'የምርት መስመሮችና የፋብሪካ መሣሪያዎች', zh: '生产线与工厂设备' },
    desc: {
      en: 'Complete processing, packaging and manufacturing lines, sourced and coordinated end to end.',
      am: 'ከጅምር እስከ ፍጻሜ የሚቀርቡና የሚቀናጁ የተሟሉ የማቀነባበሪያ፣ የማሸጊያና የማምረቻ መስመሮች።',
      zh: '完整的加工、包装及制造生产线，提供从采购到协调的一站式服务。',
    },
  },

  /* ---------- Heavy Equipment & Power · Generators & Elevators ---------- */
  {
    id: 'diesel-generators',
    category: 'heavy-equipment-power',
    sub: 'generators-elevators',
    image: 'pGensets',
    name: { en: 'Diesel Generator Sets', am: 'የናፍጣ ጄኔሬተሮች', zh: '柴油发电机组' },
    desc: {
      en: 'Open and silent-canopy gensets for standby and prime power, from small to industrial capacity.',
      am: 'ከአነስተኛ እስከ ኢንዱስትሪ አቅም ያላቸው ለተጠባባቂና ለዋና ኃይል የሚሆኑ ክፍትና ድምፅ አልባ ጄኔሬተሮች።',
      zh: '开架式及静音型发电机组，可用于备用及主用电源，功率覆盖小型到工业级。',
    },
  },
  {
    id: 'passenger-elevators',
    category: 'heavy-equipment-power',
    sub: 'generators-elevators',
    image: 'pElevators',
    name: { en: 'Passenger & Freight Elevators', am: 'የሰውና የዕቃ አሳንሰሮች', zh: '客梯与货梯' },
    desc: {
      en: 'Elevators for residential, commercial, hotel and industrial buildings, with installation support.',
      am: 'ለመኖሪያ፣ ለንግድ፣ ለሆቴልና ለኢንዱስትሪ ሕንፃዎች አሳንሰሮች፣ ከተከላ ድጋፍ ጋር።',
      zh: '适用于住宅、商业、酒店及工业建筑的电梯，并提供安装支持。',
    },
  },
  {
    id: 'escalators',
    category: 'heavy-equipment-power',
    sub: 'generators-elevators',
    image: 'pEscalators',
    name: { en: 'Escalators & Moving Walks', am: 'ተንቀሳቃሽ ደረጃዎች', zh: '自动扶梯与自动人行道' },
    desc: {
      en: 'Escalators and moving walkways for malls, airports and high-traffic public buildings.',
      am: 'ለገበያ ማዕከላት፣ ለአውሮፕላን ማረፊያዎችና ብዙ ሰው ለሚያስተናግዱ ሕንፃዎች ተንቀሳቃሽ ደረጃዎች።',
      zh: '适用于商场、机场及人流密集公共建筑的自动扶梯和自动人行道。',
    },
  },

  /* ---------- Vehicles & Commercial Fleet · Cars, Buses & Trucks ---------- */
  {
    id: 'passenger-cars',
    category: 'vehicles-commercial-fleet',
    sub: 'vehicles',
    image: 'pCars',
    name: { en: 'Passenger Cars & SUVs', am: 'የቤት መኪኖችና SUVዎች', zh: '乘用车与SUV' },
    desc: {
      en: 'Sedans, SUVs and pickups, including electric models, for individuals and corporate fleets.',
      am: 'ለግለሰቦችና ለድርጅቶች የኤሌክትሪክ ሞዴሎችን ጨምሮ ሴዳኖች፣ SUVዎችና ፒካፖች።',
      zh: '轿车、SUV及皮卡（含电动车型），适合个人及企业车队。',
    },
  },
  {
    id: 'buses',
    category: 'vehicles-commercial-fleet',
    sub: 'vehicles',
    image: 'pBuses',
    name: { en: 'Commercial Buses', am: 'የንግድ አውቶቡሶች', zh: '商用客车' },
    desc: {
      en: 'City, intercity, school and staff buses in a range of seating capacities.',
      am: 'በተለያዩ የመቀመጫ አቅሞች የሚገኙ የከተማ፣ የከተማ አቋራጭ፣ የትምህርት ቤትና የሠራተኛ አውቶቡሶች።',
      zh: '多种座位数的城市公交、城际客车、校车及员工通勤车。',
    },
  },
  {
    id: 'heavy-trucks',
    category: 'vehicles-commercial-fleet',
    sub: 'vehicles',
    image: 'pTrucks',
    name: { en: 'Heavy-Duty Trucks', am: 'ከባድ የጭነት መኪኖች', zh: '重型卡车' },
    desc: {
      en: 'Tractor heads, cargo trucks and tankers for long-haul and logistics operations.',
      am: 'ለረጅም ርቀትና ለሎጂስቲክስ ሥራዎች ተሳቢ ጎታቾች፣ የጭነት መኪኖችና ቦቴዎች።',
      zh: '牵引车、载货车及罐车，适用于长途运输和物流运营。',
    },
  },
  {
    id: 'dump-trucks',
    category: 'vehicles-commercial-fleet',
    sub: 'vehicles',
    image: 'pDumpTrucks',
    name: { en: 'Dump Trucks & Tippers', am: 'ገልባጭ መኪኖች', zh: '自卸车' },
    desc: {
      en: 'Tipper and mining dump trucks for construction, quarrying and mining sites.',
      am: 'ለግንባታ፣ ለድንጋይ ማውጫና ለማዕድን ሥራዎች ገልባጭ መኪኖች።',
      zh: '适用于建筑工地、采石场及矿山的自卸车和矿用卡车。',
    },
  },
];

export default products;

export const getProductsByCategory = (slug) => products.filter((p) => p.category === slug);
