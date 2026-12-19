import { posters } from '../data'

const rows = [posters.slice(0, 7), posters.slice(6, 13), posters.slice(11, 18)]
const mask = '[mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]'

export default function PosterWall() {
  return (
    <section aria-label="Recent posters" className="space-y-4 overflow-hidden py-6">
      {rows.map((r, i) => (
        <div key={i} className={mask}>
          <div className={`flex w-max gap-4 ${i === 1 ? 'animate-right' : 'animate-left'}`}>
            {[...r, ...r].map((p, k) => (
              <img key={k} src={p.src} alt={`${p.title}: ${p.note}`} loading="lazy" className="h-56 w-44 rounded-2xl object-cover ring-1 ring-white/10 md:h-72 md:w-56" />
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
