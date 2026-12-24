import { useEffect, useRef, useState } from 'react'
export function Section({ id, title, children }) {
  const ref = useRef(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); o.disconnect() } })
    o.observe(ref.current)
    return () => o.disconnect()
  }, [])
  return (
    <section id={id} ref={ref} className={`reveal ${show ? 'show' : ''} mx-auto max-w-6xl px-5 py-16 md:py-24`}>
      <h2 className="mb-8 text-3xl md:text-4xl">{title}</h2>
      {children}
    </section>
  )
}
export const external = { target: '_blank', rel: 'noopener noreferrer' }
