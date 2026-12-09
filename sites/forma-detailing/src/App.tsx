import { useEffect, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import KineticCenterBuild from './KineticCenterBuild'

const base = '/portfolio-demo/sites/forma-detailing/'
const route = (path: string) => {
  const [pathname, search = ''] = path.split('?')
  const params = new URLSearchParams(search)
  if (pathname === '/booking') return `${base}booking/${search ? `?${search}` : ''}`
  if (pathname.startsWith('/services/')) {
    return `${base}services/${pathname.split('/')[2]}/${search ? `?${search}` : ''}`
  }
  return `${base}?${params.toString()}`
}

const services = [
  {
    slug: 'polirovka',
    number: '1',
    title: 'Полировка',
    description: 'Возвращаем лакокрасочному покрытию глубину цвета и чистоту отражений. Подбираем степень коррекции после осмотра кузова.',
    image: '/portfolio-demo/sites/forma-detailing/images/polish.jpg',
    alt: 'Мастер полирует поверхность автомобиля',
  },
  {
    slug: 'keramika',
    number: '2',
    title: 'Керамическое покрытие',
    description: 'Защитный слой подчёркивает цвет и помогает дольше сохранять ухоженный вид автомобиля.',
    image: '/portfolio-demo/sites/forma-detailing/images/ceramic.jpg',
    alt: 'Отражения света на глянцевом кузове чёрного автомобиля',
  },
  {
    slug: 'plenka',
    number: '3',
    title: 'Защитная плёнка',
    description: 'Защита уязвимых элементов кузова от повседневных следов эксплуатации. Зоны оклейки определяем вместе с владельцем.',
    image: '/portfolio-demo/sites/forma-detailing/images/film.jpg',
    alt: 'Крупный план колеса и крыла чёрного автомобиля',
  },
  {
    slug: 'himchistka',
    number: '4',
    title: 'Химчистка',
    description: 'Бережно очищаем салон с учётом материалов отделки — от сидений до труднодоступных деталей.',
    image: '/portfolio-demo/sites/forma-detailing/images/interior.jpg',
    alt: 'Крупный план кожаной отделки салона автомобиля',
  },
]

const gallery = [
  { image: '/portfolio-demo/sites/forma-detailing/images/gallery-one.jpg', alt: 'Световые линии отражаются на кузове чёрного автомобиля', label: 'Свет и геометрия кузова' },
  { image: '/portfolio-demo/sites/forma-detailing/images/gallery-two.jpg', alt: 'Чёрный автомобиль в помещении', label: 'Глубина тёмного покрытия' },
  { image: '/portfolio-demo/sites/forma-detailing/images/gallery-three.jpg', alt: 'Процесс полировки кузова автомобиля', label: 'Работа с поверхностью' },
]

const steps = [
  ['1', 'Осмотр автомобиля', 'Оцениваем состояние кузова и салона, обсуждаем задачи и ожидания.'],
  ['2', 'Подбор ухода', 'Предлагаем набор работ под состояние автомобиля и желаемый результат.'],
  ['3', 'Выполнение работ', 'Работаем последовательно, уделяя внимание поверхностям и деталям.'],
  ['4', 'Проверка результата', 'Осматриваем автомобиль при хорошем свете перед завершением работ.'],
]

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>
}

type LiveButtonProps = {
  text: string
  href?: string
  tone?: 'light' | 'accent' | 'dark'
  className?: string
  disabled?: boolean
  current?: boolean
  onClick?: () => void
}

function LiveButton({ text, href, tone = 'accent', className = '', disabled = false, current = false, onClick }: LiveButtonProps) {
  const classes = `live-button live-button--${tone} ${className}`.trim()
  const content = <><span className="live-button__text">{text}</span><span className="live-button__dot" aria-hidden="true" /></>

  if (href && !disabled) {
    return <a className={classes} href={href} onClick={onClick} aria-current={current ? 'location' : undefined}>{content}</a>
  }

  return <button className={classes} type="button" disabled={disabled} onClick={onClick}>{content}</button>
}

