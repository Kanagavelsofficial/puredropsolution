import { Link } from 'react-router-dom'
import { generalWhatsApp } from '../../data/catalogue.js'
import { useLanguage } from '../../context/useLanguage.js'
import { WhatsAppIcon, Wave } from '../Shared.jsx'

function WaterPurifierArtwork() {
  return (
    <div className="water-art" role="img" aria-label="Animated illustration of a home water purifier">
      <div className="water-aura" />
      <svg className="water-art-svg" viewBox="0 0 520 420" aria-hidden="true">
        <defs>
          <linearGradient id="purifier-shell" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="75%" stopColor="#edf7fd" />
            <stop offset="100%" stopColor="#d6eafa" />
          </linearGradient>
          <linearGradient id="purifier-tank" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8ce1f6" stopOpacity=".84" />
            <stop offset="100%" stopColor="#1e7fd8" stopOpacity=".96" />
          </linearGradient>
          <filter id="purifier-shadow" x="-30%" y="-20%" width="160%" height="160%">
            <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#0b2a7a" floodOpacity=".18" />
          </filter>
        </defs>
        <ellipse className="purifier-ground" cx="263" cy="364" rx="119" ry="17" />
        <circle className="purifier-halo halo-one" cx="262" cy="201" r="171" />
        <circle className="purifier-halo halo-two" cx="262" cy="201" r="145" />
        <g className="purifier-float" filter="url(#purifier-shadow)">
          <path className="purifier-side" d="M356 88h28c13 0 23 10 23 23v214c0 12-10 22-23 22h-28V88Z" />
          <rect className="purifier-body" x="133" y="71" width="237" height="270" rx="33" />
          <path className="purifier-highlight" d="M161 92c0-8 7-15 15-15h147" />
          <rect className="purifier-face" x="155" y="91" width="193" height="234" rx="23" />
          <path className="purifier-top-line" d="M177 106h148" />
          <g className="purifier-brand-mark" transform="translate(176 125)">
            <path d="M15 0C11 7 3 15 3 23a12 12 0 0 0 24 0C27 15 19 7 15 0Z" />
            <path d="M15 13c-3 5-6 8-6 11a6 6 0 0 0 12 0c0-3-3-6-6-11Z" />
          </g>
          <text className="purifier-brand-text" x="211" y="147">PURE DROP</text>
          <text className="purifier-sub-text" x="211" y="160">WATER SYSTEMS</text>
          <rect className="purifier-panel" x="174" y="176" width="155" height="19" rx="9.5" />
          <circle className="purifier-led led-one" cx="193" cy="185.5" r="3" />
          <circle className="purifier-led led-two" cx="208" cy="185.5" r="3" />
          <circle className="purifier-led led-three" cx="223" cy="185.5" r="3" />
          <rect className="purifier-tank" x="174" y="207" width="155" height="95" rx="13" />
          <path className="tank-water tank-water-back" d="M175 255c26-12 45 11 72 0s44 11 82 0v35c0 7-5 12-12 12h-130c-7 0-12-5-12-12v-35Z" />
          <path className="tank-water tank-water-front" d="M174 269c25-10 46 8 72 0s47 8 83 0v20c0 7-5 12-12 12h-130c-7 0-12-5-12-12v-20Z" />
          <path className="tank-shine" d="M189 222v22" />
          <rect className="purifier-tap" x="235" y="305" width="32" height="20" rx="5" />
          <path className="tap-spout" d="M251 323v12c0 4 3 7 7 7" />
          <circle className="tap-drop" cx="259" cy="350" r="3.5" />
          <rect className="purifier-base" x="151" y="328" width="201" height="15" rx="7.5" />
        </g>
        <circle className="purifier-bubble bubble-one" cx="119" cy="158" r="5" />
        <circle className="purifier-bubble bubble-two" cx="405" cy="228" r="7" />
        <circle className="purifier-bubble bubble-three" cx="117" cy="286" r="3.5" />
      </svg>
      {/* <div className="water-caption">
        <span className="water-caption-icon" aria-hidden="true">✦</span>
        <span><strong>Pure water. Peace of mind.</strong><small>Designed for your everyday.</small></span>
      </div> */}
    </div>
  )
}

export default function HeroSection() {
  const { copy } = useLanguage()

  return (
    <section className="hero">
      <div className="bubs" aria-hidden="true">
        {[6, 14, 24, 33, 45, 58, 67, 78, 88, 95].map((left, index) => (
          <span
            key={left}
            style={{
              left: `${left}%`,
              width: `${[14, 8, 18, 10, 6, 16, 9, 20, 11, 7][index]}px`,
              height: `${[14, 8, 18, 10, 6, 16, 9, 20, 11, 7][index]}px`,
              animationDuration: `${[14, 11, 17, 12, 10, 15, 13, 18, 12, 10][index]}s`,
              animationDelay: `${[-2, -6, -9, -1, -4, -8, -3, -11, -5, -7][index]}s`,
            }}
          />
        ))}
      </div>
      <div className="wrap">
        <div className="hero-copy" data-reveal>
          <span className="eyebrow">PURE DROP · PURE WATER</span>
          <h1>
            <span className="hero-title-first">Pure Drop,</span>
            <span className="hero-title-accent">Water Solution</span>
          </h1>
          <div className="q">
            <p>{copy.promise1}</p>
            <p>{copy.promise2}</p>
          </div>
          <div className="cta">
            <a className="btn wa" href={generalWhatsApp} rel="noreferrer">
              <WhatsAppIcon /><span>{copy.enquire}</span>
            </a>
            <Link className="btn line" to="/machines">
              {copy.viewMachines}<span aria-hidden="true"> →</span>
            </Link>
          </div>
        </div>
        <div className="hero-visual" data-reveal><WaterPurifierArtwork /></div>
      </div>
      <Wave />
    </section>
  )
}
