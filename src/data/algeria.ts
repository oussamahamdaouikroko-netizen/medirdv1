// Algerian administrative divisions — wilayas & communes
// Source: geoalgeria (MIT License) © yasserstudio — https://github.com/yasserstudio/geoalgeria
// Adapted for Medirdv: trimmed fields, zero-padded codes.

export type Wilaya = { code: string; fr: string; ar: string };
export type Commune = { code: string; fr: string; ar: string; wilaya: string; daira: string; pc: string };

export const WILAYAS: Wilaya[] = [
  {
    "code": "01",
    "fr": "Adrar",
    "ar": "أدرار"
  },
  {
    "code": "02",
    "fr": "Chlef",
    "ar": "الشلف"
  },
  {
    "code": "03",
    "fr": "Laghouat",
    "ar": "الأغواط"
  },
  {
    "code": "04",
    "fr": "Oum El Bouaghi",
    "ar": "أم البواقي"
  },
  {
    "code": "05",
    "fr": "Batna",
    "ar": "باتنة"
  },
  {
    "code": "06",
    "fr": "Béjaïa",
    "ar": "بجاية"
  },
  {
    "code": "07",
    "fr": "Biskra",
    "ar": "بسكرة"
  },
  {
    "code": "08",
    "fr": "Béchar",
    "ar": "بشار"
  },
  {
    "code": "09",
    "fr": "Blida",
    "ar": "البليدة"
  },
  {
    "code": "10",
    "fr": "Bouira",
    "ar": "البويرة"
  },
  {
    "code": "11",
    "fr": "Tamanrasset",
    "ar": "تمنراست"
  },
  {
    "code": "12",
    "fr": "Tébessa",
    "ar": "تبسة"
  },
  {
    "code": "13",
    "fr": "Tlemcen",
    "ar": "تلمسان"
  },
  {
    "code": "14",
    "fr": "Tiaret",
    "ar": "تيارت"
  },
  {
    "code": "15",
    "fr": "Tizi Ouzou",
    "ar": "تيزي وزو"
  },
  {
    "code": "16",
    "fr": "Alger",
    "ar": "الجزائر"
  },
  {
    "code": "17",
    "fr": "Djelfa",
    "ar": "الجلفة"
  },
  {
    "code": "18",
    "fr": "Jijel",
    "ar": "جيجل"
  },
  {
    "code": "19",
    "fr": "Sétif",
    "ar": "سطيف"
  },
  {
    "code": "20",
    "fr": "Saïda",
    "ar": "سعيدة"
  },
  {
    "code": "21",
    "fr": "Skikda",
    "ar": "سكيكدة"
  },
  {
    "code": "22",
    "fr": "Sidi Bel Abbès",
    "ar": "سيدي بلعباس"
  },
  {
    "code": "23",
    "fr": "Annaba",
    "ar": "عنابة"
  },
  {
    "code": "24",
    "fr": "Guelma",
    "ar": "قالمة"
  },
  {
    "code": "25",
    "fr": "Constantine",
    "ar": "قسنطينة"
  },
  {
    "code": "26",
    "fr": "Médéa",
    "ar": "المدية"
  },
  {
    "code": "27",
    "fr": "Mostaganem",
    "ar": "مستغانم"
  },
  {
    "code": "28",
    "fr": "M'Sila",
    "ar": "المسيلة"
  },
  {
    "code": "29",
    "fr": "Mascara",
    "ar": "معسكر"
  },
  {
    "code": "30",
    "fr": "Ouargla",
    "ar": "ورقلة"
  },
  {
    "code": "31",
    "fr": "Oran",
    "ar": "وهران"
  },
  {
    "code": "32",
    "fr": "El Bayadh",
    "ar": "البيض"
  },
  {
    "code": "33",
    "fr": "Illizi",
    "ar": "إليزي"
  },
  {
    "code": "34",
    "fr": "Bordj Bou Arreridj",
    "ar": "برج بوعريريج"
  },
  {
    "code": "35",
    "fr": "Boumerdès",
    "ar": "بومرداس"
  },
  {
    "code": "36",
    "fr": "El Tarf",
    "ar": "الطارف"
  },
  {
    "code": "37",
    "fr": "Tindouf",
    "ar": "تندوف"
  },
  {
    "code": "38",
    "fr": "Tissemsilt",
    "ar": "تيسمسيلت"
  },
  {
    "code": "39",
    "fr": "El Oued",
    "ar": "الوادي"
  },
  {
    "code": "40",
    "fr": "Khenchela",
    "ar": "خنشلة"
  },
  {
    "code": "41",
    "fr": "Souk Ahras",
    "ar": "سوق أهراس"
  },
  {
    "code": "42",
    "fr": "Tipaza",
    "ar": "تيبازة"
  },
  {
    "code": "43",
    "fr": "Mila",
    "ar": "ميلة"
  },
  {
    "code": "44",
    "fr": "Aïn Defla",
    "ar": "عين الدفلى"
  },
  {
    "code": "45",
    "fr": "Naâma",
    "ar": "النعامة"
  },
  {
    "code": "46",
    "fr": "Aïn Témouchent",
    "ar": "عين تموشنت"
  },
  {
    "code": "47",
    "fr": "Ghardaïa",
    "ar": "غرداية"
  },
  {
    "code": "48",
    "fr": "Relizane",
    "ar": "غليزان"
  },
  {
    "code": "49",
    "fr": "Timimoun",
    "ar": "تيميمون"
  },
  {
    "code": "50",
    "fr": "Bordj Badji Mokhtar",
    "ar": "برج باجي مختار"
  },
  {
    "code": "51",
    "fr": "Ouled Djellal",
    "ar": "أولاد جلال"
  },
  {
    "code": "52",
    "fr": "Béni Abbès",
    "ar": "بني عباس"
  },
  {
    "code": "53",
    "fr": "In Salah",
    "ar": "إن صالح"
  },
  {
    "code": "54",
    "fr": "In Guezzam",
    "ar": "عين قزام"
  },
  {
    "code": "55",
    "fr": "Touggourt",
    "ar": "توقرت"
  },
  {
    "code": "56",
    "fr": "Djanet",
    "ar": "جانت"
  },
  {
    "code": "57",
    "fr": "El M'Ghair",
    "ar": "المغير"
  },
  {
    "code": "58",
    "fr": "El Meniaa",
    "ar": "المنيعة"
  },
  {
    "code": "59",
    "fr": "Aflou",
    "ar": "آفلو"
  },
  {
    "code": "60",
    "fr": "Barika",
    "ar": "بريكة"
  },
  {
    "code": "61",
    "fr": "El Kantara",
    "ar": "القنطرة"
  },
  {
    "code": "62",
    "fr": "Bir El Ater",
    "ar": "بئر العاتر"
  },
  {
    "code": "63",
    "fr": "El Aricha",
    "ar": "العريشة"
  },
  {
    "code": "64",
    "fr": "Ksar Chellala",
    "ar": "قصر الشلالة"
  },
  {
    "code": "65",
    "fr": "Aïn Ouessara",
    "ar": "عين وسارة"
  },
  {
    "code": "66",
    "fr": "Messaad",
    "ar": "مسعد"
  },
  {
    "code": "67",
    "fr": "Ksar El Boukhari",
    "ar": "قصر البخاري"
  },
  {
    "code": "68",
    "fr": "Bou Saâda",
    "ar": "بوسعادة"
  },
  {
    "code": "69",
    "fr": "El Abiodh Sidi Cheikh",
    "ar": "الأبيض سيدي الشيخ"
  }
];

