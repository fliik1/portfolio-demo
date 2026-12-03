import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { profile, projects, services, skills, tools } from './content.js';

const nav = [
  ['Работы', '#work'],
  ['Обо мне', '#about'],
  ['Услуги', '#services'],
  ['Контакты', '#contact'],
];

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>;
}

function Cta({ href, children, light = false }) {
  return (
    <a className={`cta ${light ? 'cta-light' : ''}`} href={href}>
      <span className="cta-label">{children}</span>
      <span className="cta-icon"><span className="cta-icon-track"><Arrow /><Arrow /></span></span>
    </a>
  );
}

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduce ? 0 : 0.62, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >{children}</motion.div>
  );
}

function FadeThrough({ words }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return undefined;
    const timer = window.setInterval(() => setIndex(current => (current + 1) % words.length), 4200);
    return () => window.clearInterval(timer);
  }, [reduce, words.length]);
  return (
    <span className="fade-through">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[index]}
          initial={reduce ? false : { opacity: 0, y: 7, filter: 'blur(3px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={reduce ? undefined : { opacity: 0, y: -7, filter: 'blur(3px)' }}
          transition={{ duration: reduce ? 0 : 0.22, ease: 'easeOut' }}
        >{words[index]}</motion.span>
      </AnimatePresence>
      <span className="fade-sizer" aria-hidden="true">{words.reduce((a, b) => a.length > b.length ? a : b)}</span>
    </span>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="На главную"><span className="brand-mark">{profile.initials}<span>.</span></span><span className="brand-name">Портфолио<br />дизайнера</span></a>
      <nav className="desktop-nav" aria-label="Основная навигация">{nav.map(([label, href], i) => <a href={href} key={href}><span>0{i + 1}</span> {label}</a>)}</nav>
      <a className="header-contact" href="#contact">Обсудить проект <Arrow diagonal /></a>
      <button className="menu-button" type="button" aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><span></span><span></span></button>
      <AnimatePresence>{open && <motion.nav id="mobile-menu" className="mobile-nav" aria-label="Мобильная навигация" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>{nav.map(([label, href], i) => <a key={href} href={href} onClick={() => setOpen(false)}><small>0{i + 1}</small>{label}<Arrow diagonal /></a>)}</motion.nav>}</AnimatePresence>
    </header>
  );
}

function SectionHeading({ id, number, eyebrow, title, lead }) {
  return <Reveal className="section-heading"><div><div className="eyebrow"><span>{number}</span> / {eyebrow}</div><h2 id={id}>{title}</h2></div>{lead && <p>{lead}</p>}</Reveal>;
}

function ProjectVisual({ type }) {
  if (type === 'forma') return <div className="visual visual-forma" aria-hidden="true"><div className="forma-window"><div className="forma-side"><b>forma<span>.</span></b><i>Главная</i><i>Мои задачи</i><i>Календарь</i><i>Проекты</i></div><div className="forma-main"><div className="forma-top">Вторник, 18 июня <span>○ &nbsp; ◉</span></div><strong>Хорошего дня,<br />Александра.</strong><p>Сегодня у вас 3 важные задачи</p><div className="forma-cards"><div><small>В работе</small><b>06</b><em></em><em></em></div><div><small>На этой неделе</small><b>12</b><em></em><em></em></div></div></div></div></div>;
  if (type === 'noma') return <div className="visual visual-noma" aria-hidden="true"><div className="noma-top">NOMA <span>COLLECTION&nbsp;&nbsp;&nbsp; ABOUT&nbsp;&nbsp;&nbsp; MENU</span></div><div className="noma-object"><span></span></div><div className="noma-caption"><small>OBJECTS FOR QUIET LIVING</small><strong>Форма<br />тишины.</strong><span>01 / 04</span></div></div>;
  return <div className="visual visual-smena" aria-hidden="true"><div className="smena-orbit orbit-one"></div><div className="smena-orbit orbit-two"></div><div className="smena-top">смена<span>программы &nbsp;&nbsp; журнал &nbsp;&nbsp; войти</span></div><div className="smena-copy"><small>УЧИСЬ В СВОЁМ РИТМЕ</small><strong>Новый навык.<br />Новый взгляд.</strong><span>Найти программу <Arrow /></span></div><div className="smena-circle">→</div></div>;
}

