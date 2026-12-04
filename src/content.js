export const filters = ['Все', 'Сайт', 'Аватарки', 'Карточки товаров', 'Обложки', 'Визитки'];

// Демонстрационные макеты, не выполненные заказы.
export const projects = [
  { id: '1', title: 'Точка сборки', category: 'Сайт', description: 'Демонстрационный макет страницы сервиса.', visual: 'point' },
  { id: '2', title: 'Кепка', category: 'Карточки товаров', description: 'Серия карточек товара для маркетплейса.', visual: 'forms' },
  { id: '3', title: 'Логотипы для брендов', category: 'Аватарки', description: 'Пять векторных концепций для разных направлений бизнеса.', visual: 'orbit', images: [
    { src: 'avatars/lune.svg', alt: 'Luné — цветочная студия, ботанический знак' },
    { src: 'avatars/northline.svg', alt: 'Northline — барбершоп, монограмма' },
    { src: 'avatars/moka.svg', alt: 'Moka — кофейня, знак чашки и кофейного зерна' },
    { src: 'avatars/vela.svg', alt: 'Vela — студия ухода, знак листа' },
    { src: 'avatars/vecto.svg', alt: 'Vecto — архитектурное бюро, геометрический знак' },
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
