// =============================================================
//  ТУТ РЕДАГУЙ САЙТ. Більше нічого чіпати не потрібно.
// =============================================================

const SITE = {
  name: "Larppley",
  teamPhoto: "images/team.webp",   // фото на вкладці «Розробники»
  apiUrl: "https://script.google.com/macros/s/AKfycbx4bpuVCWvhfauzkYZExp6Aj8ckxfLqerfKeg6H7G4y61RSxFwtkbFKBx0qlNWjFhq9/exec",                        // адреса Google Apps Script (ідеї та лайки)
};

// Розробники (вкладка «Розробники»)
const DEVELOPERS = [
  { nick: "Larpek" },
  { nick: "parashuk" },
];

// Кожна гра — це один блок { ... }. Щоб додати гру — скопіюй блок і зміни текст.
//
// Тексти можна писати трьома мовами: { uk: "...", ru: "...", en: "..." }.
// Якщо якоїсь мови немає — покажеться українська (або просто один рядок "..." для всіх мов).
//
// downloads: посилання на файли гри.
//   android: "games/назва.apk"   — файл .apk поклади в папку games
//   windows: "games/назва.zip"   — заархівована папка з грою
//   web:     "https://..."       — якщо в гру можна грати в браузері
//   Якщо поставити "" (порожньо) — кнопка покаже «скоро».
// id: коротка назва гри латиницею (для лайків), не змінюй її після запуску.
// status: "dev" — гра в розробці (замість кнопок буде «В розробці»).
// image: картинка-обкладинка (наприклад "images/гра.png"). Якщо нема — буде emoji.

const GAMES = [
  {
    id: "tiny-fishing",
    title: "Tiny Fishing",
    author: "Larpek",
    genre: { uk: "Рибалка", ru: "Рыбалка", en: "Fishing" },
    emoji: "🎣",
    image: "",
    description: {
      uk: "Закидай вудку, лови рибу і покращуй своє спорядження, щоб дістатися до найглибших і найрідкісніших риб.",
      ru: "Закидывай удочку, лови рыбу и улучшай снаряжение, чтобы добраться до самых глубоких и редких рыб.",
      en: "Cast your line, catch fish and upgrade your gear to reach the deepest and rarest fish.",
    },
    version: "",
    size: "57 MB",
    updated: "",
    downloads: {
      android: "https://github.com/larpek3/larppley/releases/download/v1/tiny-fishing.apk",
      windows: "",
    },
  },
  {
    id: "crashbound",
    title: "Crashbound",
    author: "Larpek",
    genre: { uk: "Машини", ru: "Машины", en: "Cars" },
    emoji: "🚗",
    image: "images/crashbound.webp",
    description: {
      uk: "Їдь на машині по спуску вниз та старайся не врізатися.",
      ru: "Едь на машине по спуску вниз и старайся не врезаться.",
      en: "Drive your car down the slope and try not to crash.",
    },
    version: "",
    size: "83 MB",
    updated: "",
    downloads: {
      android: "https://github.com/larpek3/larppley/releases/download/v1/crashbound.apk",
      windows: "",
    },
  },
  {
    id: "blodkill",
    title: "Blodkill",
    author: "Larpek",
    genre: { uk: "Екшн · 18+", ru: "Экшен · 18+", en: "Action · 18+" },
    emoji: "🩸",
    image: "images/blodkill.png",
    imagePos: "center 30%",          // яку частину картинки показувати (необов'язково)
    description: {
      uk: "Жорстока кривава гра. Зараз вона в бета-версії, тому сюжету поки що немає.",
      ru: "Жестокая кровавая игра. Сейчас она в бета-версии, поэтому сюжета пока нет.",
      en: "A brutal, bloody game. It's in beta right now, so there's no story yet.",
    },
    version: "Beta",
    size: "29 MB",
    updated: "06.12.2026",
    downloads: {
      android: "https://github.com/larpek3/larppley/releases/download/v1/blodkill.apk",
      windows: "",
    },
  },
  {
    id: "parashuk-1",
    title: "?",
    author: "parashuk",
    genre: "?",
    emoji: "❓",
    image: "",
    status: "dev",
    description: {
      uk: "Гра в розробці. Скоро тут з'являться подробиці!",
      ru: "Игра в разработке. Скоро здесь появятся подробности!",
      en: "Game in development. Details coming soon!",
    },
  },
  {
    id: "parashuk-2",
    title: "?",
    author: "parashuk",
    genre: "?",
    emoji: "❓",
    image: "",
    status: "dev",
    description: {
      uk: "Гра в розробці. Скоро тут з'являться подробиці!",
      ru: "Игра в разработке. Скоро здесь появятся подробности!",
      en: "Game in development. Details coming soon!",
    },
  },
];
