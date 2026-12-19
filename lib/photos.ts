export type Category = "maternity" | "newborn";

export const categoryLabel: Record<Category, string> = {
  maternity: "Бъдещи майки",
  newborn: "Новородени",
};

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  category: Category;
};

const p = (
  src: string,
  width: number,
  height: number,
  category: Category,
  alt: string,
): Photo => ({ src, width, height, category, alt });

// Каталог на снимките. Папката е само място за съхранение:
// категорията е според съдържанието на кадъра.
export const photos = {
  // Новородени
  profileRose: p("/babys/dsc_7609.webp", 2560, 1798, "newborn", "Близък профил на спящо бебе с ръчичка под бузката на розов фон"),
  laceGirl: p("/babys/dsc_0700-2.webp", 2032, 2560, "newborn", "Спящо новородено момиченце с дантелена лентичка, нежно подкрепяно от майчини ръце"),
  blueWrap: p("/babys/dsc_1588.webp", 2560, 1707, "newborn", "Спящо бебе, увито в пухкаво синьо плетиво, с главичка върху дланта"),
  pinkPod: p("/babys/dsc_4100.webp", 1707, 2560, "newborn", "Новородено момиченце в розов хамак от плат, сгънало крачета и ръчички"),
  woodenBed: p("/babys/dsc_4138.webp", 2560, 1707, "newborn", "Новородено спи в малко дървено креватче, заобиколено от лилави цветя"),
  swaddledBed: p("/babys/dsc_7435.webp", 1707, 2560, "newborn", "Повито в розово бебе спи в дървено креватче с цветна лентичка"),
  froggyBw: p("/babys/a_2.webp", 1024, 1536, "newborn", "Черно-бял портрет на спящо новородено с ръчички под брадичката в дланите на татко"),
  blossomCrown: p("/babys/g_1.webp", 1536, 1024, "newborn", "Новородено с венец от цветя спи в дървено ведро сред розови цветове"),
  fatherGaze: p("/couples/dsc_7567.webp", 1707, 2560, "newborn", "Татко гледа с обич спящото си бебе, повито в розово"),
  motherCheek: p("/couples/dsc_1649.webp", 1707, 2560, "newborn", "Майка притиска спящото си новородено до бузата си с нежна усмивка"),
  familyHold: p("/couples/dsc_1645.webp", 1900, 2560, "newborn", "Татко държи спящото новородено, а мама нежно гледа отстрани"),
  fatherBlue: p("/couples/dsc_8948.webp", 1707, 2560, "newborn", "Усмихнат татко държи спящото си бебе в синьо плетено гащеризонче"),
  fatherKiss: p("/couples/dsc_3970.webp", 1743, 2560, "newborn", "Татко целува челото на повитото си новородено"),

  // Бъдещи майки
  kissFloor: p("/couples/dsc_9263_1.webp", 1707, 2560, "maternity", "Бъдещи родители се целуват, седнали на пода в дънки"),
  foreheadKiss: p("/couples/dsc_9234.webp", 1707, 2560, "maternity", "Партньорът целува челото на бременната жена, прегръщайки я отзад"),
  silhouetteFamily: p("/couples/v-10.webp", 2560, 1707, "maternity", "Силует на семейство: синът целува коремчето, таткото целува мама"),
  ultrasound: p("/couples/dp_16.webp", 1993, 2560, "maternity", "Силует на бъдещи родители пред проекция на ултразвукова снимка на бебето"),
  familyBw: p("/couples/t-11.webp", 1706, 2560, "maternity", "Черно-бял силует на бременна майка, дъщеря и баща, целуващ коремчето"),
  blueTulle: p("/couples/dsc_1664.webp", 2560, 1707, "maternity", "Бременна жена в синя тюлена рокля седи на пода с букет цветя"),
  blackGown: p("/couples/dsc_9157.webp", 1707, 2560, "maternity", "Бременна жена в черна рокля до усмихнатия си партньор на столче"),
  handsOnBump: p("/couples/s_3.webp", 1707, 2560, "maternity", "Бъдещи родители в черно, той обгръща коремчето ѝ с длани"),
  stoolCouple: p("/couples/dp_13.webp", 1707, 2560, "maternity", "Бъдещи родители в черно, той седнал на стол, тя гали коремчето си"),
  whiteShirts: p("/couples/dp_6.webp", 1707, 2560, "maternity", "Усмихната бременна жена в бяла риза и дънки, прегърната от партньора си"),
  backToBack: p("/couples/v-4.webp", 1707, 2560, "maternity", "Бременна майка, татко и син позират гръб в гръб в студио"),
  familyFloor: p("/couples/v-15.webp", 2560, 1707, "maternity", "Бременна жена седи на пода със съпруга и сина си"),
  sonHug: p("/couples/dsc_2856.webp", 1706, 2560, "maternity", "Бременна майка седи на куб, прегърната отзад от усмихнатия си син"),
} satisfies Record<string, Photo>;

const ph = photos;

// Подредбата е умишлена: редуват се цвят и черно-бяло, портрет и пейзаж,
// а кадри от една и съща сесия не стоят един до друг.
export const maternityGallery: Photo[] = [
  ph.foreheadKiss,
  ph.silhouetteFamily,
  ph.ultrasound,
  ph.blueTulle,
  ph.familyBw,
  ph.stoolCouple,
  ph.handsOnBump,
  ph.familyFloor,
  ph.blackGown,
  ph.whiteShirts,
  ph.backToBack,
  ph.sonHug,
];

export const newbornGallery: Photo[] = [
  ph.laceGirl,
  ph.blueWrap,
  ph.froggyBw,
  ph.fatherGaze,
  ph.pinkPod,
  ph.woodenBed,
  ph.motherCheek,
  ph.profileRose,
  ph.blossomCrown,
  ph.fatherBlue,
  ph.familyHold,
  ph.swaddledBed,
  ph.fatherKiss,
];

export const portfolio: Photo[] = [
  ph.foreheadKiss,
  ph.blueWrap,
  ph.froggyBw,
  ph.silhouetteFamily,
  ph.pinkPod,
  ph.ultrasound,
  ph.fatherGaze,
  ph.blueTulle,
  ph.laceGirl,
  ph.familyBw,
  ph.motherCheek,
  ph.stoolCouple,
  ph.woodenBed,
  ph.handsOnBump,
  ph.blossomCrown,
  ph.familyFloor,
  ph.fatherBlue,
  ph.blackGown,
  ph.profileRose,
  ph.whiteShirts,
  ph.familyHold,
  ph.backToBack,
  ph.swaddledBed,
  ph.sonHug,
  ph.fatherKiss,
];