function App() {
  return <>
    <Header />
    <main id="top">
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-topline"><span>Демо-портфолио / 2026</span><span>Дизайн, в котором есть смысл</span></div>
        <div className="hero-body"><Reveal className="hero-copy"><p className="hero-kicker">Привет, я {profile.name}</p><h1 id="hero-title">Создаю<br /><span className="blue-line">цифровые</span><br /><FadeThrough words={['впечатления.', 'истории.', 'решения.']} /></h1><p className="hero-description">{profile.role}. Превращаю сложные задачи в ясные, живые и удобные интерфейсы.</p><Cta href="#work">Посмотреть работы</Cta></Reveal><div className="hero-art" aria-hidden="true"><div className="art-frame"><div className="art-arc art-arc-one"></div><div className="art-arc art-arc-two"></div><div className="art-dot"></div><span className="art-label">DESIGN<br />WITH INTENT</span><span className="art-index">01 — 05</span></div></div></div>
        <div className="hero-bottom"><span>Независимый дизайнер · Работаю удалённо</span><a href="#about">Листайте ниже <span aria-hidden="true">↓</span></a></div>
      </section>

      <section id="work" className="work section-pad shell" aria-labelledby="work-heading"><SectionHeading id="work-heading" number="01" eyebrow="Избранное" title="Работы" lead="Несколько примеров того, как идея становится понятным визуальным опытом. Все проекты ниже — демонстрационные концепты." /><div className="projects-grid">{projects.map((project, index) => <Reveal className={`project project-${index + 1}`} key={project.number} delay={index * 0.07}><div className="project-image"><ProjectVisual type={project.visual} /></div><div className="project-meta"><span>Концепт / {project.number}</span><span>{project.category}</span></div><div className="project-title"><h3>{project.title}</h3><span aria-hidden="true">↗</span></div><p>{project.description}</p><div className="project-role">{project.role}</div></Reveal>)}</div></section>

      <section id="about" className="about section-pad" aria-labelledby="about-heading"><div className="shell"><SectionHeading id="about-heading" number="02" eyebrow="Мой подход" title="Обо мне" /><div className="about-grid"><Reveal><p className="about-statement">Хороший дизайн начинается с <span>внимания</span> — к человеку, задаче и каждой детали.</p></Reveal><Reveal className="about-detail" delay={0.1}><p>{profile.about}</p><div className="skill-columns"><div><h3>Навыки</h3><ul>{skills.map(x => <li key={x}>{x}</li>)}</ul></div><div><h3>Инструменты</h3><ul>{tools.map(x => <li key={x}>{x}</li>)}</ul></div></div></Reveal></div></div></section>

      <section id="services" className="services section-pad shell" aria-labelledby="services-heading"><SectionHeading id="services-heading" number="03" eyebrow="Чем могу помочь" title="Направления" lead="Подключаюсь на разных этапах: от поиска идеи и структуры до готового визуального решения." /><div className="service-list">{services.map(s => <Reveal className="service-row" key={s.number}><span className="service-number">{s.number}</span><h3>{s.title}</h3><p>{s.text}</p><span className="service-arrow" aria-hidden="true">↗</span></Reveal>)}</div></section>

      <section id="contact" className="contact section-pad" aria-labelledby="contact-heading"><div className="shell"><div className="eyebrow"><span>04</span> / Контакты</div><Reveal className="contact-grid"><div><h2 id="contact-heading">Есть идея?<br /><span>Давайте обсудим.</span></h2><p>Расскажите о задаче — вместе найдём подходящий формат работы.</p><Cta href={`mailto:${profile.email}?subject=Обсудить%20проект`} light>Написать письмо</Cta></div><div className="contact-side"><span className="contact-note">Демо-контакт · замените на свой</span><a className="email-link" href={`mailto:${profile.email}`}>{profile.email} <Arrow diagonal /></a><span className="contact-note">Соцсети · примеры ссылок</span><div className="socials">{profile.social.map(s => <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}<Arrow diagonal /></a>)}</div></div></Reveal></div></section>
    </main>
    <footer className="footer shell"><a href="#top" className="footer-brand">{profile.initials}<span>.</span></a><span>© 2026 · Демо-портфолио</span><a href="#top">Наверх ↑</a></footer>
  </>;
}

export default App;

