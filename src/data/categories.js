// The three main product groups and their seven subcategories, from the Ninghua catalog spec.
// Each group is a page (/products/[slug]); each subcategory is a filter tab and image card on it.

const categories = [
  {
    slug: 'construction-raw-materials',
    image: 'catConstruction',
    name: {
      en: 'Construction & Raw Materials',
      am: 'የግንባታና ጥሬ ዕቃዎች',
      zh: '建筑与原材料',
    },
    short: {
      en: 'Steel, aluminum, plywood & MDF and general building materials for contractors, developers and manufacturers.',
      am: 'ለኮንትራክተሮች፣ ለአልሚዎችና ለአምራቾች ብረት፣ አሉሚኒየም፣ ፕላይውድና MDF እንዲሁም አጠቃላይ የግንባታ ቁሳቁሶች።',
      zh: '为承包商、开发商和制造商供应钢材、铝材、胶合板与中密度板及各类建筑材料。',
    },
    subs: [
      {
        id: 'steel',
        image: 'subSteel',
        name: { en: 'Steel', am: 'ብረት', zh: '钢材' },
        short: {
          en: 'Rebar, coils, beams and structural sections.',
          am: 'የኮንክሪት ብረት፣ የብረት ጥቅልሎች፣ ቢሞችና የመዋቅር ብረቶች።',
          zh: '螺纹钢、钢卷、钢梁及结构型钢。',
        },
      },
      {
        id: 'aluminum',
        image: 'subAluminum',
        name: { en: 'Aluminum', am: 'አሉሚኒየም', zh: '铝材' },
        short: {
          en: 'Aluminum profiles, sheets and extrusions.',
          am: 'የአሉሚኒየም ፕሮፋይሎች፣ ሉሆችና ኤክስትሩዥኖች።',
          zh: '铝型材、铝板及挤压铝材。',
        },
      },
      {
        id: 'plywood-mdf',
        image: 'subPlywood',
        name: { en: 'Plywood & MDF', am: 'ፕላይውድና MDF', zh: '胶合板与中密度板' },
        short: {
          en: 'Engineered wood panels and sheets.',
          am: 'የተቀነባበሩ የእንጨት ፓነሎችና ሉሆች።',
          zh: '工程木板材与人造板。',
        },
      },
      {
        id: 'building-materials',
        image: 'subBuilding',
        name: { en: 'General Building Materials', am: 'አጠቃላይ የግንባታ ቁሳቁሶች', zh: '通用建筑材料' },
        short: {
          en: 'Cement, tiles and finishing hardware.',
          am: 'ሲሚንቶ፣ ሴራሚኮችና የማጠናቀቂያ ሃርድዌር።',
          zh: '水泥、瓷砖及装修五金。',
        },
      },
    ],
  },
  {
    slug: 'heavy-equipment-power',
    image: 'catEquipment',
    name: {
      en: 'Heavy Equipment & Power',
      am: 'ከባድ ማሽነሪዎችና የኃይል መሣሪያዎች',
      zh: '重型设备与动力',
    },
    short: {
      en: 'Industrial and construction machinery, diesel generators and passenger & freight elevators.',
      am: 'የኢንዱስትሪና የግንባታ ማሽነሪዎች፣ የናፍጣ ጄኔሬተሮች እንዲሁም የሰውና የዕቃ አሳንሰሮች።',
      zh: '工业与工程机械、柴油发电机组以及客梯和货梯。',
    },
    subs: [
      {
        id: 'industrial-machinery',
        image: 'subMachinery',
        name: { en: 'Industrial Machinery', am: 'የኢንዱስትሪ ማሽነሪዎች', zh: '工业机械' },
        short: {
          en: 'Manufacturing, processing and plant machinery.',
          am: 'የማምረቻ፣ የማቀነባበሪያና የፋብሪካ ማሽነሪዎች።',
          zh: '制造、加工及工厂设备。',
        },
      },
      {
        id: 'generators-elevators',
        image: 'subGenerators',
        name: { en: 'Generators & Elevators', am: 'ጄኔሬተሮችና አሳንሰሮች', zh: '发电机与电梯' },
        short: {
          en: 'Diesel power generators and passenger & freight elevators.',
          am: 'የናፍጣ ጄኔሬተሮች እንዲሁም የሰውና የዕቃ አሳንሰሮች።',
          zh: '柴油发电机组以及客梯和货梯。',
        },
      },
    ],
  },
  {
    slug: 'vehicles-commercial-fleet',
    image: 'catVehicles',
    name: {
      en: 'Vehicles & Commercial Fleet',
      am: 'የቤትና የንግድ ተሽከርካሪዎች',
      zh: '车辆与商用车队',
    },
    short: {
      en: 'Passenger cars, commercial buses and heavy-duty trucks for businesses and fleet operators.',
      am: 'ለንግድ ድርጅቶችና ለትራንስፖርት ኦፕሬተሮች የቤት መኪኖች፣ የንግድ አውቶቡሶችና ከባድ የጭነት መኪኖች።',
      zh: '为企业和车队运营商提供乘用车、商用客车及重型卡车。',
    },
    subs: [
      {
        id: 'vehicles',
        image: 'subVehicles',
        name: { en: 'Cars, Buses & Trucks', am: 'መኪኖች፣ አውቶቡሶችና የጭነት መኪኖች', zh: '轿车、客车与卡车' },
        short: {
          en: 'Passenger vehicles, commercial buses and heavy-duty trucks.',
          am: 'የቤት መኪኖች፣ የንግድ አውቶቡሶችና ከባድ የጭነት መኪኖች።',
          zh: '乘用车、商用客车及重型卡车。',
        },
      },
    ],
  },
];

export default categories;

export const getCategory = (slug) => categories.find((c) => c.slug === slug);

// Every subcategory with its parent group attached, in catalog order
export const subcategories = categories.flatMap((category) => category.subs.map((sub) => ({ ...sub, category })));

export const getSubcategory = (id) => subcategories.find((sub) => sub.id === id);
