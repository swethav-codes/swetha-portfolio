import { useEffect, useState } from 'react'
import { ArrowUp, Download, Github, Linkedin, Mail, MapPin, Menu, X, Monitor, Server, Database, Wrench, ShoppingBag } from 'lucide-react'
import { me, project, skills, internship, certificates, education } from './data'
import Contact from './Contact'

const links = ['About','Skills','Experience','Projects','Education','Resume','Contact']
const icons = { Frontend: Monitor, Backend: Server, Databases: Database, Tools: Wrench }
const ext = { target: '_blank', rel: 'noreferrer' }

const Section = ({ id, title, children }) => (
  <section id={id} className="wrap py-16 md:py-24 reveal">
    <h2 className="mb-8 text-3xl md:text-4xl">{title}</h2>{children}
  </section>
)
const Resume = () => me.resume
  ? <a className="btn primary" href={me.resume} download><Download size={18}/>Download résumé</a>
  : <a className="btn primary" href={`mailto:${me.email}?subject=Resume request`}><Mail size={18}/>Request résumé</a>
const Socials = () => (
  <div className="flex gap-3">
    <a className="btn ghost !p-3" href={me.github} aria-label="GitHub" {...ext}><Github size={20}/></a>
    <a className="btn ghost !p-3" href={me.linkedin} aria-label="LinkedIn" {...ext}><Linkedin size={20}/></a>
  </div>
)

