import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { contacts, filters, projects, services } from './content.js';

const ease = [0.22, 1, 0.36, 1];
const nav = [['Работы', 'work'], ['Услуги', 'services'], ['Обо мне', 'about'], ['Контакты', 'contacts']];
const ArrowIcon = ({ up = false }) => <svg className={`arrow-icon${up ? ' arrow-icon-up' : ''}`} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .13 }} transition={{ duration: reduce ? 0 : .65, delay: reduce ? 0 : delay, ease }}>{children}</motion.div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  return <header className="site-header"><div className="shell header-row">
    <a className="brand" href="#top" aria-label="Никита Портфолио, на главную"><span className="brand-symbol" aria-hidden="true">н.</span><span>никита<span className="brand-descriptor">портфолио</span></span></a>
    <nav className="desktop-nav" aria-label="Основная навигация">{nav.map(([title, id]) => <a href={`#${id}`} key={id}>{title}</a>)}</nav>
    <a className="header-cta" href="#contacts">Обсудить проект <ArrowIcon /></a>
    <button className={`menu-toggle ${open ? 'is-open' : ''}`} type="button" aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-controls="mobile-menu" aria-expanded={open} onClick={() => setOpen(v => !v)}><span/><span/></button>
  </div><AnimatePresence>{open && <motion.nav id="mobile-menu" className="mobile-menu" aria-label="Мобильная навигация" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: reduce ? 0 : .28, ease }}>{nav.map(([title, id]) => <a href={`#${id}`} key={id} onClick={() => setOpen(false)}>{title}<ArrowIcon /></a>)}</motion.nav>}</AnimatePresence></header>;
}

function DemoArt({ kind, hero = false }) {
  const label = { orbit: 'Аватарка «Линия света»', move: 'Баннер «Идея в движении»', point: 'Карточка сайта «Точка сборки»', rhythm: 'Аватарка «Свой ритм»', angle: 'Баннер «Новый ракурс»', forms: 'Графика «Формы и смыслы»' }[kind];
  return <div className={`demo-art art-${kind} ${hero ? 'hero-art' : ''}`} role="img" aria-label={`Демонстрационный макет: ${label}`}>
    {kind === 'orbit' && <><span className="orbit-halo"/><span className="orbit-core">в<span>к</span></span><span className="art-tiny orbit-tiny">Визитка · концепт</span></>}
    {kind === 'move' && <><span className="move-outline">НОВАЯ ОБЛОЖКА</span><strong>ИДЕЯ<br/>В ДВИЖЕНИИ</strong><span className="move-sun"/><span className="art-tiny move-tiny">Обложка · концепт</span></>}
    {kind === 'point' && <div className="point-window"><div className="point-head"><b>точка.</b><span>О проекте　 Каталог　 Контакты</span></div><div className="point-body"><span>СТРАНИЦА ПРОЕКТА</span><strong>Собери<br/>своё.</strong><i>Предметы для идей и жизни</i><span className="point-button">Смотреть</span></div><span className="point-arc"/></div>}
    {kind === 'rhythm' && <><span className="rhythm-ring"/><strong>свой<br/>ритм<span>.</span></strong><span className="art-tiny rhythm-tiny">ПРОСТРАНСТВО ДЛЯ СЕБЯ</span></>}
    {kind === 'angle' && <><span className="angle-plane"/><span className="angle-line"/><strong>НОВЫЙ<br/>РАКУРС</strong><span className="art-tiny angle-tiny">СМОТРИ ШИРЕ · 2026</span></>}
    {kind === 'forms' && <><span className="forms-disc"/><span className="forms-stripe"/><strong>форма<br/>смысла.</strong><span className="art-tiny forms-tiny">ВИЗУАЛЬНАЯ СЕРИЯ</span></>}
    {!hero && <span className="demo-stamp">Демо-макет</span>}
  </div>;
}

function SitePreview() {
  return <div className="site-preview">
    <div className="preview-bar" aria-hidden="true"><span/><span/><span/><b>Макет сайта</b></div>
    <iframe src="https://fliik1.github.io/coffedemo/" title="Предпросмотр макета сайта кофейни" loading="lazy" referrerPolicy="no-referrer" sandbox="allow-scripts" />
  </div>;
}

function ProductGallery({ images, title, wide = false }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const move = (step) => setIndex(current => (current + step + images.length) % images.length);
  return <div className={`product-gallery${wide ? ' product-gallery-wide' : ''}`} aria-label={`Галерея: ${title}`}>
    <div className="gallery-media"><AnimatePresence mode="wait" initial={false}>
      <motion.img key={images[index].src} src={`${import.meta.env.BASE_URL}${images[index].src}`} alt={images[index].alt} initial={reduce ? { opacity: 0 } : { opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, x: -14 }} transition={{ duration: reduce ? 0 : .24, ease }} />
    </AnimatePresence></div>
    <button className="gallery-arrow gallery-prev" type="button" aria-label="Предыдущее фото" onClick={() => move(-1)}><ArrowIcon /></button>
    <button className="gallery-arrow gallery-next" type="button" aria-label="Следующее фото" onClick={() => move(1)}><ArrowIcon /></button>
    <span className="gallery-count" aria-live="polite">{index + 1} из {images.length}</span>
  </div>;
}

