export const filters = ['Все', 'Сайт', 'Аватарки', 'Карточки товаров', 'Обложки', 'Визитки'];

// Демонстрационные макеты, не выполненные заказы.
export const projects = [
  { id: '1', title: 'Точка сборки', category: 'Сайт', description: 'Демонстрационный макет страницы сервиса.', visual: 'point' },
  { id: '6', title: 'FORMA DETAILING', category: 'Сайт', description: 'Демонстрационный сайт детейлинг-студии: услуги, галерея и прототип предварительной записи.', visual: 'point', url: './sites/forma-detailing/' },
  { id: '7', title: 'Клининговая компания', category: 'Сайт', description: 'Сайт сервиса уборки с направлениями услуг, примерами оформления и адаптивной навигацией.', visual: 'point', url: 'http://nekitlqu.beget.tech/' },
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
  { id: '5', title: 'Визитки для брендов', category: 'Визитки', description: 'Пять комплектов с логотипом спереди и именем, должностью, контактами и QR-кодом сзади.', visual: 'cards', images: [
    { brand: 'Marea', sides: [
      { src: 'business-cards/marea-front.png', alt: 'Marea — лицевая сторона визитки с логотипом цветочной студии' },
      { src: 'business-cards/marea-back.png', alt: 'Marea — оборот визитки Алины Соколовой, флориста-дизайнера, с контактами и QR-кодом' },
    ] },
    { brand: 'Bravo Cut', sides: [
      { src: 'business-cards/bravo-cut-front.png', alt: 'Bravo Cut — лицевая сторона визитки с логотипом барбершопа' },
      { src: 'business-cards/bravo-cut-back.png', alt: 'Bravo Cut — оборот визитки Михаила Орлова, барбера, с контактами и QR-кодом' },
    ] },
    { brand: 'Ember & Bean', sides: [
      { src: 'business-cards/ember-bean-front.png', alt: 'Ember & Bean — лицевая сторона визитки с логотипом кофейни' },
      { src: 'business-cards/ember-bean-back.png', alt: 'Ember & Bean — оборот визитки Евы Громовой, обжарщика кофе, с контактами и QR-кодом' },
    ] },
    { brand: 'Solene', sides: [
      { src: 'business-cards/solene-front.png', alt: 'Solene — лицевая сторона визитки с логотипом студии ухода' },
      { src: 'business-cards/solene-back.png', alt: 'Solene — оборот визитки Марии Беловой, мастера эстетики, с контактами и QR-кодом' },
    ] },
    { brand: 'Studio Arc', sides: [
      { src: 'business-cards/studio-arc-front.png', alt: 'Studio Arc — лицевая сторона визитки с логотипом архитектурного бюро' },
      { src: 'business-cards/studio-arc-back.png', alt: 'Studio Arc — оборот визитки Артёма Лаврова, архитектора, с контактами и QR-кодом' },
    ] },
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
