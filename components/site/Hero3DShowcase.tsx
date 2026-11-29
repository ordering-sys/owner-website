'use client'

import { useEffect, useState, useRef } from 'react'
import Image from 'next/image'
import { useTheme } from '@/lib/theme-context'

/**
 * Home hero drink. With no owner images it shows the built-in hot and iced coffee, switching
 * every 6.5 s, with steam and a liquid shimmer drawn to fit those two cups. Owner images (from the
 * admin "Website images" tab) replace that pair: one image stays still, two switch. The steam and
 * shimmer are hidden for owner images because their positions only match the built-in cups.
 * An owner image that fails to load is dropped; with none left the built-in pair returns.
 */
export function Hero3DShowcase({ customImages = [] }: { customImages?: string[] }) {
  const { theme } = useTheme()
  const isLight = theme === 'light'
  const cardRef = useRef<HTMLDivElement>(null)

  // 3D Parallax Tilt State
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [failed, setFailed] = useState<string[]>([])
  const custom = customImages.filter(url => !failed.includes(url))
  const usingCustom = custom.length > 0
  const slideCount = usingCustom ? custom.length : 2
  const [slide, setSlide] = useState(0)
  const active = slide % slideCount
  const drink = active === 0 ? 'hot' : 'iced'

  useEffect(() => {
    if (slideCount < 2) return
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const interval = window.setInterval(() => {
      if (!document.hidden && !motionPreference.matches) setSlide(current => (current + 1) % slideCount)
    }, 6500)
    return () => window.clearInterval(interval)
  }, [slideCount])

  // Handle smooth 3D tilt on mouse movement
  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current || e.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    // Calculate rotation (-14 to 14 deg)
    const rotX = -((y - centerY) / centerY) * 14
    const rotY = ((x - centerX) / centerX) * 16

    setRotateX(rotX)
    setRotateY(rotY)
  }

  const handleMouseEnter = () => setIsHovered(true)
  const handleMouseLeave = () => {
    setIsHovered(false)
    setRotateX(0)
    setRotateY(0)
  }

  return (
    <div
      className="relative w-full max-w-[480px] mx-auto select-none py-4"
      style={{ perspective: '1200px' }}
      onPointerMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* ── Ambient Radial Backlight Glow Behind Cup (No harsh boxes) ── */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[440px] h-[340px] sm:h-[440px] rounded-full pointer-events-none filter blur-[80px] transition-all duration-700"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgb(var(--brand-rgb) / 30%) 0%, rgba(48,201,160,0.18) 50%, transparent 75%)'
            : 'radial-gradient(circle, rgb(var(--brand-rgb) / 45%) 0%, rgba(48,201,160,0.2) 50%, transparent 75%)',
          opacity: isHovered ? 0.9 : 0.7,
          transform: `translate(-50%, -50%) scale(${isHovered ? 1.15 : 1})`,
        }}
        aria-hidden="true"
      />

      {/* ── Floating 3D Main Stage ── */}
      <div
        ref={cardRef}
        className={`relative w-full aspect-square transition-transform duration-300 ease-out flex items-center justify-center ${!isHovered ? 'animate-hero-float' : ''
          }`}
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        }}
      >
        {/* ── Realistic 3D Ground Shadow Under Saucer ── */}
        <div
          className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 w-[72%] h-12 rounded-[100%] filter blur-xl transition-all duration-500 pointer-events-none"
          style={{
            background: isLight
              ? 'radial-gradient(ellipse, rgba(0,0,0,0.22) 0%, rgb(var(--brand-rgb) / 10%) 45%, transparent 75%)'
              : 'radial-gradient(ellipse, rgba(0,0,0,0.78) 0%, rgb(var(--brand-rgb) / 18%) 45%, transparent 75%)',
            transform: `translate(-50%, 0) scale(${isHovered ? 0.95 : 1})`,
          }}
          aria-hidden="true"
        />

        {/* ── Transparent Cup Render (No background box!) ── */}
        <div className="relative w-full h-full flex items-center justify-center" role="img" aria-label={usingCustom ? 'Featured drink' : drink === 'hot' ? 'Hot latte in a ceramic cup' : 'Iced latte in a glass'}>
          {usingCustom ? custom.map((url, index) => (
            // Owner images are served straight from R2 (any bucket domain), so they skip next/image.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={url}
              src={url}
              alt=""
              aria-hidden="true"
              width={480}
              height={480}
              loading="eager"
              decoding="async"
              fetchPriority={index === 0 ? 'high' : 'auto'}
              onError={() => setFailed(current => current.includes(url) ? current : [...current, url])}
              className={`hero-drink-image absolute inset-0 w-full h-full object-contain filter drop-shadow-2xl ${active === index ? 'is-visible' : ''}`}
              style={{ transform: isHovered ? 'scale(1.05)' : 'scale(1.0)' }}
            />
          )) : <>
          <Image
            src="/images/hero-cup-transparent.png"
            alt=""
            aria-hidden="true"
            width={480}
            height={480}
            sizes="(max-width: 640px) 90vw, 480px"
            priority
            className={`hero-drink-image absolute inset-0 w-full h-full object-contain filter drop-shadow-2xl ${drink === 'hot' ? 'is-visible' : ''}`}
            style={{
              transform: isHovered ? 'scale(1.05)' : 'scale(1.0)',
            }}
          />

          <Image
            src="/images/hero-iced-coffee.png"
            alt=""
            aria-hidden="true"
            width={480}
            height={480}
            sizes="(max-width: 640px) 90vw, 480px"
            loading="eager"
            className={`hero-drink-image absolute inset-0 w-full h-full object-contain filter drop-shadow-2xl ${drink === 'iced' ? 'is-visible' : ''}`}
            style={{ transform: isHovered ? 'scale(1.05)' : 'scale(1.0)' }}
          />

          <div className={`hero-liquid hero-liquid-hot ${drink === 'hot' ? 'is-visible' : ''}`} aria-hidden="true" />
          <div className={`hero-liquid hero-liquid-iced ${drink === 'iced' ? 'is-visible' : ''}`} aria-hidden="true" />

          {/* ── Soft Ethereal Hot Coffee Steam (Originating strictly in the middle of the coffee cup) ── */}
          <div
            className={`hero-hot-steam absolute left-[51%] -translate-x-1/2 bottom-[64%] w-40 h-52 pointer-events-none flex items-end justify-center z-10 overflow-visible ${drink === 'hot' ? 'is-visible' : ''}`}
            aria-hidden="true"
          >
            {/* Soft Warm Heat Haze at the liquid surface */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-28 h-7 rounded-[100%] pointer-events-none filter blur-md animate-vapor-haze"
              style={{
                background: isLight
                  ? 'radial-gradient(ellipse at center, rgb(var(--brand-rgb) / 28%) 0%, rgb(var(--brand-rgb) / 12%) 50%, transparent 80%)'
                  : 'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.35) 0%, rgb(var(--brand-rgb) / 20%) 50%, transparent 80%)',
              }}
            />

            {/* Smooth Ethereal Steam SVG with soft Gaussian blur */}
            <svg
              viewBox="0 0 120 180"
              fill="none"
              className="w-full h-full overflow-visible filter blur-[2.5px] opacity-80"
            >
              <path
                className="animate-steam-rise-1"
                d="M52 180 C44 140, 64 105, 50 65 C40 32, 58 14, 52 0"
                stroke="url(#smoothSteamGrad1)"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                className="animate-steam-rise-2"
                d="M62 180 C72 135, 52 100, 66 60 C76 28, 60 12, 68 0"
                stroke="url(#smoothSteamGrad2)"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                className="animate-steam-rise-3"
                d="M44 180 C36 142, 52 110, 40 70 C32 35, 46 16, 38 0"
                stroke="url(#smoothSteamGrad1)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="smoothSteamGrad1" x1="0" y1="180" x2="0" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.55" />
                  <stop offset="25%" stopColor={isLight ? 'var(--primary-dark)' : '#ffffff'} stopOpacity="0.4" />
                  <stop offset="70%" stopColor={isLight ? 'var(--primary)' : '#ffffff'} stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="smoothSteamGrad2" x1="0" y1="180" x2="0" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor={isLight ? 'var(--primary)' : '#ffffff'} stopOpacity="0.65" />
                  <stop offset="35%" stopColor="var(--primary-light)" stopOpacity="0.38" />
                  <stop offset="80%" stopColor={isLight ? 'var(--primary-dark)' : '#ffffff'} stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          </>}
        </div>

      </div>
    </div>
  )
}
