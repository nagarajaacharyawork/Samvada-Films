import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { posters, thumb } from '../data'
import Reveal from './Reveal'

const stages = [
  { when: 'Day −30', t: 'First look', d: 'Teaser posters and the first look set the tone of the film before anyone has seen a frame.', tags: ['Teaser poster', 'First look reveal'], img: 8 },
  { when: 'Day −21', t: 'Title reveal', d: 'Title poster and key art lock the visual identity that every later creative will follow.', tags: ['Title poster', 'Key art'], img: 5 },
  { when: 'Day −14', t: 'Trailer', d: 'Trailer cut, teaser reels and short cutdowns made for each social platform.', tags: ['Trailer cut', 'Reels'], img: 17 },
  { when: 'Day −10 to −1', t: 'Countdown', d: 'A new poster every day with one consistent look, so the audience checks in daily.', tags: ['Daily posters', 'Story creatives'], img: 12 },
  { when: 'Day 0', t: 'Release day', d: 'Release creatives, booking pushes and celebration posts go live together.', tags: ['Release poster', 'Booking push'], img: 4 },
  { when: 'After release', t: 'Milestones', d: 'Box office numbers and celebrations turned into shareable posters while the buzz is high.', tags: ['Box office posters', 'Celebrations'], img: 0 },
]

function Step({ s, i }: { s: (typeof stages)[number]; i: number }) {
  const left = i % 2 === 0
  const p = posters[s.img]
  return (
    <div className="relative grid gap-6 pb-24 pl-14 md:grid-cols-2 md:gap-24 md:pl-0">
      <motion.span
        initial={{ scale: 0.7, backgroundColor: '#07080c', color: '#ffffff' }}
        whileInView={{ scale: 1.15, backgroundColor: '#9fabff', color: '#07080c' }}
        viewport={{ margin: '-45% 0px -45% 0px' }}
        transition={{ type: 'spring', stiffness: 220, damping: 16 }}
        className="absolute left-5 top-6 z-10 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full border border-white/30 text-sm font-semibold md:left-1/2"
      >
        {i + 1}
      </motion.span>

      <motion.div
        initial={{ opacity: 0, x: left ? -70 : 70, rotate: left ? -7 : 7 }}
        whileInView={{ opacity: 1, x: 0, rotate: left ? -3 : 3 }}
        viewport={{ once: true, margin: '-15%' }}
        transition={{ type: 'spring', stiffness: 70, damping: 16 }}
        whileHover={{ rotate: 0, scale: 1.04 }}
        className={`order-1 w-[210px] md:w-[260px] ${left ? 'md:order-1 md:justify-self-end' : 'md:order-2 md:justify-self-start'}`}
      >
        <img src={thumb(p)} alt={`${p.title}: ${p.note}`} loading="lazy" className="aspect-[3/4] w-full rounded-2xl object-cover shadow-2xl ring-1 ring-white/20" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-15%' }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className={`order-2 self-center ${left ? 'md:order-2 md:text-left' : 'md:order-1 md:text-right'}`}
      >
        <p className="font-serif text-3xl italic text-soft">{s.when}</p>
        <h3 className="mt-1 text-3xl font-medium tracking-tight md:text-4xl">{s.t}</h3>
        <p className={`mt-3 max-w-sm text-mist ${left ? '' : 'md:ml-auto'}`}>{s.d}</p>
        <div className={`mt-5 flex flex-wrap gap-2 ${left ? '' : 'md:justify-end'}`}>{s.tags.map((t) => <span key={t} className="pill">{t}</span>)}</div>
      </motion.div>
    </div>
  )
}

export default function Why() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 55%'] })
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26 })
  const h = useTransform(p, (v) => `${v * 100}%`)

  return (
    <section id="why" className="mx-auto max-w-6xl px-5 py-28">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="h2">Why <span className="em">choose</span> us</h2>
        <p className="mt-4 text-mist">A release is a story with a schedule. We plan every chapter before the first post goes live, then follow the road to release day with you.</p>
      </Reveal>

      <div ref={ref} className="relative mt-20">
        <div className="absolute left-5 top-0 h-full w-px bg-white/10 md:left-1/2" />
        <motion.div style={{ height: h }} className="absolute left-5 top-0 w-px bg-gradient-to-b from-brand to-soft md:left-1/2" />
        <motion.span style={{ top: h }} className="absolute left-5 z-20 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_24px_8px_rgba(159,171,255,.8)] md:left-1/2" />
        {stages.map((s, i) => <Step key={s.t} s={s} i={i} />)}
      </div>

      <Reveal className="text-center">
        <p className="font-serif text-3xl italic text-soft">Your film is next</p>
        <a href="#contact" className="btn mt-5">Plan your release</a>
      </Reveal>
    </section>
  )
}