export const COMMUNES: Commune[] = [
  {
    "code": "101",
    "fr": "Adrar",
    "ar": "أدرار",
    "wilaya": "01",
    "daira": "Adrar",
    "pc": "01000"
  },
  {
    "code": "119",
    "fr": "Akabli",
    "ar": "اقبلي",
    "wilaya": "01",
    "daira": "Aoulef",
    "pc": "01044"
  },
  {
    "code": "112",
    "fr": "Aoulef",
    "ar": "أولف",
    "wilaya": "01",
    "daira": "Aoulef",
    "pc": "01003"
  },
  {
    "code": "122",
    "fr": "Bouda",
    "ar": "بودة",
    "wilaya": "01",
    "daira": "Adrar",
    "pc": "01023"
  },
  {
    "code": "115",
    "fr": "Fenoughil",
    "ar": "فنوغيل",
    "wilaya": "01",
    "daira": "Fenoughil",
    "pc": "01008"
  },
  {
    "code": "105",
    "fr": "In Zghmir",
    "ar": "إن زغمير",
    "wilaya": "01",
    "daira": "Zaouiet Kounta",
    "pc": "01047"
  },
  {
    "code": "121",
    "fr": "Ouled Ahmed Timmi",
    "ar": "أولاد أحمد تيمي",
    "wilaya": "01",
    "daira": "Adrar",
    "pc": "01025"
  },
  {
    "code": "104",
    "fr": "Reggane",
    "ar": "رقان",
    "wilaya": "01",
    "daira": "Reggane",
    "pc": "01004"
  },
  {
    "code": "118",
    "fr": "Sali",
    "ar": "سالي",
    "wilaya": "01",
    "daira": "Reggane",
    "pc": "01009"
  },
  {
    "code": "126",
    "fr": "Sebaa",
    "ar": "السبع",
    "wilaya": "01",
    "daira": "Tsabit",
    "pc": "01022"
  },
  {
    "code": "114",
    "fr": "Tamantit",
    "ar": "تامنطيط",
    "wilaya": "01",
    "daira": "Fenoughil",
    "pc": "01021"
  },
  {
    "code": "102",
    "fr": "Tamest",
    "ar": "تامست",
    "wilaya": "01",
    "daira": "Fenoughil",
    "pc": "01020"
  },
  {
    "code": "113",
    "fr": "Timekten",
    "ar": "تيمقتن",
    "wilaya": "01",
    "daira": "Aoulef",
    "pc": "01041"
  },
  {
    "code": "106",
    "fr": "Tit",
    "ar": "تيت",
    "wilaya": "01",
    "daira": "Aoulef",
    "pc": "01031"
  },
  {
    "code": "108",
    "fr": "Tsabit",
    "ar": "تسابيت",
    "wilaya": "01",
    "daira": "Tsabit",
    "pc": "01011"
  },
  {
    "code": "111",
    "fr": "Zaouiet Kounta",
    "ar": "زاوية كنتة",
    "wilaya": "01",
    "daira": "Zaouiet Kounta",
    "pc": "01007"
  },
  {
    "code": "222",
    "fr": "Abou El Hassane",
    "ar": "أبو الحسن",
    "wilaya": "02",
    "daira": "Abou El Hassan",
    "pc": "02018"
  },
  {
    "code": "232",
    "fr": "Ain Merane",
    "ar": "عين مران",
    "wilaya": "02",
    "daira": "Aïn Merane",
    "pc": "02004"
  },
  {
    "code": "203",
    "fr": "Benairia",
    "ar": "بنايرية",
    "wilaya": "02",
    "daira": "Zeboudja",
    "pc": "02039"
  },
  {
    "code": "235",
    "fr": "Beni Bouattab",
    "ar": "بني بوعتاب",
    "wilaya": "02",
    "daira": "El Karimia",
    "pc": "02071"
  },
  {
    "code": "207",
    "fr": "Beni Haoua",
    "ar": "بني حواء",
    "wilaya": "02",
    "daira": "Beni Haoua",
    "pc": "02017"
  },
  {
    "code": "213",
    "fr": "Beni Rached",
    "ar": "بني راشد",
    "wilaya": "02",
    "daira": "Oued Fodda",
    "pc": "02035"
  },
  {
    "code": "212",
    "fr": "Boukadir",
    "ar": "بوقادير",
    "wilaya": "02",
    "daira": "Boukadir",
    "pc": "02002"
  },
  {
    "code": "231",
    "fr": "Bouzeghaia",
    "ar": "بوزغاية",
    "wilaya": "02",
    "daira": "Zeboudja",
    "pc": "02019"
  },
  {
    "code": "234",
    "fr": "Breira",
    "ar": "بريرة",
    "wilaya": "02",
    "daira": "Beni Haoua",
    "pc": "02070"
  },
  {
    "code": "224",
    "fr": "Chettia",
    "ar": "الشطية",
    "wilaya": "02",
    "daira": "Ouled Fares",
    "pc": "02007"
  },
  {
    "code": "201",
    "fr": "Chlef",
    "ar": "الشلف",
    "wilaya": "02",
    "daira": "Chlef",
    "pc": "02000"
  },
  {
    "code": "217",
    "fr": "Dahra",
    "ar": "الظهرة",
    "wilaya": "02",
    "daira": "Taougrite",
    "pc": "02036"
  },
  {
    "code": "227",
    "fr": "El Hadjadj",
    "ar": "الحجاج",
    "wilaya": "02",
    "daira": "Ouled Ben Abdelkader",
    "pc": "02050"
  },
  {
    "code": "204",
    "fr": "El Karimia",
    "ar": "الكريمية",
    "wilaya": "02",
    "daira": "El Karimia",
    "pc": "02008"
  },
  {
    "code": "223",
    "fr": "El Marsa",
    "ar": "المرسى",
    "wilaya": "02",
    "daira": "El Marsa",
    "pc": "02015"
  },
  {
    "code": "209",
    "fr": "Harchoun",
    "ar": "حرشون",
    "wilaya": "02",
    "daira": "El Karimia",
    "pc": "02031"
  },
  {
    "code": "215",
    "fr": "Herenfa",
    "ar": "الهرانفة",
    "wilaya": "02",
    "daira": "Aïn Merane",
    "pc": "02038"
  },
  {
    "code": "228",
    "fr": "Labiod Medjadja",
    "ar": "الأبيض مجاجة",
    "wilaya": "02",
    "daira": "Ouled Fares",
    "pc": "02049"
  },
  {
    "code": "226",
    "fr": "Moussadek",
    "ar": "مصدق",
    "wilaya": "02",
    "daira": "El Marsa",
    "pc": "02060"
  },
  {
    "code": "229",
    "fr": "Oued Fodda",
    "ar": "وادي الفضة",
    "wilaya": "02",
    "daira": "Oued Fodda",
    "pc": "02003"
  },
  {
    "code": "216",
    "fr": "Oued Goussine",
    "ar": "وادي قوسين",
    "wilaya": "02",
    "daira": "Beni Haoua",
    "pc": "02061"
  },
  {
    "code": "221",
    "fr": "Oued Sly",
    "ar": "وادي سلي",
    "wilaya": "02",
    "daira": "Boukadir",
    "pc": "02011"
  },
  {
    "code": "218",
    "fr": "Ouled Abbes",
    "ar": "أولاد عباس",
    "wilaya": "02",
    "daira": "Oued Fodda",
    "pc": "02029"
  },
  {
    "code": "230",
    "fr": "Ouled Ben Abdelkader",
    "ar": "أولاد بن عبد القادر",
    "wilaya": "02",
    "daira": "Ouled Ben Abdelkader",
    "pc": "02037"
  },
  {
    "code": "210",
    "fr": "Ouled Fares",
    "ar": "أولاد فارس",
    "wilaya": "02",
    "daira": "Ouled Fares",
    "pc": "02010"
  },
  {
    "code": "233",
    "fr": "Oum Drou",
    "ar": "أم الدروع",
    "wilaya": "02",
    "daira": "Chlef",
    "pc": "02024"
  },
  {
    "code": "219",
    "fr": "Sendjas",
    "ar": "سنجاس",
    "wilaya": "02",
    "daira": "Chlef",
    "pc": "02025"
  },
  {
    "code": "225",
    "fr": "Sidi Abderrahmane",
    "ar": "سيدي عبد الرحمن",
    "wilaya": "02",
    "daira": "Ténès",
    "pc": "02066"
  },
  {
    "code": "211",
    "fr": "Sidi Akkacha",
    "ar": "سيدي عكاشة",
    "wilaya": "02",
    "daira": "Ténès",
    "pc": "02009"
  },
  {
    "code": "208",
    "fr": "Sobha",
    "ar": "الصبحة",
    "wilaya": "02",
    "daira": "Boukadir",
    "pc": "02033"
  },
  {
    "code": "205",
    "fr": "Tadjena",
    "ar": "تاجنة",
    "wilaya": "02",
    "daira": "Abou El Hassan",
    "pc": "02043"
  },
  {
    "code": "214",
    "fr": "Talassa",
    "ar": "تلعصة",
    "wilaya": "02",
    "daira": "Abou El Hassan",
    "pc": "02065"
  },
  {
    "code": "206",
    "fr": "Taougrit",
    "ar": "تاوقريت",
    "wilaya": "02",
    "daira": "Taougrite",
    "pc": "02012"
  },
  {
    "code": "202",
    "fr": "Tenes",
    "ar": "تنس",
    "wilaya": "02",
    "daira": "Ténès",
    "pc": "02006"
  },
  {
    "code": "220",
    "fr": "Zeboudja",
    "ar": "الزبوجة",
    "wilaya": "02",
    "daira": "Zeboudja",
    "pc": "02014"
  },
  {
    "code": "307",
    "fr": "Aïn Madhi",
    "ar": "عين ماضي",
    "wilaya": "03",
    "daira": "Aïn Madhi",
    "pc": "03012"
  },
  {
    "code": "303",
    "fr": "Benacer Benchohra",
    "ar": "بن ناصر بن شهرة",
    "wilaya": "03",
    "daira": "Ksar El Hirane",
    "pc": "03033"
  },
  {
    "code": "320",
    "fr": "El Assafia",
    "ar": "العسافية",
    "wilaya": "03",
    "daira": "Sidi Makhlouf",
    "pc": "03014"
  },
  {
    "code": "323",
    "fr": "El Haouita",
    "ar": "الحويطة",
    "wilaya": "03",
    "daira": "Aïn Madhi",
    "pc": "03040"
  },
  {
    "code": "305",
    "fr": "Hassi Delaa",
    "ar": "حاسي الدلاعة",
    "wilaya": "03",
    "daira": "Hassi R'Mel",
    "pc": "03022"
  },
  {
    "code": "306",
    "fr": "Hassi R'Mel",
    "ar": "حاسي الرمل",
    "wilaya": "03",
    "daira": "Hassi R'Mel",
    "pc": "03004"
  },
  {
    "code": "309",
    "fr": "Kheneg",
    "ar": "الخنق",
    "wilaya": "03",
    "daira": "Aïn Madhi",
    "pc": "03010"
  },
  {
    "code": "302",
    "fr": "Ksar El Hirane",
    "ar": "قصر الحيران",
    "wilaya": "03",
    "daira": "Ksar El Hirane",
    "pc": "03003"
  },
  {
    "code": "301",
    "fr": "Laghouat",
    "ar": "الأغواط",
    "wilaya": "03",
    "daira": "Laghouat",
    "pc": "03000"
  },
  {
    "code": "304",
    "fr": "Sidi Makhlouf",
    "ar": "سيدي مخلوف",
    "wilaya": "03",
    "daira": "Sidi Makhlouf",
    "pc": "03019"
  },
  {
    "code": "308",
    "fr": "Tadjemout",
    "ar": "تاجموت",
    "wilaya": "03",
    "daira": "Aïn Madhi",
    "pc": "03007"
  },
  {
    "code": "318",
    "fr": "Tadjrouna",
    "ar": "تاجرونة",
    "wilaya": "03",
    "daira": "Aïn Madhi",
    "pc": "03011"
  },
  {
    "code": "408",
    "fr": "Ain Babouche",
    "ar": "عين ببوش",
    "wilaya": "04",
    "daira": "Aïn Babouche",
    "pc": "04020"
  },
  {
    "code": "402",
    "fr": "Ain Beida",
    "ar": "عين البيضاء",
    "wilaya": "04",
    "daira": "Aïn Beïda",
    "pc": "04001"
  },
  {
    "code": "415",
    "fr": "Ain Diss",
    "ar": "عين الديس",
    "wilaya": "04",
    "daira": "Aïn Babouche",
    "pc": "04025"
  },
  {
    "code": "425",
    "fr": "Ain Fekroun",
    "ar": "عين فكرون",
    "wilaya": "04",
    "daira": "Aïn Fakroun",
    "pc": "04005"
  },
  {
    "code": "412",
    "fr": "Ain Kercha",
    "ar": "عين كرشة",
    "wilaya": "04",
    "daira": "Aïn Kercha",
    "pc": "04006"
  },
  {
    "code": "403",
    "fr": "Ain M'lila",
    "ar": "عين مليلة",
    "wilaya": "04",
    "daira": "Aïn M'lila",
    "pc": "04002"
  },
  {
    "code": "427",
    "fr": "Ain Zitoun",
    "ar": "عين الزيتون",
    "wilaya": "04",
    "daira": "Oum El Bouaghi",
    "pc": "04023"
  },
  {
    "code": "404",
    "fr": "Behir Chergui",
    "ar": "بحير الشرقي",
    "wilaya": "04",
    "daira": "Meskiana",
    "pc": "04026"
  },
  {
    "code": "409",
    "fr": "Berriche",
    "ar": "بريش",
    "wilaya": "04",
    "daira": "Aïn Beïda",
    "pc": "04015"
  },
  {
    "code": "421",
    "fr": "Bir Chouhada",
    "ar": "بئر الشهداء",
    "wilaya": "04",
    "daira": "Souk Naamane",
    "pc": "04021"
  },
  {
    "code": "411",
    "fr": "Dhalaa",
    "ar": "الضلعة",
    "wilaya": "04",
    "daira": "Dhalaa",
    "pc": "04008"
  },
  {
    "code": "405",
    "fr": "El Amiria",
    "ar": "العامرية",
    "wilaya": "04",
    "daira": "Sigus",
    "pc": "04038"
  },
  {
    "code": "407",
    "fr": "El Belala",
    "ar": "البلالة",
    "wilaya": "04",
    "daira": "Meskiana",
    "pc": "04044"
  },
  {
    "code": "414",
    "fr": "El Djazia",
    "ar": "الجازية",
    "wilaya": "04",
    "daira": "Dhalaa",
    "pc": "04040"
  },
  {
    "code": "419",
    "fr": "El Fedjoudj Boughrara Sa",
    "ar": "الفجوج بوغرارة سعودي",
    "wilaya": "04",
    "daira": "Aïn Fakroun",
    "pc": "04042"
  },
  {
    "code": "429",
    "fr": "El Harmilia",
    "ar": "الحرملية",
    "wilaya": "04",
    "daira": "Aïn Kercha",
    "pc": "04032"
  },
  {
    "code": "416",
    "fr": "Fkirina",
    "ar": "فكيرينة",
    "wilaya": "04",
    "daira": "Fkirina",
    "pc": "04013"
  },
  {
    "code": "413",
    "fr": "Hanchir Toumghani",
    "ar": "هنشير تومغني",
    "wilaya": "04",
    "daira": "Aïn Kercha",
    "pc": "04012"
  },
  {
    "code": "422",
    "fr": "Ksar Sbahi",
    "ar": "قصر الصباحي",
    "wilaya": "04",
    "daira": "Ksar Sbahi",
    "pc": "04018"
  },
  {
    "code": "424",
    "fr": "Meskiana",
    "ar": "مسكيانة",
    "wilaya": "04",
    "daira": "Meskiana",
    "pc": "04004"
  },
  {
    "code": "423",
    "fr": "Oued Nini",
    "ar": "وادي نيني",
    "wilaya": "04",
    "daira": "Fkirina",
    "pc": "04047"
  },
  {
    "code": "428",
    "fr": "Ouled Gacem",
    "ar": "أولاد قاسم",
    "wilaya": "04",
    "daira": "Aïn M'lila",
    "pc": "04041"
  },
  {
    "code": "410",
    "fr": "Ouled Hamla",
    "ar": "أولاد حملة",
    "wilaya": "04",
    "daira": "Aïn M'lila",
    "pc": "04019"
  },
  {
    "code": "420",
    "fr": "Ouled Zouai",
    "ar": "أولاد زواي",
    "wilaya": "04",
    "daira": "Souk Naamane",
    "pc": "04039"
  },
  {
    "code": "401",
    "fr": "Oum El Bouaghi",
    "ar": "أم البواقي",
    "wilaya": "04",
    "daira": "Oum El Bouaghi",
    "pc": "04000"
  },
  {
    "code": "426",
    "fr": "Rahia",
    "ar": "الرحية",
    "wilaya": "04",
    "daira": "Meskiana",
    "pc": "04045"
  },
  {
    "code": "406",
    "fr": "Sigus",
    "ar": "سيقوس",
    "wilaya": "04",
    "daira": "Sigus",
    "pc": "04011"
  },
  {
    "code": "417",
    "fr": "Souk Naamane",
    "ar": "سوق نعمان",
    "wilaya": "04",
    "daira": "Souk Naamane",
    "pc": "04010"
  },
  {
    "code": "418",
    "fr": "Zorg",
    "ar": "الزرق",
    "wilaya": "04",
    "daira": "Aïn Beïda",
    "pc": "04024"
  },
  {
    "code": "519",
    "fr": "Ain Djasser",
    "ar": "عين جاسر",
    "wilaya": "05",
    "daira": "Aïn Djasser",
    "pc": "05032"
  },
  {
    "code": "545",
    "fr": "Aïn Touta",
    "ar": "عين التوتة",
    "wilaya": "05",
    "daira": "Aïn Touta",
    "pc": "05002"
  },
  {
    "code": "522",
    "fr": "Ain Yagout",
    "ar": "عين ياقوت",
    "wilaya": "05",
    "daira": "Elmadher",
    "pc": "05031"
  },
  {
    "code": "516",
    "fr": "Arris",
    "ar": "آريس",
    "wilaya": "05",
    "daira": "Arris",
    "pc": "05007"
  },
  {
    "code": "501",
    "fr": "Batna",
    "ar": "باتنة",
    "wilaya": "05",
    "daira": "Batna",
    "pc": "05000"
  },
  {
    "code": "532",
    "fr": "Béni Fedhala El Hakania",
    "ar": "بني فضالة الحقانية",
    "wilaya": "05",
    "daira": "Aïn Touta",
    "pc": "05141"
  },
  {
    "code": "560",
    "fr": "Boulhilat",
    "ar": "بولهيلات",
    "wilaya": "05",
    "daira": "Chemora",
    "pc": "05062"
  },
  {
    "code": "541",
    "fr": "Boumagueur",
    "ar": "بومقر",
    "wilaya": "05",
    "daira": "N'Gaous",
    "pc": "05057"
  },
  {
    "code": "559",
    "fr": "Boumia",
    "ar": "بومية",
    "wilaya": "05",
    "daira": "Elmadher",
    "pc": "05104"
  },
  {
    "code": "535",
    "fr": "Bouzina",
    "ar": "بوزينة",
    "wilaya": "05",
    "daira": "Bouzina",
    "pc": "05041"
  },
  {
    "code": "536",
    "fr": "Chemora",
    "ar": "الشمرة",
    "wilaya": "05",
    "daira": "Chemora",
    "pc": "05039"
  },
  {
    "code": "552",
    "fr": "Chir",
    "ar": "شير",
    "wilaya": "05",
    "daira": "Teniet El Abed",
    "pc": "05108"
  },
  {
    "code": "513",
    "fr": "Djerma",
    "ar": "جرمة",
    "wilaya": "05",
    "daira": "Elmadher",
    "pc": "05105"
  },
  {
    "code": "557",
    "fr": "El Hassi",
    "ar": "الحاسي",
    "wilaya": "05",
    "daira": "Aïn Djasser",
    "pc": "05116"
  },
  {
    "code": "507",
    "fr": "Elmadher",
    "ar": "المعذر",
    "wilaya": "05",
    "daira": "Elmadher",
    "pc": "05015"
  },
  {
    "code": "523",
    "fr": "Fesdis",
    "ar": "فسديس",
    "wilaya": "05",
    "daira": "Batna",
    "pc": "05077"
  },
  {
    "code": "531",
    "fr": "Foum Toub",
    "ar": "فم الطوب",
    "wilaya": "05",
    "daira": "Ichmoul",
    "pc": "05049"
  },
  {
    "code": "502",
    "fr": "Ghassira",
    "ar": "غسيرة",
    "wilaya": "05",
    "daira": "T'Kout",
    "pc": "05043"
  },
  {
    "code": "539",
    "fr": "Gosbat",
    "ar": "القصبات",
    "wilaya": "05",
    "daira": "Ras El Aïoun",
    "pc": "05068"
  },
  {
    "code": "510",
    "fr": "Guigba",
    "ar": "القيقبة",
    "wilaya": "05",
    "daira": "Ras El Aïoun",
    "pc": "05067"
  },
  {
    "code": "546",
    "fr": "Hidoussa",
    "ar": "حيدوسة",
    "wilaya": "05",
    "daira": "Merouana",
    "pc": "05033"
  },
  {
    "code": "530",
    "fr": "Ichmoul",
    "ar": "إيشمول",
    "wilaya": "05",
    "daira": "Ichmoul",
    "pc": "05026"
  },
  {
    "code": "511",
    "fr": "Inoughissene",
    "ar": "إينوغيسن",
    "wilaya": "05",
    "daira": "Ichmoul",
    "pc": "05083"
  },
  {
    "code": "517",
    "fr": "Kimmel",
    "ar": "كيمل",
    "wilaya": "05",
    "daira": "T'Kout",
    "pc": "05079"
  },
  {
    "code": "528",
    "fr": "Ksar Belezma",
    "ar": "قصر بلزمة",
    "wilaya": "05",
    "daira": "Merouana",
    "pc": "05047"
  },
  {
    "code": "561",
    "fr": "Larbaa",
    "ar": "لارباع",
    "wilaya": "05",
    "daira": "Bouzina",
    "pc": ""
  },
  {
    "code": "558",
    "fr": "Lazrou",
    "ar": "لازرو",
    "wilaya": "05",
    "daira": "Seriana",
    "pc": "05117"
  },
  {
    "code": "527",
    "fr": "Lemsane",
    "ar": "لمسان",
    "wilaya": "05",
    "daira": "Ouled Si Slimane",
    "pc": "05088"
  },
  {
    "code": "503",
    "fr": "Maafa",
    "ar": "معافة",
    "wilaya": "05",
    "daira": "Aïn Touta",
    "pc": "05123"
  },
  {
    "code": "506",
    "fr": "Menaa",
    "ar": "منعة",
    "wilaya": "05",
    "daira": "Menaa",
    "pc": "05012"
  },
  {
    "code": "504",
    "fr": "Merouana",
    "ar": "مروانة",
    "wilaya": "05",
    "daira": "Merouana",
    "pc": "05013"
  },
  {
    "code": "509",
    "fr": "N'Gaous",
    "ar": "نقاوس",
    "wilaya": "05",
    "daira": "N'Gaous",
    "pc": "05004"
  },
  {
    "code": "537",
    "fr": "Oued Chaaba",
    "ar": "وادي الشعبة",
    "wilaya": "05",
    "daira": "Batna",
    "pc": "05054"
  },
  {
    "code": "533",
    "fr": "Oued El Ma",
    "ar": "وادي الماء",
    "wilaya": "05",
    "daira": "Merouana",
    "pc": "05016"
  },
  {
    "code": "548",
    "fr": "Oued Taga",
    "ar": "وادي الطاقة",
    "wilaya": "05",
    "daira": "Teniet El Abed",
    "pc": "05036"
  },
  {
    "code": "540",
    "fr": "Ouled Aouf",
    "ar": "أولاد عوف",
    "wilaya": "05",
    "daira": "Aïn Touta",
    "pc": "05133"
  },
  {
    "code": "549",
    "fr": "Ouled Fadel",
    "ar": "أولاد فاضل",
    "wilaya": "05",
    "daira": "Timgad",
    "pc": "05063"
  },
  {
    "code": "520",
    "fr": "Ouled Sellem",
    "ar": "أولاد سلام",
    "wilaya": "05",
    "daira": "Ras El Aïoun",
    "pc": "05044"
  },
  {
    "code": "553",
    "fr": "Ouled Si Slimane",
    "ar": "أولاد سي سليمان",
    "wilaya": "05",
    "daira": "Ouled Si Slimane",
    "pc": "05066"
  },
  {
    "code": "512",
    "fr": "Ouyoun El Assafir",
    "ar": "عيون العصافير",
    "wilaya": "05",
    "daira": "Tazoult",
    "pc": "05069"
  },
  {
    "code": "525",
    "fr": "Rahbat",
    "ar": "الرحبات",
    "wilaya": "05",
    "daira": "Ras El Aïoun",
    "pc": "05091"
  },
  {
    "code": "551",
    "fr": "Ras El Aïoun",
    "ar": "رأس العيون",
    "wilaya": "05",
    "daira": "Ras El Aïoun",
    "pc": "05009"
  },
  {
    "code": "524",
    "fr": "Sefiane",
    "ar": "سفيان",
    "wilaya": "05",
    "daira": "N'Gaous",
    "pc": "05064"
  },
  {
    "code": "505",
    "fr": "Seriana",
    "ar": "سريانة",
    "wilaya": "05",
    "daira": "Seriana",
    "pc": "05025"
  },
  {
    "code": "544",
    "fr": "T'Kout",
    "ar": "تكوت",
    "wilaya": "05",
    "daira": "T'Kout",
    "pc": "05020"
  },
  {
    "code": "534",
    "fr": "Talkhamt",
    "ar": "تالخمت",
    "wilaya": "05",
    "daira": "Ras El Aïoun",
    "pc": "05051"
  },
  {
    "code": "538",
    "fr": "Taxlent",
    "ar": "تاكسلانت",
    "wilaya": "05",
    "daira": "Ouled Si Slimane",
    "pc": "05055"
  },
  {
    "code": "508",
    "fr": "Tazoult",
    "ar": "تازولت",
    "wilaya": "05",
    "daira": "Tazoult",
    "pc": "05011"
  },
  {
    "code": "547",
    "fr": "Teniet El Abed",
    "ar": "ثنية العابد",
    "wilaya": "05",
    "daira": "Teniet El Abed",
    "pc": "05035"
  },
  {
    "code": "526",
    "fr": "Tighanimine",
    "ar": "تيغانمين",
    "wilaya": "05",
    "daira": "Arris",
    "pc": "05060"
  },
  {
    "code": "521",
    "fr": "Tigherghar",
    "ar": "تيغرغار",
    "wilaya": "05",
    "daira": "Menaa",
    "pc": "05059"
  },
  {
    "code": "550",
    "fr": "Timgad",
    "ar": "تيمقاد",
    "wilaya": "05",
    "daira": "Timgad",
    "pc": "05023"
  },
  {
    "code": "554",
    "fr": "Zana El Beïda",
    "ar": "زانة البيضاء",
    "wilaya": "05",
    "daira": "Seriana",
    "pc": "05071"
  },
  {
    "code": "624",
    "fr": "Adekar",
    "ar": "أدكار",
    "wilaya": "06",
    "daira": "Adekar",
    "pc": "06021"
  },
  {
    "code": "628",
    "fr": "Ait R'zine",
    "ar": "أيت رزين",
    "wilaya": "06",
    "daira": "Ighil Ali",
    "pc": "06013"
  },
  {
    "code": "647",
    "fr": "Ait-Smail",
    "ar": "أيت إسماعيل",
    "wilaya": "06",
    "daira": "Darguina",
    "pc": "06044"
  },
  {
    "code": "625",
    "fr": "Akbou",
    "ar": "أقبو",
    "wilaya": "06",
    "daira": "Akbou",
    "pc": "06001"
  },
  {
    "code": "642",
    "fr": "Akfadou",
    "ar": "أكفادو",
    "wilaya": "06",
    "daira": "Chemini",
    "pc": "06142"
  },
  {
    "code": "616",
    "fr": "Amalou",
    "ar": "أمالو",
    "wilaya": "06",
    "daira": "Seddouk",
    "pc": "06034"
  },
  {
    "code": "602",
    "fr": "Amizour",
    "ar": "أميزور",
    "wilaya": "06",
    "daira": "Amizour",
    "pc": "06008"
  },
  {
    "code": "622",
    "fr": "Aokas",
    "ar": "أوقاس",
    "wilaya": "06",
    "daira": "Aokas",
    "pc": "06007"
  },
  {
    "code": "634",
    "fr": "Barbacha",
    "ar": "برباشة",
    "wilaya": "06",
    "daira": "Barbacha",
    "pc": "06009"
  },
  {
    "code": "601",
    "fr": "Bejaia",
    "ar": "بجاية",
    "wilaya": "06",
    "daira": "Béjaïa",
    "pc": "06000"
  },
  {
    "code": "623",
    "fr": "Beni Djellil",
    "ar": "بني جليل",
    "wilaya": "06",
    "daira": "Amizour",
    "pc": "06067"
  },
  {
    "code": "635",
    "fr": "Beni K'sila",
    "ar": "بني كسيلة",
    "wilaya": "06",
    "daira": "Adekar",
    "pc": "06106"
  },
  {
    "code": "638",
    "fr": "Beni-Mallikeche",
    "ar": "بني مليكش",
    "wilaya": "06",
    "daira": "Beni Maouche",
    "pc": "06039"
  },
  {
    "code": "650",
    "fr": "Benimaouche",
    "ar": "بني معوش",
    "wilaya": "06",
    "daira": "Timezrit",
    "pc": "06024"
  },
  {
    "code": "652",
    "fr": "Boudjellil",
    "ar": "بو جليل",
    "wilaya": "06",
    "daira": "Tazmalt",
    "pc": "06018"
  },
  {
    "code": "637",
    "fr": "Bouhamza",
    "ar": "بوحمزة",
    "wilaya": "06",
    "daira": "Seddouk",
    "pc": "06031"
  },
  {
    "code": "648",
    "fr": "Boukhelifa",
    "ar": "بوخليفة",
    "wilaya": "06",
    "daira": "Tichy",
    "pc": "06059"
  },
  {
    "code": "605",
    "fr": "Chellata",
    "ar": "شلاطة",
    "wilaya": "06",
    "daira": "Akbou",
    "pc": "06052"
  },
  {
    "code": "629",
    "fr": "Chemini",
    "ar": "شميني",
    "wilaya": "06",
    "daira": "Chemini",
    "pc": "06022"
  },
  {
    "code": "620",
    "fr": "Darguina",
    "ar": "درقينة",
    "wilaya": "06",
    "daira": "Darguina",
    "pc": "06016"
  },
  {
    "code": "645",
    "fr": "Dra El Caid",
    "ar": "ذراع القايد",
    "wilaya": "06",
    "daira": "Kherrata",
    "pc": "06070"
  },
  {
    "code": "640",
    "fr": "El Kseur",
    "ar": "القصر",
    "wilaya": "06",
    "daira": "El Kseur",
    "pc": "06003"
  },
  {
    "code": "618",
    "fr": "Fenaia Il Maten",
    "ar": "فناية الماثن",
    "wilaya": "06",
    "daira": "El Kseur",
    "pc": "06041"
  },
  {
    "code": "603",
    "fr": "Feraoun",
    "ar": "فرعون",
    "wilaya": "06",
    "daira": "Amizour",
    "pc": "06033"
  },
  {
    "code": "617",
    "fr": "Ighil-Ali",
    "ar": "إغيل علي",
    "wilaya": "06",
    "daira": "Ighil Ali",
    "pc": "06014"
  },
  {
    "code": "615",
    "fr": "Ighram",
    "ar": "اغرم",
    "wilaya": "06",
    "daira": "Akbou",
    "pc": "06057"
  },
  {
    "code": "613",
    "fr": "Kendira",
    "ar": "كنديرة",
    "wilaya": "06",
    "daira": "Barbacha",
    "pc": "06032"
  },
  {
    "code": "644",
    "fr": "Kherrata",
    "ar": "خراطة",
    "wilaya": "06",
    "daira": "Kherrata",
    "pc": "06004"
  },
  {
    "code": "643",
    "fr": "Leflaye",
    "ar": "الفلاي",
    "wilaya": "06",
    "daira": "Sidi-Aïch",
    "pc": "06043"
  },
  {
    "code": "609",
    "fr": "M'cisna",
    "ar": "مسيسنة",
    "wilaya": "06",
    "daira": "Seddouk",
    "pc": "06038"
  },
  {
    "code": "641",
    "fr": "Melbou",
    "ar": "مالبو",
    "wilaya": "06",
    "daira": "Souk El Ténine",
    "pc": "06076"
  },
  {
    "code": "651",
    "fr": "Oued Ghir",
    "ar": "وادي غير",
    "wilaya": "06",
    "daira": "Béjaïa",
    "pc": "06017"
  },
  {
    "code": "636",
    "fr": "Ouzellaguen",
    "ar": "أوزلاقن",
    "wilaya": "06",
    "daira": "Ouzellaguen",
    "pc": "06010"
  },
  {
    "code": "626",
    "fr": "Seddouk",
    "ar": "صدوق",
    "wilaya": "06",
    "daira": "Seddouk",
    "pc": "06011"
  },
  {
    "code": "621",
    "fr": "Sidi Ayad",
    "ar": "سيدي عياد",
    "wilaya": "06",
    "daira": "Sidi-Aïch",
    "pc": "06085"
  },
  {
    "code": "639",
    "fr": "Sidi-Aich",
    "ar": "سيدي عيش",
    "wilaya": "06",
    "daira": "Sidi-Aïch",
    "pc": "06005"
  },
  {
    "code": "612",
    "fr": "Smaoun",
    "ar": "سمعون",
    "wilaya": "06",
    "daira": "Amizour",
    "pc": "06020"
  },
  {
    "code": "608",
    "fr": "Souk El Tenine",
    "ar": "سوق الاثنين",
    "wilaya": "06",
    "daira": "Souk El Ténine",
    "pc": "06012"
  },
  {
    "code": "630",
    "fr": "Souk Oufella",
    "ar": "سوق اوفلا",
    "wilaya": "06",
    "daira": "Chemini",
    "pc": "06036"
  },
  {
    "code": "633",
    "fr": "Tala Hamza",
    "ar": "تالة حمزة",
    "wilaya": "06",
    "daira": "Tichy",
    "pc": "06066"
  },
  {
    "code": "606",
    "fr": "Tamokra",
    "ar": "تامقرة",
    "wilaya": "06",
    "daira": "Akbou",
    "pc": "06109"
  },
  {
    "code": "646",
    "fr": "Tamridjet",
    "ar": "تامريجت",
    "wilaya": "06",
    "daira": "Souk El Ténine",
    "pc": "06077"
  },
  {
    "code": "604",
    "fr": "Taourit Ighil",
    "ar": "تاوريرت إغيل",
    "wilaya": "06",
    "daira": "Adekar",
    "pc": "06035"
  },
  {
    "code": "631",
    "fr": "Taskriout",
    "ar": "تاسكريوت",
    "wilaya": "06",
    "daira": "Darguina",
    "pc": "06015"
  },
  {
    "code": "627",
    "fr": "Tazmalt",
    "ar": "تازمالت",
    "wilaya": "06",
    "daira": "Tazmalt",
    "pc": "06006"
  },
  {
    "code": "632",
    "fr": "Tibane",
    "ar": "طيبان",
    "wilaya": "06",
    "daira": "Chemini",
    "pc": "06087"
  },
  {
    "code": "611",
    "fr": "Tichy",
    "ar": "تيشي",
    "wilaya": "06",
    "daira": "Tichy",
    "pc": "06023"
  },
  {
    "code": "614",
    "fr": "Tifra",
    "ar": "تيفرة",
    "wilaya": "06",
    "daira": "Sidi-Aïch",
    "pc": "06028"
  },
  {
    "code": "607",
    "fr": "Timezrit",
    "ar": "تيمزريت",
    "wilaya": "06",
    "daira": "Timezrit",
    "pc": "06019"
  },
  {
    "code": "610",
    "fr": "Tinebdar",
    "ar": "تينبدار",
    "wilaya": "06",
    "daira": "Sidi-Aïch",
    "pc": "06037"
  },
  {
    "code": "649",
    "fr": "Tizi-N'berber",
    "ar": "تيزي نبربر",
    "wilaya": "06",
    "daira": "Aokas",
    "pc": "06060"
  },
  {
    "code": "619",
    "fr": "Toudja",
    "ar": "توجة",
    "wilaya": "06",
    "daira": "El Kseur",
    "pc": "06030"
  },
  {
    "code": "714",
    "fr": "Aïn Naga",
    "ar": "عين الناقة",
    "wilaya": "07",
    "daira": "Sidi Okba",
    "pc": "07039"
  },
  {
    "code": "701",
    "fr": "Biskra",
    "ar": "بسكرة",
    "wilaya": "07",
    "daira": "Biskra",
    "pc": "07000"
  },
  {
    "code": "727",
    "fr": "Bordj Ben Azzouz",
    "ar": "برج بن عزوز",
    "wilaya": "07",
    "daira": "Tolga",
    "pc": "07021"
  },
  {
    "code": "729",
    "fr": "Bouchagroun",
    "ar": "بوشقرون",
    "wilaya": "07",
    "daira": "Tolga",
    "pc": "07022"
  },
  {
    "code": "704",
    "fr": "Chetma",
    "ar": "شتمة",
    "wilaya": "07",
    "daira": "Sidi Okba",
    "pc": "07024"
  },
  {
    "code": "716",
    "fr": "El Feïdh",
    "ar": "الفيض",
    "wilaya": "07",
    "daira": "Zeribet El Oued",
    "pc": "07026"
  },
  {
    "code": "731",
    "fr": "El Ghrous",
    "ar": "الغروس",
    "wilaya": "07",
    "daira": "Foughala",
    "pc": "07027"
  },
  {
    "code": "732",
    "fr": "El Hadjeb",
    "ar": "الحاجب",
    "wilaya": "07",
    "daira": "Biskra",
    "pc": "07037"
  },
  {
    "code": "713",
    "fr": "El Haouch",
    "ar": "الحوش",
    "wilaya": "07",
    "daira": "Sidi Okba",
    "pc": "07028"
  },
  {
    "code": "726",
    "fr": "Foughala",
    "ar": "فوغالة",
    "wilaya": "07",
    "daira": "Foughala",
    "pc": "07031"
  },
  {
    "code": "733",
    "fr": "Khangat Sidi Nadji",
    "ar": "خنقة سيدي ناجي",
    "wilaya": "07",
    "daira": "Zeribet El Oued",
    "pc": "07032"
  },
  {
    "code": "723",
    "fr": "Lichana",
    "ar": "ليشانة",
    "wilaya": "07",
    "daira": "Tolga",
    "pc": "07009"
  },
  {
    "code": "722",
    "fr": "Lioua",
    "ar": "ليوة",
    "wilaya": "07",
    "daira": "Ourlal",
    "pc": "07033"
  },
  {
    "code": "712",
    "fr": "M'Chounèche",
    "ar": "مشونش",
    "wilaya": "07",
    "daira": "M'Chouneche",
    "pc": "07010"
  },
  {
    "code": "725",
    "fr": "M'Lili",
    "ar": "أمليلي",
    "wilaya": "07",
    "daira": "Ourlal",
    "pc": "07068"
  },
  {
    "code": "730",
    "fr": "Mekhadma",
    "ar": "أمخادمة",
    "wilaya": "07",
    "daira": "Ourlal",
    "pc": "07034"
  },
  {
    "code": "728",
    "fr": "Meziraa",
    "ar": "المزيرعة",
    "wilaya": "07",
    "daira": "Zeribet El Oued",
    "pc": "07043"
  },
  {
    "code": "702",
    "fr": "Oumache",
    "ar": "أوماش",
    "wilaya": "07",
    "daira": "Ourlal",
    "pc": "07035"
  },
  {
    "code": "724",
    "fr": "Ourlal",
    "ar": "أورلال",
    "wilaya": "07",
    "daira": "Ourlal",
    "pc": "07011"
  },
  {
    "code": "711",
    "fr": "Sidi Okba",
    "ar": "سيدي عقبة",
    "wilaya": "07",
    "daira": "Sidi Okba",
    "pc": "07005"
  },
  {
    "code": "721",
    "fr": "Tolga",
    "ar": "طولقة",
    "wilaya": "07",
    "daira": "Tolga",
    "pc": "07003"
  },
  {
    "code": "715",
    "fr": "Zeribet El Oued",
    "ar": "زريبة الوادي",
    "wilaya": "07",
    "daira": "Zeribet El Oued",
    "pc": "07012"
  },
  {
    "code": "817",
    "fr": "Abadla",
    "ar": "العبادلة",
    "wilaya": "08",
    "daira": "Abadla",
    "pc": "08003"
  },
  {
    "code": "801",
    "fr": "Bechar",
    "ar": "بشار",
    "wilaya": "08",
    "daira": "Béchar",
    "pc": "08000"
  },
  {
    "code": "821",
    "fr": "Beni-Ounif",
    "ar": "بني ونيف",
    "wilaya": "08",
    "daira": "Beni Ounif",
    "pc": "08010"
  },
  {
    "code": "815",
    "fr": "Boukais",
    "ar": "بوكايس",
    "wilaya": "08",
    "daira": "Lahmar",
    "pc": "08034"
  },
  {
    "code": "802",
    "fr": "Erg-Ferradj",
    "ar": "عرق فراج",
    "wilaya": "08",
    "daira": "Abadla",
    "pc": "08023"
  },
  {
    "code": "810",
    "fr": "Kenadsa",
    "ar": "القنادسة",
    "wilaya": "08",
    "daira": "Kenadsa",
    "pc": "08011"
  },
  {
    "code": "806",
    "fr": "Lahmar",
    "ar": "لحمر",
    "wilaya": "08",
    "daira": "Lahmar",
    "pc": "08026"
  },
  {
    "code": "809",
    "fr": "Machraa-Houari-Boumediene",
    "ar": "مشرع هواري بومدين",
    "wilaya": "08",
    "daira": "Abadla",
    "pc": "08027"
  },
  {
    "code": "804",
    "fr": "Meridja",
    "ar": "المريجة",
    "wilaya": "08",
    "daira": "Kenadsa",
    "pc": "08041"
  },
  {
    "code": "816",
    "fr": "Mogheul",
    "ar": "موغل",
    "wilaya": "08",
    "daira": "Lahmar",
    "pc": "08042"
  },
  {
    "code": "5206",
    "fr": "Tabelbala",
    "ar": "تبلبالة",
    "wilaya": "52",
    "daira": "Tabelbala",
    "pc": "52029"
  },
  {
    "code": "813",
    "fr": "Taghit",
    "ar": "تاغيت",
    "wilaya": "08",
    "daira": "Taghit",
    "pc": "08030"
  },
  {
    "code": "928",
    "fr": "Ain Romana",
    "ar": "عين الرمانة",
    "wilaya": "09",
    "daira": "Mouzaïa",
    "pc": "09023"
  },
  {
    "code": "925",
    "fr": "Beni Mered",
    "ar": "بني مراد",
    "wilaya": "09",
    "daira": "Ouled Yaïch",
    "pc": "09003"
  },
  {
    "code": "923",
    "fr": "Beni-Tamou",
    "ar": "بني تامو",
    "wilaya": "09",
    "daira": "Oued Alleug",
    "pc": "09024"
  },
  {
    "code": "913",
    "fr": "Benkhelil",
    "ar": "بن خليل",
    "wilaya": "09",
    "daira": "Oued Alleug",
    "pc": "09025"
  },
  {
    "code": "901",
    "fr": "Blida",
    "ar": "البليدة",
    "wilaya": "09",
    "daira": "Blida",
    "pc": "09000"
  },
  {
    "code": "924",
    "fr": "Bouarfa",
    "ar": "بوعرفة",
    "wilaya": "09",
    "daira": "Blida",
    "pc": "09019"
  },
  {
    "code": "920",
    "fr": "Boufarik",
    "ar": "بوفاريك",
    "wilaya": "09",
    "daira": "Boufarik",
    "pc": "09001"
  },
  {
    "code": "926",
    "fr": "Bougara",
    "ar": "بوقرة",
    "wilaya": "09",
    "daira": "Bougara",
    "pc": "09008"
  },
  {
    "code": "903",
    "fr": "Bouinan",
    "ar": "بوعينان",
    "wilaya": "09",
    "daira": "Bouinan",
    "pc": "09020"
  },
  {
    "code": "902",
    "fr": "Chebli",
    "ar": "الشبلي",
    "wilaya": "09",
    "daira": "Bouinan",
    "pc": "09009"
  },
  {
    "code": "911",
    "fr": "Chiffa",
    "ar": "الشفة",
    "wilaya": "09",
    "daira": "Mouzaïa",
    "pc": "09010"
  },
  {
    "code": "908",
    "fr": "Chrea",
    "ar": "الشريعة",
    "wilaya": "09",
    "daira": "Ouled Yaïch",
    "pc": "09027"
  },
  {
    "code": "929",
    "fr": "Djebabra",
    "ar": "جبابرة",
    "wilaya": "09",
    "daira": "Meftah",
    "pc": "09028"
  },
  {
    "code": "910",
    "fr": "El-Affroun",
    "ar": "العفرون",
    "wilaya": "09",
    "daira": "El Affroun",
    "pc": "09011"
  },
  {
    "code": "927",
    "fr": "Guerrouaou",
    "ar": "قرواو",
    "wilaya": "09",
    "daira": "Boufarik",
    "pc": "09029"
  },
  {
    "code": "912",
    "fr": "Hammam Elouane",
    "ar": "حمام ملوان",
    "wilaya": "09",
    "daira": "Bougara",
    "pc": "09030"
  },
  {
    "code": "921",
    "fr": "Larbaa",
    "ar": "الأربعاء",
    "wilaya": "09",
    "daira": "Larbaâ",
    "pc": "09002"
  },
  {
    "code": "918",
    "fr": "Meftah",
    "ar": "مفتاح",
    "wilaya": "09",
    "daira": "Meftah",
    "pc": "09012"
  },
  {
    "code": "916",
    "fr": "Mouzaia",
    "ar": "موزاية",
    "wilaya": "09",
    "daira": "Mouzaïa",
    "pc": "09013"
  },
  {
    "code": "922",
    "fr": "Oued Djer",
    "ar": "وادي جر",
    "wilaya": "09",
    "daira": "El Affroun",
    "pc": "09032"
  },
  {
    "code": "904",
    "fr": "Oued El Alleug",
    "ar": "وادي العلايق",
    "wilaya": "09",
    "daira": "Oued Alleug",
    "pc": "09014"
  },
  {
    "code": "919",
    "fr": "Ouled Slama",
    "ar": "اولاد سلامة",
    "wilaya": "09",
    "daira": "Bougara",
    "pc": "09033"
  },
  {
    "code": "907",
    "fr": "Ouled Yaich",
    "ar": "أولاد يعيش",
    "wilaya": "09",
    "daira": "Ouled Yaïch",
    "pc": "09015"
  },
  {
    "code": "917",
    "fr": "Souhane",
    "ar": "صوحان",
    "wilaya": "09",
    "daira": "Larbaâ",
    "pc": "09034"
  },
  {
    "code": "914",
    "fr": "Soumaa",
    "ar": "الصومعة",
    "wilaya": "09",
    "daira": "Boufarik",
    "pc": "09022"
  },
  {
    "code": "1027",
    "fr": "Aghbalou",
    "ar": "أغبالو",
    "wilaya": "10",
    "daira": "M'Chedallah",
    "pc": "10007"
  },
  {
    "code": "1022",
    "fr": "Ahl El Ksar",
    "ar": "أهل القصر",
    "wilaya": "10",
    "daira": "Bechloul",
    "pc": "10008"
  },
  {
    "code": "1025",
    "fr": "Ain El Hadjar",
    "ar": "عين الحجر",
    "wilaya": "10",
    "daira": "Aïn Bessem",
    "pc": "10031"
  },
  {
    "code": "1041",
    "fr": "Ain Laloui",
    "ar": "عين العلوي",
    "wilaya": "10",
    "daira": "Aïn Bessem",
    "pc": "10032"
  },
  {
    "code": "1029",
    "fr": "Ain Turk",
    "ar": "عين الترك",
    "wilaya": "10",
    "daira": "Bouira",
    "pc": "10033"
  },
  {
    "code": "1035",
    "fr": "Ain-Bessem",
    "ar": "عين بسام",
    "wilaya": "10",
    "daira": "Aïn Bessem",
    "pc": "10005"
  },
  {
    "code": "1008",
    "fr": "Ait Laaziz",
    "ar": "أيت لعزيز",
    "wilaya": "10",
    "daira": "Bouira",
    "pc": "10034"
  },
  {
    "code": "1016",
    "fr": "Aomar",
    "ar": "أعمر",
    "wilaya": "10",
    "daira": "Kadiria",
    "pc": "10010"
  },
  {
    "code": "1043",
    "fr": "Ath Mansour",
    "ar": "آث منصور",
    "wilaya": "10",
    "daira": "M'Chedallah",
    "pc": "10011"
  },
  {
    "code": "1033",
    "fr": "Bechloul",
    "ar": "بشلول",
    "wilaya": "10",
    "daira": "Bechloul",
    "pc": "10012"
  },
  {
    "code": "1036",
    "fr": "Bir Ghbalou",
    "ar": "بئر غبالو",
    "wilaya": "10",
    "daira": "Bir Ghbalou",
    "pc": "10013"
  },
  {
    "code": "1018",
    "fr": "Bordj Okhriss",
    "ar": "برج أوخريص",
    "wilaya": "10",
    "daira": "Bordj Okhriss",
    "pc": "10014"
  },
  {
    "code": "1023",
    "fr": "Bouderbala",
    "ar": "بودربالة",
    "wilaya": "10",
    "daira": "Lakhdaria",
    "pc": "10016"
  },
  {
    "code": "1001",
    "fr": "Bouira",
    "ar": "البويرة",
    "wilaya": "10",
    "daira": "Bouira",
    "pc": "10000"
  },
  {
    "code": "1034",
    "fr": "Boukram",
    "ar": "بوكرم",
    "wilaya": "10",
    "daira": "Lakhdaria",
    "pc": "10054"
  },
  {
    "code": "1017",
    "fr": "Chorfa",
    "ar": "شرفة",
    "wilaya": "10",
    "daira": "M'Chedallah",
    "pc": "10019"
  },
  {
    "code": "1031",
    "fr": "Dechmia",
    "ar": "الدشمية",
    "wilaya": "10",
    "daira": "Sour El Ghozlane",
    "pc": "10057"
  },
  {
    "code": "1007",
    "fr": "Dirah",
    "ar": "ديرة",
    "wilaya": "10",
    "daira": "Sour El Ghozlane",
    "pc": "10020"
  },
  {
    "code": "1026",
    "fr": "Djebahia",
    "ar": "جباحية",
    "wilaya": "10",
    "daira": "Kadiria",
    "pc": "10036"
  },
  {
    "code": "1019",
    "fr": "El Adjiba",
    "ar": "العجيبة",
    "wilaya": "10",
    "daira": "Bechloul",
    "pc": "10021"
  },
  {
    "code": "1002",
    "fr": "El Asnam",
    "ar": "الأسنام",
    "wilaya": "10",
    "daira": "Bechloul",
    "pc": "10022"
  },
  {
    "code": "1015",
    "fr": "El Hachimia",
    "ar": "الهاشمية",
    "wilaya": "10",
    "daira": "El Hachimia",
    "pc": "10023"
  },
  {
    "code": "1021",
    "fr": "El Khabouzia",
    "ar": "الخبوزية",
    "wilaya": "10",
    "daira": "Bir Ghbalou",
    "pc": "10038"
  },
  {
    "code": "1020",
    "fr": "El-Hakimia",
    "ar": "الحاكمية",
    "wilaya": "10",
    "daira": "Sour El Ghozlane",
    "pc": "10058"
  },
  {
    "code": "1044",
    "fr": "El-Mokrani",
    "ar": "المقراني",
    "wilaya": "10",
    "daira": "Souk El Khemis",
    "pc": "10060"
  },
  {
    "code": "1003",
    "fr": "Guerrouma",
    "ar": "قرومة",
    "wilaya": "10",
    "daira": "Lakhdaria",
    "pc": "10037"
  },
  {
    "code": "1042",
    "fr": "Hadjera Zerga",
    "ar": "الحجرة الزرقاء",
    "wilaya": "10",
    "daira": "Bordj Okhriss",
    "pc": "10065"
  },
  {
    "code": "1012",
    "fr": "Haizer",
    "ar": "حيزر",
    "wilaya": "10",
    "daira": "Haizer",
    "pc": "10024"
  },
  {
    "code": "1006",
    "fr": "Hanif",
    "ar": "حنيف",
    "wilaya": "10",
    "daira": "M'Chedallah",
    "pc": "10030"
  },
  {
    "code": "1005",
    "fr": "Kadiria",
    "ar": "قادرية",
    "wilaya": "10",
    "daira": "Kadiria",
    "pc": "10006"
  },
  {
    "code": "1013",
    "fr": "Lakhdaria",
    "ar": "الأخضرية",
    "wilaya": "10",
    "daira": "Lakhdaria",
    "pc": "10002"
  },
  {
    "code": "1037",
    "fr": "M Chedallah",
    "ar": "أمشدالة",
    "wilaya": "10",
    "daira": "M'Chedallah",
    "pc": "10003"
  },
  {
    "code": "1014",
    "fr": "Maala",
    "ar": "معلة",
    "wilaya": "10",
    "daira": "Lakhdaria",
    "pc": "10039"
  },
  {
    "code": "1039",
    "fr": "Maamora",
    "ar": "المعمورة",
    "wilaya": "10",
    "daira": "Sour El Ghozlane",
    "pc": "10071"
  },
  {
    "code": "1011",
    "fr": "Mezdour",
    "ar": "مزدور",
    "wilaya": "10",
    "daira": "Bordj Okhriss",
    "pc": "10040"
  },
  {
    "code": "1045",
    "fr": "Oued El Berdi",
    "ar": "وادي البردي",
    "wilaya": "10",
    "daira": "El Hachimia",
    "pc": "10075"
  },
  {
    "code": "1040",
    "fr": "Ouled Rached",
    "ar": "أولاد راشد",
    "wilaya": "10",
    "daira": "Bechloul",
    "pc": "10076"
  },
  {
    "code": "1010",
    "fr": "Raouraoua",
    "ar": "روراوة",
    "wilaya": "10",
    "daira": "Bir Ghbalou",
    "pc": "10042"
  },
  {
    "code": "1032",
    "fr": "Ridane",
    "ar": "ريدان",
    "wilaya": "10",
    "daira": "Sour El Ghozlane",
    "pc": "10083"
  },
  {
    "code": "1030",
    "fr": "Saharidj",
    "ar": "سحاريج",
    "wilaya": "10",
    "daira": "M'Chedallah",
    "pc": "10043"
  },
  {
    "code": "1004",
    "fr": "Souk El Khemis",
    "ar": "سوق الخميس",
    "wilaya": "10",
    "daira": "Souk El Khemis",
    "pc": "10044"
  },
  {
    "code": "1038",
    "fr": "Sour El Ghozlane",
    "ar": "سور الغزلان",
    "wilaya": "10",
    "daira": "Sour El Ghozlane",
    "pc": "10004"
  },
  {
    "code": "1009",
    "fr": "Taghzout",
    "ar": "تاغزوت",
    "wilaya": "10",
    "daira": "Haizer",
    "pc": "10055"
  },
  {
    "code": "1028",
    "fr": "Taguedite",
    "ar": "تاقديت",
    "wilaya": "10",
    "daira": "Bordj Okhriss",
    "pc": "10045"
  },
  {
    "code": "1024",
    "fr": "Z'barbar",
    "ar": "زبربر",
    "wilaya": "10",
    "daira": "Lakhdaria",
    "pc": "10047"
  },
  {
    "code": "1102",
    "fr": "Abelsa",
    "ar": "ابلسة",
    "wilaya": "11",
    "daira": "Abalessa",
    "pc": "11012"
  },
  {
    "code": "1109",
    "fr": "Ain Amguel",
    "ar": "عين امقل",
    "wilaya": "11",
    "daira": "Tamanrasset",
    "pc": "11003"
  },
  {
    "code": "1105",
    "fr": "Idles",
    "ar": "أدلس",
    "wilaya": "11",
    "daira": "Tazrouk",
    "pc": "11020"
  },
  {
    "code": "1101",
    "fr": "Tamanrasset",
    "ar": "تمنراست",
    "wilaya": "11",
    "daira": "Tamanrasset",
    "pc": "11000"
  },
  {
    "code": "1106",
    "fr": "Tazrouk",
    "ar": "تاظروك",
    "wilaya": "11",
    "daira": "Tazrouk",
    "pc": "11010"
  },
  {
    "code": "1223",
    "fr": "Ain Zerga",
    "ar": "عين الزرقاء",
    "wilaya": "12",
    "daira": "Ouenza",
    "pc": "12008"
  },
  {
    "code": "1226",
    "fr": "Bedjene",
    "ar": "بجن",
    "wilaya": "12",
    "daira": "El Ogla",
    "pc": "12035"
  },
  {
    "code": "1217",
    "fr": "Bekkaria",
    "ar": "بكارية",
    "wilaya": "12",
    "daira": "El Kouif",
    "pc": "12019"
  },
  {
    "code": "1214",
    "fr": "Bir Dheheb",
    "ar": "بئر الذهب",
    "wilaya": "12",
    "daira": "Morsott",
    "pc": "12031"
  },
  {
    "code": "1210",
    "fr": "Bir Mokkadem",
    "ar": "بئر مقدم",
    "wilaya": "12",
    "daira": "Bir Mokkadem",
    "pc": "12011"
  },
  {
    "code": "1218",
    "fr": "Boukhadra",
    "ar": "بوخضرة",
    "wilaya": "12",
    "daira": "El Aouinet",
    "pc": "12012"
  },
  {
    "code": "1225",
    "fr": "Boulhaf Dyr",
    "ar": "بولحاف الدير",
    "wilaya": "12",
    "daira": "El Kouif",
    "pc": "12039"
  },
  {
    "code": "1203",
    "fr": "Cheria",
    "ar": "الشريعة",
    "wilaya": "12",
    "daira": "Cheria",
    "pc": "12002"
  },
  {
    "code": "1211",
    "fr": "El Kouif",
    "ar": "الكويف",
    "wilaya": "12",
    "daira": "El Kouif",
    "pc": "12006"
  },
  {
    "code": "1220",
    "fr": "El Ma Labiod",
    "ar": "الماء الأبيض",
    "wilaya": "12",
    "daira": "El Ma Labiod",
    "pc": "12014"
  },
  {
    "code": "1224",
    "fr": "El Meridj",
    "ar": "المريج",
    "wilaya": "12",
    "daira": "Ouenza",
    "pc": "12023"
  },
  {
    "code": "1227",
    "fr": "El Mezeraa",
    "ar": "المزرعة",
    "wilaya": "12",
    "daira": "El Ogla",
    "pc": "12042"
  },
  {
    "code": "1213",
    "fr": "El Ogla",
    "ar": "العقلة",
    "wilaya": "12",
    "daira": "El Ogla",
    "pc": "12015"
  },
  {
    "code": "1205",
    "fr": "El Aouinet",
    "ar": "العوينات",
    "wilaya": "12",
    "daira": "El Aouinet",
    "pc": "12005"
  },
  {
    "code": "1206",
    "fr": "Lahouidjbet",
    "ar": "الحويجبات",
    "wilaya": "12",
    "daira": "El Ma Labiod",
    "pc": "12038"
  },
  {
    "code": "1216",
    "fr": "Gourrigueur",
    "ar": "قريقر",
    "wilaya": "12",
    "daira": "Bir Mokkadem",
    "pc": "12046"
  },
  {
    "code": "1208",
    "fr": "Hammamet",
    "ar": "الحمامات",
    "wilaya": "12",
    "daira": "Bir Mokkadem",
    "pc": "12016"
  },
  {
    "code": "1212",
    "fr": "Morsott",
    "ar": "مرسط",
    "wilaya": "12",
    "daira": "Morsott",
    "pc": "12017"
  },
  {
    "code": "1219",
    "fr": "Ouenza",
    "ar": "الونزة",
    "wilaya": "12",
    "daira": "Ouenza",
    "pc": "12003"
  },
  {
    "code": "1221",
    "fr": "Oum Ali",
    "ar": "أم علي",
    "wilaya": "12",
    "daira": "Oum Ali",
    "pc": "12027"
  },
  {
    "code": "1207",
    "fr": "Safsaf El Ouesra",
    "ar": "صفصاف الوسرى",
    "wilaya": "12",
    "daira": "Oum Ali",
    "pc": "12037"
  },
  {
    "code": "1204",
    "fr": "Stah Guentis",
    "ar": "السطح قنتيس",
    "wilaya": "12",
    "daira": "El Ogla",
    "pc": "12032"
  },
  {
    "code": "1201",
    "fr": "Tébessa",
    "ar": "تبسة",
    "wilaya": "12",
    "daira": "Tébessa",
    "pc": "12000"
  },
  {
    "code": "1222",
    "fr": "Thlidjene",
    "ar": "ثليجان",
    "wilaya": "12",
    "daira": "Cheria",
    "pc": "12053"
  },
  {
    "code": "1331",
    "fr": "Aïn Fetah",
    "ar": "عين فتاح",
    "wilaya": "13",
    "daira": "Fellaoucène",
    "pc": "13028"
  },
  {
    "code": "1312",
    "fr": "Ain Fezza",
    "ar": "عين فزة",
    "wilaya": "13",
    "daira": "Chetouane",
    "pc": "13022"
  },
  {
    "code": "1349",
    "fr": "Aïn Ghoraba",
    "ar": "عين الغرابة",
    "wilaya": "13",
    "daira": "Mansourah",
    "pc": "13023"
  },
  {
    "code": "1353",
    "fr": "Ain Kebira",
    "ar": "العين الكبيرة",
    "wilaya": "13",
    "daira": "Fellaoucène",
    "pc": "13053"
  },
  {
    "code": "1325",
    "fr": "Ain Nehala",
    "ar": "عين النحالة",
    "wilaya": "13",
    "daira": "Aïn Tallout",
    "pc": "13054"
  },
  {
    "code": "1303",
    "fr": "Aïn Tallout",
    "ar": "عين تالوت",
    "wilaya": "13",
    "daira": "Aïn Tallout",
    "pc": "13012"
  },
  {
    "code": "1315",
    "fr": "Ain Youcef",
    "ar": "عين يوسف",
    "wilaya": "13",
    "daira": "Remchi",
    "pc": "13013"
  },
  {
    "code": "1314",
    "fr": "Amieur",
    "ar": "عمير",
    "wilaya": "13",
    "daira": "Chetouane",
    "pc": "13058"
  },
  {
    "code": "1321",
    "fr": "Azaïls",
    "ar": "لعزايل",
    "wilaya": "13",
    "daira": "Béni Snous",
    "pc": "13080"
  },
  {
    "code": "1318",
    "fr": "Bab El Assa",
    "ar": "باب العسة",
    "wilaya": "13",
    "daira": "Bab El Assa",
    "pc": "13014"
  },
  {
    "code": "1342",
    "fr": "Béni Bahdel",
    "ar": "بني بحدل",
    "wilaya": "13",
    "daira": "Béni Snous",
    "pc": "13060"
  },
  {
    "code": "1338",
    "fr": "Béni Boussaïd",
    "ar": "بني بوسعيد",
    "wilaya": "13",
    "daira": "Béni Boussaïd",
    "pc": "13049"
  },
  {
    "code": "1348",
    "fr": "Béni Khellad",
    "ar": "بني خلاد",
    "wilaya": "13",
    "daira": "Honaïne",
    "pc": "13074"
  },
  {
    "code": "1302",
    "fr": "Béni Mester",
    "ar": "بني مستر",
    "wilaya": "13",
    "daira": "Mansourah",
    "pc": "13061"
  },
  {
    "code": "1336",
    "fr": "Béni Ouarsous",
    "ar": "بني ورسوس",
    "wilaya": "13",
    "daira": "Remchi",
    "pc": "13025"
  },
  {
    "code": "1352",
    "fr": "Béni Semiel",
    "ar": "بني صميل",
    "wilaya": "13",
    "daira": "Ouled Mimoun",
    "pc": "13086"
  },
  {
    "code": "1317",
    "fr": "Béni Snous",
    "ar": "بني سنوس",
    "wilaya": "13",
    "daira": "Béni Snous",
    "pc": "13037"
  },
  {
    "code": "1324",
    "fr": "Bensekrane",
    "ar": "بن سكران",
    "wilaya": "13",
    "daira": "Bensekrane",
    "pc": "13008"
  },
  {
    "code": "1347",
    "fr": "Bouhlou",
    "ar": "بوحلو",
    "wilaya": "13",
    "daira": "Sabra",
    "pc": "13026"
  },
  {
    "code": "1350",
    "fr": "Chetouane",
    "ar": "شتوان",
    "wilaya": "13",
    "daira": "Chetouane",
    "pc": "13048"
  },
  {
    "code": "1319",
    "fr": "Dar Yaghmouracène",
    "ar": "دار يغمراسن",
    "wilaya": "13",
    "daira": "Ghazaouet",
    "pc": "13032"
  },
  {
    "code": "1309",
    "fr": "Djebala",
    "ar": "جبالة",
    "wilaya": "13",
    "daira": "Nédroma",
    "pc": "13029"
  },
  {
    "code": "1305",
    "fr": "El Fehoul",
    "ar": "الفحول",
    "wilaya": "13",
    "daira": "Remchi",
    "pc": "13033"
  },
  {
    "code": "1320",
    "fr": "Fellaoucène",
    "ar": "فلاوسن",
    "wilaya": "13",
    "daira": "Fellaoucène",
    "pc": "13035"
  },
  {
    "code": "1307",
    "fr": "Ghazaouet",
    "ar": "الغزوات",
    "wilaya": "13",
    "daira": "Ghazaouet",
    "pc": "13002"
  },
  {
    "code": "1328",
    "fr": "Hammam Boughrara",
    "ar": "حمام بوغرارة",
    "wilaya": "13",
    "daira": "Maghnia",
    "pc": "13036"
  },
  {
    "code": "1326",
    "fr": "Hennaya",
    "ar": "الحناية",
    "wilaya": "13",
    "daira": "Hennaya",
    "pc": "13009"
  },
  {
    "code": "1344",
    "fr": "Honaïne",
    "ar": "حنين",
    "wilaya": "13",
    "daira": "Honaïne",
    "pc": "13015"
  },
  {
    "code": "1330",
    "fr": "Msirda Fouaga",
    "ar": "مسيردة الفواقة",
    "wilaya": "13",
    "daira": "Marsa Ben M'Hidi",
    "pc": "13024"
  },
  {
    "code": "1327",
    "fr": "Maghnia",
    "ar": "مغنية",
    "wilaya": "13",
    "daira": "Maghnia",
    "pc": "13001"
  },
  {
    "code": "1351",
    "fr": "Mansourah",
    "ar": "المنصورة",
    "wilaya": "13",
    "daira": "Mansourah",
    "pc": "13016"
  },
  {
    "code": "1339",
    "fr": "Marsa Ben M'Hidi",
    "ar": "مرسى بن مهيدي",
    "wilaya": "13",
    "daira": "Marsa Ben M'Hidi",
    "pc": "13017"
  },
  {
    "code": "1340",
    "fr": "Nédroma",
    "ar": "ندرومة",
    "wilaya": "13",
    "daira": "Nédroma",
    "pc": "13004"
  },
  {
    "code": "1311",
    "fr": "Oued Lakhdar",
    "ar": "وادي الأخضر",
    "wilaya": "13",
    "daira": "Ouled Mimoun",
    "pc": "13068"
  },
  {
    "code": "1313",
    "fr": "Ouled Mimoun",
    "ar": "أولاد ميمون",
    "wilaya": "13",
    "daira": "Ouled Mimoun",
    "pc": "13010"
  },
  {
    "code": "1346",
    "fr": "Ouled Riyah",
    "ar": "أولاد رياح",
    "wilaya": "13",
    "daira": "Hennaya",
    "pc": "13070"
  },
  {
    "code": "1304",
    "fr": "Remchi",
    "ar": "الرمشي",
    "wilaya": "13",
    "daira": "Remchi",
    "pc": "13005"
  },
  {
    "code": "1306",
    "fr": "Sabra",
    "ar": "صبرة",
    "wilaya": "13",
    "daira": "Sabra",
    "pc": "13011"
  },
  {
    "code": "1322",
    "fr": "Sebaa Chioukh",
    "ar": "السبعة شيوخ",
    "wilaya": "13",
    "daira": "Remchi",
    "pc": "13042"
  },
  {
    "code": "1335",
    "fr": "Sebdou",
    "ar": "سبدو",
    "wilaya": "13",
    "daira": "Sebdou",
    "pc": "13006"
  },
  {
    "code": "1334",
    "fr": "Sidi Abdelli",
    "ar": "سيدي العبدلي",
    "wilaya": "13",
    "daira": "Bensekrane",
    "pc": "13019"
  },
  {
    "code": "1337",
    "fr": "Sidi Medjahed",
    "ar": "سيدي مجاهد",
    "wilaya": "13",
    "daira": "Béni Boussaïd",
    "pc": "13044"
  },
  {
    "code": "1329",
    "fr": "Souahlia",
    "ar": "السواحلية",
    "wilaya": "13",
    "daira": "Ghazaouet",
    "pc": "13020"
  },
  {
    "code": "1308",
    "fr": "Souani",
    "ar": "السواني",
    "wilaya": "13",
    "daira": "Bab El Assa",
    "pc": "13046"
  },
  {
    "code": "1333",
    "fr": "Souk Thlata",
    "ar": "سوق الثلاثاء",
    "wilaya": "13",
    "daira": "Bab El Assa",
    "pc": "13078"
  },
  {
    "code": "1323",
    "fr": "Tirni Béni Hediel",
    "ar": "تيرني بني هديل",
    "wilaya": "13",
    "daira": "Mansourah",
    "pc": "13079"
  },
  {
    "code": "1345",
    "fr": "Tianet",
    "ar": "تيانت",
    "wilaya": "13",
    "daira": "Ghazaouet",
    "pc": "13047"
  },
  {
    "code": "1301",
    "fr": "Tlemcen",
    "ar": "تلمسان",
    "wilaya": "13",
    "daira": "Tlemcen",
    "pc": "13000"
  },
  {
    "code": "1316",
    "fr": "Zenata",
    "ar": "زناتة",
    "wilaya": "13",
    "daira": "Hennaya",
    "pc": "13051"
  },
  {
    "code": "1403",
    "fr": "Aïn Bouchekif",
    "ar": "عين بوشقيف",
    "wilaya": "14",
    "daira": "Dahmouni",
    "pc": "14040"
  },
  {
    "code": "1406",
    "fr": "Aïn Deheb",
    "ar": "عين الذهب",
    "wilaya": "14",
    "daira": "Aïn Deheb",
    "pc": "14007"
  },
  {
    "code": "1405",
    "fr": "Aïn Dzarit",
    "ar": "عين دزاريت",
    "wilaya": "14",
    "daira": "Mahdia",
    "pc": "14017"
  },
  {
    "code": "1418",
    "fr": "Aïn El Hadid",
    "ar": "عين الحديد",
    "wilaya": "14",
    "daira": "Frenda",
    "pc": "14008"
  },
  {
    "code": "1428",
    "fr": "Aïn Kermes",
    "ar": "عين كرمس",
    "wilaya": "14",
    "daira": "Aïn Kermes",
    "pc": "14009"
  },
  {
    "code": "1436",
    "fr": "Chehaïma",
    "ar": "شحيمة",
    "wilaya": "14",
    "daira": "Aïn Deheb",
    "pc": "14046"
  },
  {
    "code": "1413",
    "fr": "Dahmouni",
    "ar": "الدحموني",
    "wilaya": "14",
    "daira": "Dahmouni",
    "pc": "14010"
  },
  {
    "code": "1419",
    "fr": "Djebilet Rosfa",
    "ar": "جبيلة الرصفاء",
    "wilaya": "14",
    "daira": "Aïn Kermes",
    "pc": "14061"
  },
  {
    "code": "1424",
    "fr": "Djileli Ben Amar",
    "ar": "جيلالي بن عمار",
    "wilaya": "14",
    "daira": "Mechraa Sfa",
    "pc": "14048"
  },
  {
    "code": "1441",
    "fr": "Faïdja",
    "ar": "الفايجة",
    "wilaya": "14",
    "daira": "Sougueur",
    "pc": "14049"
  },
  {
    "code": "1427",
    "fr": "Frenda",
    "ar": "فرندة",
    "wilaya": "14",
    "daira": "Frenda",
    "pc": "14001"
  },
  {
    "code": "1422",
    "fr": "Guertoufa",
    "ar": "قرطوفة",
    "wilaya": "14",
    "daira": "Rahouia",
    "pc": "14019"
  },
  {
    "code": "1410",
    "fr": "Madna",
    "ar": "مادنة",
    "wilaya": "14",
    "daira": "Aïn Kermes",
    "pc": "14055"
  },
  {
    "code": "1415",
    "fr": "Mahdia",
    "ar": "مهدية",
    "wilaya": "14",
    "daira": "Mahdia",
    "pc": "14004"
  },
  {
    "code": "1434",
    "fr": "Mechraa Sfa",
    "ar": "مشرع الصفا",
    "wilaya": "14",
    "daira": "Mechraa Sfa",
    "pc": "14012"
  },
  {
    "code": "1408",
    "fr": "Médrissa",
    "ar": "مدريسة",
    "wilaya": "14",
    "daira": "Aïn Kermes",
    "pc": "14013"
  },
  {
    "code": "1402",
    "fr": "Medroussa",
    "ar": "مدروسة",
    "wilaya": "14",
    "daira": "Medroussa",
    "pc": "14023"
  },
  {
    "code": "1421",
    "fr": "Meghila",
    "ar": "مغيلة",
    "wilaya": "14",
    "daira": "Meghila",
    "pc": "14024"
  },
  {
    "code": "1412",
    "fr": "Mellakou",
    "ar": "ملاكو",
    "wilaya": "14",
    "daira": "Medroussa",
    "pc": "14025"
  },
  {
    "code": "1431",
    "fr": "Nadorah",
    "ar": "الناظورة",
    "wilaya": "14",
    "daira": "Mahdia",
    "pc": "14058"
  },
  {
    "code": "1420",
    "fr": "Naïma",
    "ar": "النعيمة",
    "wilaya": "14",
    "daira": "Aïn Deheb",
    "pc": "14060"
  },
  {
    "code": "1433",
    "fr": "Oued Lili",
    "ar": "وادي ليلي",
    "wilaya": "14",
    "daira": "Oued Lili",
    "pc": "14014"
  },
  {
    "code": "1414",
    "fr": "Rahouia",
    "ar": "الرحوية",
    "wilaya": "14",
    "daira": "Rahouia",
    "pc": "14005"
  },
  {
    "code": "1425",
    "fr": "Sebaïne",
    "ar": "سبعين",
    "wilaya": "14",
    "daira": "Mahdia",
    "pc": "14030"
  },
  {
    "code": "1411",
    "fr": "Sebt",
    "ar": "السبت",
    "wilaya": "14",
    "daira": "Meghila",
    "pc": "14062"
  },
  {
    "code": "1417",
    "fr": "Sidi Abdelghani",
    "ar": "سيدي عبد الغني",
    "wilaya": "14",
    "daira": "Sougueur",
    "pc": "14027"
  },
  {
    "code": "1438",
    "fr": "Sidi Abderrahmane",
    "ar": "سيدي عبد الرحمان",
    "wilaya": "14",
    "daira": "Aïn Kermes",
    "pc": "14028"
  },
  {
    "code": "1404",
    "fr": "Sidi Ali Mellal",
    "ar": "سيدي علي ملال",
    "wilaya": "14",
    "daira": "Oued Lili",
    "pc": "14064"
  },
  {
    "code": "1407",
    "fr": "Sidi Bakhti",
    "ar": "سيدي بختي",
    "wilaya": "14",
    "daira": "Medroussa",
    "pc": "14065"
  },
  {
    "code": "1423",
    "fr": "Sidi Hosni",
    "ar": "سيدي حسني",
    "wilaya": "14",
    "daira": "Meghila",
    "pc": "14029"
  },
  {
    "code": "1416",
    "fr": "Sougueur",
    "ar": "السوقر",
    "wilaya": "14",
    "daira": "Sougueur",
    "pc": "14003"
  },
  {
    "code": "1432",
    "fr": "Tagdemt",
    "ar": "تاقدمت",
    "wilaya": "14",
    "daira": "Mechraa Sfa",
    "pc": "14068"
  },
  {
    "code": "1437",
    "fr": "Takhemaret",
    "ar": "تخمارت",
    "wilaya": "14",
    "daira": "Frenda",
    "pc": "14015"
  },
  {
    "code": "1401",
    "fr": "Tiaret",
    "ar": "تيارت",
    "wilaya": "14",
    "daira": "Tiaret",
    "pc": "14000"
  },
  {
    "code": "1442",
    "fr": "Tidda",
    "ar": "تيدة",
    "wilaya": "14",
    "daira": "Oued Lili",
    "pc": "14071"
  },
  {
    "code": "1426",
    "fr": "Tousnina",
    "ar": "توسنينة",
    "wilaya": "14",
    "daira": "Sougueur",
    "pc": "14037"
  },
  {
    "code": "1531",
    "fr": "Abi-Youcef",
    "ar": "أبي يوسف",
    "wilaya": "15",
    "daira": "Aïn El Hammam",
    "pc": "15128"
  },
  {
    "code": "1553",
    "fr": "Aghribs",
    "ar": "أغريب",
    "wilaya": "15",
    "daira": "Azeffoun",
    "pc": "15022"
  },
  {
    "code": "1561",
    "fr": "Agouni-Gueghrane",
    "ar": "أقني قغران",
    "wilaya": "15",
    "daira": "Ouadhia",
    "pc": "15023"
  },
  {
    "code": "1502",
    "fr": "Ain-El-Hammam",
    "ar": "عين الحمام",
    "wilaya": "15",
    "daira": "Aïn El Hammam",
    "pc": "15002"
  },
  {
    "code": "1525",
    "fr": "Ain-Zaouia",
    "ar": "عين الزاوية",
    "wilaya": "15",
    "daira": "Draâ El Mizan",
    "pc": "15056"
  },
  {
    "code": "1535",
    "fr": "Ait Aggouacha",
    "ar": "أيت عقواشة",
    "wilaya": "15",
    "daira": "Larbaâ Nath Irathen",
    "pc": "15059"
  },
  {
    "code": "1565",
    "fr": "Ait Bouaddou",
    "ar": "أيت بوادو",
    "wilaya": "15",
    "daira": "Ouadhia",
    "pc": "15025"
  },
  {
    "code": "1530",
    "fr": "Ait Boumahdi",
    "ar": "أيت بومهدي",
    "wilaya": "15",
    "daira": "Ouacif",
    "pc": "15085"
  },
  {
    "code": "1558",
    "fr": "Ait Khellili",
    "ar": "أيت خليلي",
    "wilaya": "15",
    "daira": "Mekla",
    "pc": "15028"
  },
  {
    "code": "1556",
    "fr": "Ait Yahia Moussa",
    "ar": "أيت يحي موسى",
    "wilaya": "15",
    "daira": "Draâ El Mizan",
    "pc": "15027"
  },
  {
    "code": "1539",
    "fr": "Ait-Aissa-Mimoun",
    "ar": "أيت عيسى ميمون",
    "wilaya": "15",
    "daira": "Ouaguenoun",
    "pc": "15033"
  },
  {
    "code": "1513",
    "fr": "Ait-Chafaa",
    "ar": "أيت شافع",
    "wilaya": "15",
    "daira": "Azeffoun",
    "pc": "15060"
  },
  {
    "code": "1528",
    "fr": "Ait-Mahmoud",
    "ar": "أيت محمود",
    "wilaya": "15",
    "daira": "Beni Douala",
    "pc": "15045"
  },
  {
    "code": "1542",
    "fr": "Ait-Oumalou",
    "ar": "أيت أومالو",
    "wilaya": "15",
    "daira": "Tizi Rached",
    "pc": "15055"
  },
  {
    "code": "1567",
    "fr": "Ait-Toudert",
    "ar": "أيت تودرت",
    "wilaya": "15",
    "daira": "Ouacif",
    "pc": "15063"
  },
  {
    "code": "1527",
    "fr": "Ait-Yahia",
    "ar": "أيت يحيى",
    "wilaya": "15",
    "daira": "Aïn El Hammam",
    "pc": "15073"
  },
  {
    "code": "1503",
    "fr": "Akbil",
    "ar": "اقبيل",
    "wilaya": "15",
    "daira": "Aïn El Hammam",
    "pc": "15099"
  },
  {
    "code": "1544",
    "fr": "Akerrou",
    "ar": "أقرو",
    "wilaya": "15",
    "daira": "Azeffoun",
    "pc": "15076"
  },
  {
    "code": "1566",
    "fr": "Assi-Youcef",
    "ar": "أسي يوسف",
    "wilaya": "15",
    "daira": "Boghni",
    "pc": "15026"
  },
  {
    "code": "1518",
    "fr": "Azazga",
    "ar": "عزازقة",
    "wilaya": "15",
    "daira": "Azazga",
    "pc": "15001"
  },
  {
    "code": "1537",
    "fr": "Azeffoun",
    "ar": "أزفون",
    "wilaya": "15",
    "daira": "Azeffoun",
    "pc": "15010"
  },
  {
    "code": "1516",
    "fr": "Beni Zmenzer",
    "ar": "بني زمنزار",
    "wilaya": "15",
    "daira": "Beni Douala",
    "pc": "15029"
  },
  {
    "code": "1515",
    "fr": "Beni-Aissi",
    "ar": "بني عيسي",
    "wilaya": "15",
    "daira": "Beni Douala",
    "pc": "15070"
  },
  {
    "code": "1532",
    "fr": "Beni-Douala",
    "ar": "بني دوالة",
    "wilaya": "15",
    "daira": "Beni Douala",
    "pc": "15011"
  },
  {
    "code": "1552",
    "fr": "Beni-Yenni",
    "ar": "بني يني",
    "wilaya": "15",
    "daira": "Beni Yenni",
    "pc": "15030"
  },
  {
    "code": "1546",
    "fr": "Beni-Zikki",
    "ar": "بني زيكي",
    "wilaya": "15",
    "daira": "Bouzguène",
    "pc": "15119"
  },
  {
    "code": "1540",
    "fr": "Boghni",
    "ar": "بوغني",
    "wilaya": "15",
    "daira": "Boghni",
    "pc": "15003"
  },
  {
    "code": "1555",
    "fr": "Boudjima",
    "ar": "بوجيمة",
    "wilaya": "15",
    "daira": "Makouda",
    "pc": "15031"
  },
  {
    "code": "1512",
    "fr": "Bounouh",
    "ar": "بونوح",
    "wilaya": "15",
    "daira": "Boghni",
    "pc": "15032"
  },
  {
    "code": "1534",
    "fr": "Bouzeguene",
    "ar": "بوزقن",
    "wilaya": "15",
    "daira": "Bouzguène",
    "pc": "15009"
  },
  {
    "code": "1547",
    "fr": "Draa-Ben-Khedda",
    "ar": "ذراع بن خدة",
    "wilaya": "15",
    "daira": "Draâ Ben Khedda",
    "pc": "15004"
  },
  {
    "code": "1510",
    "fr": "Draa-El-Mizan",
    "ar": "ذراع الميزان",
    "wilaya": "15",
    "daira": "Draâ El Mizan",
    "pc": "15005"
  },
  {
    "code": "1504",
    "fr": "Freha",
    "ar": "فريحة",
    "wilaya": "15",
    "daira": "Azazga",
    "pc": "15012"
  },
  {
    "code": "1514",
    "fr": "Frikat",
    "ar": "فريقات",
    "wilaya": "15",
    "daira": "Draâ El Mizan",
    "pc": "15068"
  },
  {
    "code": "1560",
    "fr": "Iboudrarene",
    "ar": "إبودرارن",
    "wilaya": "15",
    "daira": "Beni Yenni",
    "pc": "15116"
  },
  {
    "code": "1549",
    "fr": "Idjeur",
    "ar": "إيجار",
    "wilaya": "15",
    "daira": "Bouzguène",
    "pc": "15036"
  },
  {
    "code": "1517",
    "fr": "Iferhounene",
    "ar": "إفرحونان",
    "wilaya": "15",
    "daira": "Iferhounène",
    "pc": "15013"
  },
  {
    "code": "1541",
    "fr": "Ifigha",
    "ar": "إيفيغاء",
    "wilaya": "15",
    "daira": "Azazga",
    "pc": "15035"
  },
  {
    "code": "1554",
    "fr": "Iflissen",
    "ar": "إفليسن",
    "wilaya": "15",
    "daira": "Tigzirt",
    "pc": "15069"
  },
  {
    "code": "1533",
    "fr": "Illilten",
    "ar": "إيليلتن",
    "wilaya": "15",
    "daira": "Iferhounène",
    "pc": "15037"
  },
  {
    "code": "1519",
    "fr": "Illoula Oumalou",
    "ar": "إيلولة أومالو",
    "wilaya": "15",
    "daira": "Bouzguène",
    "pc": "15038"
  },
  {
    "code": "1563",
    "fr": "Imsouhal",
    "ar": "إمسوحال",
    "wilaya": "15",
    "daira": "Iferhounène",
    "pc": "15024"
  },
  {
    "code": "1507",
    "fr": "Irdjen",
    "ar": "إيرجن",
    "wilaya": "15",
    "daira": "Larbaâ Nath Irathen",
    "pc": "15039"
  },
  {
    "code": "1521",
    "fr": "Larbaa Nath Irathen",
    "ar": "الأربعاء ناث إيراثن",
    "wilaya": "15",
    "daira": "Larbaâ Nath Irathen",
    "pc": "15006"
  },
  {
    "code": "1526",
    "fr": "M'kira",
    "ar": "مكيرة",
    "wilaya": "15",
    "daira": "Tizi Gheniff",
    "pc": "15047"
  },
  {
    "code": "1529",
    "fr": "Maatkas",
    "ar": "معاتقة",
    "wilaya": "15",
    "daira": "Mâatkas",
    "pc": "15017"
  },
  {
    "code": "1509",
    "fr": "Makouda",
    "ar": "ماكودة",
    "wilaya": "15",
    "daira": "Makouda",
    "pc": "15041"
  },
  {
    "code": "1506",
    "fr": "Mechtras",
    "ar": "مشطراس",
    "wilaya": "15",
    "daira": "Boghni",
    "pc": "15042"
  },
  {
    "code": "1550",
    "fr": "Mekla",
    "ar": "مقلع",
    "wilaya": "15",
    "daira": "Mekla",
    "pc": "15014"
  },
  {
    "code": "1562",
    "fr": "Mizrana",
    "ar": "ميزرانة",
    "wilaya": "15",
    "daira": "Tigzirt",
    "pc": "15062"
  },
  {
    "code": "1548",
    "fr": "Ouacif",
    "ar": "واسيف",
    "wilaya": "15",
    "daira": "Ouacif",
    "pc": "15015"
  },
  {
    "code": "1536",
    "fr": "Ouadhias",
    "ar": "واضية",
    "wilaya": "15",
    "daira": "Ouadhia",
    "pc": "15016"
  },
  {
    "code": "1524",
    "fr": "Ouaguenoun",
    "ar": "واقنون",
    "wilaya": "15",
    "daira": "Ouaguenoun",
    "pc": "15046"
  },
  {
    "code": "1559",
    "fr": "Sidi Namane",
    "ar": "سيدي نعمان",
    "wilaya": "15",
    "daira": "Draâ Ben Khedda",
    "pc": "15043"
  },
  {
    "code": "1505",
    "fr": "Souama",
    "ar": "صوامع",
    "wilaya": "15",
    "daira": "Mekla",
    "pc": "15044"
  },
  {
    "code": "1557",
    "fr": "Souk-El-Tenine",
    "ar": "سوق الاثنين",
    "wilaya": "15",
    "daira": "Mâatkas",
    "pc": "15071"
  },
  {
    "code": "1564",
    "fr": "Tadmait",
    "ar": "تادمايت",
    "wilaya": "15",
    "daira": "Draâ Ben Khedda",
    "pc": "15018"
  },
  {
    "code": "1538",
    "fr": "Tigzirt",
    "ar": "تيقزيرت",
    "wilaya": "15",
    "daira": "Tigzirt",
    "pc": "15019"
  },
  {
    "code": "1508",
    "fr": "Timizart",
    "ar": "تيميزار",
    "wilaya": "15",
    "daira": "Ouaguenoun",
    "pc": "15152"
  },
  {
    "code": "1543",
    "fr": "Tirmitine",
    "ar": "تيرمتين",
    "wilaya": "15",
    "daira": "Draâ Ben Khedda",
    "pc": "15049"
  },
  {
    "code": "1551",
    "fr": "Tizi N'tleta",
    "ar": "تيزي نثلاثة",
    "wilaya": "15",
    "daira": "Ouadhia",
    "pc": "15050"
  },
  {
    "code": "1511",
    "fr": "Tizi-Gheniff",
    "ar": "تيزي غنيف",
    "wilaya": "15",
    "daira": "Tizi Gheniff",
    "pc": "15020"
  },
  {
    "code": "1501",
    "fr": "Tizi-Ouzou",
    "ar": "تيزي وزو",
    "wilaya": "15",
    "daira": "Tizi Ouzou",
    "pc": "15000"
  },
  {
    "code": "1522",
    "fr": "Tizi-Rached",
    "ar": "تيزي راشد",
    "wilaya": "15",
    "daira": "Tizi Rached",
    "pc": "15051"
  },
  {
    "code": "1520",
    "fr": "Yakourene",
    "ar": "إعكورن",
    "wilaya": "15",
    "daira": "Azazga",
    "pc": "15052"
  },
  {
    "code": "1545",
    "fr": "Yatafene",
    "ar": "يطافن",
    "wilaya": "15",
    "daira": "Beni Yenni",
    "pc": "15053"
  },
  {
    "code": "1523",
    "fr": "Zekri",
    "ar": "زكري",
    "wilaya": "15",
    "daira": "Azazga",
    "pc": "15077"
  },
  {
    "code": "1644",
    "fr": "Ain Benian",
    "ar": "عين بنيان",
    "wilaya": "16",
    "daira": "Chéraga",
    "pc": "16018"
  },
  {
    "code": "1638",
    "fr": "Ain Taya",
    "ar": "عين طاية",
    "wilaya": "16",
    "daira": "Dar El Beïda",
    "pc": "16019"
  },
  {
    "code": "1601",
    "fr": "Alger Centre",
    "ar": "الجزائر الوسطى",
    "wilaya": "16",
    "daira": "Sidi M'Hamed",
    "pc": "16000"
  },
  {
    "code": "1605",
    "fr": "Bab El Oued",
    "ar": "باب الوادي",
    "wilaya": "16",
    "daira": "Bab El Oued",
    "pc": "16008"
  },
  {
    "code": "1621",
    "fr": "Bab Ezzouar",
    "ar": "باب الزوار",
    "wilaya": "16",
    "daira": "Dar El Beïda",
    "pc": "16024"
  },
  {
    "code": "1655",
    "fr": "Baba Hassen",
    "ar": "بابا حسن",
    "wilaya": "16",
    "daira": "Draria",
    "pc": "16081"
  },
  {
    "code": "1619",
    "fr": "Bachedjerah",
    "ar": "باش جراح",
    "wilaya": "16",
    "daira": "El Harrach",
    "pc": "16026"
  },
  {
    "code": "1614",
    "fr": "Baraki",
    "ar": "براقي",
    "wilaya": "16",
    "daira": "Baraki",
    "pc": "16027"
  },
  {
    "code": "1622",
    "fr": "Ben Aknoun",
    "ar": "ابن عكنون",
    "wilaya": "16",
    "daira": "Bouzareah",
    "pc": "16028"
  },
  {
    "code": "1632",
    "fr": "Beni Messous",
    "ar": "بني مسوس",
    "wilaya": "16",
    "daira": "Bouzareah",
    "pc": "16044"
  },
  {
    "code": "1609",
    "fr": "Bir Mourad Rais",
    "ar": "بئر مراد رايس",
    "wilaya": "16",
    "daira": "Bir Mourad Raïs",
    "pc": "16013"
  },
  {
    "code": "1634",
    "fr": "Bir Touta",
    "ar": "بئر توتة",
    "wilaya": "16",
    "daira": "Birtouta",
    "pc": "16045"
  },
  {
    "code": "1612",
    "fr": "Birkhadem",
    "ar": "بئر خادم",
    "wilaya": "16",
    "daira": "Bir Mourad Raïs",
    "pc": "16029"
  },
  {
    "code": "1606",
    "fr": "Bologhine Ibnou Ziri",
    "ar": "بولوغين بن زيري",
    "wilaya": "16",
    "daira": "Bab El Oued",
    "pc": "16030"
  },
  {
    "code": "1639",
    "fr": "Bordj El Bahri",
    "ar": "برج البحري",
    "wilaya": "16",
    "daira": "Dar El Beïda",
    "pc": "16046"
  },
  {
    "code": "1630",
    "fr": "Bordj El Kiffan",
    "ar": "برج الكيفان",
    "wilaya": "16",
    "daira": "Dar El Beïda",
    "pc": "16031"
  },
  {
    "code": "1616",
    "fr": "Bourouba",
    "ar": "بوروبة",
    "wilaya": "16",
    "daira": "El Harrach",
    "pc": "16162"
  },
  {
    "code": "1611",
    "fr": "Bouzareah",
    "ar": "بوزريعة",
    "wilaya": "16",
    "daira": "Bouzareah",
    "pc": "16032"
  },
  {
    "code": "1607",
    "fr": "Casbah",
    "ar": "القصبة",
    "wilaya": "16",
    "daira": "Bab El Oued",
    "pc": "16001"
  },
  {
    "code": "1650",
    "fr": "Cheraga",
    "ar": "الشراقة",
    "wilaya": "16",
    "daira": "Chéraga",
    "pc": "16014"
  },
  {
    "code": "1620",
    "fr": "Dar El Beida",
    "ar": "الدار البيضاء",
    "wilaya": "16",
    "daira": "Dar El Beïda",
    "pc": "16033"
  },
  {
    "code": "1623",
    "fr": "Dely Ibrahim",
    "ar": "دالي ابراهيم",
    "wilaya": "16",
    "daira": "Chéraga",
    "pc": "16047"
  },
  {
    "code": "1626",
    "fr": "Djasr Kasentina",
    "ar": "جسر قسنطينة",
    "wilaya": "16",
    "daira": "Bir Mourad Raïs",
    "pc": "16048"
  },
  {
    "code": "1654",
    "fr": "Douira",
    "ar": "الدويرة",
    "wilaya": "16",
    "daira": "Draria",
    "pc": "16049"
  },
  {
    "code": "1653",
    "fr": "Draria",
    "ar": "الدرارية",
    "wilaya": "16",
    "daira": "Draria",
    "pc": "16050"
  },
  {
    "code": "1652",
    "fr": "El Achour",
    "ar": "العاشور",
    "wilaya": "16",
    "daira": "Draria",
    "pc": "16104"
  },
  {
    "code": "1610",
    "fr": "El Biar",
    "ar": "الابيار",
    "wilaya": "16",
    "daira": "Bouzareah",
    "pc": "16003"
  },
  {
    "code": "1613",
    "fr": "El Harrach",
    "ar": "الحراش",
    "wilaya": "16",
    "daira": "El Harrach",
    "pc": "16004"
  },
  {
    "code": "1603",
    "fr": "El Madania",
    "ar": "المدنية",
    "wilaya": "16",
    "daira": "Sidi M'Hamed",
    "pc": "16015"
  },
  {
    "code": "1631",
    "fr": "El Magharia",
    "ar": "المغارية",
    "wilaya": "16",
    "daira": "Hussein Dey",
    "pc": "16053"
  },
  {
    "code": "1640",
    "fr": "El Marsa",
    "ar": "المرسى",
    "wilaya": "16",
    "daira": "Dar El Beïda",
    "pc": "16115"
  },
  {
    "code": "1627",
    "fr": "El Mouradia",
    "ar": "المرادية",
    "wilaya": "16",
    "daira": "Sidi M'Hamed",
    "pc": "16035"
  },
  {
    "code": "1624",
    "fr": "Hammamet",
    "ar": "الحمامات",
    "wilaya": "16",
    "daira": "Chéraga",
    "pc": "16082"
  },
  {
    "code": "1641",
    "fr": "Herraoua",
    "ar": "هراوة",
    "wilaya": "16",
    "daira": "Rouïba",
    "pc": "16116"
  },
  {
    "code": "1617",
    "fr": "Hussein Dey",
    "ar": "حسين داي",
    "wilaya": "16",
    "daira": "Hussein Dey",
    "pc": "16005"
  },
  {
    "code": "1628",
    "fr": "Hydra",
    "ar": "حيدرة",
    "wilaya": "16",
    "daira": "Bir Mourad Raïs",
    "pc": "16016"
  },
  {
    "code": "1656",
    "fr": "Khraissia",
    "ar": "الخرايسية",
    "wilaya": "16",
    "daira": "Draria",
    "pc": "16091"
  },
  {
    "code": "1618",
    "fr": "Kouba",
    "ar": "القبة",
    "wilaya": "16",
    "daira": "Hussein Dey",
    "pc": "16006"
  },
  {
    "code": "1633",
    "fr": "Les Eucalyptus",
    "ar": "الكاليتوس",
    "wilaya": "16",
    "daira": "Baraki",
    "pc": "16057"
  },
  {
    "code": "1647",
    "fr": "Maalma",
    "ar": "المعالمة",
    "wilaya": "16",
    "daira": "Zéralda",
    "pc": "16093"
  },
  {
    "code": "1604",
    "fr": "Mohamed Belouzdad",
    "ar": "محمد بلوزداد",
    "wilaya": "16",
    "daira": "Hussein Dey",
    "pc": "16244"
  },
  {
    "code": "1629",
    "fr": "Mohammadia",
    "ar": "المحمدية",
    "wilaya": "16",
    "daira": "Dar El Beïda",
    "pc": "16058"
  },
  {
    "code": "1608",
    "fr": "Oued Koriche",
    "ar": "وادي قريش",
    "wilaya": "16",
    "daira": "Bab El Oued",
    "pc": "16041"
  },
  {
    "code": "1615",
    "fr": "Oued Smar",
    "ar": "وادي السمار",
    "wilaya": "16",
    "daira": "El Harrach",
    "pc": "16059"
  },
  {
    "code": "1636",
    "fr": "Ouled Chebel",
    "ar": "اولاد شبل",
    "wilaya": "16",
    "daira": "Birtouta",
    "pc": "16118"
  },
  {
    "code": "1651",
    "fr": "Ouled Fayet",
    "ar": "اولاد فايت",
    "wilaya": "16",
    "daira": "Chéraga",
    "pc": "16094"
  },
  {
    "code": "1648",
    "fr": "Rahmania",
    "ar": "الرحمانية",
    "wilaya": "16",
    "daira": "Zéralda",
    "pc": "16121"
  },
  {
    "code": "1625",
    "fr": "Rais Hamidou",
    "ar": "الرايس حميدو",
    "wilaya": "16",
    "daira": "Bab El Oued",
    "pc": "16060"
  },
  {
    "code": "1643",
    "fr": "Reghaia",
    "ar": "رغاية",
    "wilaya": "16",
    "daira": "Rouïba",
    "pc": "16036"
  },
  {
    "code": "1642",
    "fr": "Rouiba",
    "ar": "الرويبة",
    "wilaya": "16",
    "daira": "Rouïba",
    "pc": "16017"
  },
  {
    "code": "1657",
    "fr": "Sehaoula",
    "ar": "السحاولة",
    "wilaya": "16",
    "daira": "Bir Mourad Raïs",
    "pc": "16095"
  },
  {
    "code": "1602",
    "fr": "Sidi M'hamed",
    "ar": "سيدي امحمد",
    "wilaya": "16",
    "daira": "Sidi M'Hamed",
    "pc": "16007"
  },
  {
    "code": "1637",
    "fr": "Sidi Moussa",
    "ar": "سيدي موسى",
    "wilaya": "16",
    "daira": "Baraki",
    "pc": "16061"
  },
  {
    "code": "1649",
    "fr": "Souidania",
    "ar": "سويدانية",
    "wilaya": "16",
    "daira": "Zéralda",
    "pc": "16097"
  },
  {
    "code": "1645",
    "fr": "Staoueli",
    "ar": "سطاوالي",
    "wilaya": "16",
    "daira": "Zéralda",
    "pc": "16062"
  },
  {
    "code": "1635",
    "fr": "Tessala El Merdja",
    "ar": "تسالة المرجة",
    "wilaya": "16",
    "daira": "Birtouta",
    "pc": "16099"
  },
  {
    "code": "1646",
    "fr": "Zeralda",
    "ar": "زرالدة",
    "wilaya": "16",
    "daira": "Zéralda",
    "pc": "16063"
  },
  {
    "code": "1723",
    "fr": "Aïn Chouhada",
    "ar": "عين الشهداء",
    "wilaya": "17",
    "daira": "El Idrissia",
    "pc": "17039"
  },
  {
    "code": "1730",
    "fr": "Aïn El Ibel",
    "ar": "عين الإبل",
    "wilaya": "17",
    "daira": "Aïn El Ibel",
    "pc": "17011"
  },
  {
    "code": "1705",
    "fr": "Aïn Maabed",
    "ar": "عين معبد",
    "wilaya": "17",
    "daira": "Hassi Bahbah",
    "pc": "17025"
  },
  {
    "code": "1727",
    "fr": "Ben Yaagoub",
    "ar": "بن يعقوب",
    "wilaya": "17",
    "daira": "Charef",
    "pc": "17026"
  },
  {
    "code": "1726",
    "fr": "Charef",
    "ar": "الشارف",
    "wilaya": "17",
    "daira": "Charef",
    "pc": "17015"
  },
  {
    "code": "1725",
    "fr": "Dar Chioukh",
    "ar": "دار الشيوخ",
    "wilaya": "17",
    "daira": "Dar Chioukh",
    "pc": "17006"
  },
  {
    "code": "1701",
    "fr": "Djelfa",
    "ar": "الجلفة",
    "wilaya": "17",
    "daira": "Djelfa",
    "pc": "17000"
  },
  {
    "code": "1715",
    "fr": "Douis",
    "ar": "الدويس",
    "wilaya": "17",
    "daira": "El Idrissia",
    "pc": "17030"
  },
  {
    "code": "1703",
    "fr": "El Gueddid",
    "ar": "القديد",
    "wilaya": "17",
    "daira": "Charef",
    "pc": "17019"
  },
  {
    "code": "1714",
    "fr": "El Idrissia",
    "ar": "الإدريسية",
    "wilaya": "17",
    "daira": "El Idrissia",
    "pc": "17020"
  },
  {
    "code": "1704",
    "fr": "Hassi Bahbah",
    "ar": "حاسي بحبح",
    "wilaya": "17",
    "daira": "Hassi Bahbah",
    "pc": "17002"
  },
  {
    "code": "1716",
    "fr": "Hassi El Euch",
    "ar": "حاسي العش",
    "wilaya": "17",
    "daira": "Hassi Bahbah",
    "pc": "17032"
  },
  {
    "code": "1713",
    "fr": "M'Liliha",
    "ar": "المليليحة",
    "wilaya": "17",
    "daira": "Dar Chioukh",
    "pc": "17057"
  },
  {
    "code": "1702",
    "fr": "Moudjbara",
    "ar": "المجبارة",
    "wilaya": "17",
    "daira": "Aïn El Ibel",
    "pc": "17058"
  },
  {
    "code": "1712",
    "fr": "Sidi Baïzid",
    "ar": "سيدي بايزيد",
    "wilaya": "17",
    "daira": "Dar Chioukh",
    "pc": "17064"
  },
  {
    "code": "1736",
    "fr": "Tadmit",
    "ar": "تعظميت",
    "wilaya": "17",
    "daira": "Aïn El Ibel",
    "pc": "17037"
  },
  {
    "code": "1728",
    "fr": "Zaafrane",
    "ar": "زعفران",
    "wilaya": "17",
    "daira": "Hassi Bahbah",
    "pc": "17038"
  },
  {
    "code": "1710",
    "fr": "Zaccar",
    "ar": "زكار",
    "wilaya": "17",
    "daira": "Aïn El Ibel",
    "pc": "17065"
  },
  {
    "code": "1826",
    "fr": "Bordj T'har",
    "ar": "برج الطهر",
    "wilaya": "18",
    "daira": "Chekfa",
    "pc": "18041"
  },
  {
    "code": "1822",
    "fr": "Boudria Beniyadjis",
    "ar": "بودريعة بني ياجيس",
    "wilaya": "18",
    "daira": "Djimla",
    "pc": "18025"
  },
  {
    "code": "1816",
    "fr": "Bouraoui Belhadef",
    "ar": "بوراوي بلهادف",
    "wilaya": "18",
    "daira": "El Ancer",
    "pc": "18023"
  },
  {
    "code": "1819",
    "fr": "Boussif Ouled Askeur",
    "ar": "بوسيف أولاد عسكر",
    "wilaya": "18",
    "daira": "Taher",
    "pc": "18036"
  },
  {
    "code": "1808",
    "fr": "Chahna",
    "ar": "الشحنة",
    "wilaya": "18",
    "daira": "Taher",
    "pc": "18027"
  },
  {
    "code": "1807",
    "fr": "Chekfa",
    "ar": "الشقفة",
    "wilaya": "18",
    "daira": "Chekfa",
    "pc": "18003"
  },
  {
    "code": "1825",
    "fr": "Djemaa Beni Habibi",
    "ar": "الجمعة بني حبيبي",
    "wilaya": "18",
    "daira": "El Ancer",
    "pc": "18029"
  },
  {
    "code": "1817",
    "fr": "Djimla",
    "ar": "جيملة",
    "wilaya": "18",
    "daira": "Djimla",
    "pc": "18031"
  },
  {
    "code": "1812",
    "fr": "El Ancer",
    "ar": "العنصر",
    "wilaya": "18",
    "daira": "El Ancer",
    "pc": "18004"
  },
  {
    "code": "1803",
    "fr": "El Aouana",
    "ar": "العوانة",
    "wilaya": "18",
    "daira": "El Aouana",
    "pc": "18005"
  },
  {
    "code": "1820",
    "fr": "El Kennar Nouchfi",
    "ar": "القنار نشفي",
    "wilaya": "18",
    "daira": "Chekfa",
    "pc": "18030"
  },
  {
    "code": "1809",
    "fr": "El Milia",
    "ar": "الميلية",
    "wilaya": "18",
    "daira": "El Milia",
    "pc": "18001"
  },
  {
    "code": "1806",
    "fr": "Emir Abdelkader",
    "ar": "الامير عبد القادر",
    "wilaya": "18",
    "daira": "Taher",
    "pc": "18010"
  },
  {
    "code": "1802",
    "fr": "Erraguene Souissi",
    "ar": "أراقن سويسي",
    "wilaya": "18",
    "daira": "Ziama Mansouriah",
    "pc": "18032"
  },
  {
    "code": "1815",
    "fr": "Ghebala",
    "ar": "غبالة",
    "wilaya": "18",
    "daira": "Settara",
    "pc": "18045"
  },
  {
    "code": "1801",
    "fr": "Jijel",
    "ar": "جيجل",
    "wilaya": "18",
    "daira": "Jijel",
    "pc": "18000"
  },
  {
    "code": "1814",
    "fr": "Kaous",
    "ar": "قاوس",
    "wilaya": "18",
    "daira": "Texenna",
    "pc": "18015"
  },
  {
    "code": "1823",
    "fr": "Khiri Oued Adjoul",
    "ar": "خيري واد عجول",
    "wilaya": "18",
    "daira": "El Ancer",
    "pc": "18024"
  },
  {
    "code": "1828",
    "fr": "Oudjana",
    "ar": "وجانة",
    "wilaya": "18",
    "daira": "Taher",
    "pc": "18047"
  },
  {
    "code": "1827",
    "fr": "Ouled Rabah",
    "ar": "أولاد رابح",
    "wilaya": "18",
    "daira": "Sidi Maarouf",
    "pc": "18046"
  },
  {
    "code": "1821",
    "fr": "Ouled Yahia Khadrouch",
    "ar": "أولاد يحيى خدروش",
    "wilaya": "18",
    "daira": "El Milia",
    "pc": "18021"
  },
  {
    "code": "1818",
    "fr": "Selma Benziada",
    "ar": "سلمى بن زيادة",
    "wilaya": "18",
    "daira": "El Aouana",
    "pc": "18049"
  },
  {
    "code": "1811",
    "fr": "Settara",
    "ar": "السطارة",
    "wilaya": "18",
    "daira": "Settara",
    "pc": "18016"
  },
  {
    "code": "1813",
    "fr": "Sidi Abdelaziz",
    "ar": "سيدي عبد العزيز",
    "wilaya": "18",
    "daira": "Chekfa",
    "pc": "18017"
  },
  {
    "code": "1810",
    "fr": "Sidi Marouf",
    "ar": "سيدي معروف",
    "wilaya": "18",
    "daira": "Sidi Maarouf",
    "pc": "18018"
  },
  {
    "code": "1805",
    "fr": "Taher",
    "ar": "الطاهير",
    "wilaya": "18",
    "daira": "Taher",
    "pc": "18002"
  },
  {
    "code": "1824",
    "fr": "Texenna",
    "ar": "تاكسنة",
    "wilaya": "18",
    "daira": "Texenna",
    "pc": "18006"
  },
  {
    "code": "1804",
    "fr": "Ziama Mansouriah",
    "ar": "زيامة منصورية",
    "wilaya": "18",
    "daira": "Ziama Mansouriah",
    "pc": "18007"
  },
  {
    "code": "1914",
    "fr": "Ain Abessa",
    "ar": "عين عباسة",
    "wilaya": "19",
    "daira": "Aïn Arnat",
    "pc": "19016"
  },
  {
    "code": "1926",
    "fr": "Ain Arnat",
    "ar": "عين أرنات",
    "wilaya": "19",
    "daira": "Aïn Arnat",
    "pc": "19017"
  },
  {
    "code": "1940",
    "fr": "Ain Azel",
    "ar": "عين أزال",
    "wilaya": "19",
    "daira": "Aïn Azel",
    "pc": "19007"
  },
  {
    "code": "1902",
    "fr": "Ain El Kebira",
    "ar": "عين الكبيرة",
    "wilaya": "19",
    "daira": "Aïn El Kebira",
    "pc": "19008"
  },
  {
    "code": "1918",
    "fr": "Ain Lahdjar",
    "ar": "عين الحجر",
    "wilaya": "19",
    "daira": "Aïn Azel",
    "pc": "19018"
  },
  {
    "code": "1928",
    "fr": "Ain Oulmene",
    "ar": "عين ولمان",
    "wilaya": "19",
    "daira": "Aïn Oulmene",
    "pc": "19002"
  },
  {
    "code": "1913",
    "fr": "Ain-Legradj",
    "ar": "عين لقراج",
    "wilaya": "19",
    "daira": "Beni Ourtilane",
    "pc": "19082"
  },
  {
    "code": "1906",
    "fr": "Ain-Roua",
    "ar": "عين الروى",
    "wilaya": "19",
    "daira": "Bougaa",
    "pc": "19019"
  },
  {
    "code": "1949",
    "fr": "Ain-Sebt",
    "ar": "عين السبت",
    "wilaya": "19",
    "daira": "Beni Aziz",
    "pc": "19033"
  },
  {
    "code": "1951",
    "fr": "Ait Naoual Mezada",
    "ar": "أيت نوال مزادة",
    "wilaya": "19",
    "daira": "Bouandas",
    "pc": "19076"
  },
  {
    "code": "1954",
    "fr": "Ait-Tizi",
    "ar": "ايت تيزي",
    "wilaya": "19",
    "daira": "Bouandas",
    "pc": "19077"
  },
  {
    "code": "1927",
    "fr": "Amoucha",
    "ar": "عموشة",
    "wilaya": "19",
    "daira": "Amoucha",
    "pc": "19009"
  },
  {
    "code": "1916",
    "fr": "Babor",
    "ar": "بابور",
    "wilaya": "19",
    "daira": "Babor",
    "pc": "19020"
  },
  {
    "code": "1931",
    "fr": "Bazer-Sakra",
    "ar": "بازر سكرة",
    "wilaya": "19",
    "daira": "El Eulma",
    "pc": "19036"
  },
  {
    "code": "1929",
    "fr": "Beidha Bordj",
    "ar": "بيضاء برج",
    "wilaya": "19",
    "daira": "Aïn Azel",
    "pc": "19021"
  },
  {
    "code": "1925",
    "fr": "Bellaa",
    "ar": "بلاعة",
    "wilaya": "19",
    "daira": "Bir El Arch",
    "pc": "19022"
  },
  {
    "code": "1909",
    "fr": "Beni Chebana",
    "ar": "بني شبانة",
    "wilaya": "19",
    "daira": "Beni Ourtilane",
    "pc": "19031"
  },
  {
    "code": "1944",
    "fr": "Beni Fouda",
    "ar": "بني فودة",
    "wilaya": "19",
    "daira": "Djemila",
    "pc": "19023"
  },
  {
    "code": "1922",
    "fr": "Beni Ourtilane",
    "ar": "بني ورتيلان",
    "wilaya": "19",
    "daira": "Beni Ourtilane",
    "pc": "19011"
  },
  {
    "code": "1953",
    "fr": "Beni Oussine",
    "ar": "بني وسين",
    "wilaya": "19",
    "daira": "Bougaa",
    "pc": "19037"
  },
  {
    "code": "1903",
    "fr": "Beni-Aziz",
    "ar": "بني عزيز",
    "wilaya": "19",
    "daira": "Beni Aziz",
    "pc": "19010"
  },
  {
    "code": "1946",
    "fr": "Beni-Mouhli",
    "ar": "بني موحلي",
    "wilaya": "19",
    "daira": "Beni Ourtilane",
    "pc": "19038"
  },
  {
    "code": "1934",
    "fr": "Bir Haddada",
    "ar": "بئر حدادة",
    "wilaya": "19",
    "daira": "Aïn Azel",
    "pc": "19039"
  },
  {
    "code": "1908",
    "fr": "Bir-El-Arch",
    "ar": "بئر العرش",
    "wilaya": "19",
    "daira": "Bir El Arch",
    "pc": "19024"
  },
  {
    "code": "1930",
    "fr": "Bouandas",
    "ar": "بوعنداس",
    "wilaya": "19",
    "daira": "Bouandas",
    "pc": "19012"
  },
  {
    "code": "1943",
    "fr": "Bougaa",
    "ar": "بوقاعة",
    "wilaya": "19",
    "daira": "Bougaa",
    "pc": "19003"
  },
  {
    "code": "1919",
    "fr": "Bousselam",
    "ar": "بوسلام",
    "wilaya": "19",
    "daira": "Bouandas",
    "pc": "19052"
  },
  {
    "code": "1905",
    "fr": "Boutaleb",
    "ar": "بوطالب",
    "wilaya": "19",
    "daira": "Salah Bey",
    "pc": "19092"
  },
  {
    "code": "1915",
    "fr": "Dehamcha",
    "ar": "الدهامشة",
    "wilaya": "19",
    "daira": "Aïn El Kebira",
    "pc": "19041"
  },
  {
    "code": "1921",
    "fr": "Djemila",
    "ar": "جميلة",
    "wilaya": "19",
    "daira": "Djemila",
    "pc": "19025"
  },
  {
    "code": "1907",
    "fr": "Draa-Kebila",
    "ar": "ذراع قبيلة",
    "wilaya": "19",
    "daira": "Hammam Guergour",
    "pc": "19029"
  },
  {
    "code": "1920",
    "fr": "El Eulma",
    "ar": "العلمة",
    "wilaya": "19",
    "daira": "El Eulma",
    "pc": "19001"
  },
  {
    "code": "1937",
    "fr": "El Ouricia",
    "ar": "أوريسيا",
    "wilaya": "19",
    "daira": "Aïn Arnat",
    "pc": "19047"
  },
  {
    "code": "1959",
    "fr": "El-Ouldja",
    "ar": "الولجة",
    "wilaya": "19",
    "daira": "Bir El Arch",
    "pc": "19046"
  },
  {
    "code": "1948",
    "fr": "Guellal",
    "ar": "قلال",
    "wilaya": "19",
    "daira": "Aïn Oulmene",
    "pc": "19050"
  },
  {
    "code": "1956",
    "fr": "Guelta Zerka",
    "ar": "قلتة زرقاء",
    "wilaya": "19",
    "daira": "El Eulma",
    "pc": "19122"
  },
  {
    "code": "1941",
    "fr": "Guenzet",
    "ar": "قنزات",
    "wilaya": "19",
    "daira": "Guenzet",
    "pc": "19026"
  },
  {
    "code": "1917",
    "fr": "Guidjel",
    "ar": "قجال",
    "wilaya": "19",
    "daira": "Guidjel",
    "pc": "19027"
  },
  {
    "code": "1932",
    "fr": "Hamam Soukhna",
    "ar": "حمام السخنة",
    "wilaya": "19",
    "daira": "Hammam Soukhna",
    "pc": "19059"
  },
  {
    "code": "1911",
    "fr": "Hamma",
    "ar": "الحامة",
    "wilaya": "19",
    "daira": "Salah Bey",
    "pc": "19106"
  },
  {
    "code": "1950",
    "fr": "Hammam Guergour",
    "ar": "حمام قرقور",
    "wilaya": "19",
    "daira": "Hammam Guergour",
    "pc": "19051"
  },
  {
    "code": "1936",
    "fr": "Harbil",
    "ar": "حربيل",
    "wilaya": "19",
    "daira": "Guenzet",
    "pc": "19032"
  },
  {
    "code": "1952",
    "fr": "Kasr El Abtal",
    "ar": "قصر الابطال",
    "wilaya": "19",
    "daira": "Aïn Oulmene",
    "pc": "19054"
  },
  {
    "code": "1912",
    "fr": "Maaouia",
    "ar": "معاوية",
    "wilaya": "19",
    "daira": "Beni Aziz",
    "pc": "19055"
  },
  {
    "code": "1955",
    "fr": "Maouaklane",
    "ar": "ماوكلان",
    "wilaya": "19",
    "daira": "Maoklane",
    "pc": "19028"
  },
  {
    "code": "1933",
    "fr": "Mezloug",
    "ar": "مزلوق",
    "wilaya": "19",
    "daira": "Aïn Arnat",
    "pc": "19056"
  },
  {
    "code": "1957",
    "fr": "Oued El Bared",
    "ar": "واد البارد",
    "wilaya": "19",
    "daira": "Amoucha",
    "pc": "19115"
  },
  {
    "code": "1924",
    "fr": "Ouled Addouane",
    "ar": "أولاد عدوان",
    "wilaya": "19",
    "daira": "Aïn El Kebira",
    "pc": "19053"
  },
  {
    "code": "1947",
    "fr": "Ouled Sabor",
    "ar": "أولاد صابر",
    "wilaya": "19",
    "daira": "Guidjel",
    "pc": "19120"
  },
  {
    "code": "1904",
    "fr": "Ouled Si Ahmed",
    "ar": "أولاد سي أحمد",
    "wilaya": "19",
    "daira": "Aïn Oulmene",
    "pc": "19121"
  },
  {
    "code": "1910",
    "fr": "Ouled Tebben",
    "ar": "أولاد تبان",
    "wilaya": "19",
    "daira": "Salah Bey",
    "pc": "19030"
  },
  {
    "code": "1923",
    "fr": "Rosfa",
    "ar": "الرصفة",
    "wilaya": "19",
    "daira": "Salah Bey",
    "pc": "19060"
  },
  {
    "code": "1939",
    "fr": "Salah Bey",
    "ar": "صالح باي",
    "wilaya": "19",
    "daira": "Salah Bey",
    "pc": "19013"
  },
  {
    "code": "1935",
    "fr": "Serdj-El-Ghoul",
    "ar": "سرج الغول",
    "wilaya": "19",
    "daira": "Babor",
    "pc": "19086"
  },
  {
    "code": "1901",
    "fr": "Setif",
    "ar": "سطيف",
    "wilaya": "19",
    "daira": "Sétif",
    "pc": "19000"
  },
  {
    "code": "1945",
    "fr": "Tachouda",
    "ar": "تاشودة",
    "wilaya": "19",
    "daira": "Bir El Arch",
    "pc": "19125"
  },
  {
    "code": "1942",
    "fr": "Tala-Ifacene",
    "ar": "تالة إيفاسن",
    "wilaya": "19",
    "daira": "Maoklane",
    "pc": "19069"
  },
  {
    "code": "1958",
    "fr": "Taya",
    "ar": "الطاية",
    "wilaya": "19",
    "daira": "Hammam Soukhna",
    "pc": "19067"
  },
  {
    "code": "1960",
    "fr": "Tella",
    "ar": "التلة",
    "wilaya": "19",
    "daira": "Hammam Soukhna",
    "pc": "19087"
  },
  {
    "code": "1938",
    "fr": "Tizi N'bechar",
    "ar": "تيزي نبشار",
    "wilaya": "19",
    "daira": "Amoucha",
    "pc": "19068"
  },
  {
    "code": "2003",
    "fr": "Ain El Hadjar",
    "ar": "عين الحجر",
    "wilaya": "20",
    "daira": "Aïn El Hadjar",
    "pc": "20001"
  },
  {
    "code": "2013",
    "fr": "Ain Sekhouna",
    "ar": "عين السخونة",
    "wilaya": "20",
    "daira": "El Hassasna",
    "pc": "20009"
  },
  {
    "code": "2016",
    "fr": "Ain Soltane",
    "ar": "عين السلطان",
    "wilaya": "20",
    "daira": "Ouled Brahim",
    "pc": "20029"
  },
  {
    "code": "2002",
    "fr": "Doui Thabet",
    "ar": "دوي ثابت",
    "wilaya": "20",
    "daira": "Youb",
    "pc": "20023"
  },
  {
    "code": "2010",
    "fr": "El Hassasna",
    "ar": "الحساسنة",
    "wilaya": "20",
    "daira": "El Hassasna",
    "pc": "20003"
  },
  {
    "code": "2007",
    "fr": "Hounet",
    "ar": "هونت",
    "wilaya": "20",
    "daira": "Sidi Boubekeur",
    "pc": "20025"
  },
  {
    "code": "2011",
    "fr": "Maamora",
    "ar": "المعمورة",
    "wilaya": "20",
    "daira": "El Hassasna",
    "pc": "20013"
  },
  {
    "code": "2005",
    "fr": "Moulay Larbi",
    "ar": "مولاي العربي",
    "wilaya": "20",
    "daira": "Aïn El Hadjar",
    "pc": "20014"
  },
  {
    "code": "2014",
    "fr": "Ouled Brahim",
    "ar": "أولاد إبراهيم",
    "wilaya": "20",
    "daira": "Ouled Brahim",
    "pc": "20002"
  },
  {
    "code": "2004",
    "fr": "Ouled Khaled",
    "ar": "أولاد خالد",
    "wilaya": "20",
    "daira": "Sidi Boubekeur",
    "pc": "20004"
  },
  {
    "code": "2001",
    "fr": "Saida",
    "ar": "سعيدة",
    "wilaya": "20",
    "daira": "Saïda",
    "pc": "20000"
  },
  {
    "code": "2012",
    "fr": "Sidi Ahmed",
    "ar": "سيدي احمد",
    "wilaya": "20",
    "daira": "Aïn El Hadjar",
    "pc": "20012"
  },
  {
    "code": "2008",
    "fr": "Sidi Amar",
    "ar": "سيدي عمر",
    "wilaya": "20",
    "daira": "Sidi Boubekeur",
    "pc": "20019"
  },
  {
    "code": "2009",
    "fr": "Sidi Boubekeur",
    "ar": "سيدي بوبكر",
    "wilaya": "20",
    "daira": "Sidi Boubekeur",
    "pc": "20007"
  },
  {
    "code": "2015",
    "fr": "Tircine",
    "ar": "تيرسين",
    "wilaya": "20",
    "daira": "Ouled Brahim",
    "pc": "20035"
  },
  {
    "code": "2006",
    "fr": "Youb",
    "ar": "يوب",
    "wilaya": "20",
    "daira": "Youb",
    "pc": "20008"
  },
  {
    "code": "2122",
    "fr": "Ain Bouziane",
    "ar": "عين بوزيان",
    "wilaya": "21",
    "daira": "Sidi Mezghiche",
    "pc": "21031"
  },
  {
    "code": "2106",
    "fr": "Ain Charchar",
    "ar": "عين شرشار",
    "wilaya": "21",
    "daira": "Azzaba",
    "pc": "21006"
  },
  {
    "code": "2127",
    "fr": "Ain Kechra",
    "ar": "عين قشرة",
    "wilaya": "21",
    "daira": "Aïn Kechra",
    "pc": "21007"
  },
  {
    "code": "2102",
    "fr": "Ain Zouit",
    "ar": "عين زويت",
    "wilaya": "21",
    "daira": "El Hadaiek",
    "pc": "21051"
  },
  {
    "code": "2104",
    "fr": "Azzaba",
    "ar": "عزابة",
    "wilaya": "21",
    "daira": "Azzaba",
    "pc": "21001"
  },
  {
    "code": "2107",
    "fr": "Bekkouche Lakhdar",
    "ar": "بكوش لخضر",
    "wilaya": "21",
    "daira": "Ben Azzouz",
    "pc": "21009"
  },
  {
    "code": "2108",
    "fr": "Ben Azzouz",
    "ar": "بن عزوز",
    "wilaya": "21",
    "daira": "Ben Azzouz",
    "pc": "21010"
  },
  {
    "code": "2124",
    "fr": "Beni Bechir",
    "ar": "بني بشير",
    "wilaya": "21",
    "daira": "Ramdane Djamel",
    "pc": "21033"
  },
  {
    "code": "2121",
    "fr": "Beni Oulbane",
    "ar": "بني ولبان",
    "wilaya": "21",
    "daira": "Sidi Mezghiche",
    "pc": "21011"
  },
  {
    "code": "2111",
    "fr": "Beni Zid",
    "ar": "بني زيد",
    "wilaya": "21",
    "daira": "Collo",
    "pc": "21016"
  },
  {
    "code": "2129",
    "fr": "Bin El Ouiden",
    "ar": "بين الويدان",
    "wilaya": "21",
    "daira": "Tamalous",
    "pc": "21052"
  },
  {
    "code": "2134",
    "fr": "Bouchetata",
    "ar": "بوشطاطة",
    "wilaya": "21",
    "daira": "El Hadaiek",
    "pc": "21053"
  },
  {
    "code": "2131",
    "fr": "Cheraia",
    "ar": "الشرايع",
    "wilaya": "21",
    "daira": "Collo",
    "pc": "21036"
  },
  {
    "code": "2110",
    "fr": "Collo",
    "ar": "القل",
    "wilaya": "21",
    "daira": "Collo",
    "pc": "21002"
  },
  {
    "code": "2105",
    "fr": "Djendel Saadi Mohamed",
    "ar": "جندل سعدي محمد",
    "wilaya": "21",
    "daira": "Azzaba",
    "pc": "21037"
  },
  {
    "code": "2116",
    "fr": "El Arrouch",
    "ar": "الحروش",
    "wilaya": "21",
    "daira": "El Harrouch",
    "pc": "21003"
  },
  {
    "code": "2133",
    "fr": "El Ghedir",
    "ar": "الغدير",
    "wilaya": "21",
    "daira": "Azzaba",
    "pc": "21057"
  },
  {
    "code": "2103",
    "fr": "El Hadaiek",
    "ar": "الحدائق",
    "wilaya": "21",
    "daira": "El Hadaiek",
    "pc": "21015"
  },
  {
    "code": "2138",
    "fr": "El Marsa",
    "ar": "المرسى",
    "wilaya": "21",
    "daira": "Ben Azzouz",
    "pc": "21058"
  },
  {
    "code": "2120",
    "fr": "Emjez Edchich",
    "ar": "مجاز الدشيش",
    "wilaya": "21",
    "daira": "El Harrouch",
    "pc": "21017"
  },
  {
    "code": "2109",
    "fr": "Es Sebt",
    "ar": "السبت",
    "wilaya": "21",
    "daira": "Azzaba",
    "pc": "21018"
  },
  {
    "code": "2130",
    "fr": "Filfila",
    "ar": "فلفلة",
    "wilaya": "21",
    "daira": "Skikda",
    "pc": "21042"
  },
  {
    "code": "2137",
    "fr": "Hammadi Krouma",
    "ar": "حمادي كرومة",
    "wilaya": "21",
    "daira": "Skikda",
    "pc": "21038"
  },
  {
    "code": "2132",
    "fr": "Kanoua",
    "ar": "قنواع",
    "wilaya": "21",
    "daira": "Zitouna",
    "pc": "21062"
  },
  {
    "code": "2112",
    "fr": "Kerkara",
    "ar": "الكركرة",
    "wilaya": "21",
    "daira": "Tamalous",
    "pc": "21019"
  },
  {
    "code": "2136",
    "fr": "Khenag Maoune",
    "ar": "خناق مايو",
    "wilaya": "21",
    "daira": "Ouled Attia",
    "pc": "21063"
  },
  {
    "code": "2114",
    "fr": "Oued Zhour",
    "ar": "وادي الزهور",
    "wilaya": "21",
    "daira": "Ouled Attia",
    "pc": "21040"
  },
  {
    "code": "2135",
    "fr": "Ouldja Boulbalout",
    "ar": "الولجة بولبلوط",
    "wilaya": "21",
    "daira": "Aïn Kechra",
    "pc": "21059"
  },
  {
    "code": "2113",
    "fr": "Ouled Attia",
    "ar": "أولاد عطية",
    "wilaya": "21",
    "daira": "Ouled Attia",
    "pc": "21012"
  },
  {
    "code": "2118",
    "fr": "Ouled Habbaba",
    "ar": "أولاد حبابة",
    "wilaya": "21",
    "daira": "El Harrouch",
    "pc": "21043"
  },
  {
    "code": "2128",
    "fr": "Oum Toub",
    "ar": "أم الطوب",
    "wilaya": "21",
    "daira": "Oum Toub",
    "pc": "21020"
  },
  {
    "code": "2123",
    "fr": "Ramdane Djamel",
    "ar": "رمضان جمال",
    "wilaya": "21",
    "daira": "Ramdane Djamel",
    "pc": "21004"
  },
  {
    "code": "2125",
    "fr": "Salah Bouchaour",
    "ar": "صالح بو الشعور",
    "wilaya": "21",
    "daira": "El Harrouch",
    "pc": "21022"
  },
  {
    "code": "2119",
    "fr": "Sidi Mezghiche",
    "ar": "سيدي مزغيش",
    "wilaya": "21",
    "daira": "Sidi Mezghiche",
    "pc": "21023"
  },
  {
    "code": "2101",
    "fr": "Skikda",
    "ar": "سكيكدة",
    "wilaya": "21",
    "daira": "Skikda",
    "pc": "21000"
  },
  {
    "code": "2126",
    "fr": "Tamalous",
    "ar": "تمالوس",
    "wilaya": "21",
    "daira": "Tamalous",
    "pc": "21005"
  },
  {
    "code": "2117",
    "fr": "Zerdezas",
    "ar": "زردازة",
    "wilaya": "21",
    "daira": "El Harrouch",
    "pc": "21047"
  },
  {
    "code": "2115",
    "fr": "Zitouna",
    "ar": "الزيتونة",
    "wilaya": "21",
    "daira": "Zitouna",
    "pc": "21028"
  },
  {
    "code": "2228",
    "fr": "Ain El Berd",
    "ar": "عين البرد",
    "wilaya": "22",
    "daira": "Aïn El Berd",
    "pc": "22022"
  },
  {
    "code": "2225",
    "fr": "Ain Kada",
    "ar": "عين قادة",
    "wilaya": "22",
    "daira": "Sidi Ali Boussidi",
    "pc": "22035"
  },
  {
    "code": "2215",
    "fr": "Ain Thrid",
    "ar": "عين الثريد",
    "wilaya": "22",
    "daira": "Tessala",
    "pc": "22037"
  },
  {
    "code": "2224",
    "fr": "Ain Tindamine",
    "ar": "عين تندمين",
    "wilaya": "22",
    "daira": "Moulay Slissen",
    "pc": "22036"
  },
  {
    "code": "2230",
    "fr": "Ain- Adden",
    "ar": "عين أدن",
    "wilaya": "22",
    "daira": "Sfisef",
    "pc": "22034"
  },
  {
    "code": "2212",
    "fr": "Amarnas",
    "ar": "العمارنة",
    "wilaya": "22",
    "daira": "Sidi Lahcene",
    "pc": "22074"
  },
  {
    "code": "2209",
    "fr": "Bedrabine El Mokrani",
    "ar": "بضرابين المقراني",
    "wilaya": "22",
    "daira": "Ben Badis",
    "pc": "22038"
  },
  {
    "code": "2242",
    "fr": "Belarbi",
    "ar": "بلعربي",
    "wilaya": "22",
    "daira": "Mostefa Ben Brahim",
    "pc": "22023"
  },
  {
    "code": "2245",
    "fr": "Ben Badis",
    "ar": "بن باديس",
    "wilaya": "22",
    "daira": "Ben Badis",
    "pc": "22004"
  },
  {
    "code": "2251",
    "fr": "Benachiba Chelia",
    "ar": "بن عشيبة شلية",
    "wilaya": "22",
    "daira": "Tenira",
    "pc": "22040"
  },
  {
    "code": "2248",
    "fr": "Bir El Hammam",
    "ar": "بئر الحمام",
    "wilaya": "22",
    "daira": "Marhoum",
    "pc": "22041"
  },
  {
    "code": "2238",
    "fr": "Boudjebaa El Bordj",
    "ar": "بوجبهة البرج",
    "wilaya": "22",
    "daira": "Sfisef",
    "pc": "22043"
  },
  {
    "code": "2207",
    "fr": "Boukhanefis",
    "ar": "بوخنفيس",
    "wilaya": "22",
    "daira": "Sidi Ali Benyoub",
    "pc": "22008"
  },
  {
    "code": "2247",
    "fr": "Chetouane Belaila",
    "ar": "شيطوان البلايلة",
    "wilaya": "22",
    "daira": "Ben Badis",
    "pc": "22039"
  },
  {
    "code": "2232",
    "fr": "Dhaya",
    "ar": "الضاية",
    "wilaya": "22",
    "daira": "Telagh",
    "pc": "22009"
  },
  {
    "code": "2219",
    "fr": "El Hacaiba",
    "ar": "الحصيبة",
    "wilaya": "22",
    "daira": "Moulay Slissen",
    "pc": "22047"
  },
  {
    "code": "2252",
    "fr": "Hassi Dahou",
    "ar": "حاسي دحو",
    "wilaya": "22",
    "daira": "Tenira",
    "pc": "22042"
  },
  {
    "code": "2220",
    "fr": "Hassi Zahana",
    "ar": "حاسي زهانة",
    "wilaya": "22",
    "daira": "Ben Badis",
    "pc": "22010"
  },
  {
    "code": "2234",
    "fr": "Lamtar",
    "ar": "لمطار",
    "wilaya": "22",
    "daira": "Sidi Ali Boussidi",
    "pc": "22024"
  },
  {
    "code": "2226",
    "fr": "M'cid",
    "ar": "مسيد",
    "wilaya": "22",
    "daira": "Sfisef",
    "pc": "22052"
  },
  {
    "code": "2216",
    "fr": "Makedra",
    "ar": "مكدرة",
    "wilaya": "22",
    "daira": "Aïn El Berd",
    "pc": "22051"
  },
  {
    "code": "2210",
    "fr": "Marhoum",
    "ar": "مرحوم",
    "wilaya": "22",
    "daira": "Marhoum",
    "pc": "22011"
  },
  {
    "code": "2222",
    "fr": "Merine",
    "ar": "مرين",
    "wilaya": "22",
    "daira": "Merine",
    "pc": "22012"
  },
  {
    "code": "2206",
    "fr": "Mezaourou",
    "ar": "مزاورو",
    "wilaya": "22",
    "daira": "Telagh",
    "pc": "22025"
  },
  {
    "code": "2204",
    "fr": "Mostefa Ben Brahim",
    "ar": "مصطفى بن ابراهيم",
    "wilaya": "22",
    "daira": "Mostefa Ben Brahim",
    "pc": "22013"
  },
  {
    "code": "2218",
    "fr": "Moulay Slissen",
    "ar": "مولاي سليسن",
    "wilaya": "22",
    "daira": "Moulay Slissen",
    "pc": "22026"
  },
  {
    "code": "2237",
    "fr": "Oued Sebaa",
    "ar": "وادي السبع",
    "wilaya": "22",
    "daira": "Ras El Ma",
    "pc": "22054"
  },
  {
    "code": "2243",
    "fr": "Oued Sefioun",
    "ar": "وادي سفيون",
    "wilaya": "22",
    "daira": "Tenira",
    "pc": "22055"
  },
  {
    "code": "2231",
    "fr": "Oued Taourira",
    "ar": "وادي تاوريرة",
    "wilaya": "22",
    "daira": "Merine",
    "pc": "22056"
  },
  {
    "code": "2223",
    "fr": "Ras El Ma",
    "ar": "راس الماء",
    "wilaya": "22",
    "daira": "Ras El Ma",
    "pc": "22005"
  },
  {
    "code": "2250",
    "fr": "Redjem Demouche",
    "ar": "رجم دموش",
    "wilaya": "22",
    "daira": "Ras El Ma",
    "pc": "22058"
  },
  {
    "code": "2239",
    "fr": "Sehala Thaoura",
    "ar": "السهالة الثورة",
    "wilaya": "22",
    "daira": "Tessala",
    "pc": "22060"
  },
  {
    "code": "2229",
    "fr": "Sfisef",
    "ar": "سفيزف",
    "wilaya": "22",
    "daira": "Sfisef",
    "pc": "22001"
  },
  {
    "code": "2246",
    "fr": "Sidi Ali Benyoub",
    "ar": "سيدي علي بن يوب",
    "wilaya": "22",
    "daira": "Sidi Ali Benyoub",
    "pc": "22028"
  },
  {
    "code": "2208",
    "fr": "Sidi Ali Boussidi",
    "ar": "سيدي علي بوسيدي",
    "wilaya": "22",
    "daira": "Sidi Ali Boussidi",
    "pc": "22014"
  },
  {
    "code": "2201",
    "fr": "Sidi Bel-Abbes",
    "ar": "سيدي بلعباس",
    "wilaya": "22",
    "daira": "Sidi Bel Abbès",
    "pc": "22000"
  },
  {
    "code": "2203",
    "fr": "Sidi Brahim",
    "ar": "سيدي ابراهيم",
    "wilaya": "22",
    "daira": "Aïn El Berd",
    "pc": "22029"
  },
  {
    "code": "2235",
    "fr": "Sidi Chaib",
    "ar": "سيدي شعيب",
    "wilaya": "22",
    "daira": "Marhoum",
    "pc": "22061"
  },
  {
    "code": "2236",
    "fr": "Sidi Dahou Zairs",
    "ar": "سيدي دحو الزاير",
    "wilaya": "22",
    "daira": "Sidi Ali Boussidi",
    "pc": "22062"
  },
  {
    "code": "2241",
    "fr": "Sidi Hamadouche",
    "ar": "سيدي حمادوش",
    "wilaya": "22",
    "daira": "Aïn El Berd",
    "pc": "22019"
  },
  {
    "code": "2227",
    "fr": "Sidi Khaled",
    "ar": "سيدي خالد",
    "wilaya": "22",
    "daira": "Sidi Lahcene",
    "pc": "22031"
  },
  {
    "code": "2214",
    "fr": "Sidi Lahcene",
    "ar": "سيدي لحسن",
    "wilaya": "22",
    "daira": "Sidi Lahcene",
    "pc": "22020"
  },
  {
    "code": "2240",
    "fr": "Sidi Yacoub",
    "ar": "سيدي يعقوب",
    "wilaya": "22",
    "daira": "Sidi Lahcene",
    "pc": "22063"
  },
  {
    "code": "2221",
    "fr": "Tabia",
    "ar": "طابية",
    "wilaya": "22",
    "daira": "Sidi Ali Benyoub",
    "pc": "22032"
  },
  {
    "code": "2249",
    "fr": "Taoudmout",
    "ar": "تاودموت",
    "wilaya": "22",
    "daira": "Merine",
    "pc": "22064"
  },
  {
    "code": "2211",
    "fr": "Tefessour",
    "ar": "تفسور",
    "wilaya": "22",
    "daira": "Merine",
    "pc": "22065"
  },
  {
    "code": "2244",
    "fr": "Teghalimet",
    "ar": "تغاليمت",
    "wilaya": "22",
    "daira": "Telagh",
    "pc": "22066"
  },
  {
    "code": "2205",
    "fr": "Telagh",
    "ar": "تلاغ",
    "wilaya": "22",
    "daira": "Telagh",
    "pc": "22007"
  },
  {
    "code": "2217",
    "fr": "Tenira",
    "ar": "تنيرة",
    "wilaya": "22",
    "daira": "Tenira",
    "pc": "22021"
  },
  {
    "code": "2202",
    "fr": "Tessala",
    "ar": "تسالة",
    "wilaya": "22",
    "daira": "Tessala",
    "pc": "22033"
  },
  {
    "code": "2213",
    "fr": "Tilmouni",
    "ar": "تلموني",
    "wilaya": "22",
    "daira": "Mostefa Ben Brahim",
    "pc": "22044"
  },
  {
    "code": "2233",
    "fr": "Zerouala",
    "ar": "زروالة",
    "wilaya": "22",
    "daira": "Mostefa Ben Brahim",
    "pc": "22068"
  },
  {
    "code": "2309",
    "fr": "Ain El Berda",
    "ar": "عين الباردة",
    "wilaya": "23",
    "daira": "Aïn Berda",
    "pc": "23006"
  },
  {
    "code": "2301",
    "fr": "Annaba",
    "ar": "عنابة",
    "wilaya": "23",
    "daira": "Annaba",
    "pc": "23000"
  },
  {
    "code": "2302",
    "fr": "Berrahal",
    "ar": "برحال",
    "wilaya": "23",
    "daira": "Berrahal",
    "pc": "23009"
  },
  {
    "code": "2310",
    "fr": "Chetaibi",
    "ar": "شطايبي",
    "wilaya": "23",
    "daira": "Chetaïbi",
    "pc": "23014"
  },
  {
    "code": "2307",
    "fr": "Cheurfa",
    "ar": "الشرفة",
    "wilaya": "23",
    "daira": "Aïn Berda",
    "pc": "23018"
  },
  {
    "code": "2305",
    "fr": "El Bouni",
    "ar": "البوني",
    "wilaya": "23",
    "daira": "El Bouni",
    "pc": "23010"
  },
  {
    "code": "2304",
    "fr": "El Eulma",
    "ar": "العلمة",
    "wilaya": "23",
    "daira": "Aïn Berda",
    "pc": "23031"
  },
  {
    "code": "2303",
    "fr": "El Hadjar",
    "ar": "الحجار",
    "wilaya": "23",
    "daira": "El Hadjar",
    "pc": "23004"
  },
  {
    "code": "2306",
    "fr": "Oued El Aneb",
    "ar": "واد العنب",
    "wilaya": "23",
    "daira": "Berrahal",
    "pc": "23021"
  },
  {
    "code": "2308",
    "fr": "Seraidi",
    "ar": "سرايدي",
    "wilaya": "23",
    "daira": "Annaba",
    "pc": "23015"
  },
  {
    "code": "2311",
    "fr": "Sidi Amar",
    "ar": "سيدي عمار",
    "wilaya": "23",
    "daira": "El Hadjar",
    "pc": "23005"
  },
  {
    "code": "2312",
    "fr": "Treat",
    "ar": "التريعات",
    "wilaya": "23",
    "daira": "Berrahal",
    "pc": "23022"
  },
  {
    "code": "2414",
    "fr": "Ain Ben Beida",
    "ar": "عين بن بيضاء",
    "wilaya": "24",
    "daira": "Bouchegouf",
    "pc": "24011"
  },
  {
    "code": "2423",
    "fr": "Ain Larbi",
    "ar": "عين العربي",
    "wilaya": "24",
    "daira": "Houari Boumédiène",
    "pc": "24012"
  },
  {
    "code": "2413",
    "fr": "Ain Makhlouf",
    "ar": "عين مخلوف",
    "wilaya": "24",
    "daira": "Aïn Makhlouf",
    "pc": "24013"
  },
  {
    "code": "2432",
    "fr": "Ain Regada",
    "ar": "عين رقادة",
    "wilaya": "24",
    "daira": "Aïn Makhlouf",
    "pc": "24014"
  },
  {
    "code": "2407",
    "fr": "Ain Sandel",
    "ar": "عين صندل",
    "wilaya": "24",
    "daira": "Aïn Makhlouf",
    "pc": "24032"
  },
  {
    "code": "2410",
    "fr": "Belkheir",
    "ar": "بلخير",
    "wilaya": "24",
    "daira": "Guelma",
    "pc": "24015"
  },
  {
    "code": "2411",
    "fr": "Bendjarah",
    "ar": "بن جراح",
    "wilaya": "24",
    "daira": "Guelma",
    "pc": "24034"
  },
  {
    "code": "2416",
    "fr": "Beni Mezline",
    "ar": "بني مزلين",
    "wilaya": "24",
    "daira": "Houari Boumédiène",
    "pc": "24041"
  },
  {
    "code": "2421",
    "fr": "Bordj Sabath",
    "ar": "برج صباط",
    "wilaya": "24",
    "daira": "Hammam N'Bails",
    "pc": "24017"
  },
  {
    "code": "2417",
    "fr": "Bou Hachana",
    "ar": "بوحشانة",
    "wilaya": "24",
    "daira": "Guelaât Bou Sbaâ",
    "pc": "24037"
  },
  {
    "code": "2412",
    "fr": "Bou Hamdane",
    "ar": "بوحمدان",
    "wilaya": "24",
    "daira": "Hammam Debagh",
    "pc": "24050"
  },
  {
    "code": "2403",
    "fr": "Bouati Mahmoud",
    "ar": "بوعاتي محمود",
    "wilaya": "24",
    "daira": "Héliopolis",
    "pc": "24018"
  },
  {
    "code": "2425",
    "fr": "Bouchegouf",
    "ar": "بوشقوف",
    "wilaya": "24",
    "daira": "Bouchegouf",
    "pc": "24002"
  },
  {
    "code": "2431",
    "fr": "Boumahra Ahmed",
    "ar": "بومهرة أحمد",
    "wilaya": "24",
    "daira": "Guelma",
    "pc": "24005"
  },
  {
    "code": "2409",
    "fr": "Dahouara",
    "ar": "الدهوارة",
    "wilaya": "24",
    "daira": "Hammam Debagh",
    "pc": "24031"
  },
  {
    "code": "2434",
    "fr": "Djeballah Khemissi",
    "ar": "جبالة الخميسي",
    "wilaya": "24",
    "daira": "Oued Zenati",
    "pc": "24039"
  },
  {
    "code": "2420",
    "fr": "El Fedjoudj",
    "ar": "الفجوج",
    "wilaya": "24",
    "daira": "Héliopolis",
    "pc": "24019"
  },
  {
    "code": "2418",
    "fr": "Guelaat Bou Sbaa",
    "ar": "قلعة بوصبع",
    "wilaya": "24",
    "daira": "Guelaât Bou Sbaâ",
    "pc": "24020"
  },
  {
    "code": "2401",
    "fr": "Guelma",
    "ar": "قالمة",
    "wilaya": "24",
    "daira": "Guelma",
    "pc": "24000"
  },
  {
    "code": "2419",
    "fr": "Hammam Debagh",
    "ar": "حمام دباغ",
    "wilaya": "24",
    "daira": "Hammam Debagh",
    "pc": "24007"
  },
  {
    "code": "2422",
    "fr": "Hammam N'bail",
    "ar": "حمام النبايل",
    "wilaya": "24",
    "daira": "Hammam N'Bails",
    "pc": "24024"
  },
  {
    "code": "2426",
    "fr": "Heliopolis",
    "ar": "هيليوبوليس",
    "wilaya": "24",
    "daira": "Héliopolis",
    "pc": "24008"
  },
  {
    "code": "2427",
    "fr": "Houari Boumedienne",
    "ar": "هواري بومدين",
    "wilaya": "24",
    "daira": "Houari Boumédiène",
    "pc": "24025"
  },
  {
    "code": "2415",
    "fr": "Khezaras",
    "ar": "لخزارة",
    "wilaya": "24",
    "daira": "Khezarra",
    "pc": "24016"
  },
  {
    "code": "2424",
    "fr": "Medjez Amar",
    "ar": "مجاز عمار",
    "wilaya": "24",
    "daira": "Bouchegouf",
    "pc": "24043"
  },
  {
    "code": "2430",
    "fr": "Medjez Sfa",
    "ar": "مجاز الصفاء",
    "wilaya": "24",
    "daira": "Guelaât Bou Sbaâ",
    "pc": "24026"
  },
  {
    "code": "2402",
    "fr": "Nechmaya",
    "ar": "نشماية",
    "wilaya": "24",
    "daira": "Khezarra",
    "pc": "24027"
  },
  {
    "code": "2433",
    "fr": "Oued Cheham",
    "ar": "وادي الشحم",
    "wilaya": "24",
    "daira": "Oued Zenati",
    "pc": "24009"
  },
  {
    "code": "2406",
    "fr": "Oued Ferragha",
    "ar": "وادي فراغة",
    "wilaya": "24",
    "daira": "Hammam Debagh",
    "pc": "24038"
  },
  {
    "code": "2404",
    "fr": "Oued Zenati",
    "ar": "وادي الزناتي",
    "wilaya": "24",
    "daira": "Oued Zenati",
    "pc": "24001"
  },
  {
    "code": "2408",
    "fr": "Ras El Agba",
    "ar": "رأس العقبة",
    "wilaya": "24",
    "daira": "Oued Zenati",
    "pc": "24049"
  },
  {
    "code": "2428",
    "fr": "Roknia",
    "ar": "الركنية",
    "wilaya": "24",
    "daira": "Hammam Debagh",
    "pc": "24028"
  },
  {
    "code": "2429",
    "fr": "Sellaoua Announa",
    "ar": "سلاوة عنونة",
    "wilaya": "24",
    "daira": "Khezarra",
    "pc": "24029"
  },
  {
    "code": "2405",
    "fr": "Tamlouka",
    "ar": "تاملوكة",
    "wilaya": "24",
    "daira": "Aïn Makhlouf",
    "pc": "24010"
  },
  {
    "code": "2507",
    "fr": "Ain Abid",
    "ar": "عين عبيد",
    "wilaya": "25",
    "daira": "Aïn Abid",
    "pc": "25015"
  },
  {
    "code": "2510",
    "fr": "Ain Smara",
    "ar": "عين السمارة",
    "wilaya": "25",
    "daira": "Aïn Smara",
    "pc": "25006"
  },
  {
    "code": "2503",
    "fr": "Ben Badis",
    "ar": "ابن باديس",
    "wilaya": "25",
    "daira": "Aïn Abid",
    "pc": "25030"
  },
  {
    "code": "2508",
    "fr": "Beni Hamidane",
    "ar": "بني حميدان",
    "wilaya": "25",
    "daira": "Zighoud Youcef",
    "pc": "25035"
  },
  {
    "code": "2501",
    "fr": "Constantine",
    "ar": "قسنطينة",
    "wilaya": "25",
    "daira": "Constantine",
    "pc": "25000"
  },
  {
    "code": "2505",
    "fr": "Didouche Mourad",
    "ar": "ديدوش مراد",
    "wilaya": "25",
    "daira": "Hamma Bouziane",
    "pc": "25024"
  },
  {
    "code": "2506",
    "fr": "El Khroub",
    "ar": "الخروب",
    "wilaya": "25",
    "daira": "El Khroub",
    "pc": "25005"
  },
  {
    "code": "2502",
    "fr": "Hamma Bouziane",
    "ar": "حامة بوزيان",
    "wilaya": "25",
    "daira": "Hamma Bouziane",
    "pc": "25013"
  },
  {
    "code": "2512",
    "fr": "Ibn Ziad",
    "ar": "ابن زياد",
    "wilaya": "25",
    "daira": "Ibn Ziad",
    "pc": "25027"
  },
  {
    "code": "2511",
    "fr": "Messaoud Boudjeriou",
    "ar": "بوجريو مسعود",
    "wilaya": "25",
    "daira": "Ibn Ziad",
    "pc": "25032"
  },
  {
    "code": "2509",
    "fr": "Ouled Rahmoun",
    "ar": "أولاد رحمون",
    "wilaya": "25",
    "daira": "El Khroub",
    "pc": "25028"
  },
  {
    "code": "2504",
    "fr": "Zighoud Youcef",
    "ar": "زيغود يوسف",
    "wilaya": "25",
    "daira": "Zighoud Youcef",
    "pc": "25014"
  },
  {
    "code": "2605",
    "fr": "Aïssaouia",
    "ar": "العيساوية",
    "wilaya": "26",
    "daira": "Tablat",
    "pc": "26022"
  },
  {
    "code": "2624",
    "fr": "Baata",
    "ar": "بعطة",
    "wilaya": "26",
    "daira": "El Omaria",
    "pc": "26050"
  },
  {
    "code": "2630",
    "fr": "Benchicao",
    "ar": "بن شكاو",
    "wilaya": "26",
    "daira": "Ouzera",
    "pc": "26012"
  },
  {
    "code": "2646",
    "fr": "Béni Slimane",
    "ar": "بني سليمان",
    "wilaya": "26",
    "daira": "Béni Slimane",
    "pc": "26001"
  },
  {
    "code": "2647",
    "fr": "Berrouaghia",
    "ar": "البرواقية",
    "wilaya": "26",
    "daira": "Berrouaghia",
    "pc": "26002"
  },
  {
    "code": "2656",
    "fr": "Bir Ben Abed",
    "ar": "بئر بن عابد",
    "wilaya": "26",
    "daira": "El Guelb El Kebir",
    "pc": "26053"
  },
  {
    "code": "2659",
    "fr": "Bouaïchoune",
    "ar": "بوعيشون",
    "wilaya": "26",
    "daira": "Si Mahdjoub",
    "pc": "26055"
  },
  {
    "code": "2621",
    "fr": "Bouchrahil",
    "ar": "بوشراحيل",
    "wilaya": "26",
    "daira": "Sidi Naâmane",
    "pc": "26014"
  },
  {
    "code": "2619",
    "fr": "Bouskène",
    "ar": "بوسكن",
    "wilaya": "26",
    "daira": "Béni Slimane",
    "pc": "26025"
  },
  {
    "code": "2637",
    "fr": "Djouab",
    "ar": "جواب",
    "wilaya": "26",
    "daira": "Souagui",
    "pc": "26016"
  },
  {
    "code": "2654",
    "fr": "Draa Essamar",
    "ar": "ذراع السمار",
    "wilaya": "26",
    "daira": "Médéa",
    "pc": "26017"
  },
  {
    "code": "2636",
    "fr": "Al Azizia",
    "ar": "العزيزية",
    "wilaya": "26",
    "daira": "Al Azizia",
    "pc": "26018"
  },
  {
    "code": "2609",
    "fr": "El Guelb El Kebir",
    "ar": "القلب الكبير",
    "wilaya": "26",
    "daira": "El Guelb El Kebir",
    "pc": "26030"
  },
  {
    "code": "2616",
    "fr": "El Hamdania",
    "ar": "الحمدانية",
    "wilaya": "26",
    "daira": "Ouzera",
    "pc": "26060"
  },
  {
    "code": "2653",
    "fr": "Deux Bassins",
    "ar": "الحوضان",
    "wilaya": "26",
    "daira": "Tablat",
    "pc": "26058"
  },
  {
    "code": "2607",
    "fr": "El Omaria",
    "ar": "العمارية",
    "wilaya": "26",
    "daira": "El Omaria",
    "pc": "26008"
  },
  {
    "code": "2660",
    "fr": "Hannacha",
    "ar": "حناشة",
    "wilaya": "26",
    "daira": "Ouamri",
    "pc": "26027"
  },
  {
    "code": "2663",
    "fr": "Khamsa Djoumaa",
    "ar": "خمس جوامع",
    "wilaya": "26",
    "daira": "Sidi Naâmane",
    "pc": "26062"
  },
  {
    "code": "2639",
    "fr": "Meghraoua",
    "ar": "مغراوة",
    "wilaya": "26",
    "daira": "Al Azizia",
    "pc": "26063"
  },
  {
    "code": "2601",
    "fr": "Médéa",
    "ar": "المدية",
    "wilaya": "26",
    "daira": "Médéa",
    "pc": "26000"
  },
  {
    "code": "2662",
    "fr": "Medjebar",
    "ar": "مجبر",
    "wilaya": "26",
    "daira": "Seghouane",
    "pc": "26033"
  },
  {
    "code": "2611",
    "fr": "Mezghenna",
    "ar": "مزغنة",
    "wilaya": "26",
    "daira": "Tablat",
    "pc": "26042"
  },
  {
    "code": "2650",
    "fr": "Mihoub",
    "ar": "ميهوب",
    "wilaya": "26",
    "daira": "Al Azizia",
    "pc": "26032"
  },
  {
    "code": "2643",
    "fr": "Ouamri",
    "ar": "وامري",
    "wilaya": "26",
    "daira": "Ouamri",
    "pc": "26034"
  },
  {
    "code": "2629",
    "fr": "Oued Harbil",
    "ar": "وادي حربيل",
    "wilaya": "26",
    "daira": "Ouamri",
    "pc": "26061"
  },
  {
    "code": "2627",
    "fr": "Ouled Bouachra",
    "ar": "أولاد بوعشرة",
    "wilaya": "26",
    "daira": "Si Mahdjoub",
    "pc": "26064"
  },
  {
    "code": "2612",
    "fr": "Ouled Brahim",
    "ar": "أولاد إبراهيم",
    "wilaya": "26",
    "daira": "El Omaria",
    "pc": "26036"
  },
  {
    "code": "2606",
    "fr": "Ouled Deïde",
    "ar": "أولاد ذايد",
    "wilaya": "26",
    "daira": "Berrouaghia",
    "pc": "26044"
  },
  {
    "code": "2602",
    "fr": "Ouzera",
    "ar": "وزرة",
    "wilaya": "26",
    "daira": "Ouzera",
    "pc": "26019"
  },
  {
    "code": "2620",
    "fr": "Rebaïa",
    "ar": "الربعية",
    "wilaya": "26",
    "daira": "Berrouaghia",
    "pc": "26039"
  },
  {
    "code": "2661",
    "fr": "Sedraïa",
    "ar": "سدراية",
    "wilaya": "26",
    "daira": "El Guelb El Kebir",
    "pc": "26068"
  },
  {
    "code": "2648",
    "fr": "Seghouane",
    "ar": "سغوان",
    "wilaya": "26",
    "daira": "Seghouane",
    "pc": "26041"
  },
  {
    "code": "2644",
    "fr": "Si Mahdjoub",
    "ar": "سي المحجوب",
    "wilaya": "26",
    "daira": "Si Mahdjoub",
    "pc": "26045"
  },
  {
    "code": "2626",
    "fr": "Sidi Naamane",
    "ar": "سيدي نعمان",
    "wilaya": "26",
    "daira": "Sidi Naâmane",
    "pc": "26043"
  },
  {
    "code": "2655",
    "fr": "Sidi Errabie",
    "ar": "سيدي الربيع",
    "wilaya": "26",
    "daira": "Béni Slimane",
    "pc": "26070"
  },
  {
    "code": "2628",
    "fr": "Sidi Zahar",
    "ar": "سيدي زهار",
    "wilaya": "26",
    "daira": "Souagui",
    "pc": "26072"
  },
  {
    "code": "2614",
    "fr": "Sidi Ziane",
    "ar": "سيدي زيان",
    "wilaya": "26",
    "daira": "Souagui",
    "pc": "26073"
  },
  {
    "code": "2633",
    "fr": "Souagui",
    "ar": "السواقي",
    "wilaya": "26",
    "daira": "Souagui",
    "pc": "26020"
  },
  {
    "code": "2652",
    "fr": "Tablat",
    "ar": "تابلاط",
    "wilaya": "26",
    "daira": "Tablat",
    "pc": "26004"
  },
  {
    "code": "2615",
    "fr": "Tamezguida",
    "ar": "تمزقيدة",
    "wilaya": "26",
    "daira": "Médéa",
    "pc": "26075"
  },
  {
    "code": "2613",
    "fr": "Tizi Mahdi",
    "ar": "تيزي مهدي",
    "wilaya": "26",
    "daira": "Ouzera",
    "pc": "26076"
  },
  {
    "code": "2645",
    "fr": "Eddouair",
    "ar": "الدواير",
    "wilaya": "26",
    "daira": "Seghouane",
    "pc": "26046"
  },
  {
    "code": "2634",
    "fr": "Zoubiria",
    "ar": "الزبيرية",
    "wilaya": "26",
    "daira": "Seghouane",
    "pc": "26021"
  },
  {
    "code": "2717",
    "fr": "Achaacha",
    "ar": "عشعاشة",
    "wilaya": "27",
    "daira": "Achaacha",
    "pc": "27009"
  },
  {
    "code": "2728",
    "fr": "Ain-Boudinar",
    "ar": "عين بودينار",
    "wilaya": "27",
    "daira": "Kheireddine",
    "pc": "27031"
  },
  {
    "code": "2705",
    "fr": "Ain-Nouissy",
    "ar": "عين نويسي",
    "wilaya": "27",
    "daira": "Aïn Nouïssy",
    "pc": "27010"
  },
  {
    "code": "2721",
    "fr": "Ain-Sidi Cherif",
    "ar": "عين سيدي الشريف",
    "wilaya": "27",
    "daira": "Mesra",
    "pc": "27024"
  },
  {
    "code": "2707",
    "fr": "Ain-Tedles",
    "ar": "عين تادلس",
    "wilaya": "27",
    "daira": "Aïn Tedles",
    "pc": "27001"
  },
  {
    "code": "2713",
    "fr": "Benabdelmalek Ramdane",
    "ar": "بن عبد المالك رمضان",
    "wilaya": "27",
    "daira": "Sidi Lakhdar",
    "pc": "27008"
  },
  {
    "code": "2719",
    "fr": "Bouguirat",
    "ar": "بوقيراط",
    "wilaya": "27",
    "daira": "Bouguirat",
    "pc": "27003"
  },
  {
    "code": "2703",
    "fr": "Fornaka",
    "ar": "فرناقة",
    "wilaya": "27",
    "daira": "Aïn Nouïssy",
    "pc": "27014"
  },
  {
    "code": "2714",
    "fr": "Hadjadj",
    "ar": "حجاج",
    "wilaya": "27",
    "daira": "Sidi Lakhdar",
    "pc": "27015"
  },
  {
    "code": "2706",
    "fr": "Hassi Mameche",
    "ar": "حاسي ماماش",
    "wilaya": "27",
    "daira": "Hassi Maameche",
    "pc": "27004"
  },
  {
    "code": "2732",
    "fr": "Hassiane",
    "ar": "الحسيان (بني ياحي",
    "wilaya": "27",
    "daira": "Aïn Nouïssy",
    "pc": "27033"
  },
  {
    "code": "2718",
    "fr": "Khadra",
    "ar": "خضرة",
    "wilaya": "27",
    "daira": "Achaacha",
    "pc": "27005"
  },
  {
    "code": "2711",
    "fr": "Kheir-Eddine",
    "ar": "خير الدين",
    "wilaya": "27",
    "daira": "Kheireddine",
    "pc": "27016"
  },
  {
    "code": "2723",
    "fr": "Mansourah",
    "ar": "منصورة",
    "wilaya": "27",
    "daira": "Mesra",
    "pc": "27036"
  },
  {
    "code": "2727",
    "fr": "Mazagran",
    "ar": "مزغران",
    "wilaya": "27",
    "daira": "Hassi Maameche",
    "pc": "27017"
  },
  {
    "code": "2722",
    "fr": "Mesra",
    "ar": "ماسرة",
    "wilaya": "27",
    "daira": "Mesra",
    "pc": "27018"
  },
  {
    "code": "2701",
    "fr": "Mostaganem",
    "ar": "مستغانم",
    "wilaya": "27",
    "daira": "Mostaganem",
    "pc": "27000"
  },
  {
    "code": "2715",
    "fr": "Nekmaria",
    "ar": "نكمارية",
    "wilaya": "27",
    "daira": "Achaacha",
    "pc": "27026"
  },
  {
    "code": "2709",
    "fr": "Oued El Kheir",
    "ar": "وادي الخير",
    "wilaya": "27",
    "daira": "Aïn Tedles",
    "pc": "27020"
  },
  {
    "code": "2725",
    "fr": "Ouled Boughalem",
    "ar": "أولاد بوغالم",
    "wilaya": "27",
    "daira": "Achaacha",
    "pc": "27027"
  },
  {
    "code": "2726",
    "fr": "Ouled-Maalah",
    "ar": "أولاد مع الله",
    "wilaya": "27",
    "daira": "Sidi Ali",
    "pc": "27028"
  },
  {
    "code": "2730",
    "fr": "Safsaf",
    "ar": "صفصاف",
    "wilaya": "27",
    "daira": "Bouguirat",
    "pc": "27044"
  },
  {
    "code": "2702",
    "fr": "Sayada",
    "ar": "صيادة",
    "wilaya": "27",
    "daira": "Kheireddine",
    "pc": "27045"
  },
  {
    "code": "2712",
    "fr": "Sidi Ali",
    "ar": "سيدي علي",
    "wilaya": "27",
    "daira": "Sidi Ali",
    "pc": "27002"
  },
  {
    "code": "2710",
    "fr": "Sidi Belaattar",
    "ar": "سيدي بلعطار",
    "wilaya": "27",
    "daira": "Aïn Tedles",
    "pc": "27029"
  },
  {
    "code": "2716",
    "fr": "Sidi-Lakhdar",
    "ar": "سيدي لخضر",
    "wilaya": "27",
    "daira": "Sidi Lakhdar",
    "pc": "27007"
  },
  {
    "code": "2720",
    "fr": "Sirat",
    "ar": "سيرات",
    "wilaya": "27",
    "daira": "Bouguirat",
    "pc": "27021"
  },
  {
    "code": "2724",
    "fr": "Souaflia",
    "ar": "السوافلية",
    "wilaya": "27",
    "daira": "Bouguirat",
    "pc": "27046"
  },
  {
    "code": "2708",
    "fr": "Sour",
    "ar": "سور",
    "wilaya": "27",
    "daira": "Aïn Tedles",
    "pc": "27022"
  },
  {
    "code": "2704",
    "fr": "Stidia",
    "ar": "ستيدية",
    "wilaya": "27",
    "daira": "Hassi Maameche",
    "pc": "27023"
  },
  {
    "code": "2729",
    "fr": "Tazgait",
    "ar": "تزقايت",
    "wilaya": "27",
    "daira": "Sidi Ali",
    "pc": "27047"
  },
  {
    "code": "2731",
    "fr": "Touahria",
    "ar": "الطواهرية",
    "wilaya": "27",
    "daira": "Mesra",
    "pc": "27013"
  },
  {
    "code": "2817",
    "fr": "Aïn El Hadjel",
    "ar": "عين الحجل",
    "wilaya": "28",
    "daira": "Aïn El Hadjel",
    "pc": "28003"
  },
  {
    "code": "2813",
    "fr": "Aïn Khadra",
    "ar": "عين الخضراء",
    "wilaya": "28",
    "daira": "Magra",
    "pc": "28008"
  },
  {
    "code": "2815",
    "fr": "Belaïba",
    "ar": "بلعايبة",
    "wilaya": "28",
    "daira": "Magra",
    "pc": "28026"
  },
  {
    "code": "2845",
    "fr": "Béni Ilmane",
    "ar": "بني يلمان",
    "wilaya": "28",
    "daira": "Sidi Aïssa",
    "pc": "28027"
  },
  {
    "code": "2812",
    "fr": "Berhoum",
    "ar": "برهوم",
    "wilaya": "28",
    "daira": "Magra",
    "pc": "28010"
  },
  {
    "code": "2831",
    "fr": "Bouti Sayah",
    "ar": "بوطي السايح",
    "wilaya": "28",
    "daira": "Sidi Aïssa",
    "pc": "28042"
  },
  {
    "code": "2809",
    "fr": "Chellal",
    "ar": "الشلال",
    "wilaya": "28",
    "daira": "Chellal",
    "pc": "28014"
  },
  {
    "code": "2830",
    "fr": "Dehahna",
    "ar": "الدهاهنة",
    "wilaya": "28",
    "daira": "Magra",
    "pc": "28048"
  },
  {
    "code": "2803",
    "fr": "Hammam Dhalaa",
    "ar": "حمام الضلعة",
    "wilaya": "28",
    "daira": "Hammam Dhalaa",
    "pc": "28005"
  },
  {
    "code": "2832",
    "fr": "Khetouti Sed El Djir",
    "ar": "خطوطي سد الجير",
    "wilaya": "28",
    "daira": "Chellal",
    "pc": "28056"
  },
  {
    "code": "2801",
    "fr": "M'Sila",
    "ar": "المسيلة",
    "wilaya": "28",
    "daira": "M'Sila",
    "pc": "28000"
  },
  {
    "code": "2806",
    "fr": "M'Tarfa",
    "ar": "المطارفة",
    "wilaya": "28",
    "daira": "Ouled Derradj",
    "pc": "28058"
  },
  {
    "code": "2802",
    "fr": "Maadid",
    "ar": "المعاضيد",
    "wilaya": "28",
    "daira": "Ouled Derradj",
    "pc": "28011"
  },
  {
    "code": "2829",
    "fr": "Maarif",
    "ar": "المعاريف",
    "wilaya": "28",
    "daira": "Chellal",
    "pc": "28041"
  },
  {
    "code": "2811",
    "fr": "Magra",
    "ar": "مقرة",
    "wilaya": "28",
    "daira": "Magra",
    "pc": "28006"
  },
  {
    "code": "2819",
    "fr": "Ouanougha",
    "ar": "ونوغة",
    "wilaya": "28",
    "daira": "Hammam Dhalaa",
    "pc": "28017"
  },
  {
    "code": "2814",
    "fr": "Ouled Addi Guebala",
    "ar": "أولاد عدي القبالة",
    "wilaya": "28",
    "daira": "Ouled Derradj",
    "pc": "28021"
  },
  {
    "code": "2804",
    "fr": "Ouled Derradj",
    "ar": "أولاد دراج",
    "wilaya": "28",
    "daira": "Ouled Derradj",
    "pc": "28022"
  },
  {
    "code": "2810",
    "fr": "Ouled Madhi",
    "ar": "أولاد ماضي",
    "wilaya": "28",
    "daira": "Chellal",
    "pc": "28047"
  },
  {
    "code": "2828",
    "fr": "Ouled Mansour",
    "ar": "أولاد منصور",
    "wilaya": "28",
    "daira": "Hammam Dhalaa",
    "pc": "28060"
  },
  {
    "code": "2816",
    "fr": "Sidi Aïssa",
    "ar": "سيدي عيسى",
    "wilaya": "28",
    "daira": "Sidi Aïssa",
    "pc": "28002"
  },
  {
    "code": "2818",
    "fr": "Sidi Hadjeres",
    "ar": "سيدي هجرس",
    "wilaya": "28",
    "daira": "Aïn El Hadjel",
    "pc": "28036"
  },
  {
    "code": "2840",
    "fr": "Souamaa",
    "ar": "السوامع",
    "wilaya": "28",
    "daira": "Ouled Derradj",
    "pc": "28064"
  },
  {
    "code": "2805",
    "fr": "Tarmount",
    "ar": "تارمونت",
    "wilaya": "28",
    "daira": "Hammam Dhalaa",
    "pc": "28038"
  },
  {
    "code": "2924",
    "fr": "Ain Fares",
    "ar": "عين فارس",
    "wilaya": "29",
    "daira": "Aïn Fares",
    "pc": "29020"
  },
  {
    "code": "2918",
    "fr": "Ain Fekan",
    "ar": "عين فكان",
    "wilaya": "29",
    "daira": "Aïn Fekan",
    "pc": "29011"
  },
  {
    "code": "2911",
    "fr": "Ain Ferah",
    "ar": "عين فراح",
    "wilaya": "29",
    "daira": "Oued El Abtal",
    "pc": "29032"
  },
  {
    "code": "2925",
    "fr": "Ain Frass",
    "ar": "عين أفرص",
    "wilaya": "29",
    "daira": "Aïn Fekan",
    "pc": "29034"
  },
  {
    "code": "2928",
    "fr": "Alaimia",
    "ar": "العلايمية",
    "wilaya": "29",
    "daira": "Oggaz",
    "pc": "29036"
  },
  {
    "code": "2923",
    "fr": "Aouf",
    "ar": "عوف",
    "wilaya": "29",
    "daira": "Aouf",
    "pc": "29021"
  },
  {
    "code": "2919",
    "fr": "Benian",
    "ar": "بنيان",
    "wilaya": "29",
    "daira": "Aouf",
    "pc": "29038"
  },
  {
    "code": "2937",
    "fr": "Bou Henni",
    "ar": "بوهني",
    "wilaya": "29",
    "daira": "Sig",
    "pc": "29022"
  },
  {
    "code": "2902",
    "fr": "Bouhanifia",
    "ar": "بوحنيفية",
    "wilaya": "29",
    "daira": "Bou Hanifia",
    "pc": "29005"
  },
  {
    "code": "2943",
    "fr": "Chorfa",
    "ar": "الشرفاء",
    "wilaya": "29",
    "daira": "Sig",
    "pc": "29039"
  },
  {
    "code": "2917",
    "fr": "El Bordj",
    "ar": "البرج",
    "wilaya": "29",
    "daira": "El Bordj",
    "pc": "29012"
  },
  {
    "code": "2929",
    "fr": "El Gaada",
    "ar": "القعدة",
    "wilaya": "29",
    "daira": "Zahana",
    "pc": "29041"
  },
  {
    "code": "2934",
    "fr": "El Ghomri",
    "ar": "الغمري",
    "wilaya": "29",
    "daira": "Mohammadia",
    "pc": "29023"
  },
  {
    "code": "2938",
    "fr": "El Gueitena",
    "ar": "القطنة",
    "wilaya": "29",
    "daira": "Bou Hanifia",
    "pc": "29042"
  },
  {
    "code": "2907",
    "fr": "El Hachem",
    "ar": "الحشم",
    "wilaya": "29",
    "daira": "Hachem",
    "pc": "29013"
  },
  {
    "code": "2940",
    "fr": "El Keurt",
    "ar": "القرط",
    "wilaya": "29",
    "daira": "Tizi",
    "pc": "29043"
  },
  {
    "code": "2939",
    "fr": "El Mamounia",
    "ar": "المأمونية",
    "wilaya": "29",
    "daira": "Aïn Fares",
    "pc": "29056"
  },
  {
    "code": "2921",
    "fr": "El Menaouer",
    "ar": "المنور",
    "wilaya": "29",
    "daira": "El Bordj",
    "pc": "29044"
  },
  {
    "code": "2933",
    "fr": "Ferraguig",
    "ar": "فراقيق",
    "wilaya": "29",
    "daira": "Mohammadia",
    "pc": "29046"
  },
  {
    "code": "2913",
    "fr": "Froha",
    "ar": "فروحة",
    "wilaya": "29",
    "daira": "Tizi",
    "pc": "29024"
  },
  {
    "code": "2941",
    "fr": "Gharrous",
    "ar": "غروس",
    "wilaya": "29",
    "daira": "Aouf",
    "pc": "29047"
  },
  {
    "code": "2912",
    "fr": "Ghriss",
    "ar": "غريس",
    "wilaya": "29",
    "daira": "Ghriss",
    "pc": "29006"
  },
  {
    "code": "2942",
    "fr": "Guerdjoum",
    "ar": "قرجوم",
    "wilaya": "29",
    "daira": "Oued Taria",
    "pc": "29050"
  },
  {
    "code": "2904",
    "fr": "Hacine",
    "ar": "حسين",
    "wilaya": "29",
    "daira": "Bou Hanifia",
    "pc": "29014"
  },
  {
    "code": "2920",
    "fr": "Khalouia",
    "ar": "خلوية",
    "wilaya": "29",
    "daira": "El Bordj",
    "pc": "29025"
  },
  {
    "code": "2915",
    "fr": "Makhda",
    "ar": "ماقضة",
    "wilaya": "29",
    "daira": "Ghriss",
    "pc": "29055"
  },
  {
    "code": "2905",
    "fr": "Maoussa",
    "ar": "ماوسة",
    "wilaya": "29",
    "daira": "Ghriss",
    "pc": "29015"
  },
  {
    "code": "2901",
    "fr": "Mascara",
    "ar": "معسكر",
    "wilaya": "29",
    "daira": "Mascara",
    "pc": "29000"
  },
  {
    "code": "2914",
    "fr": "Matemore",
    "ar": "المطمور",
    "wilaya": "29",
    "daira": "Ghriss",
    "pc": "29026"
  },
  {
    "code": "2936",
    "fr": "Mocta-Douz",
    "ar": "مقطع الدوز",
    "wilaya": "29",
    "daira": "Mohammadia",
    "pc": "29027"
  },
  {
    "code": "2931",
    "fr": "Mohammadia",
    "ar": "المحمدية",
    "wilaya": "29",
    "daira": "Mohammadia",
    "pc": "29002"
  },
  {
    "code": "2945",
    "fr": "Nesmot",
    "ar": "نسمط",
    "wilaya": "29",
    "daira": "Hachem",
    "pc": "29058"
  },
  {
    "code": "2927",
    "fr": "Oggaz",
    "ar": "عقاز",
    "wilaya": "29",
    "daira": "Oggaz",
    "pc": "29029"
  },
  {
    "code": "2910",
    "fr": "Oued El Abtal",
    "ar": "وادي الأبطال",
    "wilaya": "29",
    "daira": "Oued El Abtal",
    "pc": "29016"
  },
  {
    "code": "2922",
    "fr": "Oued Taria",
    "ar": "وادي التاغية",
    "wilaya": "29",
    "daira": "Oued Taria",
    "pc": "29017"
  },
  {
    "code": "2944",
    "fr": "Ras El Ain Amirouche",
    "ar": "رأس عين عميروش",
    "wilaya": "29",
    "daira": "Oggaz",
    "pc": "29060"
  },
  {
    "code": "2935",
    "fr": "Sedjerara",
    "ar": "سجرارة",
    "wilaya": "29",
    "daira": "Mohammadia",
    "pc": "29062"
  },
  {
    "code": "2947",
    "fr": "Sehailia",
    "ar": "السهايلية",
    "wilaya": "29",
    "daira": "Tighennif",
    "pc": "29063"
  },
  {
    "code": "2946",
    "fr": "Sidi Abdeldjebar",
    "ar": "سيدي عبد الجبار",
    "wilaya": "29",
    "daira": "Oued El Abtal",
    "pc": "29065"
  },
  {
    "code": "2932",
    "fr": "Sidi Abdelmoumene",
    "ar": "سيدي عبد المومن",
    "wilaya": "29",
    "daira": "Mohammadia",
    "pc": "29066"
  },
  {
    "code": "2916",
    "fr": "Sidi Boussaid",
    "ar": "سيدي بوسعيد",
    "wilaya": "29",
    "daira": "Ghriss",
    "pc": "29069"
  },
  {
    "code": "2908",
    "fr": "Sidi Kada",
    "ar": "سيدي قادة",
    "wilaya": "29",
    "daira": "Tighennif",
    "pc": "29030"
  },
  {
    "code": "2926",
    "fr": "Sig",
    "ar": "سيق",
    "wilaya": "29",
    "daira": "Sig",
    "pc": "29001"
  },
  {
    "code": "2906",
    "fr": "Tighennif",
    "ar": "تيغنيف",
    "wilaya": "29",
    "daira": "Tighennif",
    "pc": "29004"
  },
  {
    "code": "2903",
    "fr": "Tizi",
    "ar": "تيزي",
    "wilaya": "29",
    "daira": "Tizi",
    "pc": "29018"
  },
  {
    "code": "2930",
    "fr": "Zahana",
    "ar": "زهانة",
    "wilaya": "29",
    "daira": "Zahana",
    "pc": "29019"
  },
  {
    "code": "2909",
    "fr": "Zelamta",
    "ar": "زلامطة",
    "wilaya": "29",
    "daira": "Hachem",
    "pc": "29057"
  },
  {
    "code": "3002",
    "fr": "Ain Beida",
    "ar": "عين البيضاء",
    "wilaya": "30",
    "daira": "Sidi Khouiled",
    "pc": "30019"
  },
  {
    "code": "3021",
    "fr": "El Borma",
    "ar": "البرمة",
    "wilaya": "30",
    "daira": "El Borma",
    "pc": "30025"
  },
  {
    "code": "3012",
    "fr": "Hassi Ben Abdellah",
    "ar": "حاسي بن عبد الله",
    "wilaya": "30",
    "daira": "Sidi Khouiled",
    "pc": "30052"
  },
  {
    "code": "3004",
    "fr": "Hassi Messaoud",
    "ar": "حاسي مسعود",
    "wilaya": "30",
    "daira": "Hassi Messaoud",
    "pc": "30001"
  },
  {
    "code": "3003",
    "fr": "N'goussa",
    "ar": "انقوسة",
    "wilaya": "30",
    "daira": "N'Goussa",
    "pc": "30031"
  },
  {
    "code": "3001",
    "fr": "Ouargla",
    "ar": "ورقلة",
    "wilaya": "30",
    "daira": "Ouargla",
    "pc": "30000"
  },
  {
    "code": "3005",
    "fr": "Rouissat",
    "ar": "الرويسات",
    "wilaya": "30",
    "daira": "Ouargla",
    "pc": "30013"
  },
  {
    "code": "3011",
    "fr": "Sidi Khouiled",
    "ar": "سيدي خويلد",
    "wilaya": "30",
    "daira": "Sidi Khouiled",
    "pc": "30035"
  },
  {
    "code": "3126",
    "fr": "Ain Biya",
    "ar": "عين البية",
    "wilaya": "31",
    "daira": "Bethioua",
    "pc": "31040"
  },
  {
    "code": "3125",
    "fr": "Ain Kerma",
    "ar": "عين الكرمة",
    "wilaya": "31",
    "daira": "Boutlelis",
    "pc": "31059"
  },
  {
    "code": "3109",
    "fr": "Ain Turk",
    "ar": "عين الترك",
    "wilaya": "31",
    "daira": "Aïn El Turk",
    "pc": "31014"
  },
  {
    "code": "3106",
    "fr": "Arzew",
    "ar": "أرزيو",
    "wilaya": "31",
    "daira": "Arzew",
    "pc": "31004"
  },
  {
    "code": "3120",
    "fr": "Ben Freha",
    "ar": "بن فريحة",
    "wilaya": "31",
    "daira": "Gdyel",
    "pc": "31063"
  },
  {
    "code": "3107",
    "fr": "Bethioua",
    "ar": "بطيوة",
    "wilaya": "31",
    "daira": "Bethioua",
    "pc": "31015"
  },
  {
    "code": "3103",
    "fr": "Bir El Djir",
    "ar": "بئر الجير",
    "wilaya": "31",
    "daira": "Bir El Djir",
    "pc": "31023"
  },
  {
    "code": "3114",
    "fr": "Boufatis",
    "ar": "بوفاتيس",
    "wilaya": "31",
    "daira": "Oued Tlelat",
    "pc": "31024"
  },
  {
    "code": "3116",
    "fr": "Bousfer",
    "ar": "بوسفر",
    "wilaya": "31",
    "daira": "Aïn El Turk",
    "pc": "31025"
  },
  {
    "code": "3124",
    "fr": "Boutlelis",
    "ar": "بوتليليس",
    "wilaya": "31",
    "daira": "Boutlelis",
    "pc": "31016"
  },
  {
    "code": "3110",
    "fr": "El Ancor",
    "ar": "العنصر",
    "wilaya": "31",
    "daira": "Aïn El Turk",
    "pc": "31043"
  },
  {
    "code": "3118",
    "fr": "El Braya",
    "ar": "البراية",
    "wilaya": "31",
    "daira": "Oued Tlelat",
    "pc": "31070"
  },
  {
    "code": "3117",
    "fr": "El Kerma",
    "ar": "الكرمة",
    "wilaya": "31",
    "daira": "Es Senia",
    "pc": "31026"
  },
  {
    "code": "3105",
    "fr": "Es Senia",
    "ar": "السانية",
    "wilaya": "31",
    "daira": "Es Senia",
    "pc": "31005"
  },
  {
    "code": "3102",
    "fr": "Gdyel",
    "ar": "قديل",
    "wilaya": "31",
    "daira": "Gdyel",
    "pc": "31017"
  },
  {
    "code": "3119",
    "fr": "Hassi Ben Okba",
    "ar": "حاسي بن عقبة",
    "wilaya": "31",
    "daira": "Bir El Djir",
    "pc": "31049"
  },
  {
    "code": "3104",
    "fr": "Hassi Bounif",
    "ar": "حاسي بونيف",
    "wilaya": "31",
    "daira": "Bir El Djir",
    "pc": "31028"
  },
  {
    "code": "3121",
    "fr": "Hassi Mefsoukh",
    "ar": "حاسي مفسوخ",
    "wilaya": "31",
    "daira": "Gdyel",
    "pc": "31050"
  },
  {
    "code": "3108",
    "fr": "Marsat El Hadjadj",
    "ar": "مرسى الحجاج",
    "wilaya": "31",
    "daira": "Bethioua",
    "pc": "31030"
  },
  {
    "code": "3115",
    "fr": "Mers El Kebir",
    "ar": "المرسى الكبير",
    "wilaya": "31",
    "daira": "Aïn El Turk",
    "pc": "31019"
  },
  {
    "code": "3123",
    "fr": "Messerghin",
    "ar": "مسرغين",
    "wilaya": "31",
    "daira": "Boutlelis",
    "pc": "31031"
  },
  {
    "code": "3101",
    "fr": "Oran",
    "ar": "وهران",
    "wilaya": "31",
    "daira": "Oran",
    "pc": "31000"
  },
  {
    "code": "3111",
    "fr": "Oued Tlelat",
    "ar": "وادي تليلات",
    "wilaya": "31",
    "daira": "Oued Tlelat",
    "pc": "31037"
  },
  {
    "code": "3122",
    "fr": "Sidi Ben Yebka",
    "ar": "سيدي بن يبقى",
    "wilaya": "31",
    "daira": "Arzew",
    "pc": "31058"
  },
  {
    "code": "3113",
    "fr": "Sidi Chami",
    "ar": "سيدي الشحمي",
    "wilaya": "31",
    "daira": "Es Senia",
    "pc": "31038"
  },
  {
    "code": "3112",
    "fr": "Tafraoui",
    "ar": "طفراوي",
    "wilaya": "31",
    "daira": "Oued Tlelat",
    "pc": "31077"
  },
  {
    "code": "3206",
    "fr": "Boualem",
    "ar": "بوعلام",
    "wilaya": "32",
    "daira": "Boualem",
    "pc": "32006"
  },
  {
    "code": "3210",
    "fr": "Bougtob",
    "ar": "بوقطب",
    "wilaya": "32",
    "daira": "Bougtob",
    "pc": "32001"
  },
  {
    "code": "3204",
    "fr": "Brézina",
    "ar": "بريزينة",
    "wilaya": "32",
    "daira": "Brézina",
    "pc": "32002"
  },
  {
    "code": "3217",
    "fr": "Cheguig",
    "ar": "الشقيق",
    "wilaya": "32",
    "daira": "Rogassa",
    "pc": "32022"
  },
  {
    "code": "3201",
    "fr": "El Bayadh",
    "ar": "البيض",
    "wilaya": "32",
    "daira": "El Bayadh",
    "pc": "32000"
  },
  {
    "code": "3211",
    "fr": "El Kheïther",
    "ar": "الخيثر",
    "wilaya": "32",
    "daira": "Bougtob",
    "pc": "32011"
  },
  {
    "code": "3205",
    "fr": "Ghassoul",
    "ar": "الغاسول",
    "wilaya": "32",
    "daira": "Brézina",
    "pc": "32017"
  },
  {
    "code": "3212",
    "fr": "Kef El Ahmar",
    "ar": "الكاف الأحمر",
    "wilaya": "32",
    "daira": "Rogassa",
    "pc": "32013"
  },
  {
    "code": "3215",
    "fr": "Krakda",
    "ar": "كراكدة",
    "wilaya": "32",
    "daira": "Brézina",
    "pc": "32027"
  },
  {
    "code": "3202",
    "fr": "Rogassa",
    "ar": "روقاصة",
    "wilaya": "32",
    "daira": "Rogassa",
    "pc": "32018"
  },
  {
    "code": "3218",
    "fr": "Sidi Amar",
    "ar": "سيدي عمر",
    "wilaya": "32",
    "daira": "Boualem",
    "pc": "32029"
  },
  {
    "code": "3221",
    "fr": "Sidi Slimane",
    "ar": "سيدي سليمان",
    "wilaya": "32",
    "daira": "Boualem",
    "pc": "32031"
  },
  {
    "code": "3222",
    "fr": "Sidi Tifour",
    "ar": "سيدي طيفور",
    "wilaya": "32",
    "daira": "Boualem",
    "pc": "32032"
  },
  {
    "code": "3203",
    "fr": "Stitten",
    "ar": "استيتن",
    "wilaya": "32",
    "daira": "Boualem",
    "pc": "32033"
  },
  {
    "code": "3220",
    "fr": "Tousmouline",
    "ar": "توسمولين",
    "wilaya": "32",
    "daira": "Bougtob",
    "pc": "32034"
  },
  {
    "code": "3304",
    "fr": "Bordj Omar Driss",
    "ar": "برج عمر إدريس",
    "wilaya": "33",
    "daira": "Bordj Omar Driss",
    "pc": "33003"
  },
  {
    "code": "3303",
    "fr": "Debdeb",
    "ar": "دبداب",
    "wilaya": "33",
    "daira": "Debdeb",
    "pc": "33004"
  },
  {
    "code": "3301",
    "fr": "Illizi",
    "ar": "إليزي",
    "wilaya": "33",
    "daira": "Illizi",
    "pc": "33000"
  },
  {
    "code": "3306",
    "fr": "In Amenas",
    "ar": "إن أمناس",
    "wilaya": "33",
    "daira": "In Amenas",
    "pc": "33001"
  },
  {
    "code": "3408",
    "fr": "Ain Taghrout",
    "ar": "عين تاغروت",
    "wilaya": "34",
    "daira": "Aïn Taghrout",
    "pc": "34010"
  },
  {
    "code": "3430",
    "fr": "Ain Tesra",
    "ar": "عين تسرة",
    "wilaya": "34",
    "daira": "Ras El Oued",
    "pc": "34027"
  },
  {
    "code": "3412",
    "fr": "Belimour",
    "ar": "بليمور",
    "wilaya": "34",
    "daira": "Bordj Ghedir",
    "pc": "34025"
  },
  {
    "code": "3406",
    "fr": "Ben Daoud",
    "ar": "بن داود",
    "wilaya": "34",
    "daira": "Mansoura",
    "pc": "34039"
  },
  {
    "code": "3431",
    "fr": "Bir Kasdali",
    "ar": "بئر قاصد علي",
    "wilaya": "34",
    "daira": "Bir Kasdali",
    "pc": "34011"
  },
  {
    "code": "3401",
    "fr": "Bordj Bou Arreridj",
    "ar": "برج بوعريريج",
    "wilaya": "34",
    "daira": "Bordj Bou Arreridj",
    "pc": "34000"
  },
  {
    "code": "3409",
    "fr": "Bordj Ghedir",
    "ar": "برج الغدير",
    "wilaya": "34",
    "daira": "Bordj Ghedir",
    "pc": "34004"
  },
  {
    "code": "3403",
    "fr": "Bordj Zemmoura",
    "ar": "برج زمورة",
    "wilaya": "34",
    "daira": "Bordj Zemoura",
    "pc": "34005"
  },
  {
    "code": "3425",
    "fr": "Colla",
    "ar": "القلة",
    "wilaya": "34",
    "daira": "Djaafra",
    "pc": "34015"
  },
  {
    "code": "3415",
    "fr": "Djaafra",
    "ar": "جعافرة",
    "wilaya": "34",
    "daira": "Djaafra",
    "pc": "34016"
  },
  {
    "code": "3407",
    "fr": "El Achir",
    "ar": "الياشير",
    "wilaya": "34",
    "daira": "Medjana",
    "pc": "34006"
  },
  {
    "code": "3428",
    "fr": "El Annasseur",
    "ar": "العناصر",
    "wilaya": "34",
    "daira": "Bordj Ghedir",
    "pc": "34030"
  },
  {
    "code": "3427",
    "fr": "El Euch",
    "ar": "العش",
    "wilaya": "34",
    "daira": "El Hamadia",
    "pc": "34029"
  },
  {
    "code": "3405",
    "fr": "El M'hir",
    "ar": "المهير",
    "wilaya": "34",
    "daira": "Mansoura",
    "pc": "34019"
  },
  {
    "code": "3416",
    "fr": "El Main",
    "ar": "الماين",
    "wilaya": "34",
    "daira": "Djaafra",
    "pc": "34018"
  },
  {
    "code": "3411",
    "fr": "Elhammadia",
    "ar": "الحمادية",
    "wilaya": "34",
    "daira": "El Hamadia",
    "pc": "34017"
  },
  {
    "code": "3432",
    "fr": "Ghailasa",
    "ar": "غيلاسة",
    "wilaya": "34",
    "daira": "Bordj Ghedir",
    "pc": "34031"
  },
  {
    "code": "3434",
    "fr": "Haraza",
    "ar": "حرازة",
    "wilaya": "34",
    "daira": "Mansoura",
    "pc": "34047"
  },
  {
    "code": "3419",
    "fr": "Hasnaoua",
    "ar": "حسناوة",
    "wilaya": "34",
    "daira": "Medjana",
    "pc": "34014"
  },
  {
    "code": "3420",
    "fr": "Khelil",
    "ar": "خليل",
    "wilaya": "34",
    "daira": "Bir Kasdali",
    "pc": "34007"
  },
  {
    "code": "3422",
    "fr": "Ksour",
    "ar": "القصور",
    "wilaya": "34",
    "daira": "El Hamadia",
    "pc": "34048"
  },
  {
    "code": "3404",
    "fr": "Mansoura",
    "ar": "المنصورة",
    "wilaya": "34",
    "daira": "Mansoura",
    "pc": "34008"
  },
  {
    "code": "3413",
    "fr": "Medjana",
    "ar": "مجانة",
    "wilaya": "34",
    "daira": "Medjana",
    "pc": "34009"
  },
  {
    "code": "3417",
    "fr": "Ouled Brahem",
    "ar": "أولاد أبراهم",
    "wilaya": "34",
    "daira": "Ras El Oued",
    "pc": "34032"
  },
  {
    "code": "3418",
    "fr": "Ouled Dahmane",
    "ar": "أولاد دحمان",
    "wilaya": "34",
    "daira": "Bordj Zemoura",
    "pc": "34033"
  },
  {
    "code": "3423",
    "fr": "Ouled Sidi-Brahim",
    "ar": "أولاد سيدي ابراهيم",
    "wilaya": "34",
    "daira": "Mansoura",
    "pc": "34052"
  },
  {
    "code": "3433",
    "fr": "Rabta",
    "ar": "الرابطة",
    "wilaya": "34",
    "daira": "El Hamadia",
    "pc": "34035"
  },
  {
    "code": "3402",
    "fr": "Ras El Oued",
    "ar": "رأس الوادي",
    "wilaya": "34",
    "daira": "Ras El Oued",
    "pc": "34001"
  },
  {
    "code": "3410",
    "fr": "Sidi-Embarek",
    "ar": "سيدي أمبارك",
    "wilaya": "34",
    "daira": "Bir Kasdali",
    "pc": "34020"
  },
  {
    "code": "3421",
    "fr": "Taglait",
    "ar": "تقلعيت",
    "wilaya": "34",
    "daira": "Bordj Ghedir",
    "pc": "34059"
  },
  {
    "code": "3429",
    "fr": "Tassamert",
    "ar": "تسامرت",
    "wilaya": "34",
    "daira": "Bordj Zemoura",
    "pc": "34026"
  },
  {
    "code": "3424",
    "fr": "Tefreg",
    "ar": "تفرق",
    "wilaya": "34",
    "daira": "Djaafra",
    "pc": "34053"
  },
  {
    "code": "3414",
    "fr": "Teniet En Nasr",
    "ar": "ثنية النصر",
    "wilaya": "34",
    "daira": "Medjana",
    "pc": "34021"
  },
  {
    "code": "3426",
    "fr": "Tixter",
    "ar": "تيكستار",
    "wilaya": "34",
    "daira": "Aïn Taghrout",
    "pc": "34022"
  },
  {
    "code": "3504",
    "fr": "Afir",
    "ar": "أعفير",
    "wilaya": "35",
    "daira": "Dellys",
    "pc": "35022"
  },
  {
    "code": "3529",
    "fr": "Ammal",
    "ar": "عمال",
    "wilaya": "35",
    "daira": "Thenia",
    "pc": "35031"
  },
  {
    "code": "3506",
    "fr": "Baghlia",
    "ar": "بغلية",
    "wilaya": "35",
    "daira": "Baghlia",
    "pc": "35013"
  },
  {
    "code": "3527",
    "fr": "Ben Choud",
    "ar": "بن شود",
    "wilaya": "35",
    "daira": "Dellys",
    "pc": "35033"
  },
  {
    "code": "3530",
    "fr": "Beni Amrane",
    "ar": "بني عمران",
    "wilaya": "35",
    "daira": "Thenia",
    "pc": "35006"
  },
  {
    "code": "3505",
    "fr": "Bordj Menaiel",
    "ar": "برج منايل",
    "wilaya": "35",
    "daira": "Bordj Menaiel",
    "pc": "35001"
  },
  {
    "code": "3502",
    "fr": "Boudouaou",
    "ar": "بودواو",
    "wilaya": "35",
    "daira": "Boudouaou",
    "pc": "35003"
  },
  {
    "code": "3532",
    "fr": "Boudouaou El Bahri",
    "ar": "بودواو البحري",
    "wilaya": "35",
    "daira": "Boudouaou",
    "pc": "35037"
  },
  {
    "code": "3501",
    "fr": "Boumerdes",
    "ar": "بومرداس",
    "wilaya": "35",
    "daira": "Boumerdès",
    "pc": "35000"
  },
  {
    "code": "3522",
    "fr": "Bouzegza Keddara",
    "ar": "بوزقزة قدارة",
    "wilaya": "35",
    "daira": "Boudouaou",
    "pc": "35038"
  },
  {
    "code": "3514",
    "fr": "Chabet El Ameur",
    "ar": "شعبة العامر",
    "wilaya": "35",
    "daira": "Isser",
    "pc": "35008"
  },
  {
    "code": "3519",
    "fr": "Corso",
    "ar": "قورصو",
    "wilaya": "35",
    "daira": "Boumerdès",
    "pc": "35014"
  },
  {
    "code": "3528",
    "fr": "Dellys",
    "ar": "دلس",
    "wilaya": "35",
    "daira": "Dellys",
    "pc": "35004"
  },
  {
    "code": "3509",
    "fr": "Djinet",
    "ar": "جنات",
    "wilaya": "35",
    "daira": "Bordj Menaiel",
    "pc": "35024"
  },
  {
    "code": "3538",
    "fr": "El Kharrouba",
    "ar": "الخروبة",
    "wilaya": "35",
    "daira": "Boudouaou",
    "pc": "35048"
  },
  {
    "code": "3536",
    "fr": "Hammedi",
    "ar": "حمادي",
    "wilaya": "35",
    "daira": "Khemis El Khechna",
    "pc": "35015"
  },
  {
    "code": "3510",
    "fr": "Isser",
    "ar": "يسر",
    "wilaya": "35",
    "daira": "Isser",
    "pc": "35009"
  },
  {
    "code": "3537",
    "fr": "Khemis El Khechna",
    "ar": "خميس الخشنة",
    "wilaya": "35",
    "daira": "Khemis El Khechna",
    "pc": "35010"
  },
  {
    "code": "3521",
    "fr": "Larbatache",
    "ar": "الاربعطاش",
    "wilaya": "35",
    "daira": "Khemis El Khechna",
    "pc": "35017"
  },
  {
    "code": "3535",
    "fr": "Leghata",
    "ar": "لقاطة",
    "wilaya": "35",
    "daira": "Bordj Menaiel",
    "pc": "35026"
  },
  {
    "code": "3508",
    "fr": "Naciria",
    "ar": "الناصرية",
    "wilaya": "35",
    "daira": "Naciria",
    "pc": "35018"
  },
  {
    "code": "3526",
    "fr": "Ouled Aissa",
    "ar": "أولاد عيسى",
    "wilaya": "35",
    "daira": "Naciria",
    "pc": "35050"
  },
  {
    "code": "3533",
    "fr": "Ouled Hedadj",
    "ar": "أولاد هداج",
    "wilaya": "35",
    "daira": "Boudouaou",
    "pc": "35045"
  },
  {
    "code": "3520",
    "fr": "Ouled Moussa",
    "ar": "أولاد موسى",
    "wilaya": "35",
    "daira": "Khemis El Khechna",
    "pc": "35011"
  },
  {
    "code": "3512",
    "fr": "Si Mustapha",
    "ar": "سي مصطفى",
    "wilaya": "35",
    "daira": "Isser",
    "pc": "35028"
  },
  {
    "code": "3507",
    "fr": "Sidi Daoud",
    "ar": "سيدي داود",
    "wilaya": "35",
    "daira": "Baghlia",
    "pc": "35019"
  },
  {
    "code": "3531",
    "fr": "Souk El Had",
    "ar": "سوق الحد",
    "wilaya": "35",
    "daira": "Thenia",
    "pc": "35020"
  },
  {
    "code": "3525",
    "fr": "Taourga",
    "ar": "تاورقة",
    "wilaya": "35",
    "daira": "Baghlia",
    "pc": "35029"
  },
  {
    "code": "3515",
    "fr": "Thenia",
    "ar": "الثنية",
    "wilaya": "35",
    "daira": "Thenia",
    "pc": "35005"
  },
  {
    "code": "3513",
    "fr": "Tidjelabine",
    "ar": "تيجلابين",
    "wilaya": "35",
    "daira": "Boumerdès",
    "pc": "35021"
  },
  {
    "code": "3518",
    "fr": "Timezrit",
    "ar": "تيمزريت",
    "wilaya": "35",
    "daira": "Isser",
    "pc": "35027"
  },
  {
    "code": "3511",
    "fr": "Zemmouri",
    "ar": "زموري",
    "wilaya": "35",
    "daira": "Bordj Menaiel",
    "pc": "35012"
  },
  {
    "code": "3606",
    "fr": "Ain El Assel",
    "ar": "عين العسل",
    "wilaya": "36",
    "daira": "El Tarf",
    "pc": "36010"
  },
  {
    "code": "3621",
    "fr": "Ain Kerma",
    "ar": "عين الكرمة",
    "wilaya": "36",
    "daira": "Bouhadjar",
    "pc": "36011"
  },
  {
    "code": "3617",
    "fr": "Asfour",
    "ar": "عصفور",
    "wilaya": "36",
    "daira": "Besbes",
    "pc": "36012"
  },
  {
    "code": "3603",
    "fr": "Ben M Hidi",
    "ar": "بن مهيدي",
    "wilaya": "36",
    "daira": "Ben Mehidi",
    "pc": "36003"
  },
  {
    "code": "3610",
    "fr": "Berrihane",
    "ar": "بريحان",
    "wilaya": "36",
    "daira": "Ben Mehidi",
    "pc": "36027"
  },
  {
    "code": "3616",
    "fr": "Besbes",
    "ar": "البسباس",
    "wilaya": "36",
    "daira": "Besbes",
    "pc": "36004"
  },
  {
    "code": "3604",
    "fr": "Bougous",
    "ar": "بوقوس",
    "wilaya": "36",
    "daira": "El Tarf",
    "pc": "36029"
  },
  {
    "code": "3602",
    "fr": "Bouhadjar",
    "ar": "بوحجار",
    "wilaya": "36",
    "daira": "Bouhadjar",
    "pc": "36005"
  },
  {
    "code": "3608",
    "fr": "Bouteldja",
    "ar": "بوثلجة",
    "wilaya": "36",
    "daira": "Bouteldja",
    "pc": "36006"
  },
  {
    "code": "3615",
    "fr": "Chebaita Mokhtar",
    "ar": "شبيطة مختار",
    "wilaya": "36",
    "daira": "Drean",
    "pc": "36013"
  },
  {
    "code": "3612",
    "fr": "Chefia",
    "ar": "الشافية",
    "wilaya": "36",
    "daira": "Bouteldja",
    "pc": "36032"
  },
  {
    "code": "3614",
    "fr": "Chihani",
    "ar": "شحاني",
    "wilaya": "36",
    "daira": "Drean",
    "pc": "36014"
  },
  {
    "code": "3613",
    "fr": "Drean",
    "ar": "الذرعان",
    "wilaya": "36",
    "daira": "Drean",
    "pc": "36001"
  },
  {
    "code": "3618",
    "fr": "Echatt",
    "ar": "الشط",
    "wilaya": "36",
    "daira": "Ben Mehidi",
    "pc": "36007"
  },
  {
    "code": "3607",
    "fr": "El Aioun",
    "ar": "العيون",
    "wilaya": "36",
    "daira": "El Kala",
    "pc": "36018"
  },
  {
    "code": "3605",
    "fr": "El Kala",
    "ar": "القالة",
    "wilaya": "36",
    "daira": "El Kala",
    "pc": "36002"
  },
  {
    "code": "3601",
    "fr": "El Tarf",
    "ar": "الطارف",
    "wilaya": "36",
    "daira": "El Tarf",
    "pc": "36000"
  },
  {
    "code": "3623",
    "fr": "Hammam Beni Salah",
    "ar": "حمام بني صالح",
    "wilaya": "36",
    "daira": "Bouhadjar",
    "pc": "36036"
  },
  {
    "code": "3611",
    "fr": "Lac Des Oiseaux",
    "ar": "بحيرة الطيور",
    "wilaya": "36",
    "daira": "Bouteldja",
    "pc": "36019"
  },
  {
    "code": "3622",
    "fr": "Oued Zitoun",
    "ar": "وادي الزيتون",
    "wilaya": "36",
    "daira": "Bouhadjar",
    "pc": "36044"
  },
  {
    "code": "3624",
    "fr": "Raml Souk",
    "ar": "رمل السوق",
    "wilaya": "36",
    "daira": "El Kala",
    "pc": "36021"
  },
  {
    "code": "3609",
    "fr": "Souarekh",
    "ar": "السوارخ",
    "wilaya": "36",
    "daira": "El Kala",
    "pc": "36020"
  },
  {
    "code": "3619",
    "fr": "Zerizer",
    "ar": "زريزر",
    "wilaya": "36",
    "daira": "Besbes",
    "pc": "36015"
  },
  {
    "code": "3620",
    "fr": "Zitouna",
    "ar": "الزيتونة",
    "wilaya": "36",
    "daira": "El Tarf",
    "pc": "36023"
  },
  {
    "code": "3702",
    "fr": "Oum El Assel",
    "ar": "أم العسل",
    "wilaya": "37",
    "daira": "Tindouf",
    "pc": "37003"
  },
  {
    "code": "3701",
    "fr": "Tindouf",
    "ar": "تندوف",
    "wilaya": "37",
    "daira": "Tindouf",
    "pc": "37000"
  },
  {
    "code": "3813",
    "fr": "Ammari",
    "ar": "عماري",
    "wilaya": "38",
    "daira": "Ammari",
    "pc": "38012"
  },
  {
    "code": "3805",
    "fr": "Beni Chaib",
    "ar": "بني شعيب",
    "wilaya": "38",
    "daira": "Bordj Bou Naama",
    "pc": "38019"
  },
  {
    "code": "3822",
    "fr": "Beni Lahcene",
    "ar": "بني لحسن",
    "wilaya": "38",
    "daira": "Bordj Bou Naama",
    "pc": "38020"
  },
  {
    "code": "3802",
    "fr": "Bordj Bounaama",
    "ar": "برج بونعامة",
    "wilaya": "38",
    "daira": "Bordj Bou Naama",
    "pc": "38001"
  },
  {
    "code": "3809",
    "fr": "Bordj El Emir Abdelkader",
    "ar": "برج الأمير عبد القادر",
    "wilaya": "38",
    "daira": "Bordj El Emir Abdelkader",
    "pc": "38004"
  },
  {
    "code": "3821",
    "fr": "Boucaid",
    "ar": "بوقائد",
    "wilaya": "38",
    "daira": "Lazharia",
    "pc": "38005"
  },
  {
    "code": "3811",
    "fr": "Khemisti",
    "ar": "خميستي",
    "wilaya": "38",
    "daira": "Khemisti",
    "pc": "38006"
  },
  {
    "code": "3816",
    "fr": "Larbaa",
    "ar": "الأربعاء",
    "wilaya": "38",
    "daira": "Lazharia",
    "pc": "38022"
  },
  {
    "code": "3806",
    "fr": "Lardjem",
    "ar": "لرجام",
    "wilaya": "38",
    "daira": "Lardjem",
    "pc": "38002"
  },
  {
    "code": "3810",
    "fr": "Layoune",
    "ar": "العيون",
    "wilaya": "38",
    "daira": "Khemisti",
    "pc": "38007"
  },
  {
    "code": "3804",
    "fr": "Lazharia",
    "ar": "الأزهرية",
    "wilaya": "38",
    "daira": "Lazharia",
    "pc": "38008"
  },
  {
    "code": "3817",
    "fr": "Maacem",
    "ar": "المعاصم",
    "wilaya": "38",
    "daira": "Ammari",
    "pc": "38023"
  },
  {
    "code": "3807",
    "fr": "Melaab",
    "ar": "الملعب",
    "wilaya": "38",
    "daira": "Lardjem",
    "pc": "38013"
  },
  {
    "code": "3812",
    "fr": "Ouled Bessam",
    "ar": "أولاد بسام",
    "wilaya": "38",
    "daira": "Tissemsilt",
    "pc": "38014"
  },
  {
    "code": "3818",
    "fr": "Sidi Abed",
    "ar": "سيدي عابد",
    "wilaya": "38",
    "daira": "Ammari",
    "pc": "38025"
  },
  {
    "code": "3815",
    "fr": "Sidi Boutouchent",
    "ar": "سيدي بوتوشنت",
    "wilaya": "38",
    "daira": "Theniet El Had",
    "pc": "38026"
  },
  {
    "code": "3808",
    "fr": "Sidi Lantri",
    "ar": "سيدي العنتري",
    "wilaya": "38",
    "daira": "Lardjem",
    "pc": "38027"
  },
  {
    "code": "3820",
    "fr": "Sidi Slimane",
    "ar": "سيدي سليمان",
    "wilaya": "38",
    "daira": "Bordj Bou Naama",
    "pc": "38028"
  },
  {
    "code": "3819",
    "fr": "Tamellahet",
    "ar": "تملاحت",
    "wilaya": "38",
    "daira": "Lardjem",
    "pc": "38029"
  },
  {
    "code": "3803",
    "fr": "Theniet El Had",
    "ar": "ثنية الاحد",
    "wilaya": "38",
    "daira": "Theniet El Had",
    "pc": "38003"
  },
  {
    "code": "3801",
    "fr": "Tissemsilt",
    "ar": "تيسمسيلت",
    "wilaya": "38",
    "daira": "Tissemsilt",
    "pc": "38000"
  },
  {
    "code": "3814",
    "fr": "Youssoufia",
    "ar": "اليوسفية",
    "wilaya": "38",
    "daira": "Bordj El Emir Abdelkader",
    "pc": "38031"
  },
  {
    "code": "3904",
    "fr": "Bayadha",
    "ar": "البياضة",
    "wilaya": "39",
    "daira": "Bayadha",
    "pc": "39007"
  },
  {
    "code": "3919",
    "fr": "Ben Guecha",
    "ar": "بن قشة",
    "wilaya": "39",
    "daira": "Taleb Larbi",
    "pc": "39048"
  },
  {
    "code": "3911",
    "fr": "Debila",
    "ar": "الدبيلة",
    "wilaya": "39",
    "daira": "Debila",
    "pc": "39003"
  },
  {
    "code": "3915",
    "fr": "Douar El Maa",
    "ar": "دوار الماء",
    "wilaya": "39",
    "daira": "Taleb Larbi",
    "pc": "39024"
  },
  {
    "code": "3925",
    "fr": "El Ogla",
    "ar": "العقلة",
    "wilaya": "39",
    "daira": "Robbah",
    "pc": "39055"
  },
  {
    "code": "3901",
    "fr": "El-Oued",
    "ar": "الوادي",
    "wilaya": "39",
    "daira": "El Oued",
    "pc": "39000"
  },
  {
    "code": "3906",
    "fr": "Guemar",
    "ar": "قمار",
    "wilaya": "39",
    "daira": "Guemar",
    "pc": "39002"
  },
  {
    "code": "3909",
    "fr": "Hamraia",
    "ar": "الحمراية",
    "wilaya": "39",
    "daira": "Reguiba",
    "pc": "39061"
  },
  {
    "code": "3912",
    "fr": "Hassani Abdelkrim",
    "ar": "حساني عبد الكريم",
    "wilaya": "39",
    "daira": "Debila",
    "pc": "39029"
  },
  {
    "code": "3913",
    "fr": "Hassi Khalifa",
    "ar": "حاسي خليفة",
    "wilaya": "39",
    "daira": "Hassi Khalifa",
    "pc": "39013"
  },
  {
    "code": "3907",
    "fr": "Kouinine",
    "ar": "كوينين",
    "wilaya": "39",
    "daira": "El Oued",
    "pc": "39014"
  },
  {
    "code": "3918",
    "fr": "Magrane",
    "ar": "المقرن",
    "wilaya": "39",
    "daira": "Magrane",
    "pc": "39015"
  },
  {
    "code": "3926",
    "fr": "Mih Ouansa",
    "ar": "اميه وانسة",
    "wilaya": "39",
    "daira": "Mih Ouansa",
    "pc": "39030"
  },
  {
    "code": "3905",
    "fr": "Nakhla",
    "ar": "النخلة",
    "wilaya": "39",
    "daira": "Robbah",
    "pc": "39031"
  },
  {
    "code": "3903",
    "fr": "Oued El Alenda",
    "ar": "وادي العلندة",
    "wilaya": "39",
    "daira": "Mih Ouansa",
    "pc": "39033"
  },
  {
    "code": "3920",
    "fr": "Ourmes",
    "ar": "ورماس",
    "wilaya": "39",
    "daira": "Guemar",
    "pc": "39035"
  },
  {
    "code": "3908",
    "fr": "Reguiba",
    "ar": "الرقيبة",
    "wilaya": "39",
    "daira": "Reguiba",
    "pc": "39016"
  },
  {
    "code": "3902",
    "fr": "Robbah",
    "ar": "الرباح",
    "wilaya": "39",
    "daira": "Robbah",
    "pc": "39017"
  },
  {
    "code": "3916",
    "fr": "Sidi Aoun",
    "ar": "سيدي عون",
    "wilaya": "39",
    "daira": "Magrane",
    "pc": "39037"
  },
  {
    "code": "3910",
    "fr": "Taghzout",
    "ar": "تغزوت",
    "wilaya": "39",
    "daira": "Guemar",
    "pc": "39040"
  },
  {
    "code": "3914",
    "fr": "Taleb Larbi",
    "ar": "الطالب العربي",
    "wilaya": "39",
    "daira": "Taleb Larbi",
    "pc": "39019"
  },
  {
    "code": "3917",
    "fr": "Trifaoui",
    "ar": "الطريفاوي",
    "wilaya": "39",
    "daira": "Hassi Khalifa",
    "pc": "39044"
  },
  {
    "code": "4006",
    "fr": "Ain Touila",
    "ar": "عين الطويلة",
    "wilaya": "40",
    "daira": "Aïn Touila",
    "pc": "40005"
  },
  {
    "code": "4013",
    "fr": "Babar",
    "ar": "بابار",
    "wilaya": "40",
    "daira": "Babar",
    "pc": "40006"
  },
  {
    "code": "4004",
    "fr": "Baghai",
    "ar": "بغاي",
    "wilaya": "40",
    "daira": "El Hamma",
    "pc": "40014"
  },
  {
    "code": "4008",
    "fr": "Bouhmama",
    "ar": "بوحمامة",
    "wilaya": "40",
    "daira": "Bouhmama",
    "pc": "40007"
  },
  {
    "code": "4011",
    "fr": "Chechar",
    "ar": "ششار",
    "wilaya": "40",
    "daira": "Chechar",
    "pc": "40008"
  },
  {
    "code": "4021",
    "fr": "Chelia",
    "ar": "شلية",
    "wilaya": "40",
    "daira": "Bouhmama",
    "pc": "40030"
  },
  {
    "code": "4012",
    "fr": "Djellal",
    "ar": "جلال",
    "wilaya": "40",
    "daira": "Chechar",
    "pc": "40015"
  },
  {
    "code": "4005",
    "fr": "El Hamma",
    "ar": "الحامة",
    "wilaya": "40",
    "daira": "El Hamma",
    "pc": "40016"
  },
  {
    "code": "4017",
    "fr": "El Mahmal",
    "ar": "المحمل",
    "wilaya": "40",
    "daira": "Ouled Rechache",
    "pc": "40012"
  },
  {
    "code": "4009",
    "fr": "El Oueldja",
    "ar": "الولجة",
    "wilaya": "40",
    "daira": "Chechar",
    "pc": "40032"
  },
  {
    "code": "4015",
    "fr": "Ensigha",
    "ar": "انسيغة",
    "wilaya": "40",
    "daira": "El Hamma",
    "pc": "40043"
  },
  {
    "code": "4003",
    "fr": "Kais",
    "ar": "قايس",
    "wilaya": "40",
    "daira": "Kais",
    "pc": "40001"
  },
  {
    "code": "4001",
    "fr": "Khenchela",
    "ar": "خنشلة",
    "wilaya": "40",
    "daira": "Khenchela",
    "pc": "40000"
  },
  {
    "code": "4020",
    "fr": "Khirane",
    "ar": "خيران",
    "wilaya": "40",
    "daira": "Chechar",
    "pc": "40037"
  },
  {
    "code": "4018",
    "fr": "M'sara",
    "ar": "مصارة",
    "wilaya": "40",
    "daira": "Bouhmama",
    "pc": "40039"
  },
  {
    "code": "4002",
    "fr": "M'toussa",
    "ar": "متوسة",
    "wilaya": "40",
    "daira": "Aïn Touila",
    "pc": "40021"
  },
  {
    "code": "4016",
    "fr": "Ouled Rechache",
    "ar": "أولاد رشاش",
    "wilaya": "40",
    "daira": "Ouled Rechache",
    "pc": "40013"
  },
  {
    "code": "4010",
    "fr": "Remila",
    "ar": "الرميلة",
    "wilaya": "40",
    "daira": "Kais",
    "pc": "40041"
  },
  {
    "code": "4014",
    "fr": "Tamza",
    "ar": "طامزة",
    "wilaya": "40",
    "daira": "El Hamma",
    "pc": "40024"
  },
  {
    "code": "4007",
    "fr": "Taouzianat",
    "ar": "تاوزيانت",
    "wilaya": "40",
    "daira": "Kais",
    "pc": "40011"
  },
  {
    "code": "4019",
    "fr": "Yabous",
    "ar": "يابوس",
    "wilaya": "40",
    "daira": "Bouhmama",
    "pc": "40023"
  },
  {
    "code": "4118",
    "fr": "Ain Soltane",
    "ar": "عين سلطان",
    "wilaya": "41",
    "daira": "Sedrata",
    "pc": "41026"
  },
  {
    "code": "4117",
    "fr": "Ain Zana",
    "ar": "عين الزانة",
    "wilaya": "41",
    "daira": "Ouled Driss",
    "pc": "41027"
  },
  {
    "code": "4114",
    "fr": "Bir Bouhouche",
    "ar": "بئر بوحوش",
    "wilaya": "41",
    "daira": "Bir Bou Haouch",
    "pc": "41011"
  },
  {
    "code": "4109",
    "fr": "Drea",
    "ar": "الدريعة",
    "wilaya": "41",
    "daira": "Taoura",
    "pc": "41015"
  },
  {
    "code": "4110",
    "fr": "Haddada",
    "ar": "الحدادة",
    "wilaya": "41",
    "daira": "Heddada",
    "pc": "41012"
  },
  {
    "code": "4103",
    "fr": "Hanencha",
    "ar": "الحنانشة",
    "wilaya": "41",
    "daira": "Mechroha",
    "pc": "41016"
  },
  {
    "code": "4111",
    "fr": "Khedara",
    "ar": "الخضارة",
    "wilaya": "41",
    "daira": "Heddada",
    "pc": "41013"
  },
  {
    "code": "4123",
    "fr": "Khemissa",
    "ar": "خميسة",
    "wilaya": "41",
    "daira": "Sedrata",
    "pc": "41031"
  },
  {
    "code": "4115",
    "fr": "M'daourouche",
    "ar": "مداوروش",
    "wilaya": "41",
    "daira": "M'daourouch",
    "pc": "41001"
  },
  {
    "code": "4104",
    "fr": "Machroha",
    "ar": "المشروحة",
    "wilaya": "41",
    "daira": "Mechroha",
    "pc": "41010"
  },
  {
    "code": "4112",
    "fr": "Merahna",
    "ar": "المراهنة",
    "wilaya": "41",
    "daira": "Merahna",
    "pc": "41004"
  },
  {
    "code": "4124",
    "fr": "Oued Kebrit",
    "ar": "وادي الكبريت",
    "wilaya": "41",
    "daira": "Oum El Adhaim",
    "pc": "41018"
  },
  {
    "code": "4119",
    "fr": "Ouillen",
    "ar": "ويلان",
    "wilaya": "41",
    "daira": "Merahna",
    "pc": "41032"
  },
  {
    "code": "4105",
    "fr": "Ouled Driss",
    "ar": "أولاد إدريس",
    "wilaya": "41",
    "daira": "Ouled Driss",
    "pc": "41005"
  },
  {
    "code": "4113",
    "fr": "Ouled Moumen",
    "ar": "أولاد مومن",
    "wilaya": "41",
    "daira": "Heddada",
    "pc": "41034"
  },
  {
    "code": "4116",
    "fr": "Oum El Adhaim",
    "ar": "أم العظايم",
    "wilaya": "41",
    "daira": "Oum El Adhaim",
    "pc": "41019"
  },
  {
    "code": "4122",
    "fr": "Ragouba",
    "ar": "الراقوبة",
    "wilaya": "41",
    "daira": "M'daourouch",
    "pc": "41033"
  },
  {
    "code": "4121",
    "fr": "Safel El Ouiden",
    "ar": "سافل الويدان",
    "wilaya": "41",
    "daira": "Bir Bou Haouch",
    "pc": "41035"
  },
  {
    "code": "4102",
    "fr": "Sedrata",
    "ar": "سدراتة",
    "wilaya": "41",
    "daira": "Sedrata",
    "pc": "41002"
  },
  {
    "code": "4120",
    "fr": "Sidi Fredj",
    "ar": "سيدي فرج",
    "wilaya": "41",
    "daira": "Merahna",
    "pc": "41030"
  },
  {
    "code": "4101",
    "fr": "Souk Ahras",
    "ar": "سوق أهراس",
    "wilaya": "41",
    "daira": "Souk Ahras",
    "pc": "41000"
  },
  {
    "code": "4108",
    "fr": "Taoura",
    "ar": "تاورة",
    "wilaya": "41",
    "daira": "Taoura",
    "pc": "41009"
  },
  {
    "code": "4125",
    "fr": "Terraguelt",
    "ar": "ترقالت",
    "wilaya": "41",
    "daira": "Oum El Adhaim",
    "pc": "41037"
  },
  {
    "code": "4106",
    "fr": "Tiffech",
    "ar": "تيفاش",
    "wilaya": "41",
    "daira": "M'daourouch",
    "pc": "41038"
  },
  {
    "code": "4107",
    "fr": "Zaarouria",
    "ar": "الزعرورية",
    "wilaya": "41",
    "daira": "Taoura",
    "pc": "41025"
  },
  {
    "code": "4126",
    "fr": "Zouabi",
    "ar": "الزوابي",
    "wilaya": "41",
    "daira": "Bir Bou Haouch",
    "pc": "41039"
  },
  {
    "code": "4210",
    "fr": "Aghbal",
    "ar": "أغبال",
    "wilaya": "42",
    "daira": "Gouraya",
    "pc": "42035"
  },
  {
    "code": "4227",
    "fr": "Ahmer El Ain",
    "ar": "أحمر العين",
    "wilaya": "42",
    "daira": "Ahmar El Ain",
    "pc": "42005"
  },
  {
    "code": "4217",
    "fr": "Ain Tagourait",
    "ar": "عين تاقورايت",
    "wilaya": "42",
    "daira": "Bou Ismail",
    "pc": "42023"
  },
  {
    "code": "4236",
    "fr": "Attatba",
    "ar": "الحطاطبة",
    "wilaya": "42",
    "daira": "Kolea",
    "pc": "42008"
  },
  {
    "code": "4241",
    "fr": "Beni Mileuk",
    "ar": "بني ميلك",
    "wilaya": "42",
    "daira": "Damous",
    "pc": "42024"
  },
  {
    "code": "4230",
    "fr": "Bou Haroun",
    "ar": "بوهارون",
    "wilaya": "42",
    "daira": "Bou Ismail",
    "pc": "42009"
  },
  {
    "code": "4226",
    "fr": "Bou Ismail",
    "ar": "بواسماعيل",
    "wilaya": "42",
    "daira": "Bou Ismail",
    "pc": "42004"
  },
  {
    "code": "4205",
    "fr": "Bourkika",
    "ar": "بورقيقة",
    "wilaya": "42",
    "daira": "Ahmar El Ain",
    "pc": "42011"
  },
  {
    "code": "4216",
    "fr": "Chaiba",
    "ar": "الشعيبة",
    "wilaya": "42",
    "daira": "Kolea",
    "pc": "42012"
  },
  {
    "code": "4222",
    "fr": "Cherchell",
    "ar": "شرشال",
    "wilaya": "42",
    "daira": "Cherchell",
    "pc": "42002"
  },
  {
    "code": "4223",
    "fr": "Damous",
    "ar": "الداموس",
    "wilaya": "42",
    "daira": "Damous",
    "pc": "42014"
  },
  {
    "code": "4204",
    "fr": "Douaouda",
    "ar": "دواودة",
    "wilaya": "42",
    "daira": "Fouka",
    "pc": "42015"
  },
  {
    "code": "4225",
    "fr": "Fouka",
    "ar": "فوكة",
    "wilaya": "42",
    "daira": "Fouka",
    "pc": "42006"
  },
  {
    "code": "4214",
    "fr": "Gouraya",
    "ar": "قوراية",
    "wilaya": "42",
    "daira": "Gouraya",
    "pc": "42007"
  },
  {
    "code": "4212",
    "fr": "Hadjout",
    "ar": "حجوط",
    "wilaya": "42",
    "daira": "Hadjout",
    "pc": "42001"
  },
  {
    "code": "4242",
    "fr": "Hadjret Ennous",
    "ar": "حجرة النص",
    "wilaya": "42",
    "daira": "Cherchell",
    "pc": "42029"
  },
  {
    "code": "4206",
    "fr": "Khemisti",
    "ar": "خميستي",
    "wilaya": "42",
    "daira": "Bou Ismail",
    "pc": "42016"
  },
  {
    "code": "4235",
    "fr": "Kolea",
    "ar": "القليعة",
    "wilaya": "42",
    "daira": "Kolea",
    "pc": "42003"
  },
  {
    "code": "4203",
    "fr": "Larhat",
    "ar": "الأرهاط",
    "wilaya": "42",
    "daira": "Damous",
    "pc": "42017"
  },
  {
    "code": "4202",
    "fr": "Menaceur",
    "ar": "مناصر",
    "wilaya": "42",
    "daira": "Sidi Amar",
    "pc": "42018"
  },
  {
    "code": "4224",
    "fr": "Merad",
    "ar": "مراد",
    "wilaya": "42",
    "daira": "Hadjout",
    "pc": "42019"
  },
  {
    "code": "4233",
    "fr": "Messelmoun",
    "ar": "مسلمون",
    "wilaya": "42",
    "daira": "Gouraya",
    "pc": "42036"
  },
  {
    "code": "4215",
    "fr": "Nador",
    "ar": "الناظور",
    "wilaya": "42",
    "daira": "Sidi Amar",
    "pc": "42038"
  },
  {
    "code": "4232",
    "fr": "Sidi Ghiles",
    "ar": "سيدي غيلاس",
    "wilaya": "42",
    "daira": "Cherchell",
    "pc": "42021"
  },
  {
    "code": "4234",
    "fr": "Sidi Rached",
    "ar": "سيدي راشد",
    "wilaya": "42",
    "daira": "Ahmar El Ain",
    "pc": "42040"
  },
  {
    "code": "4240",
    "fr": "Sidi Semiane",
    "ar": "سيدي سميان",
    "wilaya": "42",
    "daira": "Cherchell",
    "pc": "42041"
  },
  {
    "code": "4213",
    "fr": "Sidi-Amar",
    "ar": "سيدي عامر",
    "wilaya": "42",
    "daira": "Sidi Amar",
    "pc": "42020"
  },
  {
    "code": "4201",
    "fr": "Tipaza",
    "ar": "تيبازة",
    "wilaya": "42",
    "daira": "Tipaza",
    "pc": "42000"
  },
  {
    "code": "4311",
    "fr": "Ahmed Rachedi",
    "ar": "أحمد راشدي",
    "wilaya": "43",
    "daira": "Oued Endja",
    "pc": "43013"
  },
  {
    "code": "4330",
    "fr": "Ain Beida Harriche",
    "ar": "عين البيضاء أحريش",
    "wilaya": "43",
    "daira": "Aïn Beida Harriche",
    "pc": "43014"
  },
  {
    "code": "4305",
    "fr": "Ain Mellouk",
    "ar": "عين الملوك",
    "wilaya": "43",
    "daira": "Chelghoum Laid",
    "pc": "43015"
  },
  {
    "code": "4325",
    "fr": "Ain Tine",
    "ar": "عين التين",
    "wilaya": "43",
    "daira": "Mila",
    "pc": "43016"
  },
  {
    "code": "4322",
    "fr": "Amira Arres",
    "ar": "اعميرة اراس",
    "wilaya": "43",
    "daira": "Terrai Bainen",
    "pc": "43017"
  },
  {
    "code": "4309",
    "fr": "Benyahia Abderrahmane",
    "ar": "بن يحي عبد الرحمن",
    "wilaya": "43",
    "daira": "Tadjenanet",
    "pc": "43020"
  },
  {
    "code": "4314",
    "fr": "Bouhatem",
    "ar": "بوحاتم",
    "wilaya": "43",
    "daira": "Bouhatem",
    "pc": "43022"
  },
  {
    "code": "4303",
    "fr": "Chelghoum Laid",
    "ar": "شلغوم العيد",
    "wilaya": "43",
    "daira": "Chelghoum Laid",
    "pc": "43001"
  },
  {
    "code": "4332",
    "fr": "Chigara",
    "ar": "الشيقارة",
    "wilaya": "43",
    "daira": "Sidi Merouane",
    "pc": "43025"
  },
  {
    "code": "4320",
    "fr": "Derrahi Bousselah",
    "ar": "دراحي بوصلاح",
    "wilaya": "43",
    "daira": "Bouhatem",
    "pc": "43046"
  },
  {
    "code": "4329",
    "fr": "El Ayadi Barbes",
    "ar": "العياضي برباس",
    "wilaya": "43",
    "daira": "Aïn Beida Harriche",
    "pc": "43050"
  },
  {
    "code": "4326",
    "fr": "El Mechira",
    "ar": "مشيرة",
    "wilaya": "43",
    "daira": "Teleghma",
    "pc": "43026"
  },
  {
    "code": "4302",
    "fr": "Ferdjioua",
    "ar": "فرجيوة",
    "wilaya": "43",
    "daira": "Ferdjioua",
    "pc": "43002"
  },
  {
    "code": "4317",
    "fr": "Grarem Gouga",
    "ar": "القرارم قوقة",
    "wilaya": "43",
    "daira": "Grarem Gouga",
    "pc": "43004"
  },
  {
    "code": "4324",
    "fr": "Hamala",
    "ar": "حمالة",
    "wilaya": "43",
    "daira": "Grarem Gouga",
    "pc": "43052"
  },
  {
    "code": "4301",
    "fr": "Mila",
    "ar": "ميلة",
    "wilaya": "43",
    "daira": "Mila",
    "pc": "43000"
  },
  {
    "code": "4321",
    "fr": "Minar Zarza",
    "ar": "مينار زارزة",
    "wilaya": "43",
    "daira": "Tassadane Haddada",
    "pc": "43036"
  },
  {
    "code": "4304",
    "fr": "Oued Athmenia",
    "ar": "وادي العثمانية",
    "wilaya": "43",
    "daira": "Chelghoum Laid",
    "pc": "43005"
  },
  {
    "code": "4310",
    "fr": "Oued Endja",
    "ar": "وادي النجاء",
    "wilaya": "43",
    "daira": "Oued Endja",
    "pc": "43006"
  },
  {
    "code": "4307",
    "fr": "Oued Seguen",
    "ar": "وادي سقان",
    "wilaya": "43",
    "daira": "Teleghma",
    "pc": "43031"
  },
  {
    "code": "4312",
    "fr": "Ouled Khalouf",
    "ar": "أولاد اخلوف",
    "wilaya": "43",
    "daira": "Tadjenanet",
    "pc": "43032"
  },
  {
    "code": "4315",
    "fr": "Rouached",
    "ar": "الرواشد",
    "wilaya": "43",
    "daira": "Rouached",
    "pc": "43009"
  },
  {
    "code": "4327",
    "fr": "Sidi Khelifa",
    "ar": "سيدي خليفة",
    "wilaya": "43",
    "daira": "Mila",
    "pc": "43060"
  },
  {
    "code": "4318",
    "fr": "Sidi Merouane",
    "ar": "سيدي مروان",
    "wilaya": "43",
    "daira": "Sidi Merouane",
    "pc": "43010"
  },
  {
    "code": "4308",
    "fr": "Tadjenanet",
    "ar": "تاجنانت",
    "wilaya": "43",
    "daira": "Tadjenanet",
    "pc": "43007"
  },
  {
    "code": "4319",
    "fr": "Tassadane Haddada",
    "ar": "تسدان حدادة",
    "wilaya": "43",
    "daira": "Tassadane Haddada",
    "pc": "43033"
  },
  {
    "code": "4316",
    "fr": "Tassala Lematai",
    "ar": "تسالة لمطاعي",
    "wilaya": "43",
    "daira": "Terrai Bainen",
    "pc": "43034"
  },
  {
    "code": "4306",
    "fr": "Teleghma",
    "ar": "التلاغمة",
    "wilaya": "43",
    "daira": "Teleghma",
    "pc": "43008"
  },
  {
    "code": "4323",
    "fr": "Terrai Bainen",
    "ar": "ترعي باينان",
    "wilaya": "43",
    "daira": "Terrai Bainen",
    "pc": "43018"
  },
  {
    "code": "4313",
    "fr": "Tiberguent",
    "ar": "تيبرقنت",
    "wilaya": "43",
    "daira": "Rouached",
    "pc": "43035"
  },
  {
    "code": "4331",
    "fr": "Yahia Beniguecha",
    "ar": "يحي بني قشة",
    "wilaya": "43",
    "daira": "Ferdjioua",
    "pc": "43019"
  },
  {
    "code": "4328",
    "fr": "Zeghaia",
    "ar": "زغاية",
    "wilaya": "43",
    "daira": "Oued Endja",
    "pc": "43012"
  },
  {
    "code": "4426",
    "fr": "Ain-Benian",
    "ar": "عين البنيان",
    "wilaya": "44",
    "daira": "Aïn Defla",
    "pc": "44035"
  },
  {
    "code": "4433",
    "fr": "Ain-Bouyahia",
    "ar": "عين بويحيى",
    "wilaya": "44",
    "daira": "Aïn Defla",
    "pc": "44032"
  },
  {
    "code": "4401",
    "fr": "Ain-Defla",
    "ar": "عين الدفلى",
    "wilaya": "44",
    "daira": "Aïn Defla",
    "pc": "44000"
  },
  {
    "code": "4414",
    "fr": "Ain-Lechiakh",
    "ar": "عين الاشياخ",
    "wilaya": "44",
    "daira": "Aïn Lechiakh",
    "pc": "44018"
  },
  {
    "code": "4420",
    "fr": "Ain-Soltane",
    "ar": "عين السلطان",
    "wilaya": "44",
    "daira": "Aïn Defla",
    "pc": "44019"
  },
  {
    "code": "4423",
    "fr": "Ain-Torki",
    "ar": "عين التركي",
    "wilaya": "44",
    "daira": "Aïn Defla",
    "pc": "44020"
  },
  {
    "code": "4406",
    "fr": "Arib",
    "ar": "عريب",
    "wilaya": "44",
    "daira": "Djendel",
    "pc": "44008"
  },
  {
    "code": "4431",
    "fr": "Bathia",
    "ar": "بطحية",
    "wilaya": "44",
    "daira": "Bathia",
    "pc": "44041"
  },
  {
    "code": "4436",
    "fr": "Belaas",
    "ar": "بلعاص",
    "wilaya": "44",
    "daira": "El Attaf",
    "pc": "44038"
  },
  {
    "code": "4425",
    "fr": "Ben Allal",
    "ar": "بن علال",
    "wilaya": "44",
    "daira": "Rouina",
    "pc": "44040"
  },
  {
    "code": "4419",
    "fr": "Bir-Ould-Khelifa",
    "ar": "بئر ولد خليفة",
    "wilaya": "44",
    "daira": "Hammam Righa",
    "pc": "44043"
  },
  {
    "code": "4428",
    "fr": "Birbouche",
    "ar": "بربوش",
    "wilaya": "44",
    "daira": "El Attaf",
    "pc": "44042"
  },
  {
    "code": "4422",
    "fr": "Bordj-Emir-Khaled",
    "ar": "برج الأمير خالد",
    "wilaya": "44",
    "daira": "Bordj Emir Khaled",
    "pc": "44021"
  },
  {
    "code": "4403",
    "fr": "Boumedfaa",
    "ar": "بومدفع",
    "wilaya": "44",
    "daira": "Boumedfaa",
    "pc": "44004"
  },
  {
    "code": "4409",
    "fr": "Bourached",
    "ar": "بوراشد",
    "wilaya": "44",
    "daira": "Djendel",
    "pc": "44044"
  },
  {
    "code": "4407",
    "fr": "Djelida",
    "ar": "جليدة",
    "wilaya": "44",
    "daira": "Djelida",
    "pc": "44009"
  },
  {
    "code": "4429",
    "fr": "Djemaa Ouled Cheikh",
    "ar": "جمعة أولاد الشيخ",
    "wilaya": "44",
    "daira": "El Amra",
    "pc": "44047"
  },
  {
    "code": "4412",
    "fr": "Djendel",
    "ar": "جندل",
    "wilaya": "44",
    "daira": "Djendel",
    "pc": "44005"
  },
  {
    "code": "4411",
    "fr": "El-Abadia",
    "ar": "العبادية",
    "wilaya": "44",
    "daira": "El Abadia",
    "pc": "44006"
  },
  {
    "code": "4408",
    "fr": "El-Amra",
    "ar": "العامرة",
    "wilaya": "44",
    "daira": "El Amra",
    "pc": "44010"
  },
  {
    "code": "4410",
    "fr": "El-Attaf",
    "ar": "العطاف",
    "wilaya": "44",
    "daira": "El Attaf",
    "pc": "44002"
  },
  {
    "code": "4434",
    "fr": "El-Maine",
    "ar": "الماين",
    "wilaya": "44",
    "daira": "Miliana",
    "pc": "44051"
  },
  {
    "code": "4405",
    "fr": "Hammam-Righa",
    "ar": "حمام ريغة",
    "wilaya": "44",
    "daira": "Hammam Righa",
    "pc": "44023"
  },
  {
    "code": "4418",
    "fr": "Hassania",
    "ar": "الحسانية",
    "wilaya": "44",
    "daira": "Khemis Miliana",
    "pc": "44022"
  },
  {
    "code": "4427",
    "fr": "Hoceinia",
    "ar": "الحسينية",
    "wilaya": "44",
    "daira": "Miliana",
    "pc": "44048"
  },
  {
    "code": "4404",
    "fr": "Khemis-Miliana",
    "ar": "خميس مليانة",
    "wilaya": "44",
    "daira": "Khemis Miliana",
    "pc": "44001"
  },
  {
    "code": "4430",
    "fr": "Mekhatria",
    "ar": "المخاطرية",
    "wilaya": "44",
    "daira": "Rouina",
    "pc": "44050"
  },
  {
    "code": "4402",
    "fr": "Miliana",
    "ar": "مليانة",
    "wilaya": "44",
    "daira": "Miliana",
    "pc": "44003"
  },
  {
    "code": "4413",
    "fr": "Oued Chorfa",
    "ar": "وادي الشرفاء",
    "wilaya": "44",
    "daira": "Hammam Righa",
    "pc": "44024"
  },
  {
    "code": "4415",
    "fr": "Oued Djemaa",
    "ar": "واد الجمعة",
    "wilaya": "44",
    "daira": "Boumedfaa",
    "pc": "44052"
  },
  {
    "code": "4416",
    "fr": "Rouina",
    "ar": "الروينة",
    "wilaya": "44",
    "daira": "Rouina",
    "pc": "44017"
  },
  {
    "code": "4424",
    "fr": "Sidi-Lakhdar",
    "ar": "سيدي الأخضر",
    "wilaya": "44",
    "daira": "Khemis Miliana",
    "pc": "44027"
  },
  {
    "code": "4432",
    "fr": "Tacheta Zegagha",
    "ar": "تاشتة زقاغة",
    "wilaya": "44",
    "daira": "El Amra",
    "pc": "44028"
  },
  {
    "code": "4421",
    "fr": "Tarik-Ibn-Ziad",
    "ar": "طارق بن زياد",
    "wilaya": "44",
    "daira": "Aïn Lechiakh",
    "pc": "44029"
  },
  {
    "code": "4435",
    "fr": "Tiberkanine",
    "ar": "تبركانين",
    "wilaya": "44",
    "daira": "Aïn Lechiakh",
    "pc": "44030"
  },
  {
    "code": "4417",
    "fr": "Zeddine",
    "ar": "زدين",
    "wilaya": "44",
    "daira": "Rouina",
    "pc": "44031"
  },
  {
    "code": "4509",
    "fr": "Ain Ben Khelil",
    "ar": "عين بن خليل",
    "wilaya": "45",
    "daira": "Mecheria",
    "pc": "45008"
  },
  {
    "code": "4503",
    "fr": "Ain Sefra",
    "ar": "عين الصفراء",
    "wilaya": "45",
    "daira": "Aïn Sefra",
    "pc": "45001"
  },
  {
    "code": "4507",
    "fr": "Asla",
    "ar": "عسلة",
    "wilaya": "45",
    "daira": "Assela",
    "pc": "45012"
  },
  {
    "code": "4508",
    "fr": "Djenienne Bourezg",
    "ar": "جنين بورزق",
    "wilaya": "45",
    "daira": "Moghrar",
    "pc": "45013"
  },
  {
    "code": "4512",
    "fr": "El Biodh",
    "ar": "البيوض",
    "wilaya": "45",
    "daira": "Mecheria",
    "pc": "45004"
  },
  {
    "code": "4511",
    "fr": "Kasdir",
    "ar": "القصدير",
    "wilaya": "45",
    "daira": "Makman Ben Amer",
    "pc": "45007"
  },
  {
    "code": "4510",
    "fr": "Makmen Ben Amar",
    "ar": "مكمن بن عمار",
    "wilaya": "45",
    "daira": "Makman Ben Amer",
    "pc": "45005"
  },
  {
    "code": "4502",
    "fr": "Mecheria",
    "ar": "المشرية",
    "wilaya": "45",
    "daira": "Mecheria",
    "pc": "45002"
  },
  {
    "code": "4506",
    "fr": "Moghrar",
    "ar": "مغرار",
    "wilaya": "45",
    "daira": "Moghrar",
    "pc": "45019"
  },
  {
    "code": "4501",
    "fr": "Naama",
    "ar": "النعامة",
    "wilaya": "45",
    "daira": "Naama",
    "pc": "45000"
  },
  {
    "code": "4505",
    "fr": "Sfissifa",
    "ar": "سفيسيفة",
    "wilaya": "45",
    "daira": "Sfissifa",
    "pc": "45021"
  },
  {
    "code": "4504",
    "fr": "Tiout",
    "ar": "تيوت",
    "wilaya": "45",
    "daira": "Aïn Sefra",
    "pc": "45030"
  },
  {
    "code": "4607",
    "fr": "Aghlal",
    "ar": "أغلال",
    "wilaya": "46",
    "daira": "Aïn Kihal",
    "pc": "46016"
  },
  {
    "code": "4609",
    "fr": "Ain El Arbaa",
    "ar": "عين الأربعاء",
    "wilaya": "46",
    "daira": "Aïn El Arbaa",
    "pc": "46009"
  },
  {
    "code": "4603",
    "fr": "Ain Kihal",
    "ar": "عين الكيحل",
    "wilaya": "46",
    "daira": "Aïn Kihal",
    "pc": "46008"
  },
  {
    "code": "4601",
    "fr": "Ain Temouchent",
    "ar": "عين تموشنت",
    "wilaya": "46",
    "daira": "Aïn Témouchent",
    "pc": "46000"
  },
  {
    "code": "4618",
    "fr": "Ain Tolba",
    "ar": "عين الطلبة",
    "wilaya": "46",
    "daira": "Aïn Kihal",
    "pc": "46010"
  },
  {
    "code": "4613",
    "fr": "Aoubellil",
    "ar": "عقب الليل",
    "wilaya": "46",
    "daira": "Aïn Kihal",
    "pc": "46017"
  },
  {
    "code": "4623",
    "fr": "Beni Saf",
    "ar": "بني صاف",
    "wilaya": "46",
    "daira": "Beni Saf",
    "pc": "46001"
  },
  {
    "code": "4605",
    "fr": "Bouzedjar",
    "ar": "بوزجار",
    "wilaya": "46",
    "daira": "El Amria",
    "pc": "46033"
  },
  {
    "code": "4602",
    "fr": "Chaabat El Ham",
    "ar": "شعبة اللحم",
    "wilaya": "46",
    "daira": "El Malah",
    "pc": "46011"
  },
  {
    "code": "4611",
    "fr": "Chentouf",
    "ar": "شنتوف",
    "wilaya": "46",
    "daira": "Hammam Bou Hadjar",
    "pc": "46020"
  },
  {
    "code": "4619",
    "fr": "El Amria",
    "ar": "العامرية",
    "wilaya": "46",
    "daira": "El Amria",
    "pc": "46006"
  },
  {
    "code": "4614",
    "fr": "El Maleh",
    "ar": "المالح",
    "wilaya": "46",
    "daira": "El Malah",
    "pc": "46007"
  },
  {
    "code": "4628",
    "fr": "El Messaid",
    "ar": "المساعيد",
    "wilaya": "46",
    "daira": "El Amria",
    "pc": "46036"
  },
  {
    "code": "4627",
    "fr": "Emir Abdelkader",
    "ar": "الأمير عبد القادر",
    "wilaya": "46",
    "daira": "Beni Saf",
    "pc": "46037"
  },
  {
    "code": "4604",
    "fr": "Hammam Bou Hadjar",
    "ar": "حمام بوحجر",
    "wilaya": "46",
    "daira": "Hammam Bou Hadjar",
    "pc": "46005"
  },
  {
    "code": "4621",
    "fr": "Hassasna",
    "ar": "الحساسنة",
    "wilaya": "46",
    "daira": "Hammam Bou Hadjar",
    "pc": "46021"
  },
  {
    "code": "4620",
    "fr": "Hassi El Ghella",
    "ar": "حاسي الغلة",
    "wilaya": "46",
    "daira": "El Amria",
    "pc": "46012"
  },
  {
    "code": "4606",
    "fr": "Oued Berkeche",
    "ar": "وادي برقش",
    "wilaya": "46",
    "daira": "Hammam Bou Hadjar",
    "pc": "46022"
  },
  {
    "code": "4616",
    "fr": "Oued Sebbah",
    "ar": "وادي الصباح",
    "wilaya": "46",
    "daira": "Aïn El Arbaa",
    "pc": "46023"
  },
  {
    "code": "4617",
    "fr": "Ouled Boudjemaa",
    "ar": "أولاد بوجمعة",
    "wilaya": "46",
    "daira": "El Amria",
    "pc": "46043"
  },
  {
    "code": "4622",
    "fr": "Ouled Kihal",
    "ar": "أولاد الكيحل",
    "wilaya": "46",
    "daira": "El Malah",
    "pc": "46045"
  },
  {
    "code": "4625",
    "fr": "Oulhaca El Gheraba",
    "ar": "ولهاصة الغرابة",
    "wilaya": "46",
    "daira": "Oulhaca El Gheraba",
    "pc": "46014"
  },
  {
    "code": "4612",
    "fr": "Sidi Ben Adda",
    "ar": "سيدي بن عدة",
    "wilaya": "46",
    "daira": "Aïn Témouchent",
    "pc": "46013"
  },
  {
    "code": "4615",
    "fr": "Sidi Boumediene",
    "ar": "سيدي بومدين",
    "wilaya": "46",
    "daira": "Aïn El Arbaa",
    "pc": "46051"
  },
  {
    "code": "4626",
    "fr": "Sidi Ouriache",
    "ar": "سيدي ورياش",
    "wilaya": "46",
    "daira": "Oulhaca El Gheraba",
    "pc": "46024"
  },
  {
    "code": "4624",
    "fr": "Sidi Safi",
    "ar": "سيدي صافي",
    "wilaya": "46",
    "daira": "Beni Saf",
    "pc": "46025"
  },
  {
    "code": "4610",
    "fr": "Tamzoura",
    "ar": "تامزورة",
    "wilaya": "46",
    "daira": "Aïn El Arbaa",
    "pc": "46026"
  },
  {
    "code": "4608",
    "fr": "Terga",
    "ar": "تارقة",
    "wilaya": "46",
    "daira": "El Malah",
    "pc": "46015"
  },
  {
    "code": "4704",
    "fr": "Berriane",
    "ar": "بريان",
    "wilaya": "47",
    "daira": "Berriane",
    "pc": "47003"
  },
  {
    "code": "4710",
    "fr": "Bounoura",
    "ar": "بونورة",
    "wilaya": "47",
    "daira": "Bounoura",
    "pc": "47010"
  },
  {
    "code": "4703",
    "fr": "Dhayet Bendhahoua",
    "ar": "ضاية بن ضحوة",
    "wilaya": "47",
    "daira": "Daia Ben Dahoua",
    "pc": "47011"
  },
  {
    "code": "4707",
    "fr": "El Atteuf",
    "ar": "العطف",
    "wilaya": "47",
    "daira": "Bounoura",
    "pc": "47012"
  },
  {
    "code": "4706",
    "fr": "El Guerrara",
    "ar": "القرارة",
    "wilaya": "47",
    "daira": "El Guerrara",
    "pc": "47004"
  },
  {
    "code": "4701",
    "fr": "Ghardaia",
    "ar": "غرداية",
    "wilaya": "47",
    "daira": "Ghardaia",
    "pc": "47000"
  },
  {
    "code": "4713",
    "fr": "Mansoura",
    "ar": "المنصورة",
    "wilaya": "47",
    "daira": "Mansoura",
    "pc": "47023"
  },
  {
    "code": "4705",
    "fr": "Metlili",
    "ar": "متليلي",
    "wilaya": "47",
    "daira": "Metlili",
    "pc": "47002"
  },
  {
    "code": "4709",
    "fr": "Sebseb",
    "ar": "سبسب",
    "wilaya": "47",
    "daira": "Metlili",
    "pc": "47025"
  },
  {
    "code": "4708",
    "fr": "Zelfana",
    "ar": "زلفانة",
    "wilaya": "47",
    "daira": "Zelfana",
    "pc": "47007"
  },
  {
    "code": "4824",
    "fr": "Ain Rahma",
    "ar": "عين الرحمة",
    "wilaya": "48",
    "daira": "Yellel",
    "pc": "48033"
  },
  {
    "code": "4819",
    "fr": "Ain-Tarek",
    "ar": "عين طارق",
    "wilaya": "48",
    "daira": "Aïn Tarek",
    "pc": "48015"
  },
  {
    "code": "4811",
    "fr": "Ammi Moussa",
    "ar": "عمي موسى",
    "wilaya": "48",
    "daira": "Ammi Moussa",
    "pc": "48004"
  },
  {
    "code": "4803",
    "fr": "Belaassel Bouzagza",
    "ar": "بلعسل بوزقزة",
    "wilaya": "48",
    "daira": "El Matmar",
    "pc": "48036"
  },
  {
    "code": "4835",
    "fr": "Bendaoud",
    "ar": "بن داود",
    "wilaya": "48",
    "daira": "Relizane",
    "pc": "48037"
  },
  {
    "code": "4813",
    "fr": "Beni Dergoun",
    "ar": "بني درقن",
    "wilaya": "48",
    "daira": "Zemmora",
    "pc": "48039"
  },
  {
    "code": "4830",
    "fr": "Beni Zentis",
    "ar": "بني زنطيس",
    "wilaya": "48",
    "daira": "Sidi M'Hamed Ben Ali",
    "pc": "48041"
  },
  {
    "code": "4832",
    "fr": "Dar Ben Abdelah",
    "ar": "دار بن عبد الله",
    "wilaya": "48",
    "daira": "Zemmora",
    "pc": "48044"
  },
  {
    "code": "4814",
    "fr": "Djidiouia",
    "ar": "جديوية",
    "wilaya": "48",
    "daira": "Djidioua",
    "pc": "48005"
  },
  {
    "code": "4807",
    "fr": "El H'madna",
    "ar": "الحمادنة",
    "wilaya": "48",
    "daira": "El Hamadna",
    "pc": "48017"
  },
  {
    "code": "4833",
    "fr": "El Hassi",
    "ar": "الحاسي",
    "wilaya": "48",
    "daira": "Ammi Moussa",
    "pc": "48046"
  },
  {
    "code": "4836",
    "fr": "El Ouldja",
    "ar": "الولجة",
    "wilaya": "48",
    "daira": "Ammi Moussa",
    "pc": "48048"
  },
  {
    "code": "4815",
    "fr": "El-Guettar",
    "ar": "القطار",
    "wilaya": "48",
    "daira": "Mazouna",
    "pc": "48016"
  },
  {
    "code": "4817",
    "fr": "El-Matmar",
    "ar": "المطمر",
    "wilaya": "48",
    "daira": "El Matmar",
    "pc": "48009"
  },
  {
    "code": "4834",
    "fr": "Had Echkalla",
    "ar": "حد الشكالة",
    "wilaya": "48",
    "daira": "Aïn Tarek",
    "pc": "48043"
  },
  {
    "code": "4816",
    "fr": "Hamri",
    "ar": "حمري",
    "wilaya": "48",
    "daira": "Djidioua",
    "pc": "48051"
  },
  {
    "code": "4823",
    "fr": "Kalaa",
    "ar": "القلعة",
    "wilaya": "48",
    "daira": "Yellel",
    "pc": "48018"
  },
  {
    "code": "4829",
    "fr": "Lahlef",
    "ar": "لحلاف",
    "wilaya": "48",
    "daira": "Oued Rhiou",
    "pc": "48020"
  },
  {
    "code": "4822",
    "fr": "Mazouna",
    "ar": "مازونة",
    "wilaya": "48",
    "daira": "Mazouna",
    "pc": "48002"
  },
  {
    "code": "4809",
    "fr": "Mediouna",
    "ar": "مديونة",
    "wilaya": "48",
    "daira": "Sidi M'Hamed Ben Ali",
    "pc": "48011"
  },
  {
    "code": "4828",
    "fr": "Mendes",
    "ar": "منداس",
    "wilaya": "48",
    "daira": "Mendes",
    "pc": "48012"
  },
  {
    "code": "4837",
    "fr": "Merdja Sidi Abed",
    "ar": "مرجة سيدي عابد",
    "wilaya": "48",
    "daira": "Oued Rhiou",
    "pc": "48056"
  },
  {
    "code": "4821",
    "fr": "Ouarizane",
    "ar": "واريزان",
    "wilaya": "48",
    "daira": "Oued Rhiou",
    "pc": "48013"
  },
  {
    "code": "4826",
    "fr": "Oued El Djemaa",
    "ar": "وادي الجمعة",
    "wilaya": "48",
    "daira": "El Hamadna",
    "pc": "48021"
  },
  {
    "code": "4820",
    "fr": "Oued Essalem",
    "ar": "وادي السلام",
    "wilaya": "48",
    "daira": "Mendes",
    "pc": "48022"
  },
  {
    "code": "4802",
    "fr": "Oued-Rhiou",
    "ar": "وادي رهيو",
    "wilaya": "48",
    "daira": "Oued Rhiou",
    "pc": "48001"
  },
  {
    "code": "4805",
    "fr": "Ouled Aiche",
    "ar": "أولاد يعيش",
    "wilaya": "48",
    "daira": "Ammi Moussa",
    "pc": "48019"
  },
  {
    "code": "4838",
    "fr": "Ouled Sidi Mihoub",
    "ar": "أولاد سيدي الميهوب",
    "wilaya": "48",
    "daira": "Djidioua",
    "pc": "48061"
  },
  {
    "code": "4827",
    "fr": "Ramka",
    "ar": "الرمكة",
    "wilaya": "48",
    "daira": "Ramka",
    "pc": "48024"
  },
  {
    "code": "4801",
    "fr": "Relizane",
    "ar": "غليزان",
    "wilaya": "48",
    "daira": "Relizane",
    "pc": "48000"
  },
  {
    "code": "4810",
    "fr": "Sidi Khettab",
    "ar": "سيدي خطاب",
    "wilaya": "48",
    "daira": "El Matmar",
    "pc": "48029"
  },
  {
    "code": "4806",
    "fr": "Sidi Lazreg",
    "ar": "سيدي لزرق",
    "wilaya": "48",
    "daira": "Mendes",
    "pc": "48065"
  },
  {
    "code": "4808",
    "fr": "Sidi M'hamed Benali",
    "ar": "سيدي أمحمد بن علي",
    "wilaya": "48",
    "daira": "Sidi M'Hamed Ben Ali",
    "pc": "48003"
  },
  {
    "code": "4818",
    "fr": "Sidi M'hamed Benaouda",
    "ar": "سيدي امحمد بن عودة",
    "wilaya": "48",
    "daira": "El Matmar",
    "pc": "48030"
  },
  {
    "code": "4804",
    "fr": "Sidi Saada",
    "ar": "سيدي سعادة",
    "wilaya": "48",
    "daira": "Yellel",
    "pc": "48067"
  },
  {
    "code": "4831",
    "fr": "Souk El Had",
    "ar": "سوق الحد",
    "wilaya": "48",
    "daira": "Ramka",
    "pc": "48068"
  },
  {
    "code": "4825",
    "fr": "Yellel",
    "ar": "يلل",
    "wilaya": "48",
    "daira": "Yellel",
    "pc": "48006"
  },
  {
    "code": "4812",
    "fr": "Zemmoura",
    "ar": "زمورة",
    "wilaya": "48",
    "daira": "Zemmora",
    "pc": "48008"
  },
  {
    "code": "4908",
    "fr": "Aougrout",
    "ar": "أوقروت",
    "wilaya": "49",
    "daira": "Aougrout",
    "pc": "49012"
  },
  {
    "code": "4902",
    "fr": "Charouine",
    "ar": "شروين",
    "wilaya": "49",
    "daira": "Charouine",
    "pc": "49014"
  },
  {
    "code": "4906",
    "fr": "Deldoul",
    "ar": "دلدول",
    "wilaya": "49",
    "daira": "Aougrout",
    "pc": "49036"
  },
  {
    "code": "4903",
    "fr": "Ksar Kaddour",
    "ar": "قصر قدور",
    "wilaya": "49",
    "daira": "Tinerkouk",
    "pc": "49035"
  },
  {
    "code": "4907",
    "fr": "Metarfa",
    "ar": "المطارفة",
    "wilaya": "49",
    "daira": "Aougrout",
    "pc": "49038"
  },
  {
    "code": "4910",
    "fr": "Ouled Aissa",
    "ar": "أولاد عيسى",
    "wilaya": "49",
    "daira": "Charouine",
    "pc": "49051"
  },
  {
    "code": "4904",
    "fr": "Ouled Said",
    "ar": "أولاد السعيد",
    "wilaya": "49",
    "daira": "Timimoun",
    "pc": "49039"
  },
  {
    "code": "4909",
    "fr": "Talmine",
    "ar": "طالمين",
    "wilaya": "49",
    "daira": "Charouine",
    "pc": "49034"
  },
  {
    "code": "4901",
    "fr": "Timimoun",
    "ar": "تيميمون",
    "wilaya": "49",
    "daira": "Timimoun",
    "pc": "49001"
  },
  {
    "code": "4905",
    "fr": "Tinerkouk",
    "ar": "تنركوك",
    "wilaya": "49",
    "daira": "Tinerkouk",
    "pc": "49061"
  },
  {
    "code": "5001",
    "fr": "Bordj Badji Mokhtar",
    "ar": "برج باجي مختار",
    "wilaya": "50",
    "daira": "Bordj Badji Mokhtar",
    "pc": "50010"
  },
  {
    "code": "5002",
    "fr": "Timiaouine",
    "ar": "تيمياوين",
    "wilaya": "50",
    "daira": "Bordj Badji Mokhtar",
    "pc": "50042"
  },
  {
    "code": "5103",
    "fr": "Besbes",
    "ar": "بسباس",
    "wilaya": "51",
    "daira": "Sidi Khaled",
    "pc": "51044"
  },
  {
    "code": "5106",
    "fr": "Chaiba",
    "ar": "الشعيبة",
    "wilaya": "51",
    "daira": "Ouled Djellal",
    "pc": "51047"
  },
  {
    "code": "5105",
    "fr": "Doucen",
    "ar": "الدوسن",
    "wilaya": "51",
    "daira": "Ouled Djellal",
    "pc": "51007"
  },
  {
    "code": "5101",
    "fr": "Ouled Djellal",
    "ar": "أولاد جلال",
    "wilaya": "51",
    "daira": "Ouled Djellal",
    "pc": "51002"
  },
  {
    "code": "5102",
    "fr": "Ras El Miad",
    "ar": "رأس الميعاد",
    "wilaya": "51",
    "daira": "Sidi Khaled",
    "pc": "51062"
  },
  {
    "code": "5104",
    "fr": "Sidi Khaled",
    "ar": "سيدي خالد",
    "wilaya": "51",
    "daira": "Sidi Khaled",
    "pc": "51004"
  },
  {
    "code": "5201",
    "fr": "Beni-Abbes",
    "ar": "بني عباس",
    "wilaya": "52",
    "daira": "Beni Abbes",
    "pc": "52002"
  },
  {
    "code": "5204",
    "fr": "Beni-Ikhlef",
    "ar": "بن يخلف",
    "wilaya": "52",
    "daira": "El Ouata",
    "pc": "52025"
  },
  {
    "code": "5207",
    "fr": "El Ouata",
    "ar": "الواتة",
    "wilaya": "52",
    "daira": "El Ouata",
    "pc": "52020"
  },
  {
    "code": "5205",
    "fr": "Igli",
    "ar": "إقلي",
    "wilaya": "52",
    "daira": "Igli",
    "pc": "52021"
  },
  {
    "code": "5208",
    "fr": "Kerzaz",
    "ar": "كرزاز",
    "wilaya": "52",
    "daira": "Kerzaz",
    "pc": "52022"
  },
  {
    "code": "5209",
    "fr": "Ksabi",
    "ar": "القصابي",
    "wilaya": "52",
    "daira": "Ouled Khoudir",
    "pc": "52039"
  },
  {
    "code": "5202",
    "fr": "Ouled-Khodeir",
    "ar": "أولاد خضير",
    "wilaya": "52",
    "daira": "Ouled Khoudir",
    "pc": "52028"
  },
  {
    "code": "5210",
    "fr": "Tamtert",
    "ar": "تامترت",
    "wilaya": "52",
    "daira": "Beni Abbes",
    "pc": "52046"
  },
  {
    "code": "5203",
    "fr": "Timoudi",
    "ar": "تيمودي",
    "wilaya": "52",
    "daira": "Kerzaz",
    "pc": "52031"
  },
  {
    "code": "5301",
    "fr": "Ain Salah",
    "ar": "إن صالح",
    "wilaya": "53",
    "daira": "In Salah",
    "pc": "53001"
  },
  {
    "code": "5303",
    "fr": "Foggaret Ezzoua",
    "ar": "فقارة الزوى",
    "wilaya": "53",
    "daira": "In Salah",
    "pc": "53016"
  },
  {
    "code": "5302",
    "fr": "Inghar",
    "ar": "إينغر",
    "wilaya": "53",
    "daira": "In Ghar",
    "pc": "53004"
  },
  {
    "code": "5401",
    "fr": "Ain Guezzam",
    "ar": "عين قزام",
    "wilaya": "54",
    "daira": "In Guezzam",
    "pc": "54005"
  },
  {
    "code": "5402",
    "fr": "Tin Zouatine",
    "ar": "تين زواتين",
    "wilaya": "54",
    "daira": "Tin Zaouatine",
    "pc": "54011"
  },
  {
    "code": "5510",
    "fr": "Benaceur",
    "ar": "بن ناصر",
    "wilaya": "55",
    "daira": "Taibet",
    "pc": "55020"
  },
  {
    "code": "5502",
    "fr": "Blidet Amor",
    "ar": "بلدة اعمر",
    "wilaya": "55",
    "daira": "Tamacine",
    "pc": "55005"
  },
  {
    "code": "5513",
    "fr": "El Alia",
    "ar": "العالية",
    "wilaya": "55",
    "daira": "El Hadjira",
    "pc": "55023"
  },
  {
    "code": "5507",
    "fr": "El-Hadjira",
    "ar": "الحجيرة",
    "wilaya": "55",
    "daira": "El Hadjira",
    "pc": "55006"
  },
  {
    "code": "5511",
    "fr": "M'naguer",
    "ar": "المنقر",
    "wilaya": "55",
    "daira": "Taibet",
    "pc": "55029"
  },
  {
    "code": "5512",
    "fr": "Megarine",
    "ar": "المقارين",
    "wilaya": "55",
    "daira": "Megarine",
    "pc": "55009"
  },
  {
    "code": "5504",
    "fr": "Nezla",
    "ar": "النزلة",
    "wilaya": "55",
    "daira": "Touggourt",
    "pc": "55004"
  },
  {
    "code": "5506",
    "fr": "Sidi Slimane",
    "ar": "سيدي سليمان",
    "wilaya": "55",
    "daira": "Megarine",
    "pc": "55037"
  },
  {
    "code": "5508",
    "fr": "Taibet",
    "ar": "الطيبات",
    "wilaya": "55",
    "daira": "Taibet",
    "pc": "55015"
  },
  {
    "code": "5503",
    "fr": "Tebesbest",
    "ar": "تبسبست",
    "wilaya": "55",
    "daira": "Touggourt",
    "pc": "55016"
  },
  {
    "code": "5509",
    "fr": "Temacine",
    "ar": "تماسين",
    "wilaya": "55",
    "daira": "Tamacine",
    "pc": "55003"
  },
  {
    "code": "5501",
    "fr": "Touggourt",
    "ar": "تقرت",
    "wilaya": "55",
    "daira": "Touggourt",
    "pc": "55002"
  },
  {
    "code": "5505",
    "fr": "Zaouia El Abidia",
    "ar": "الزاوية العابدية",
    "wilaya": "55",
    "daira": "Touggourt",
    "pc": "55018"
  },
  {
    "code": "5602",
    "fr": "Bordj El Haouass",
    "ar": "برج الحواس",
    "wilaya": "56",
    "daira": "Djanet",
    "pc": "56008"
  },
  {
    "code": "5601",
    "fr": "Djanet",
    "ar": "جانت",
    "wilaya": "56",
    "daira": "Djanet",
    "pc": "56002"
  },
  {
    "code": "5706",
    "fr": "Djamaa",
    "ar": "جامعة",
    "wilaya": "57",
    "daira": "Djamaa",
    "pc": "57004"
  },
  {
    "code": "5701",
    "fr": "El-M'ghaier",
    "ar": "المغير",
    "wilaya": "57",
    "daira": "El M'Ghair",
    "pc": "57005"
  },
  {
    "code": "5703",
    "fr": "M'rara",
    "ar": "المرارة",
    "wilaya": "57",
    "daira": "Djamaa",
    "pc": "57067"
  },
  {
    "code": "5707",
    "fr": "Oum Touyour",
    "ar": "أم الطيور",
    "wilaya": "57",
    "daira": "El M'Ghair",
    "pc": "57034"
  },
  {
    "code": "5708",
    "fr": "Sidi Amrane",
    "ar": "سيدي عمران",
    "wilaya": "57",
    "daira": "Djamaa",
    "pc": "57018"
  },
  {
    "code": "5704",
    "fr": "Sidi Khelil",
    "ar": "سيدي خليل",
    "wilaya": "57",
    "daira": "El M'Ghair",
    "pc": "57038"
  },
  {
    "code": "5702",
    "fr": "Still",
    "ar": "سطيل",
    "wilaya": "57",
    "daira": "El M'Ghair",
    "pc": "57039"
  },
  {
    "code": "5705",
    "fr": "Tenedla",
    "ar": "تندلة",
    "wilaya": "57",
    "daira": "Djamaa",
    "pc": "57042"
  },
  {
    "code": "5801",
    "fr": "El Meniaa",
    "ar": "المنيعة",
    "wilaya": "58",
    "daira": "El Meniaa",
    "pc": "58001"
  },
  {
    "code": "5802",
    "fr": "Hassi Fehal",
    "ar": "حاسي الفحل",
    "wilaya": "58",
    "daira": "El Meniaa",
    "pc": "58021"
  },
  {
    "code": "5803",
    "fr": "Hassi Gara",
    "ar": "حاسي القارة",
    "wilaya": "58",
    "daira": "El Meniaa",
    "pc": "58006"
  },
  {
    "code": "319",
    "fr": "Aflou",
    "ar": "آفلو",
    "wilaya": "59",
    "daira": "Aflou",
    "pc": "03001"
  },
  {
    "code": "311",
    "fr": "Aïn Sidi Ali",
    "ar": "عين سيدي علي",
    "wilaya": "59",
    "daira": "Gueltat Sidi Saad",
    "pc": "03028"
  },
  {
    "code": "313",
    "fr": "Brida",
    "ar": "بريدة",
    "wilaya": "59",
    "daira": "Brida",
    "pc": "03005"
  },
  {
    "code": "312",
    "fr": "El Beïdha",
    "ar": "البيضاء",
    "wilaya": "59",
    "daira": "Gueltat Sidi Saad",
    "pc": "03013"
  },
  {
    "code": "314",
    "fr": "El Ghicha",
    "ar": "الغيشة",
    "wilaya": "59",
    "daira": "El Ghicha",
    "pc": "03023"
  },
  {
    "code": "310",
    "fr": "Gueltat Sidi Saad",
    "ar": "قلتة سيدي سعد",
    "wilaya": "59",
    "daira": "Gueltat Sidi Saad",
    "pc": "03025"
  },
  {
    "code": "315",
    "fr": "Hadj Mechri",
    "ar": "الحاج المشري",
    "wilaya": "59",
    "daira": "Brida",
    "pc": "03038"
  },
  {
    "code": "322",
    "fr": "Oued M'Zi",
    "ar": "وادي مزي",
    "wilaya": "59",
    "daira": "Oued Morra",
    "pc": "03041"
  },
  {
    "code": "321",
    "fr": "Oued Morra",
    "ar": "وادي مرة",
    "wilaya": "59",
    "daira": "Oued Morra",
    "pc": "03027"
  },
  {
    "code": "316",
    "fr": "Sebgag",
    "ar": "سبقاق",
    "wilaya": "59",
    "daira": "Aflou",
    "pc": "03034"
  },
  {
    "code": "324",
    "fr": "Sidi Bouzid",
    "ar": "سيدي بوزيد",
    "wilaya": "59",
    "daira": "Aflou",
    "pc": "03024"
  },
  {
    "code": "317",
    "fr": "Taouiala",
    "ar": "تاويالة",
    "wilaya": "59",
    "daira": "Brida",
    "pc": "03026"
  },
  {
    "code": "515",
    "fr": "Abdelkader Azil",
    "ar": "عبد القادر عزيل",
    "wilaya": "60",
    "daira": "Djezzar",
    "pc": "05087"
  },
  {
    "code": "542",
    "fr": "Barika",
    "ar": "بريكة",
    "wilaya": "60",
    "daira": "Barika",
    "pc": "05001"
  },
  {
    "code": "514",
    "fr": "Bitam",
    "ar": "بيطام",
    "wilaya": "60",
    "daira": "Barika",
    "pc": "05045"
  },
  {
    "code": "543",
    "fr": "Djezzar",
    "ar": "الجزار",
    "wilaya": "60",
    "daira": "Djezzar",
    "pc": "05046"
  },
  {
    "code": "555",
    "fr": "M'Doukal",
    "ar": "امدوكال",
    "wilaya": "60",
    "daira": "Barika",
    "pc": "05037"
  },
  {
    "code": "556",
    "fr": "Ouled Ammar",
    "ar": "أولاد عمار",
    "wilaya": "60",
    "daira": "Djezzar",
    "pc": "05121"
  },
  {
    "code": "529",
    "fr": "Seggana",
    "ar": "سقانة",
    "wilaya": "60",
    "daira": "Seggana",
    "pc": "05027"
  },
  {
    "code": "518",
    "fr": "Tilatou",
    "ar": "تيلاطو",
    "wilaya": "60",
    "daira": "Seggana",
    "pc": "05127"
  },
  {
    "code": "718",
    "fr": "Aïn Zaatout",
    "ar": "عين زعطوط",
    "wilaya": "61",
    "daira": "El Kantara",
    "pc": "07013"
  },
  {
    "code": "703",
    "fr": "Branis",
    "ar": "البرانيس",
    "wilaya": "61",
    "daira": "Djemourah",
    "pc": "07023"
  },
  {
    "code": "720",
    "fr": "Djemourah",
    "ar": "جمورة",
    "wilaya": "61",
    "daira": "Djemourah",
    "pc": "07025"
  },
  {
    "code": "717",
    "fr": "El Kantara",
    "ar": "القنطرة",
    "wilaya": "61",
    "daira": "El Kantara",
    "pc": "07008"
  },
  {
    "code": "719",
    "fr": "El Outaya",
    "ar": "الوطاية",
    "wilaya": "61",
    "daira": "El Outaya",
    "pc": "07030"
  },
  {
    "code": "1202",
    "fr": "Bir El Ater",
    "ar": "بئر العاتر",
    "wilaya": "62",
    "daira": "Bir El Ater",
    "pc": "12001"
  },
  {
    "code": "1215",
    "fr": "El Ogla El Melha",
    "ar": "العقلة المالحة",
    "wilaya": "62",
    "daira": "Bir El Ater",
    "pc": "12043"
  },
  {
    "code": "1228",
    "fr": "Ferkane",
    "ar": "فركان",
    "wilaya": "62",
    "daira": "Negrine",
    "pc": "12044"
  },
  {
    "code": "1209",
    "fr": "Negrine",
    "ar": "نقرين",
    "wilaya": "62",
    "daira": "Negrine",
    "pc": "12024"
  },
  {
    "code": "1343",
    "fr": "El Bouihi",
    "ar": "البويهي",
    "wilaya": "63",
    "daira": "Sidi Djillali",
    "pc": "13066"
  },
  {
    "code": "1332",
    "fr": "El Aricha",
    "ar": "العريشة",
    "wilaya": "63",
    "daira": "El Aricha",
    "pc": "13031"
  },
  {
    "code": "1310",
    "fr": "El Gor",
    "ar": "القور",
    "wilaya": "63",
    "daira": "El Aricha",
    "pc": "13034"
  },
  {
    "code": "1341",
    "fr": "Sidi Djillali",
    "ar": "سيدي الجيلالي",
    "wilaya": "63",
    "daira": "Sidi Djillali",
    "pc": "13043"
  },
  {
    "code": "1440",
    "fr": "Bougara",
    "ar": "بوقرة",
    "wilaya": "64",
    "daira": "Hamadia",
    "pc": "14018"
  },
  {
    "code": "1435",
    "fr": "Hamadia",
    "ar": "حمادية",
    "wilaya": "64",
    "daira": "Hamadia",
    "pc": "14020"
  },
  {
    "code": "1429",
    "fr": "Ksar Chellala",
    "ar": "قصر الشلالة",
    "wilaya": "64",
    "daira": "Ksar Chellala",
    "pc": "14002"
  },
  {
    "code": "1430",
    "fr": "Rechaiga",
    "ar": "الرشايقة",
    "wilaya": "64",
    "daira": "Hamadia",
    "pc": "14026"
  },
  {
    "code": "1439",
    "fr": "Serguine",
    "ar": "سرقين",
    "wilaya": "64",
    "daira": "Ksar Chellala",
    "pc": "14063"
  },
  {
    "code": "1409",
    "fr": "Zmalet El Emir Abdelkader",
    "ar": "زمالة الأمير عبد القادر",
    "wilaya": "64",
    "daira": "Ksar Chellala",
    "pc": "14038"
  },
  {
    "code": "1735",
    "fr": "Aïn Fekka",
    "ar": "عين فقة",
    "wilaya": "65",
    "daira": "Had Sahary",
    "pc": "17040"
  },
  {
    "code": "1731",
    "fr": "Aïn Ouessara",
    "ar": "عين وسارة",
    "wilaya": "65",
    "daira": "Aïn Ouessara",
    "pc": "17001"
  },
  {
    "code": "1732",
    "fr": "Benhar",
    "ar": "بنهار",
    "wilaya": "65",
    "daira": "Birine",
    "pc": "17043"
  },
  {
    "code": "1708",
    "fr": "Birine",
    "ar": "البيرين",
    "wilaya": "65",
    "daira": "Birine",
    "pc": "17014"
  },
  {
    "code": "1709",
    "fr": "Bouira Lahdab",
    "ar": "بويرة الأحدب",
    "wilaya": "65",
    "daira": "Had Sahary",
    "pc": "17044"
  },
  {
    "code": "1711",
    "fr": "El Khemis",
    "ar": "الخميس",
    "wilaya": "65",
    "daira": "Sidi Ladjel",
    "pc": "17051"
  },
  {
    "code": "1721",
    "fr": "Guernini",
    "ar": "قرنيني",
    "wilaya": "65",
    "daira": "Aïn Ouessara",
    "pc": "17054"
  },
  {
    "code": "1720",
    "fr": "Had Sahary",
    "ar": "حد الصحاري",
    "wilaya": "65",
    "daira": "Had Sahary",
    "pc": "17022"
  },
  {
    "code": "1733",
    "fr": "Hassi Fedoul",
    "ar": "حاسي فدول",
    "wilaya": "65",
    "daira": "Sidi Ladjel",
    "pc": "17056"
  },
  {
    "code": "1719",
    "fr": "Sidi Ladjel",
    "ar": "سيدي لعجال",
    "wilaya": "65",
    "daira": "Sidi Ladjel",
    "pc": "17024"
  },
  {
    "code": "1734",
    "fr": "Amourah",
    "ar": "عمورة",
    "wilaya": "66",
    "daira": "Faïdh El Botma",
    "pc": "17042"
  },
  {
    "code": "1729",
    "fr": "Deldoul",
    "ar": "دلدول",
    "wilaya": "66",
    "daira": "Messaad",
    "pc": "17046"
  },
  {
    "code": "1707",
    "fr": "Faïdh El Botma",
    "ar": "فيض البطمة",
    "wilaya": "66",
    "daira": "Faïdh El Botma",
    "pc": "17021"
  },
  {
    "code": "1718",
    "fr": "Guettara",
    "ar": "قطارة",
    "wilaya": "66",
    "daira": "Messaad",
    "pc": "17055"
  },
  {
    "code": "1717",
    "fr": "Messaad",
    "ar": "مسعد",
    "wilaya": "66",
    "daira": "Messaad",
    "pc": "17003"
  },
  {
    "code": "1724",
    "fr": "Oum Laadham",
    "ar": "أم العظام",
    "wilaya": "66",
    "daira": "Faïdh El Botma",
    "pc": "17061"
  },
  {
    "code": "1706",
    "fr": "Sed Rahal",
    "ar": "سد رحال",
    "wilaya": "66",
    "daira": "Messaad",
    "pc": "17062"
  },
  {
    "code": "1722",
    "fr": "Selmana",
    "ar": "سلمانة",
    "wilaya": "66",
    "daira": "Messaad",
    "pc": "17063"
  },
  {
    "code": "2604",
    "fr": "Aïn Boucif",
    "ar": "عين بوسيف",
    "wilaya": "67",
    "daira": "Aïn Boucif",
    "pc": "26005"
  },
  {
    "code": "2641",
    "fr": "Aïn Ouksir",
    "ar": "عين القصير",
    "wilaya": "67",
    "daira": "Chelalet El Adhaoura",
    "pc": "26048"
  },
  {
    "code": "2632",
    "fr": "Aziz",
    "ar": "عزيز",
    "wilaya": "67",
    "daira": "Aziz",
    "pc": "26040"
  },
  {
    "code": "2625",
    "fr": "Boghar",
    "ar": "بوغار",
    "wilaya": "67",
    "daira": "Ouled Antar",
    "pc": "26013"
  },
  {
    "code": "2610",
    "fr": "Bouaiche",
    "ar": "البواعيش",
    "wilaya": "67",
    "daira": "Chahbounia",
    "pc": "26054"
  },
  {
    "code": "2651",
    "fr": "Boughezoul",
    "ar": "بوغزول",
    "wilaya": "67",
    "daira": "Chahbounia",
    "pc": "26023"
  },
  {
    "code": "2638",
    "fr": "Chahbounia",
    "ar": "الشهبونية",
    "wilaya": "67",
    "daira": "Chahbounia",
    "pc": "26026"
  },
  {
    "code": "2618",
    "fr": "Chelalet El Adhaoura",
    "ar": "شلالة العذاورة",
    "wilaya": "67",
    "daira": "Chelalet El Adhaoura",
    "pc": "26007"
  },
  {
    "code": "2640",
    "fr": "Cheniguel",
    "ar": "شنيقل",
    "wilaya": "67",
    "daira": "Chelalet El Adhaoura",
    "pc": "26057"
  },
  {
    "code": "2608",
    "fr": "Derrag",
    "ar": "دراق",
    "wilaya": "67",
    "daira": "Aziz",
    "pc": "26015"
  },
  {
    "code": "2657",
    "fr": "El Ouinet",
    "ar": "العوينات",
    "wilaya": "67",
    "daira": "Aïn Boucif",
    "pc": "26059"
  },
  {
    "code": "2617",
    "fr": "Kef Lakhdar",
    "ar": "الكاف الأخضر",
    "wilaya": "67",
    "daira": "Aïn Boucif",
    "pc": "26051"
  },
  {
    "code": "2635",
    "fr": "Ksar El Boukhari",
    "ar": "قصر البخاري",
    "wilaya": "67",
    "daira": "Ksar El Boukhari",
    "pc": "26003"
  },
  {
    "code": "2649",
    "fr": "M'Fatha",
    "ar": "المفاتحة",
    "wilaya": "67",
    "daira": "Ksar El Boukhari",
    "pc": "26049"
  },
  {
    "code": "2658",
    "fr": "Ouled Antar",
    "ar": "أولاد عنتر",
    "wilaya": "67",
    "daira": "Ouled Antar",
    "pc": "26035"
  },
  {
    "code": "2603",
    "fr": "Ouled Maaref",
    "ar": "أولاد معرف",
    "wilaya": "67",
    "daira": "Aïn Boucif",
    "pc": "26038"
  },
  {
    "code": "2622",
    "fr": "Ouled Hellal",
    "ar": "أولاد هلال",
    "wilaya": "67",
    "daira": "Ouled Antar",
    "pc": "26037"
  },
  {
    "code": "2642",
    "fr": "Oum El Djallil",
    "ar": "أم الجليل",
    "wilaya": "67",
    "daira": "Aziz",
    "pc": "26065"
  },
  {
    "code": "2664",
    "fr": "Saneg",
    "ar": "السانق",
    "wilaya": "67",
    "daira": "Ksar El Boukhari",
    "pc": "26067"
  },
  {
    "code": "2631",
    "fr": "Sidi Damed",
    "ar": "سيدي دمد",
    "wilaya": "67",
    "daira": "Aïn Boucif",
    "pc": "26069"
  },
  {
    "code": "2623",
    "fr": "Tafraout",
    "ar": "تافراوت",
    "wilaya": "67",
    "daira": "Chelalet El Adhaoura",
    "pc": "26074"
  },
  {
    "code": "2841",
    "fr": "Aïn El Meleh",
    "ar": "عين الملح",
    "wilaya": "68",
    "daira": "Aïn El Meleh",
    "pc": "28004"
  },
  {
    "code": "2837",
    "fr": "Aïn Farès",
    "ar": "عين فارس",
    "wilaya": "68",
    "daira": "Aïn El Meleh",
    "pc": "28023"
  },
  {
    "code": "2844",
    "fr": "Aïn Errich",
    "ar": "عين الريش",
    "wilaya": "68",
    "daira": "Aïn El Meleh",
    "pc": "28025"
  },
  {
    "code": "2824",
    "fr": "Ben Srour",
    "ar": "بن سرور",
    "wilaya": "68",
    "daira": "Ben Srour",
    "pc": "28009"
  },
  {
    "code": "2835",
    "fr": "Benzouh",
    "ar": "بنزوه",
    "wilaya": "68",
    "daira": "Ouled Sidi Brahim",
    "pc": "28028"
  },
  {
    "code": "2836",
    "fr": "Bir Foda",
    "ar": "بئر الفضة",
    "wilaya": "68",
    "daira": "Aïn El Meleh",
    "pc": "28043"
  },
  {
    "code": "2820",
    "fr": "Bou Saada",
    "ar": "بوسعادة",
    "wilaya": "68",
    "daira": "Bou Saada",
    "pc": "28001"
  },
  {
    "code": "2847",
    "fr": "Djebel Messaad",
    "ar": "جبل مساعد",
    "wilaya": "68",
    "daira": "Djebel Messaad",
    "pc": "28024"
  },
  {
    "code": "2827",
    "fr": "El Hamel",
    "ar": "الهامل",
    "wilaya": "68",
    "daira": "Bou Saada",
    "pc": "28015"
  },
  {
    "code": "2826",
    "fr": "El Houamed",
    "ar": "الحوامد",
    "wilaya": "68",
    "daira": "Khoubana",
    "pc": "28063"
  },
  {
    "code": "2807",
    "fr": "Khoubana",
    "ar": "الخبانة",
    "wilaya": "68",
    "daira": "Khoubana",
    "pc": "28030"
  },
  {
    "code": "2808",
    "fr": "M'Cif",
    "ar": "امسيف",
    "wilaya": "68",
    "daira": "Khoubana",
    "pc": "28029"
  },
  {
    "code": "2842",
    "fr": "Medjedel",
    "ar": "امجدل",
    "wilaya": "68",
    "daira": "Medjedel",
    "pc": "28016"
  },
  {
    "code": "2839",
    "fr": "Menaâ",
    "ar": "مناعة",
    "wilaya": "68",
    "daira": "Medjedel",
    "pc": "28070"
  },
  {
    "code": "2834",
    "fr": "Mouhamed Boudiaf",
    "ar": "محمد بوضياف",
    "wilaya": "68",
    "daira": "Ben Srour",
    "pc": "28033"
  },
  {
    "code": "2821",
    "fr": "Ouled Sidi Brahim",
    "ar": "أولاد سيدي إبراهيم",
    "wilaya": "68",
    "daira": "Ouled Sidi Brahim",
    "pc": "28032"
  },
  {
    "code": "2825",
    "fr": "Ouled Slimane",
    "ar": "أولاد سليمان",
    "wilaya": "68",
    "daira": "Ben Srour",
    "pc": "28031"
  },
  {
    "code": "2846",
    "fr": "Oultem",
    "ar": "ولتام",
    "wilaya": "68",
    "daira": "Bou Saada",
    "pc": "28061"
  },
  {
    "code": "2822",
    "fr": "Sidi Ameur",
    "ar": "سيدي عامر",
    "wilaya": "68",
    "daira": "Sidi Ameur",
    "pc": "28035"
  },
  {
    "code": "2838",
    "fr": "Sidi M'Hamed",
    "ar": "سيدي امحمد",
    "wilaya": "68",
    "daira": "Aïn El Meleh",
    "pc": "28066"
  },
  {
    "code": "2843",
    "fr": "Slim",
    "ar": "سليم",
    "wilaya": "68",
    "daira": "Djebel Messaad",
    "pc": "28037"
  },
  {
    "code": "2823",
    "fr": "Tamsa",
    "ar": "تامسة",
    "wilaya": "68",
    "daira": "Sidi Ameur",
    "pc": "28065"
  },
  {
    "code": "2833",
    "fr": "Zarzour",
    "ar": "الزرزور",
    "wilaya": "68",
    "daira": "Ben Srour",
    "pc": "28067"
  },
  {
    "code": "3208",
    "fr": "Aïn El Orak",
    "ar": "عين العراك",
    "wilaya": "69",
    "daira": "El Abiodh Sidi Cheikh",
    "pc": "32019"
  },
  {
    "code": "3209",
    "fr": "Arbaouat",
    "ar": "أربوات",
    "wilaya": "69",
    "daira": "El Abiodh Sidi Cheikh",
    "pc": "32005"
  },
  {
    "code": "3213",
    "fr": "Boussemghoun",
    "ar": "بوسمغون",
    "wilaya": "69",
    "daira": "Boussemghoun",
    "pc": "32014"
  },
  {
    "code": "3214",
    "fr": "Chellala",
    "ar": "الشلالة",
    "wilaya": "69",
    "daira": "Chellala",
    "pc": "32015"
  },
  {
    "code": "3216",
    "fr": "El Bnoud",
    "ar": "البنود",
    "wilaya": "69",
    "daira": "El Abiodh Sidi Cheikh",
    "pc": "32025"
  },
  {
    "code": "3219",
    "fr": "El Meharra",
    "ar": "المحرة",
    "wilaya": "69",
    "daira": "Chellala",
    "pc": "32024"
  },
  {
    "code": "3207",
    "fr": "El Abiodh Sidi Cheikh",
    "ar": "الأبيض سيدي الشيخ",
    "wilaya": "69",
    "daira": "El Abiodh Sidi Cheikh",
    "pc": "32003"
  }
];

export function communesOf(wilayaCode: string): Commune[] {
  return COMMUNES.filter((c) => c.wilaya === wilayaCode);
}