function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const close = () => setOpen(false)

  useEffect(() => {
    const ids = ['services', 'gallery', 'approach', 'contact']
    const update = () => {
      const current = ids.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * .42).at(-1) ?? ''
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus() }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="site-header">
      <a className="logo" href="#top" onClick={close} aria-label="FORMA DETAILING — наверх">
        <span className="logo-main">FORMA<span className="logo-dot">.</span></span>
        <span className="logo-sub">DETAILING</span>
      </a>
      <button className="menu-toggle" type="button" aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <nav id="main-nav" className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Основная навигация">
        <div className="nav-tabs">
          {([['services', 'Услуги'], ['gallery', 'Галерея'], ['approach', 'Подход']] as const).map(([id, label]) =>
            <a className={active === id ? 'nav-tab is-active' : 'nav-tab'} href={`#${id}`} onClick={close} aria-current={active === id ? 'location' : undefined} key={id}><span>{label}</span></a>
          )}
        </div>
        <LiveButton text="Обсудить уход" href={route("/booking")} tone="light" className="nav-action" onClick={close} />
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title" data-enter>
      <img className="hero-image" src={`${base}images/hero.jpg`} alt="Чёрный спортивный автомобиль в архитектурном пространстве" fetchPriority="high" />
      <div className="hero-shade" />
      <div className="hero-content wrap">
        <KineticCenterBuild />
        <div className="hero-bottom">
          <div className="hero-copy">
            <h1 id="hero-title"><span>Искусство</span><em>безупречного</em><span>кузова</span></h1>
            <p>Уход за автомобилем, в котором важны поверхность, свет и каждая линия.</p>
            <LiveButton text="Выбрать услугу" href="#services" />
          </div>
        </div>
      </div>
    </section>
  )
}

function SectionHeading({ title, note, id }: { title: string; note?: string; id?: string }) {
  return <div className="section-heading" data-motion-text><motion.h2 id={id} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={textReveal}>{title}</motion.h2>{note && <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={copyReveal}>{note}</motion.p>}</div>
}

const textReveal = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: .52, ease: [.23, 1, .32, 1] as const } } }
const copyReveal = { hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0, transition: { duration: .45, delay: .08, ease: [.23, 1, .32, 1] as const } } }

function Services() {
  return (
    <section id="services" className="services section-pad" aria-labelledby="services-title">
      <div className="wrap">
        <div className="section-heading"><h2 id="services-title">Уход, который<br />видно в деталях</h2><p>Четыре направления работы с автомобилем — от чистоты салона до защиты кузова.</p></div>
        <div className="service-list">
          {services.map((service) => <article className="service-row" data-motion-section key={service.number}>
            <div className="service-name"><span className="service-number">{service.number}</span><motion.h3 initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={textReveal}>{service.title}</motion.h3></div>
            <div className="service-photo"><img src={service.image} alt={service.alt} loading="lazy" /></div>
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={copyReveal}>{service.description}</motion.p>
            <a href={route(`/services/${service.slug}`)} aria-label={`Подробнее об услуге: ${service.title}`} className="service-link"><Arrow diagonal /></a>
          </article>)}
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section id="gallery" className="gallery section-pad" aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="gallery-head"><SectionHeading id="gallery-title" title="Форма в каждом ракурсе" note="Фотографии иллюстрируют возможности ухода и не являются работами студии." /></div>
        <div className="gallery-grid">
          {gallery.map((item, index) => <figure className={`gallery-item gallery-item-${index + 1}`} data-motion-section key={item.image}>
            <div className="gallery-frame"><img src={item.image} alt={item.alt} loading="lazy" /></div>
            <figcaption><motion.span initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }} variants={textReveal}>{item.label}</motion.span><span>Иллюстрация {index + 1}</span></figcaption>
          </figure>)}
        </div>
      </div>
    </section>
  )
}

