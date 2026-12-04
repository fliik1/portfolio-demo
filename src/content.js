export const filters = ['Все', 'Сайт', 'Аватарки', 'Карточки товаров', 'Обложки', 'Визитки'];

// Демонстрационные макеты, не выполненные заказы.
export const projects = [
  { id: '1', title: 'Точка сборки', category: 'Сайт', description: 'Демонстрационный макет страницы сервиса.', visual: 'point' },
  { id: '2', title: 'Кепка', category: 'Карточки товаров', description: 'Серия карточек товара для маркетплейса.', visual: 'forms' },
  { id: '3', title: 'Логотипы для брендов', category: 'Аватарки', description: 'Пять новых концепций айдентики для разных ниш бизнеса.', visual: 'orbit', images: [
    { src: 'avatars/marea.png', alt: 'Marea — цветочная студия' },
    { src: 'avatars/bravo-cut.png', alt: 'Bravo Cut — барбершоп' },
    { src: 'avatars/ember-bean.png', alt: 'Ember & Bean — кофейня и обжарка' },
    { src: 'avatars/solene.png', alt: 'Solene — студия ухода за кожей' },
    { src: 'avatars/studio-arc.png', alt: 'Studio Arc — архитектурная студия' },
  ] },
  { id: '4', title: 'Баннеры для брендов', category: 'Обложки', description: 'Пять новых баннеров для цветочной студии, барбершопа, кофейни, студии ухода и архитектурного бюро.', visual: 'move', images: [
    { src: 'covers/marea-banner.jpg', alt: 'Баннер Marea — цветочная студия' },
    { src: 'covers/bravo-cut-banner.jpg', alt: 'Баннер Bravo Cut — барбершоп' },
    { src: 'covers/ember-bean-banner.jpg', alt: 'Баннер Ember & Bean — обжарка кофе' },
    { src: 'covers/solene-banner.jpg', alt: 'Баннер Solene — студия ухода' },
    { src: 'covers/studio-arc-banner.jpg', alt: 'Баннер Studio Arc — архитектурная студия' },
  ] },
  { id: '5', title: 'Визитки для брендов', category: 'Визитки', description: 'Пять двусторонних концепций визиток с вымышленными контактами и сканируемыми демо-QR-кодами.', visual: 'orbit', images: [
    { src: 'business-cards/marea-front.svg', alt: 'Marea — лицевая сторона визитки' },
    { src: 'business-cards/marea-back.svg', alt: 'Marea — оборот визитки, демонстрационные контакты и QR-код' },
    { src: 'business-cards/bravo-cut-front.svg', alt: 'Bravo Cut — лицевая сторона визитки' },
    { src: 'business-cards/bravo-cut-back.svg', alt: 'Bravo Cut — оборот визитки, демонстрационные контакты и QR-код' },
    { src: 'business-cards/ember-bean-front.svg', alt: 'Ember & Bean — лицевая сторона визитки' },
    { src: 'business-cards/ember-bean-back.svg', alt: 'Ember & Bean — оборот визитки, демонстрационные контакты и QR-код' },
    { src: 'business-cards/solene-front.svg', alt: 'Solene — лицевая сторона визитки' },
    { src: 'business-cards/solene-back.svg', alt: 'Solene — оборот визитки, демонстрационные контакты и QR-код' },
    { src: 'business-cards/studio-arc-front.svg', alt: 'Studio Arc — лицевая сторона визитки' },
    { src: 'business-cards/studio-arc-back.svg', alt: 'Studio Arc — оборот визитки, демонстрационные контакты и QR-код' },
  ] },
];

export const services = [
  { number: '1', title: 'Сайт', detail: 'Макеты страниц для цифровых проектов.' },
  { number: '2', title: 'Карточки товаров', detail: 'Для сайтов, каталогов и маркетплейсов.' },
  { number: '3', title: 'Обложки', detail: 'Для публикаций и цифровых площадок.' },
  { number: '4', title: 'Визитки', detail: 'Лаконичный образ для личного проекта.' },
];

export const contacts = {
  telegram: { label: '@loioog', href: 'https://t.me/loioog' },
  vk: { label: 'Профиль ВКонтакте', href: 'https://vk.ru/shadhadfx19' },
};
