export const filters = ['Все', 'Сайт', 'Аватарки', 'Карточки товаров', 'Обложки', 'Визитки'];

// Демонстрационные макеты, не выполненные заказы.
export const projects = [
  { id: '1', title: 'Точка сборки', category: 'Сайт', description: 'Демонстрационный макет страницы сервиса.', visual: 'point' },
  { id: '2', title: 'Кепка', category: 'Карточки товаров', description: 'Серия карточек товара для маркетплейса.', visual: 'forms' },
  { id: '3', title: 'Логотипы для брендов', category: 'Аватарки', description: 'Пять графических образов для профилей и страниц брендов.', visual: 'orbit', images: [
    { src: 'avatars/lune.png', alt: 'Luné — цветочная студия' },
    { src: 'avatars/northline.png', alt: 'Northline — барбершоп' },
    { src: 'avatars/moka.png', alt: 'Moka — кофейня' },
    { src: 'avatars/vela.png', alt: 'Vela — студия ухода' },
    { src: 'avatars/vecto.png', alt: 'Vecto — архитектурное бюро' },
  ] },
  { id: '4', title: 'Обложки для брендов', category: 'Обложки', description: 'Две обложки с разным настроением и визуальным стилем.', visual: 'move' },
  { id: '5', title: 'Визитки для брендов', category: 'Визитки', description: 'Два варианта оформления визиток для разных брендов.', visual: 'orbit' },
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
