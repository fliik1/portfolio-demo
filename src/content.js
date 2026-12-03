export const filters = ['Все', 'Сайт', 'Аватарки', 'Карточки товаров', 'Обложки', 'Визитки'];

// Демонстрационные макеты, не выполненные заказы.
export const projects = [
  { id: '1', title: 'Точка сборки', category: 'Сайт', description: 'Демонстрационный макет страницы сервиса.', visual: 'point' },
  { id: '2', title: 'Кепка', category: 'Карточки товаров', description: 'Серия карточек товара для маркетплейса.', visual: 'forms', images: [
    { src: 'cards/01-intro.png', alt: 'Главный слайд карточки товара с кепкой' },
    { src: 'cards/02-front.png', alt: 'Кепка, фронтальный вид' },
    { src: 'cards/03-side.png', alt: 'Кепка, вид сбоку' },
    { src: 'cards/04-texture.png', alt: 'Фактура и строчки материала крупным планом' },
    { src: 'cards/05-model.png', alt: 'Кепка на модели' },
    { src: 'cards/06-package.png', alt: 'Кепка в подарочной упаковке' },
    { src: 'cards/07-details.png', alt: 'Кепка и детали материала в композиции' },
  ] },
  { id: '3', title: 'Логотипы для брендов', category: 'Аватарки', description: 'Три графических образа для профилей и страниц брендов.', visual: 'orbit', images: [
    { src: 'avatars/mila-beauty.png', alt: 'Монограмма MILA BEAUTY с цветочным знаком' },
    { src: 'avatars/cutheads.png', alt: 'Эмблема барбершопа CUTHEADS с инструментами' },
    { src: 'avatars/ashtag-store.png', alt: 'Логотип ASHTAG STORE с вешалкой' },
  ] },
  { id: '4', title: 'Обложки для брендов', category: 'Обложки', description: 'Две обложки с разным настроением и визуальным стилем.', visual: 'move', images: [
    { src: 'covers/cutheads.png', alt: 'Обложка CUTHEADS в тёмных тонах с диагональным акцентом' },
    { src: 'covers/milana-beauty.png', alt: 'Обложка MILANA BEAUTY с цветочной иллюстрацией' },
  ] },
  { id: '5', title: 'Визитки для брендов', category: 'Визитки', description: 'Два варианта оформления визиток для разных брендов.', visual: 'orbit', images: [
    { src: 'business-cards/cutheads-demo.png', alt: 'Визитка барбершопа CUTHEADS с вымышленными контактами и демо QR-кодом' },
    { src: 'business-cards/milana-beauty-demo.png', alt: 'Визитка студии Milana Beauty с вымышленными контактами и демо QR-кодом' },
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
