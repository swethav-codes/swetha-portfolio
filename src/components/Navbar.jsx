import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
const links = ['home','about','skills','experience','projects','education','resume','contact']
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const onScroll = () => {
      const atEnd = innerHeight + scrollY >= document.body.scrollHeight - 4
      const passed = links.filter(id => document.getElementById(id)?.getBoundingClientRect().top < 140)
      setActive(atEnd ? 'contact' : passed.at(-1) || 'home')
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#070b1a]/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="font-display text-xl font-bold text-white">Swetha</a>
        <button className="p-2 text-white lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <ul className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 max-h-[calc(100dvh-4rem)] flex-col overflow-y-auto bg-[#0a1024] p-4 lg:static lg:flex lg:flex-row lg:bg-transparent lg:p-0`}>
          {links.map(id => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} className={`block rounded-lg px-3 py-2 text-sm capitalize hover:text-white ${active === id ? 'bg-white/10 text-white' : ''}`}>{id}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
