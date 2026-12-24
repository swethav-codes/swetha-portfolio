import { Download, FolderGit2, Github, Linkedin } from 'lucide-react'
import { profile } from '../data'
import { external } from './ui'
export default function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-[1.2fr_1fr] md:py-24">
      <div>
        <h1 className="text-4xl leading-tight sm:text-5xl lg:text-6xl">Hi, I'm Swetha.<span className="mt-2 block bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">MERN Stack Developer.</span></h1>
        <p className="mt-6 text-lg text-white">A passionate Computer Science student and aspiring Full Stack Developer.</p>
        <p className="mt-3 max-w-xl leading-relaxed">I build web applications with MongoDB, Express.js, React and Node.js, from responsive interfaces to secure REST APIs.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn primary" href={profile.resume} download><Download size={18} />Download resume</a>
          <a className="btn" href="#projects"><FolderGit2 size={18} />View projects</a>
          <a className="btn" href={profile.github} {...external} aria-label="GitHub"><Github size={20} /></a>
          <a className="btn" href={profile.linkedin} {...external} aria-label="LinkedIn"><Linkedin size={20} /></a>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-sm">
        <div className="absolute -inset-4 rounded-t-full rounded-b-3xl bg-gradient-to-br from-blue-600 to-violet-600 opacity-35 blur-2xl" />
        <div className="relative rounded-t-full rounded-b-3xl bg-gradient-to-b from-blue-500 to-violet-500 p-[3px]">
          <img src={profile.photo} alt="Portrait of Swetha" width="504" height="550" fetchPriority="high" className="aspect-[4/5] w-full rounded-t-full rounded-b-3xl object-cover object-top" />
        </div>
      </div>
    </section>
  )
}
