import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { posters, services } from '../data'
import Reveal from './Reveal'

export default function Services() {
  const [a, setA] = useState(0)
  const s = services[a]
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-28">
      <Reveal className="mb-12">
        <h2 className="h2">What we <span className="em">make</span></h2>
      </Reveal>
      <div className="grid gap-10 lg:grid-cols-2">
        <ul>
          {services.map((x, i) => (
            <li key={x.t}>
              <button onMouseEnter={() => setA(i)} onFocus={() => setA(i)} onClick={() => setA(i)} aria-pressed={a === i} className="flex w-full items-baseline gap-4 border-b border-white/10 py-5 text-left">
                <span className="font-serif text-xl italic text-soft">0{i + 1}</span>
                <span className={`text-3xl font-medium tracking-tight transition-all duration-300 md:text-5xl ${a === i ? 'translate-x-2 text-white' : 'text-white/30'}`}>{x.t}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="glass relative overflow-hidden rounded-3xl p-6 lg:sticky lg:top-28 lg:self-start">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-96 -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(68,87,240,.4),transparent)]" />
          <AnimatePresence mode="wait">
            <motion.div key={a} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="relative">
              <div className="relative mx-auto h-64 w-full">
                {s.imgs.map((n, k) => (
                  <motion.img key={n} src={posters[n].src} alt={`${posters[n].title}: ${posters[n].note}`} initial={{ x: 0, rotate: 0 }} animate={{ x: (k - 1) * 100, rotate: (k - 1) * 7 }} transition={{ type: 'spring', stiffness: 120, damping: 16, delay: k * 0.05 }} style={{ zIndex: k === 1 ? 2 : 1 }} className="absolute left-1/2 top-0 -ml-[84px] h-64 w-[168px] rounded-2xl object-cover shadow-2xl ring-1 ring-white/20" />
                ))}
              </div>
              <p className="mt-8 text-white/70">{s.d}</p>
              <div className="mt-5 flex flex-wrap gap-2">{s.items.map((t) => <span key={t} className="pill">{t}</span>)}</div>
              <a href="#contact" className="btn mt-7">Get a quote</a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
