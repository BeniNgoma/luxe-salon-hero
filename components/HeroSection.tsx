'use client'

import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles, Star, Award, ArrowRight,
  Menu, X, CalendarCheck, Quote, Users,
} from 'lucide-react'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

// ─── Hero image ───────────────────────────────────────────────────────────────
// Replace with your own high-quality portrait (900 × 1300 px minimum)
const HERO_IMAGE =
  'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=1260&h=1680&fit=crop'

// ─── Data ─────────────────────────────────────────────────────────────────────
const NAV_ITEMS = ['Home', 'About', 'Services', 'Gallery', 'Pricing', 'Contact'] as const

const STATS = [
  { value: '500+', label: 'Happy Clients',    icon: Users  },
  { value: '10',   label: 'Years Experience', icon: Award  },
  { value: '4.9',  label: 'Client Reviews',   icon: Star   },
] as const

// ─── Animation config ─────────────────────────────────────────────────────────
const EASE = [0.22, 1, 0.36, 1] as const

const stagger = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.10, delayChildren: 0.28 } },
}

const rise = {
  hidden:  { opacity: 0, y: 32, filter: 'blur(4px)' },
  visible: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.82, ease: EASE },
  },
}

const slideRight = {
  hidden:  { opacity: 0, x: 72, scale: 0.96 },
  visible: {
    opacity: 1, x: 0, scale: 1,
    transition: { duration: 1.1, ease: EASE },
  },
}

const popIn = (delay: number) => ({
  initial:  { opacity: 0, y: 20, scale: 0.94 },
  animate:  { opacity: 1, y: 0,  scale: 1 },
  transition: { delay, duration: 0.72, ease: EASE },
})