export default function App() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [top, setTop] = useState(false)
  useEffect(() => {
    const show = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.05 })
    document.querySelectorAll('.reveal').forEach(el => show.observe(el))
    const onScroll = () => {
      setTop(scrollY > 600)
      let current = ''
      links.forEach(l => { const el = document.getElementById(l.toLowerCase()); if (el && el.getBoundingClientRect().top < 140) current = l })
      if (innerHeight + scrollY >= document.body.scrollHeight - 2) current = 'Contact'
      setActive(current)
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => { show.disconnect(); removeEventListener('scroll', onScroll) }
  }, [])

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#070b1a]/85 backdrop-blur">
        <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
          <a href="#home" className="font-display text-xl font-bold text-white">{me.name}</a>
          <button className="lg:hidden p-2 text-white" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
          <ul className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col gap-1 bg-[#070b1a] p-5 lg:static lg:flex lg:flex-row lg:gap-6 lg:bg-transparent lg:p-0`}>
            {links.map(l => <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className={`block py-2 text-sm font-bold transition hover:text-white ${active === l ? 'text-blue-300' : ''}`}>{l}</a></li>)}
          </ul>
        </nav>
      </header>
      <main>
        <section id="home" className="wrap grid items-center gap-12 py-12 md:grid-cols-[1.3fr_1fr] md:py-20">
          <div>
            <h1 className="text-4xl leading-tight sm:text-5xl lg:text-6xl">Hi, I’m {me.name}.</h1>
            <p className="mt-3 font-display text-2xl text-blue-300">{me.role}</p>
            <p className="mt-5 max-w-xl text-lg">A passionate Computer Science student and aspiring Full Stack Developer. I build web applications with React, Node.js, Express and MongoDB.</p>
            <p className="mt-4 flex items-center gap-2 text-sm"><MapPin size={16}/>{me.location}</p>
            <div className="mt-8 flex flex-wrap gap-3"><Resume/><a className="btn ghost" href="#projects">View projects</a></div>
            <div className="mt-6"><Socials/></div>
          </div>
          <div className="mx-auto w-full max-w-sm rounded-t-full rounded-b-3xl bg-linear-to-b from-blue-500 to-violet-600 p-1.5 shadow-2xl shadow-violet-900/50">
            <img src="/swetha.jpg" alt="Swetha in a light blue blazer" className="aspect-[4/5] w-full rounded-t-full rounded-b-[1.2rem] object-cover object-top" fetchPriority="high"/>
          </div>
        </section>

        <Section id="about" title="About me">
          <div className="grid gap-6 md:grid-cols-2">
            <p className="text-lg">I’m a B.Sc. Computer Science student interested in full stack development. I enjoy working on both sides of an application, from responsive React interfaces to APIs and databases, and solving the problems that connect them.</p>
            <div className="glass p-6"><h3 className="mb-2 text-xl">Career objective</h3><p>To begin my career as a MERN Stack Developer in a team where I can contribute to real products, strengthen my problem-solving and grow as a full stack engineer.</p></div>
          </div>
        </Section>

        <Section id="skills" title="Technical skills">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map(({ group, items }) => { const Icon = icons[group]; return (
              <div key={group} className="glass p-6 transition hover:-translate-y-1 hover:border-violet-400/50">
                <Icon className="text-violet-300"/><h3 className="my-4 text-lg">{group}</h3>
                <div className="flex flex-wrap gap-2">{items.map(s => <span key={s} className="chip">{s}</span>)}</div>
              </div>) })}
          </div>
        </Section>

        <Section id="experience" title="Internship and certifications">
          <div className="border-l-2 border-violet-500 pl-6">
            <h3 className="text-xl">{internship.title}</h3>
            {[internship.company, internship.dates, internship.text].filter(Boolean).map(t => <p key={t} className="mt-2">{t}</p>)}
          </div>
          {certificates.length > 0 && <div className="mt-8 grid gap-4 sm:grid-cols-3">{certificates.map(c => (
            <a key={c.title} href={c.image} className="glass overflow-hidden" {...ext}><img src={c.image} alt={c.title} loading="lazy"/><div className="p-4"><h3>{c.title}</h3><p>{c.text}</p></div></a>))}</div>}
        </Section>

        <Section id="projects" title="Featured project">
          <article className="glass grid overflow-hidden lg:grid-cols-2">
            {project.image
              ? <img src={project.image} alt={`${project.title} preview`} className="h-full w-full object-cover" loading="lazy"/>
              : <div className="grid min-h-64 place-items-center bg-linear-to-br from-blue-900 to-violet-900 text-center"><div><ShoppingBag size={56} className="mx-auto text-white"/><p className="mt-3 font-display text-2xl text-white">{project.title}</p></div></div>}
            <div className="p-6 md:p-9">
              <h3 className="text-2xl">{project.title}</h3><p className="text-blue-300">{project.subtitle}</p>
              <p className="mt-4">{project.text}</p>
              <ul className="mt-4 list-disc pl-5">{project.features.map(f => <li key={f}>{f}</li>)}</ul>
              <div className="mt-5 flex flex-wrap gap-2">{project.tech.map(t => <span key={t} className="chip">{t}</span>)}</div>
              <div className="mt-7 flex flex-wrap gap-3">
                <a className="btn ghost" href={project.repo || me.github} {...ext}><Github size={18}/>{project.repo ? 'GitHub repository' : 'GitHub profile'}</a>
                {project.demo && <a className="btn primary" href={project.demo} {...ext}>Live demo</a>}
              </div>
            </div>
          </article>
        </Section>

        <Section id="education" title="Education">
          <div className="border-l-2 border-blue-500 pl-6"><h3 className="text-xl">{education.degree}</h3><p className="mt-2">{education.college}</p><p className="text-blue-300">{education.year}</p></div>
        </Section>

        <Section id="resume" title="Résumé">
          <div className="glass flex flex-wrap items-center justify-between gap-5 p-7"><p className="max-w-lg">{me.resume ? 'My skills, project and education in one PDF.' : 'Send me an email and I’ll share my latest résumé.'}</p><Resume/></div>
        </Section>

        <Section id="contact" title="Contact me"><Contact/></Section>
      </main>
      <footer className="border-t border-white/10 py-8"><div className="wrap flex flex-wrap items-center justify-between gap-4"><p>© {new Date().getFullYear()} {me.name}</p><Socials/></div></footer>
      {top && <a href="#home" aria-label="Back to top" className="btn primary fixed bottom-5 right-5 z-20 !p-3"><ArrowUp size={20}/></a>}
    </>
  )
}