function Approach() {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-100px' })
  const reduceMotion = useReducedMotion()

  return (
    <section id="approach" className="approach section-pad" aria-labelledby="approach-title">
      <div className="wrap approach-layout">
        <div className="approach-intro" data-motion-section><motion.h2 ref={titleRef} id="approach-title" initial={reduceMotion ? false : 'hidden'} animate={titleInView || reduceMotion ? 'visible' : 'hidden'} variants={{ visible: { transition: { staggerChildren: 0.12 } }, hidden: {} }}><motion.span className="approach-title-line" variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.58, ease: [0.23, 1, 0.32, 1] } } }}>Внимание —</motion.span><motion.em className="approach-title-line" variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.58, ease: [0.23, 1, 0.32, 1] } } }}>метод работы.</motion.em></motion.h2><motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={copyReveal}>Хороший результат начинается с понимания состояния автомобиля. Поэтому каждый этап имеет значение.</motion.p></div>
        <div className="steps">{steps.map(([number, title, description]) => <div className="step" data-motion-section key={number}><span>{number}</span><div><motion.h3 initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }} variants={textReveal}>{title}</motion.h3><motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }} variants={copyReveal}>{description}</motion.p></div></div>)}</div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="contact section-pad" aria-labelledby="contact-title">
      <div className="wrap contact-layout" data-motion-section>
        <div><motion.h2 id="contact-title" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={textReveal}>Обсудим,<br /><em>что ему нужно.</em></motion.h2></div>
        <div className="contact-action"><motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={copyReveal}>Для каждого автомобиля подбираем уход с учётом состояния кузова, салона и желаемого результата.</motion.p><LiveButton text="Выбрать уход" href={route("/booking")} /></div>
      </div>
    </section>
  )
}

function Footer() {
  return <footer className="site-footer"><div className="wrap footer-inner"><a className="footer-logo" href="#top">FORMA<span>.</span> <small>DETAILING</small></a><p>Концепт для портфолио</p><a href="#top">Наверх ↑</a></div><div className="wrap photo-credit">Фотографии: Pexels — Dante Juhasz, Khunkorn Laowisit, Ishan Kulshrestha, Shots by Sandhu, HALO, Mert Çelik, Image Hunter, Melih Can.</div></footer>
}

function InnerHeader() {
  return <header className="inner-header" id="top"><a className="inner-brand" href={base} aria-label="FORMA DETAILING — главная">FORMA<span>.</span><small> DETAILING</small></a><a className="inner-back" href={base}>← На главную</a></header>
}

function ServicePage({ service }: { service: typeof services[number] }) {
  useEffect(() => { document.title = `${service.title} — FORMA DETAILING` }, [service.title])
  return <><InnerHeader /><main className="inner-page"><section className="detail-hero" aria-labelledby="detail-title"><div className="detail-copy"><a className="text-link" href={`${base}#services`}>← Все услуги</a><h1 id="detail-title">{service.title}</h1><p>{service.description}</p><a className="detail-cta" href={route(`/booking?service=${service.slug}`)}>Обсудить эту услугу <span aria-hidden="true">↗</span></a></div><img src={service.image} alt={service.alt} /></section><section className="detail-next"><div><h2>Уход начинается с осмотра.</h2><p>Состояние автомобиля определяет объём работ. Обсудим задачу, подберём подход и уточним детали до записи.</p></div><a href={route("/booking")}>Перейти к выбору ухода <span aria-hidden="true">↗</span></a></section></main><Footer /></>
}

