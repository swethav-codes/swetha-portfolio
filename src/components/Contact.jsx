import { useState } from 'react'
import { Github, Linkedin, Mail, MapPin, Send } from 'lucide-react'
import { profile } from '../data'
import { Section, external } from './ui'
export default function Contact() {
  const [sent, setSent] = useState(false)
  const submit = e => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    const body = `${f.message}\n\nFrom: ${f.name} (${f.email})`
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  const items = [
    [Mail, profile.email, `mailto:${profile.email}`],
    [Github, 'github.com/swethav-codes', profile.github],
    [Linkedin, 'linkedin.com/in/swethavdeveloper', profile.linkedin],
    [MapPin, profile.location],
  ]
  const field = 'w-full rounded-xl border border-white/15 bg-[#0c1330] p-3 text-base text-white'
  return (
    <Section id="contact" title="Contact me">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="mb-6 max-w-md">I'm looking for entry-level developer roles. Send me a message or reach me directly.</p>
          {items.map(([Icon, text, href]) => (
            <div key={text} className="mb-4 flex items-center gap-3 [overflow-wrap:anywhere]">
              <Icon className="shrink-0 text-violet-400" />
              {href ? <a className="min-w-0 hover:text-white" href={href} {...(href.startsWith('http') ? external : {})}>{text}</a> : text}
            </div>
          ))}
        </div>
        <form onSubmit={submit} className="glass grid gap-4 p-5 sm:p-7">
          {['name','email','subject'].map(n => (
            <label key={n} className="capitalize">{n}<input required name={n} type={n === 'email' ? 'email' : 'text'} className={`${field} mt-1`} /></label>
          ))}
          <label>Message<textarea required name="message" rows="4" className={`${field} mt-1`} /></label>
          <button className="btn primary justify-center"><Send size={18} />Open email draft</button>
          <p role="status" className="text-sm">{sent ? `Press send in your email app. If nothing opened, write to ${profile.email}.` : ''}</p>
        </form>
      </div>
    </Section>
  )
}