function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay) => ({ initial: reduce ? false : { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: reduce ? 0 : .75, delay: reduce ? 0 : delay, ease } });
  return <section className="hero shell" id="top" aria-labelledby="hero-title"><div className="hero-copy">
    <motion.p className="eyebrow" {...fade(0)}>Портфолио графического дизайнера</motion.p>
    <motion.h1 id="hero-title" {...fade(.08)}>Делаю дизайн,<br/><em>который замечают.</em></motion.h1>
    <motion.p className="hero-description" {...fade(.18)}>Я занимаюсь графическим дизайном: создаю аватарки, баннеры, карточки для сайтов и другую графику для цифровых проектов. Помогаю идеям обрести узнаваемый визуальный образ.</motion.p>
    <motion.div className="hero-actions" {...fade(.26)}><a className="button button-primary" href="#work">Смотреть работы <ArrowIcon /></a><a className="button button-outline" href="#contacts">Связаться со мной <ArrowIcon /></a></motion.div>
  </div><motion.div className="hero-showcase" initial={reduce ? false : { opacity: 0, x: 34 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reduce ? 0 : .9, delay: .16, ease }} aria-label="Примеры демонстрационных макетов">
    <div className="showcase-back"><DemoArt kind="move" hero/></div><div className="showcase-avatar"><DemoArt kind="orbit" hero/></div><div className="showcase-card"><DemoArt kind="point" hero/></div><span className="showcase-caption">Демонстрационные макеты: аватарка, баннер, карточка сайта</span>
  </motion.div></section>;
}

function Work() {
  const [filter, setFilter] = useState('Все');
  const reduce = useReducedMotion();
  const shown = filter === 'Все' ? projects : projects.filter(p => p.category === filter);
  return <section className="work section-pad" id="work" aria-labelledby="work-title"><div className="shell">
    <Reveal className="section-title-block"><p className="eyebrow">Демонстрационные макеты</p><h2 id="work-title">Сайт, карточки,<br/><em>обложки и визитки.</em></h2><p>Примеры направлений графического дизайна.</p></Reveal>
    <div className="filters" role="group" aria-label="Фильтр работ">{filters.map(f => <button type="button" key={f} className={filter === f ? 'filter active' : 'filter'} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}</div>
    <motion.div className="project-grid" layout>{shown.map((project, index) => <motion.article className={`project project-${project.visual}`} key={project.id} layout initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: reduce ? 0 : .58, delay: reduce ? 0 : Math.min(index % 3, 2) * .09, ease }}>{project.category === 'Сайт' ? <SitePreview /> : project.images ? <ProductGallery images={project.images} title={project.title} wide={project.category === 'Визитки' || project.category === 'Обложки'} /> : <DemoArt kind={project.visual}/>}<div className="project-meta"><span>{project.category}</span><span>Демо-макет {project.id}</span></div><h3>{project.title}</h3><p>{project.description}</p></motion.article>)}</motion.div>
  </div></section>;
}

function Services() {
  return <section className="services section-pad" id="services" aria-labelledby="services-title"><div className="shell services-layout"><Reveal className="services-intro"><p className="eyebrow">Что я делаю</p><h2 id="services-title">Графика<br/>для ваших <em>идей.</em></h2><p>Подбираю визуальный язык под задачу, формат и площадку.</p></Reveal><div className="service-list">{services.map((item, index) => <Reveal key={item.number} delay={index * .07} className="service-item"><span className="service-number">{item.number}</span><h3>{item.title}</h3><p>{item.detail}</p></Reveal>)}</div></div></section>;
}

function About() {
  return <section className="about section-pad" id="about" aria-labelledby="about-title"><div className="shell about-layout"><Reveal className="about-mark" aria-hidden="true"><span>Н<span>.</span></span></Reveal><Reveal className="about-copy"><p className="eyebrow">Обо мне</p><h2 id="about-title">Идея становится<br/><em>образом.</em></h2><p>Мне нравится превращать идеи в понятную и выразительную графику. В работе я уделяю внимание композиции, цвету и деталям, чтобы дизайн решал задачу и запоминался.</p></Reveal></div></section>;
}

function ContactRow({ label, contact }) {
  return <a className="contact-row contact-link" href={contact.href} target="_blank" rel="noopener noreferrer"><span>{label}</span><strong>{contact.label}</strong><ArrowIcon /></a>;
}

function Contacts() {
  return <section className="contacts section-pad" id="contacts" aria-labelledby="contacts-title"><div className="shell contact-layout"><Reveal><p className="eyebrow">Контакты</p><h2 id="contacts-title">Есть проект?<br/><em>Давайте обсудим.</em></h2><p className="contact-intro">Расскажите о задаче, и вместе найдём подходящий визуальный язык.</p></Reveal><Reveal className="contact-list" delay={.1}><ContactRow label="Telegram" contact={contacts.telegram}/><ContactRow label="ВКонтакте" contact={contacts.vk}/></Reveal></div></section>;
}

export default function App() { return <><a className="skip-link" href="#main">К содержимому</a><Header/><main id="main"><Hero/><Work/><Services/><About/><Contacts/></main><footer className="footer"><div className="shell footer-row"><a href="#top" className="footer-brand">никита портфолио<span>.</span></a><span>Графический дизайн</span><a className="footer-top" href="#top">Наверх <ArrowIcon up /></a></div></footer></>; }