// ─── Component ────────────────────────────────────────────────────────────────
export function HeroSection() {
  const [menuOpen,  setMenuOpen]  = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#FFF8F6]">

      {/* ── Atmospheric background glows ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 h-[700px] w-[700px]
          rounded-full opacity-40"
        style={{ background: 'radial-gradient(circle, #F8EDEB 0%, transparent 68%)' }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 -translate-y-1/2 left-0
          h-[500px] w-[500px] rounded-full opacity-15"
        style={{ background: 'radial-gradient(circle, #D4A373 0%, transparent 65%)' }}
      />

      {/* ════════════════════════════════════
          NAVBAR
      ════════════════════════════════════ */}
      <motion.header
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y:   0  }}
        transition={{ duration: 0.75, ease: EASE }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'py-3 bg-white/88 backdrop-blur-2xl shadow-[0_1px_28px_rgba(0,0,0,0.06)]'
            : 'py-6',
        )}
      >
        <div className="mx-auto flex max-w-[1400px] items-center
          justify-between px-6 lg:px-14">

          {/* Logo */}
          <a href="#" className="group flex flex-col leading-none" aria-label="Luxe Hair Studio">
            <span className="font-script text-[28px] leading-none text-[#D4A373]
              transition-opacity duration-200 group-hover:opacity-80">
              Luxe
            </span>
            <span className="font-cormorant text-[8px] font-medium tracking-[0.44em]
              uppercase text-[#1A1A1A]/45 -mt-0.5">
              Hair Studio
            </span>
          </a>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-9" aria-label="Primary">
            {NAV_ITEMS.map((item, i) => (
              <a
                key={item}
                href="#"
                className={cn(
                  'relative font-sans text-[10.5px] font-semibold tracking-[0.17em]',
                  'uppercase transition-colors duration-200 pb-1',
                  i === 0
                    ? 'text-[#D4A373]'
                    : 'text-[#1A1A1A]/48 hover:text-[#1A1A1A]',
                )}
              >
                {item}
                {i === 0 && (
                  <span className="absolute bottom-0 left-0 right-0 h-px
                    rounded-full bg-[#D4A373]" />
                )}
              </a>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <motion.a
              href="#"
              whileHover={{ scale: 1.04, boxShadow: '0 14px 38px rgba(212,163,115,0.42)' }}
              whileTap={{ scale: 0.97 }}
              className="hidden lg:inline-flex items-center gap-2 rounded-full
                bg-[#D4A373] px-6 py-[11px] font-sans text-[10.5px] font-semibold
                tracking-[0.17em] uppercase text-white shadow-[0_6px_22px_rgba(212,163,115,0.28)]
                transition-all duration-300 hover:bg-[#B8864A]"
            >
              <CalendarCheck size={13} strokeWidth={2.5} />
              Book Appointment
            </motion.a>

            <button
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              className="lg:hidden rounded-full p-2 text-[#1A1A1A]
                hover:bg-[#D4A373]/12 transition-colors duration-200"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? 'close' : 'open'}
                  initial={{ rotate: -45, opacity: 0 }}
                  animate={{ rotate: 0,   opacity: 1 }}
                  exit={{    rotate:  45, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="block"
                >
                  {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{    opacity: 0, height: 0 }}
              transition={{ duration: 0.36, ease: EASE }}
              className="lg:hidden overflow-hidden border-t border-[#F8EDEB]
                bg-white/96 backdrop-blur-2xl"
            >
              <div className="flex flex-col gap-5 px-6 py-8">
                {NAV_ITEMS.map(item => (
                  <a
                    key={item}
                    href="#"
                    onClick={() => setMenuOpen(false)}
                    className="font-sans text-[11px] font-semibold tracking-[0.24em]
                      uppercase text-[#1A1A1A]/55 transition-colors hover:text-[#D4A373]"
                  >
                    {item}
                  </a>
                ))}
                <motion.a
                  href="#"
                  whileTap={{ scale: 0.97 }}
                  className="mt-2 flex items-center justify-center gap-2 rounded-full
                    bg-[#D4A373] py-3.5 font-sans text-[10.5px] font-semibold
                    tracking-[0.17em] uppercase text-white
                    shadow-[0_6px_22px_rgba(212,163,115,0.28)]"
                >
                  <CalendarCheck size={13} />
                  Book Appointment
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ════════════════════════════════════
          HERO — two-column grid
      ════════════════════════════════════ */}
      <section className="relative grid min-h-screen grid-cols-1 lg:grid-cols-[1fr_0.84fr]">

        {/* ── LEFT: content ─────────────────────────────────────── */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="relative z-10 flex flex-col justify-center
            px-6 sm:px-12 lg:pl-[max(56px,calc((100vw-1400px)/2+56px))] lg:pr-14
            pt-28 pb-14 lg:pt-0 lg:pb-0"
        >
          {/* ── Badge ── */}
          <motion.div variants={rise} className="mb-9">
            <span
              className="inline-flex items-center gap-2 rounded-full
                border border-[#D4A373]/28 bg-[#D4A373]/9 px-4 py-[9px]"
            >
              <motion.span
                animate={{ rotate: [0, 18, -12, 18, 0], scale: [1, 1.15, 1] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 4, ease: 'easeInOut' }}
              >
                <Sparkles size={11} className="text-[#D4A373]" strokeWidth={2} />
              </motion.span>
              <span className="font-sans text-[10px] font-semibold
                tracking-[0.30em] uppercase text-[#D4A373]">
                Premium Beauty Salon
              </span>
            </span>
          </motion.div>

          {/* ── Heading ── */}
          <motion.div variants={rise} className="mb-7">
            <h1>
              {/* Line 1 — luxury serif */}
              <span
                className="block font-cormorant font-light leading-[1.03]
                  tracking-[-0.025em] text-[#1A1A1A]"
                style={{ fontSize: 'clamp(3rem, 5.4vw, 5.6rem)' }}
              >
                Reveal the Beauty
              </span>
              {/* Line 2 — handwritten script in rose gold */}
              <span
                className="block font-script italic text-[#D4A373] leading-[1.18] mt-1"
                style={{ fontSize: 'clamp(2.8rem, 5vw, 5.1rem)' }}
              >
                of your hair
              </span>
            </h1>
          </motion.div>

          {/* ── Ornament divider ── */}
          <motion.div variants={rise} className="flex items-center gap-3 mb-8">
            <div className="h-px w-11 bg-gradient-to-r from-transparent to-[#D4A373]/50" />
            <span className="text-[9px] text-[#D4A373]/55 select-none">✦</span>
            <div className="h-px w-11 bg-gradient-to-l from-transparent to-[#D4A373]/50" />
          </motion.div>

          {/* ── Description ── */}
          <motion.p
            variants={rise}
            className="mb-10 max-w-[400px] font-sans text-[14.5px]
              font-light leading-[1.88] text-[#1A1A1A]/50"
          >
            Specialists in women&apos;s hairstyles, braids, coloring,
            extensions and premium hair care treatments.
          </motion.p>

          {/* ── Buttons ── */}
          <motion.div variants={rise} className="mb-14 flex flex-wrap items-center gap-4">
            {/* Primary */}
            <motion.a
              href="#"
              whileHover={{ scale: 1.04, boxShadow: '0 20px 50px rgba(212,163,115,0.44)' }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 rounded-full
                bg-[#D4A373] px-8 py-[15px] font-sans text-[10.5px] font-semibold
                tracking-[0.17em] uppercase text-white
                shadow-[0_8px_28px_rgba(212,163,115,0.30)]
                transition-all duration-300 hover:bg-[#B8864A]"
            >
              <CalendarCheck size={14} strokeWidth={2.5} />
              Book Appointment
            </motion.a>

            {/* Secondary */}
            <motion.a
              href="#"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-full
                border border-[#1A1A1A]/12 px-8 py-[15px] font-sans text-[10.5px]
                font-semibold tracking-[0.17em] uppercase text-[#1A1A1A]/55
                transition-all duration-300
                hover:border-[#D4A373]/55 hover:text-[#D4A373]"
            >
              View Our Work
              <ArrowRight
                size={13}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.a>
          </motion.div>

          {/* ── Stats ── */}
          <motion.div variants={rise} className="flex items-stretch">
            {STATS.map(({ value, label }, i) => (
              <div key={label} className="flex items-center">
                {/* Stat block */}
                <div
                  className={cn(
                    'flex flex-col',
                    i === 0 ? 'pr-7' : i === STATS.length - 1 ? 'pl-7' : 'px-7',
                  )}
                >
                  <span
                    className="font-cormorant font-semibold leading-none
                      tracking-[-0.02em] text-[#1A1A1A]"
                    style={{ fontSize: 'clamp(1.9rem, 2.6vw, 2.5rem)' }}
                  >
                    {value}
                  </span>
                  <span
                    className="mt-1.5 font-sans text-[9.5px] font-medium
                      tracking-[0.19em] uppercase text-[#1A1A1A]/40 whitespace-nowrap"
                  >
                    {label}
                  </span>
                </div>

                {/* Divider */}
                {i < STATS.length - 1 && (
                  <div
                    className="self-stretch w-px"
                    style={{
                      background:
                        'linear-gradient(to bottom, transparent, rgba(212,163,115,0.32), transparent)',
                    }}
                  />
                )}
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── RIGHT: image ──────────────────────────────────────── */}
        <motion.div
          variants={slideRight}
          initial="hidden"
          animate="visible"
          className="relative h-[58vw] overflow-hidden
            order-first lg:order-last lg:h-auto"
        >
          {/* Hero image */}
          <Image
            src={HERO_IMAGE}
            alt="Beautiful woman with perfect glossy wavy hairstyle in a luxury salon"
            fill
            priority
            quality={92}
            className="object-cover object-[center_18%] lg:object-[center_15%]"
            sizes="(max-width: 1024px) 100vw, 46vw"
          />

          {/* Left-edge gradient — blends into background on desktop */}
          <div
            aria-hidden
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                'linear-gradient(to right, #FFF8F6 0%, rgba(255,248,246,0.55) 18%, transparent 46%)',
            }}
          />

          {/* Mobile top & bottom fades */}
          <div
            aria-hidden
            className="absolute inset-0 lg:hidden"
            style={{
              background:
                'linear-gradient(to bottom, #FFF8F6 0%, transparent 28%, rgba(255,248,246,0.35) 72%, #FFF8F6 100%)',
            }}
          />

          {/* Subtle bottom cinematic vignette */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(26,26,26,0.28) 0%, transparent 46%)',
            }}
          />

          {/* ── GLASSMORPHISM REVIEW CARD ── */}
          <motion.div
            {...popIn(1.25)}
            className="absolute bottom-7 left-6 right-6 lg:bottom-9 lg:left-8 lg:right-auto lg:w-[268px]"
          >
            <div
              className="rounded-2xl p-4 shadow-[0_20px_60px_rgba(0,0,0,0.12)]"
              style={{
                background: 'rgba(255,255,255,0.75)',
                backdropFilter: 'blur(28px)',
                WebkitBackdropFilter: 'blur(28px)',
                border: '1px solid rgba(255,255,255,0.85)',
              }}
            >
              <div className="flex items-start gap-3 mb-3.5">
                <div
                  className="flex h-9 w-9 flex-shrink-0 items-center
                    justify-center rounded-full"
                  style={{ background: 'rgba(212,163,115,0.14)' }}
                >
                  <Quote size={13} className="text-[#D4A373]" strokeWidth={2} />
                </div>
                <div>
                  <p className="font-sans text-[11.5px] font-semibold
                    leading-snug text-[#1A1A1A]">
                    "Best salon experience ever"
                  </p>
                  <p className="mt-0.5 font-sans text-[10px] text-[#1A1A1A]/42">
                    — Naomi B., Verified Client
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={11} className="text-[#D4A373]" fill="#D4A373" />
                  ))}
                </div>
                <span
                  className="rounded-full px-2.5 py-[5px] font-sans
                    text-[9px] font-semibold tracking-[0.14em] uppercase"
                  style={{
                    background: 'rgba(212,163,115,0.12)',
                    color: '#B8864A',
                  }}
                >
                  500+ Reviews
                </span>
              </div>
            </div>
          </motion.div>

          {/* ── FLOATING "SINCE" BADGE ── */}
          <motion.div
            {...popIn(1.55)}
            className="absolute top-24 right-6 hidden sm:block lg:top-28 lg:right-8"
          >
            <div
              className="rounded-xl px-4 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.07)]"
              style={{
                background: 'rgba(255,255,255,0.72)',
                backdropFilter: 'blur(22px)',
                WebkitBackdropFilter: 'blur(22px)',
                border: '1px solid rgba(255,255,255,0.82)',
              }}
            >
              <p className="font-cormorant text-[12.5px] italic text-[#1A1A1A]/60">
                Since 2014
              </p>
            </div>
          </motion.div>

          {/* ── AVAILABILITY PILL ── */}
          <motion.div
            {...popIn(1.85)}
            className="absolute top-24 left-6 block lg:hidden"
          >
            <div
              className="flex items-center gap-2 rounded-full px-3.5 py-2
                shadow-[0_8px_24px_rgba(0,0,0,0.07)]"
              style={{
                background: 'rgba(255,255,255,0.75)',
                backdropFilter: 'blur(22px)',
                WebkitBackdropFilter: 'blur(22px)',
                border: '1px solid rgba(255,255,255,0.85)',
              }}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="absolute inline-flex h-full w-full
                    animate-ping rounded-full bg-emerald-400 opacity-75"
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-sans text-[10px] font-semibold
                tracking-wide text-[#1A1A1A]/65">
                Available Today
              </span>
            </div>
          </motion.div>

          {/* ── DESKTOP: availability + next slot ── */}
          <motion.div
            {...popIn(1.85)}
            className="absolute bottom-9 right-8 hidden lg:block"
          >
            <div
              className="rounded-2xl px-5 py-4 shadow-[0_12px_36px_rgba(0,0,0,0.09)]"
              style={{
                background: 'rgba(255,255,255,0.72)',
                backdropFilter: 'blur(22px)',
                WebkitBackdropFilter: 'blur(22px)',
                border: '1px solid rgba(255,255,255,0.82)',
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="relative flex h-2 w-2">
                  <span
                    className="absolute inline-flex h-full w-full
                      animate-ping rounded-full bg-emerald-400 opacity-70"
                  />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span className="font-sans text-[10px] font-semibold
                  tracking-[0.14em] uppercase text-[#1A1A1A]/60">
                  Available Today
                </span>
              </div>
              <p className="font-cormorant text-[15px] font-medium text-[#1A1A1A]/75">
                Next slot: <span className="text-[#D4A373]">2:00 PM</span>
              </p>
            </div>
          </motion.div>

          {/* ── Decorative rose-gold corner arc ── */}
          <svg
            aria-hidden
            className="pointer-events-none absolute top-0 right-0 hidden lg:block"
            width="120"
            height="120"
            viewBox="0 0 120 120"
            fill="none"
          >
            <path
              d="M120 0 Q80 0 80 40 Q80 80 120 80"
              stroke="rgba(212,163,115,0.18)"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M120 20 Q90 20 90 50 Q90 90 120 90"
              stroke="rgba(212,163,115,0.10)"
              strokeWidth="1"
              fill="none"
            />
          </svg>
        </motion.div>

      </section>

      {/* ── Bottom shimmer line ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 inset-x-0 h-px"
        style={{
          background:
            'linear-gradient(to right, transparent, rgba(212,163,115,0.22), transparent)',
        }}
      />
    </div>
  )
}
