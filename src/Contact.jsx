import { me } from './data'
export default function Contact() {
  const send = e => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    location.href = `mailto:${me.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(`${f.message}\n\nFrom: ${f.name} (${f.email})`)}`
  }
  return (
    <div className="grid gap-8 md:grid-cols-[1fr_1.4fr]">
      <div className="space-y-4 break-words">
        <p className="text-lg">Hiring or have a question? I’d like to hear from you.</p>
        <p><a className="text-blue-300 underline" href={`mailto:${me.email}`}>{me.email}</a></p>
        <p><a className="underline" href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn profile</a></p>
        <p><a className="underline" href={me.github} target="_blank" rel="noreferrer">GitHub profile</a></p>
        <p>{me.location}</p>
      </div>
      <form onSubmit={send} className="glass grid gap-4 p-6 sm:grid-cols-2">
        <label>Name<input className="field mt-1" name="name" required autoComplete="name"/></label>
        <label>Email<input className="field mt-1" name="email" type="email" required autoComplete="email"/></label>
        <label className="sm:col-span-2">Subject<input className="field mt-1" name="subject" required/></label>
        <label className="sm:col-span-2">Message<textarea className="field mt-1" name="message" rows="5" required/></label>
        <button className="btn primary justify-center sm:col-span-2">Open in email app</button>
      </form>
    </div>
  )
}