function BookingPage() {
  useEffect(() => { document.title = 'Предварительная запись — FORMA DETAILING' }, [])
  const initial = new URLSearchParams(window.location.search).get('service') ?? ''
  const [selected, setSelected] = useState(services.some((service) => service.slug === initial) ? initial : '')
  const [values, setValues] = useState({ name: '', car: '', contact: '' })
  const [touched, setTouched] = useState<string[]>([])
  const [checked, setChecked] = useState(false)
  const errors = {
    service: selected ? '' : 'Выберите услугу.',
    name: values.name.trim().length >= 2 ? '' : 'Укажите имя — минимум 2 символа.',
    car: values.car.trim().length >= 2 ? '' : 'Укажите марку и модель автомобиля.',
    contact: !values.contact.trim() ? 'Укажите телефон или электронную почту.' : /^(?:\+?[\d\s()\-]{10,20}|[^\s@]+@[^\s@]+\.[^\s@]+)$/.test(values.contact.trim()) ? '' : 'Введите телефон с кодом страны или электронную почту.',
  }
  const showError = (field: keyof typeof errors) => (checked || touched.includes(field)) && errors[field]
  const markTouched = (field: string) => setTouched((current) => current.includes(field) ? current : [...current, field])
  const checkFields = () => {
    setChecked(true)
    const firstInvalid = (Object.keys(errors) as (keyof typeof errors)[]).find((field) => errors[field])
    if (firstInvalid) document.getElementById(`booking-${firstInvalid}`)?.focus()
  }

  return <><InnerHeader /><main className="booking-page"><div className="booking-layout"><div><h1>Обсудим<br /><em>ваш автомобиль.</em></h1><p>Выберите направление ухода и проверьте данные для будущей записи. Это прототип: заявку пока отправить нельзя.</p></div><form className="booking-panel" noValidate onSubmit={(event) => { event.preventDefault(); checkFields() }}><fieldset className={showError('service') ? 'has-error' : ''} aria-describedby={showError('service') ? 'booking-service-error' : undefined}><legend>Какая услуга интересует? <span className="required-mark">*</span></legend><div className="booking-options">{services.map((service, index) => <label className={selected === service.slug ? 'booking-option is-selected' : 'booking-option'} key={service.slug}><input id={index === 0 ? 'booking-service' : undefined} type="radio" name="service" value={service.slug} checked={selected === service.slug} onChange={() => { setSelected(service.slug); markTouched('service') }} onBlur={() => markTouched('service')} aria-invalid={Boolean(showError('service'))} /><span>{service.title}</span><span aria-hidden="true">↗</span></label>)}</div>{showError('service') && <p className="field-error" id="booking-service-error">{errors.service}</p>}</fieldset><p className="booking-selection" aria-live="polite">{selected ? `Выбрано: ${services.find((service) => service.slug === selected)?.title}` : 'Выберите одно направление ухода.'}</p><div className="booking-fields"><label htmlFor="booking-name">Имя <span className="required-mark">*</span><input id="booking-name" name="name" type="text" autoComplete="name" maxLength={80} value={values.name} onChange={(event) => setValues({ ...values, name: event.target.value })} onBlur={() => markTouched('name')} aria-invalid={Boolean(showError('name'))} aria-describedby={showError('name') ? 'booking-name-error' : undefined} placeholder="Как к вам обращаться" />{showError('name') && <span className="field-error" id="booking-name-error">{errors.name}</span>}</label><label htmlFor="booking-car">Автомобиль <span className="required-mark">*</span><input id="booking-car" name="car" type="text" maxLength={100} value={values.car} onChange={(event) => setValues({ ...values, car: event.target.value })} onBlur={() => markTouched('car')} aria-invalid={Boolean(showError('car'))} aria-describedby={showError('car') ? 'booking-car-error' : undefined} placeholder="Марка и модель" />{showError('car') && <span className="field-error" id="booking-car-error">{errors.car}</span>}</label><label htmlFor="booking-contact">Контакт для связи <span className="required-mark">*</span><input id="booking-contact" name="contact" type="text" maxLength={100} value={values.contact} onChange={(event) => setValues({ ...values, contact: event.target.value })} onBlur={() => markTouched('contact')} aria-invalid={Boolean(showError('contact'))} aria-describedby={showError('contact') ? 'booking-contact-error' : 'booking-contact-hint'} placeholder="Телефон или электронная почта" /><span className="field-hint" id="booking-contact-hint">Можно указать телефон с кодом страны или электронную почту.</span>{showError('contact') && <span className="field-error" id="booking-contact-error">{errors.contact}</span>}</label></div><div className="booking-actions"><button className="booking-check" type="submit">Проверить данные</button><button className="booking-submit" type="button" disabled aria-describedby="booking-note">Отправка пока недоступна</button></div><p className="booking-note" id="booking-note">Данные не сохраняются и не отправляются. Проверка работает только на этой странице.</p>{checked && <p className={Object.values(errors).some(Boolean) ? 'booking-status is-error' : 'booking-status'} role="status">{Object.values(errors).some(Boolean) ? 'Проверьте выделенные поля.' : 'Поля заполнены. Отправка появится позже; данные никуда не переданы.'}</p>}</form></div></main><Footer /></>
}

function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const targets = document.querySelectorAll<HTMLElement>('[data-motion-section]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-in-view')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' })
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  const params = new URLSearchParams(window.location.search)
  const path = window.location.pathname.replace(base, '/').replace(/\/$/, '') || '/'
  if (path === '/booking' || params.get('page') === 'booking') return <BookingPage />
  if (path.startsWith('/services/') || params.get('page') === 'service') {
    const slug = path.startsWith('/services/') ? path.split('/')[2] : params.get('service')
    const service = services.find((item) => item.slug === slug)
    if (service) return <ServicePage service={service} />
  }
  return <><a className="skip-link" href="#services">Перейти к услугам</a><Header /><main><Hero /><Services /><Gallery /><Approach /><Contact /></main><Footer /></>
}

export default App

