import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { posters, thumb, type Poster } from '../data'

const filters = ['All', 'Ramayana', 'Toxic', 'Kannada films', 'Celebrations']
const STEP = 18 // degrees between posters on the curved wall

type CardProps = { p: Poster; i: number; rot: MotionValue<number>; w: number; h: number; R: number; onOpen: (p: Poster) => void }

function Card({ p, i, rot, w, h, R, onOpen }: CardProps) {
  const dist = (r: number) => Math.abs(r - i * STEP)
  const opacity = useTransform(rot, (r) => Math.max(0, Math.min(1, 1 - (dist(r) - 55) / 25)))
  const filter = useTransform(rot, (r) => `brightness(${1 - Math.min(dist(r), 72) / 130})`)
  const pointerEvents = useTransform(opacity, (o) => (o < 0.1 ? 'none' : 'auto'))
  return (
    <div className="absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d]" style={{ transform: `rotateY(${-i * STEP}deg)` }}>
      <div className="absolute [transform-style:preserve-3d]" style={{ width: w, height: h, marginLeft: -w / 2, marginTop: -h / 2, transform: `translateZ(${-R}px)` }}>
        <motion.button onClick={() => onOpen(p)} aria-label={`${p.title}: ${p.note}`} style={{ opacity, filter, pointerEvents }} className="block h-full w-full overflow-hidden rounded-2xl ring-1 ring-white/20 [-webkit-box-reflect:below_8px_linear-gradient(transparent_65%,rgba(255,255,255,.16))]">
          <img src={thumb(p)} alt="" className="h-full w-full object-cover" />
        </motion.button>
      </div>
    </div>
  )
}

function Wall({ list, progress, onOpen }: { list: Poster[]; progress: MotionValue<number>; onOpen: (p: Poster) => void }) {
  const N = list.length
  const clamp = (p: number) => Math.min(N - 1, Math.max(0, Math.round(p * (N - 1))))
  const [vw, setVw] = useState(1200)
  const [a, setA] = useState(() => clamp(progress.get()))
  useEffect(() => {
    const f = () => setVw(innerWidth)
    f()
    addEventListener('resize', f)
    return () => removeEventListener('resize', f)
  }, [])
  useMotionValueEvent(progress, 'change', (p) => setA(clamp(p)))

  const mobile = vw < 640
  const w = mobile ? 300 : vw < 1024 ? 250 : 340
  const h = (w * 4) / 3
  const R = w * 3.6
  const raw = useTransform(progress, [0, 1], [0, (N - 1) * STEP])
  const rot = useSpring(raw, { stiffness: 70, damping: 20 })

  return (
    <div className={`flex min-h-0 flex-1 flex-col ${mobile ? 'justify-center gap-2' : ''}`}>
      <div className={`relative ${mobile ? '' : 'min-h-[300px] flex-1'}`} style={{ perspective: w * (mobile ? 9 : 5), height: mobile ? Math.round(h * 0.8) + 30 : undefined }}>
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-40 w-[80%] -translate-x-1/2 rounded-full bg-brand/25 blur-3xl" />
        <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ rotateY: rot, z: mobile ? -w * 0.4 : -w }}>
          {list.map((p, i) => <Card key={p.src} p={p} i={i} rot={rot} w={w} h={h} R={R} onOpen={onOpen} />)}
        </motion.div>
      </div>
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-8 text-center">
        <AnimatePresence mode="wait">
          <motion.div key={list[a]?.src} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
            <p className="text-xl font-medium">{list[a]?.title}</p>
            <p className="font-serif text-lg italic text-soft">{list[a]?.note}</p>
          </motion.div>
        </AnimatePresence>
        <div className="mx-auto mt-4 flex max-w-md items-center gap-4 text-xs text-white/60">
          <span className="tabular-nums">{String(a + 1).padStart(2, '0')}</span>
          <div className="h-px flex-1 bg-white/15"><motion.div style={{ scaleX: progress }} className="h-full origin-left bg-soft" /></div>
          <span className="tabular-nums">{String(N).padStart(2, '0')}</span>
        </div>
        <p className="mt-3 text-xs text-white/40">Scroll to turn the wall. Tap a poster to open it.</p>
      </div>
    </div>
  )
}

export default function Work() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [f, setF] = useState('All')
  const [sel, setSel] = useState<Poster | null>(null)
  const list = posters.filter((p) => f === 'All' || p.tag === f)

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setSel(null)
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [])

  return (
    <section id="work" ref={ref} className="relative h-[380vh]">
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden pt-24">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-4 px-5">
          <h2 className="h2">Selected <span className="em">work</span></h2>
          <div className="flex flex-wrap gap-2">
            {filters.map((x) => (
              <button key={x} onClick={() => setF(x)} aria-pressed={f === x} className={`rounded-full border px-4 py-2 text-sm transition ${f === x ? 'border-white bg-white text-ink' : 'border-white/15 text-white/70 hover:border-white/50'}`}>{x}</button>
            ))}
          </div>
        </div>
        <Wall key={f} list={list} progress={scrollYProgress} onOpen={setSel} />
      </div>

      <AnimatePresence>
        {sel && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(null)} role="dialog" aria-modal="true" className="fixed inset-0 z-[60] flex items-center justify-center gap-10 bg-black/90 p-6 backdrop-blur">
            <motion.img initial={{ scale: 0.92 }} animate={{ scale: 1 }} src={sel.src} alt={sel.title} className="max-h-[85vh] max-w-[80vw] rounded-2xl md:max-w-md" />
            <div className="hidden md:block">
              <p className="pill inline-block">{sel.tag}</p>
              <h3 className="mt-3 text-4xl font-medium">{sel.title}</h3>
              <p className="mt-2 text-mist">{sel.note}</p>
            </div>
            <button className="btn-ghost absolute right-5 top-5" onClick={() => setSel(null)}>Close</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
