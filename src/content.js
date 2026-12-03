export const filters = ['Все', 'Сайт', 'Аватарки', 'Карточки товаров', 'Обложки', 'Визитки'];

// Демонстрационные макеты, не выполненные заказы.
export const projects = [
  { id: '01', title: 'Точка сборки', category: 'Сайт', description: 'Демонстрационный макет страницы сервиса.', visual: 'point' },
  { id: '02', title: 'Кепка', category: 'Карточки товаров', description: 'Серия карточек товара для маркетплейса.', visual: 'forms', images: [
    { src: 'cards/01-intro.png', alt: 'Главный слайд карточки товара с кепкой' },
    { src: 'cards/02-front.png', alt: 'Кепка, фронтальный вид' },
    { src: 'cards/03-side.png', alt: 'Кепка, вид сбоку' },
    { src: 'cards/04-texture.png', alt: 'Фактура и строчки материала крупным планом' },
    { src: 'cards/05-model.png', alt: 'Кепка на модели' },
    { src: 'cards/06-package.png', alt: 'Кепка в подарочной упаковке' },
    { src: 'cards/07-details.png', alt: 'Кепка и детали материала в композиции' },
  ] },
  { id: '03', title: 'Логотипы для брендов', category: 'Аватарки', description: 'Три графических образа для профилей и страниц брендов.', visual: 'orbit', images: [
    { src: 'avatars/mila-beauty.png', alt: 'Монограмма MILA BEAUTY с цветочным знаком' },
    { src: 'avatars/cutheads.png', alt: 'Эмблема барбершопа CUTHEADS с инструментами' },
    { src: 'avatars/ashtag-store.png', alt: 'Логотип ASHTAG STORE с вешалкой' },
  ] },
  { id: '04', title: 'Идея в движении', category: 'Обложки', description: 'Демонстрационная обложка для публикации.', visual: 'move' },
  { id: '05', title: 'Линия света', category: 'Визитки', description: 'Концепт визитки с выразительной типографикой.', visual: 'orbit' },
];

export const services = [
  { number: '01', title: 'Сайт', detail: 'Макеты страниц для цифровых проектов.' },
  { number: '02', title: 'Карточки товаров', detail: 'Для сайтов, каталогов и маркетплейсов.' },
  { number: '03', title: 'Обложки', detail: 'Для публикаций и цифровых площадок.' },
  { number: '04', title: 'Визитки', detail: 'Лаконичный образ для личного проекта.' },
];

export const contacts = {
  telegram: { label: '@loioog', href: 'https://t.me/loioog' },
  vk: { label: 'vk.ru/shadhadfx19', href: 'https://vk.ru/shadhadfx19' },
};
