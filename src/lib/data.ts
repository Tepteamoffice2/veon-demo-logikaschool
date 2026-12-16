// Content of the homepage. Every fact comes from veon/client.json (ids in comments); nothing invented.

export const PHONE = { href: "tel:+380931707440", label: "+38 (093) 170-74-40" }; // C-012
export const EMAIL = { href: "mailto:kiev@logikaschool.com", label: "kiev@logikaschool.com" }; // C-012
export const NOTE_SOON = "Розділ у розробці";
export const NOTE_FORM = "Онлайн-заявка з'явиться в повній версії сайту";

// Social profiles with status "confirmed" in client.json → socials[]
export const SOCIALS = [
  { name: "Instagram", href: "https://www.instagram.com/logika_it_school/" },
  { name: "Facebook", href: "https://www.facebook.com/logika.it.school" },
  { name: "TikTok", href: "https://www.tiktok.com/@logika_fun" },
  { name: "YouTube", href: "https://www.youtube.com/@LogikaITSchool" },
];

export const NAV = [
  { href: "#courses", label: "IT-курси" },
  { href: "#english", label: "Англійська" },
  { href: "#format", label: "Як навчаємо" },
  { href: "#camps", label: "Табори" },
  { href: "#trust", label: "Про школу" },
  { href: "#faq", label: "Питання" },
];

/*
 * One axis for the whole page: 12 slots, one per year of age as the client groups them
 * (7–8: 2 years, 9–11: 3, 12–14: 3, 14–17: 4 → proportions 2:3:3:4, design/concept.md).
 * `from`/`to` are grid columns (1-based, `to` exclusive) on a 12-column track.
 */
export type AgeKey = "7-8" | "9-11" | "12-14" | "14-17";

export interface Course { name: string; note?: string; }
export interface AgeGroup {
  key: AgeKey; label: string; from: number; to: number;
  start: number; // tick number shown at the segment start
  itCount: string; english: string; courses: Course[];
}

// products_services (client.json), C-016 for Python Start
export const GROUPS: AgeGroup[] = [
  {
    key: "7-8", label: "7–8", from: 1, to: 3, start: 7,
    itCount: "1 IT-курс", english: "A0",
    courses: [{ name: "Комп'ютерна грамотність" }],
  },
  {
    key: "9-11", label: "9–11", from: 3, to: 6, start: 9,
    itCount: "3 IT-курси", english: "A0–A1",
    courses: [{ name: "Візуальне програмування" }, { name: "Геймдизайн" }, { name: "Основи штучного інтелекту" }],
  },
  {
    key: "12-14", label: "12–14", from: 6, to: 9, start: 12,
    itCount: "5 IT-курсів", english: "A1–B1",
    courses: [
      { name: "Python Start", note: "7 модулів, фінал — власна гра" },
      { name: "Python Mastery" },
      { name: "Графічний дизайн" },
      { name: "Графічний дизайн 2 рік" },
      { name: "Створення веб-сайтів" },
    ],
  },
  {
    key: "14-17", label: "14–17", from: 9, to: 13, start: 14,
    itCount: "4 IT-курси", english: "B1–B2",
    courses: [
      { name: "Python Expert" },
      { name: "Python Advanced" },
      { name: "Основи фронтенд розробки" },
      { name: "Комп'ютерна грамотність 14+" },
    ],
  },
];

// products_services: A0 (7–10), A1 (10–12), A2 (12–13), B1 (13–15), B2 (15–17)
// Columns on the same 12-slot axis (slot of the first year → slot of the last year).
export const LEVELS = [
  { code: "A0", ages: "7–10", from: 1, to: 5 },
  { code: "A1", ages: "10–12", from: 4, to: 7 },
  { code: "A2", ages: "12–13", from: 6, to: 8 },
  { code: "B1", ages: "13–15", from: 7, to: 11 },
  { code: "B2", ages: "15–17", from: 10, to: 13 },
];

// C-015: only the upcoming sessions on 2026-12-16 (dates as on the client's site, year not stated there)
export const CAMPS = [
  { dates: "21.12–28.12", name: "Різдво в Буковелі", place: "Буковель" },
  { dates: "28.12–03.01", name: "Зимовий еко-табір на Ільзі", place: "Ільза" },
];

