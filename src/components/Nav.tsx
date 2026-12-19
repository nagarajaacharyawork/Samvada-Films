import { useState } from 'react'
import { nav } from '../data'
import { site } from '../config'

export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full py-2 pl-5 pr-2">
        <a href="#top" className="flex items-center gap-2.5 font-medium">
          <img src="/logo-mark.png" alt="" className="h-7 w-auto" />
          <span className="text-[15px]">{site.name}</span>
        </a>
        <nav className="hidden gap-1 md:flex" aria-label="Main">
          {nav.map(([l, h]) => (
            <a key={h} href={h} className="rounded-full px-4 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white">{l}</a>
          ))}
        </nav>
        <a href="#contact" className="btn hidden md:inline-flex">Start a project</a>
        <button className="btn-ghost md:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>Menu</button>
      </div>
      {open && (
        <div className="glass mx-auto mt-2 flex max-w-6xl flex-col rounded-3xl p-3 md:hidden">
          {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-white/80 hover:bg-white/10">{l}</a>)}
        </div>
      )}
    </header>
  )
}
