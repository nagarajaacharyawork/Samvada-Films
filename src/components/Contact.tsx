import { site } from '../config'
import Reveal from './Reveal'

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-24">
      <Reveal className="glass relative overflow-hidden rounded-[2rem] p-8 md:p-14">
        <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[700px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(68,87,240,.4),transparent)]" />
        <div className="relative flex flex-col justify-between gap-12 md:flex-row md:items-center">
          <div className="relative mx-auto h-36 w-36 shrink-0 md:mx-0">
            <svg viewBox="0 0 120 120" className="absolute inset-0 animate-[spin_30s_linear_infinite] motion-reduce:animate-none" aria-hidden="true">
              <defs><path id="ring" d="M60,60 m-48,0 a48,48 0 1,1 96,0 a48,48 0 1,1 -96,0" /></defs>
              <text className="fill-white/50 text-[8.5px] uppercase"><textPath href="#ring" textLength="296" lengthAdjust="spacing">From vision to audience • From vision to audience •</textPath></text>
            </svg>
            <img src="/logo-mark.png" alt="" className="absolute left-1/2 top-1/2 h-14 -translate-x-1/2 -translate-y-1/2" />
          </div>
          <div className="text-center md:text-right">
            <p className="font-serif text-2xl italic text-mist">Let’s start</p>
            <h2 className="h2 mt-2 md:text-7xl">Tell us about <span className="em block">your film</span></h2>
            <p className="mx-auto mt-5 max-w-md text-mist md:ml-auto md:mr-0">Share the release date and what you need. We’ll reply with a plan and a timeline.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-end">
              <a className="btn" href={`mailto:${site.email}?subject=New%20project`}>Email us</a>
              <a className="btn-ghost" href={site.instagram} target="_blank" rel="noopener noreferrer">DM on Instagram</a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
