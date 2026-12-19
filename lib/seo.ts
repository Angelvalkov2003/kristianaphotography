// Ключови думи, по които хората търсят. Използват се в meta тагове и JSON-LD;
// видимият текст на сайта остава естествен.

export const keywords = {
  base: [
    "фотограф Пловдив",
    "фотограф в Пловдив",
    "фото студио Пловдив",
    "фотосесия Пловдив",
    "Кристиана Топузова",
    "Кристиана Топузова фотограф",
    "Kristiana Topuzova",
    "Kristiana Topuzova Photography",
    "Kristiana Photography",
    "Kristina Photography",
    "photographer Plovdiv",
  ],
  maternity: [
    "фотограф бременни",
    "фотограф за бременни Пловдив",
    "фотосесия бременни",
    "фотосесия за бременни Пловдив",
    "фотосесия бъдещи майки",
    "бременна фотосесия",
    "фотограф двойки",
    "фотосесия за двойки Пловдив",
    "maternity photographer Plovdiv",
  ],
  newborn: [
    "фотограф новородени",
    "фотограф за новородени Пловдив",
    "фотосесия новородени",
    "фотосесия за новородено Пловдив",
    "бебешка фотосесия",
    "семейна фотосесия Пловдив",
    "newborn photographer Plovdiv",
  ],
};

export const allKeywords = [...keywords.base, ...keywords.maternity, ...keywords.newborn];
