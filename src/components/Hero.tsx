import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { posters, thumb } from '../data'

const cols = [0, 1, 2, 3, 4].map((c) => posters.filter((_, k) => k % 5 === c))

function Words({ text, start = 0, className = '' }: { text: string; start?: number; className?: string }) {
  return (
    <span className={className}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.14em] align-bottom">
          <motion.span className="inline-block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.2 + (start + i) * 0.09, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 40, damping: 20 })
  const sy = useSpring(my, { stiffness: 40, damping: 20 })
  const auto = useMotionValue(-1)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // Slow ambient sway + cursor tilt + scroll flattening, all combined.
  const rz = useTransform([auto, sx, scrollYProgress], ([a, m, p]: number[]) => -24 + a * 7 + m * 4 + p * 12)
  const rx = useTransform([sy, scrollYProgress], ([m, p]: number[]) => 58 - m * 5 - p * 22)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = animate(auto, 1, { duration: 16, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' })
    return () => c.stop()
  }, [auto])
  const [n, setN] = useState(10)
  useEffect(() => {
    const t = setInterval(() => setN((x) => (x === 0 ? 10 : x - 1)), 1300)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="top" ref={ref} onMouseMove={(e) => { mx.set((e.clientX / innerWidth) * 2 - 1); my.set((e.clientY / innerHeight) * 2 - 1) }} className="relative flex min-h-screen flex-col overflow-hidden">
      <div className="absolute inset-0 [perspective:1300px]" aria-hidden="true">
        <motion.div style={{ rotateX: rx, rotateZ: rz, x: '-50%', y: '-50%' }} className="absolute left-1/2 top-1/2 grid w-[1400px] grid-cols-5 gap-5">
          {cols.map((c, i) => (
            <div key={i} className={`flex flex-col gap-5 ${i % 2 ? 'animate-down' : 'animate-up'}`} style={{ animationDuration: `${55 + i * 9}s` }}>
              {[...c, ...c, ...c, ...c].map((p, k) => <img key={k} src={thumb(p)} alt="" className="aspect-[3/4] w-full rounded-xl object-cover" />)}
            </div>
          ))}
        </motion.div>
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(7,8,12,.9)_0%,rgba(7,8,12,.6)_45%,rgba(7,8,12,.92)_100%)]" />
      <div className="absolute inset-0 bg-brand/10 mix-blend-screen" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-24 pt-32 text-center">
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="pill glass">Samvada means conversation</motion.span>
        <h1 className="mt-6 max-w-5xl text-6xl font-medium leading-[1.0] tracking-tight md:text-8xl">
          <Words text="We take your film" />
          <span className="block"><Words text="from vision to audience" start={4} className="em" /></span>
        </h1>
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="mt-6 max-w-lg text-base text-white/70 md:text-lg">
          Your creative partner in cinema. Promotions, marketing, editing, design and digital branding under one roof.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25 }} className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#work" className="btn">See our work</a>
          <a href="#contact" className="btn-ghost bg-ink/40 backdrop-blur">Start a project</a>
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-end justify-between px-5 pb-8">
        <div className="glass flex items-center gap-4 rounded-2xl bg-ink/60 px-5 py-3 backdrop-blur-xl" aria-label="Countdown poster ticker">
          <div className="relative h-12 w-14 overflow-hidden text-center">
            <AnimatePresence mode="popLayout">
              <motion.span key={n} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.4 }} className="absolute inset-0 font-serif text-5xl italic leading-[48px] text-soft">{n}</motion.span>
            </AnimatePresence>
          </div>
          <div className="text-left text-sm">
            <p className="font-medium">{n > 0 ? 'days to go' : 'Release day'}</p>
            <p className="text-white/60">A new poster, every day</p>
          </div>
        </div>
      </div>
    </section>
  )
}