// C-020: city names from the H1 of the client's /cities/ pages
const CITY_SOURCE = "Івано-Франківськ, Ізмаїл, Авангард, Бердичів, Берестин, Борислав, Бориспіль, Боярка, Бровари, Броди, Брюховичі, Біла Церква, Білгород-Дністровський, Вараш, Васильків, Винники, Виноградів, Вишгород, Вишневе, Володимир, Волочиськ, Вінниця, Городок, Горішні Плавні, Дніпро, Долина, Дрогобич, Дубляни, Дубно, Дубровиця, Дунаївці, Житомир, Жмеринка, Жовква, Жовті Води, Запоріжжя, Здолбунів, Зимна Вода, Знам’янка, Золочів, Калуш, Кам’янець-Подільський, Кам’янське, Канів, Київ, Козятин, Коломия, Коростень, Корсунь, Костопіль, Кременець, Кременчук, Кривий Ріг, Кропивницький, Лубни, Луцьк, Львів, Малин, Миколаїв, Миколаїв (Львівська область), Миргород, Миронівка, Могилів-Подільський, Мостиська, Мукачево, Нетішин, Новий Розділ, Новояворівськ, Ніжин, Одеса, Олександрія, Острог, Павлоград, Первомайськ, Перещепине, Переяслав, Покров, Полонне, Полтава, Прилуки, Пустомити, Південне, Південноукраїнськ, Підгороднє, П’ятихатки, Роздільна, Рудне, Рівне, Самбір, Сарни, Світловодськ, Синельникове, Славута, Сміла, Снятин, Сокаль, Старокостянтинів, Сторожинець, Стрий, Тернопіль, Тернівка, Трускавець, Тячів, Ужгород, Умань, Фастів, Харків, Хмельницький, Хуст, Черкаси, Чернівці, Чернігів, Чорноморськ, Шепетівка, Шептицький, Яворів";
export const CITIES = CITY_SOURCE.split(", ").sort((a, b) => a.localeCompare(b, "uk"));

// FAQ: only answers present in client.json
export const FAQ = [
  {
    q: "Скільки коштує навчання?",
    a: "Ціни на сайті не публікуються: вартість залежить від формату, пакета від 4 до 40 занять, міста, пільг і знижок. Точну суму розрахує менеджер.", // C-010
  },
  {
    q: "Перший урок справді безкоштовний?",
    a: "Так, перший урок безкоштовний. Зателефонуйте, і менеджер підбере зручний час.", // C-009
  },
  {
    q: "З якого віку можна навчатися?",
    a: "Від 7 до 17 років. Курси програмування і рівні англійської розподілені за віком дитини.", // C-007, products_services
  },
  {
    q: "Як часто проходять заняття і скільки вони тривають?",
    a: "Заняття тривають 90 хвилин. Програмування — раз на тиждень у вихідні, англійська — двічі на тиждень. У групі до 10 учнів.", // C-008
  },
  {
    q: "Можна навчатися онлайн і перейти з одного формату на інший?",
    a: "Так. Навчання є офлайн у школі вашого міста та онлайн, перехід з офлайн на онлайн — без зміни програми.", // C-008
  },
  {
    q: "Чи можна навчатися з-за кордону?",
    a: "Так, онлайн-навчання доступне з будь-якої країни. Для клієнтів за межами України діє окрема публічна оферта.", // geography
  },
  {
    q: "Що отримує дитина після навчання?",
    a: "Випускник отримує іменний диплом.", // C-011
  },
];

export const LEGAL = {
  company: "ТОВ «ІКС КАПІТАЛ»",
  code: "ЄДРПОУ 42561625",
  address: "01011, м. Київ, вул. Рибальська, 13, офіс 3",
}; // C-003

export const FUTURE_PAGES = [
  "Медіацентр", "Вакансії", "Подарункові сертифікати", "Кабінет учня",
  "Оферта", "Оферта для клієнтів за кордоном", "Політика конфіденційності",
];
