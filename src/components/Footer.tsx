import { nav } from '../data'
import { site } from '../config'

export default function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-5 pb-10">
      <div className="grid gap-4 md:grid-cols-[1.6fr_1fr]">
        <div className="glass flex min-h-[240px] flex-col justify-between rounded-3xl p-7">
          <div className="flex items-center gap-3">
            <img src="/logo-mark.png" alt="" className="h-9" />
            <span className="text-xl font-medium">{site.name}</span>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <p className="max-w-xs text-sm text-mist">Your creative partner in cinema. Promotions, marketing, editing, design and digital branding.</p>
            <div className="flex flex-wrap gap-2">{nav.map(([l, h]) => <a key={h} href={h} className="pill glass hover:border-white/50">{l}</a>)}</div>
          </div>
        </div>
        <div className="glass flex flex-col justify-between rounded-3xl p-7">
          <p className="text-lg font-medium">Follow our work</p>
          <div>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn-ghost">Instagram {site.handle}</a>
            <a href={`mailto:${site.email}`} className="mt-4 block text-sm text-mist hover:text-white">{site.email}</a>
          </div>
        </div>
      </div>
      <p className="mt-6 text-xs text-mist">© 2026 {site.name}. All rights reserved.</p>
    </footer>
  )
}
