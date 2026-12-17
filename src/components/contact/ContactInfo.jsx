import { useRef } from 'react'
import { MapPin, Phone, Mail } from 'lucide-react'
import { companyContact, contactPageData } from '../../data/contact'
import { useReveal, useCardReveal } from '../../hooks/useReveal'

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function CoordItem({ icon: Icon, delay = 0, title, main, sub, href, links }) {
  const itemRef = useRef(null)
  const { isVisible, isDone } = useCardReveal(itemRef, delay)

  return (
    <div
      ref={itemRef}
      style={{ '--delay': `${delay}ms` }}
      className={`contact-coord-item flex items-start gap-4 ${
        isVisible ? 'is-visible' : ''
      } ${isDone ? 'is-done' : ''}`}
    >
      <div
        className="contact-coord-icon-box w-10 h-10 rounded-[8px] flex items-center justify-center shrink-0 select-none"
        style={{ backgroundColor: 'var(--vert-pale)' }}
        aria-hidden="true"
      >
        <Icon size={18} style={{ color: 'var(--vert-accent)' }} />
      </div>
      <div className="flex flex-col">
        <span
          className="contact-coord-line-1 uppercase tracking-wider text-[var(--gris-texte)] font-semibold mb-0.5"
          style={{ fontSize: 'var(--fs-micro)' }}
        >
          {title}
        </span>
        {links ? (
          <div className="contact-coord-line-2 flex flex-col space-y-1">
            {links.map((item) => (
              <a
                key={item.raw}
                href={item.href}
                className="font-semibold text-[var(--texte-titre)] hover:text-[var(--vert-accent)] leading-snug transition-colors duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vert-accent)] rounded w-fit inline-block"
                style={{ fontSize: '1rem' }}
              >
                {item.display}
              </a>
            ))}
          </div>
        ) : href ? (
          <a
            href={href}
            className="contact-coord-line-2 contact-coord-link font-semibold text-[var(--texte-titre)] hover:text-[var(--vert-accent)] leading-snug transition-colors duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vert-accent)] rounded w-fit inline-block"
            style={{ fontSize: '1rem' }}
          >
            {main}
          </a>
        ) : (
          <span
            className="contact-coord-line-2 font-semibold text-[var(--texte-titre)] leading-snug"
            style={{ fontSize: '1rem' }}
          >
            {main}
          </span>
        )}
        {sub && (
          <span
            className="contact-coord-line-3 text-[var(--gris-texte)] leading-tight mt-0.5"
            style={{ fontSize: 'var(--fs-small)' }}
          >
            {sub}
          </span>
        )}
      </div>
    </div>
  )
}

export default function ContactInfo() {
  const { info } = contactPageData
  const { phones, email, address, socials, emergency } = companyContact

  const headerRef = useRef(null)
  const isHeaderVisible = useReveal(headerRef, { threshold: 0.15 })

  const footerRef = useRef(null)
  const isFooterVisible = useReveal(footerRef, { threshold: 0.15 })

  const emergencyRef = useRef(null)
  const { isVisible: isEmergencyVisible, isDone: isEmergencyDone } = useCardReveal(emergencyRef, 360)

  return (
    <div className="w-full lg:sticky lg:top-[104px]">
      {/* 1. En-tête coordonnées (stagger 90ms, observé sans clip-path) */}
      <div ref={headerRef} className="contact-info-header">
        {/* 1. Étiquette de section sans pastille */}
        <p
          className={`contact-info-label ${
            isHeaderVisible ? 'is-visible' : ''
          } font-semibold uppercase text-[var(--vert-accent)] mb-3`}
          style={{
            fontSize: 'var(--fs-label)',
            letterSpacing: '0.22em',
          }}
        >
          {info.label}
        </p>

        {/* 2. Titre H2 monochrome en un seul bloc */}
        <h2
          id="contact-info-title"
          className={`contact-info-h2 ${
            isHeaderVisible ? 'is-visible' : ''
          } font-bold tracking-tight text-[var(--texte-titre)] mb-0`}
          style={{
            fontSize: 'var(--fs-h2)',
            lineHeight: 1.22,
            textWrap: 'balance',
          }}
        >
          {info.title}
        </h2>

        {/* 3. Trait d'accent vert signature (40px x 3px) */}
        <div
          className={`contact-info-line ${
            isHeaderVisible ? 'is-visible' : ''
          } h-[3px] rounded-[2px]`}
          style={{
            width: '40px',
            backgroundColor: 'var(--vert-accent)',
            margin: '18px 0 22px 0',
          }}
          aria-hidden="true"
        />

        {/* 4. Paragraphe descriptif */}
        <p
          className={`contact-info-p ${
            isHeaderVisible ? 'is-visible' : ''
          } font-normal text-[var(--gris-texte)] max-w-[520px] mb-7`}
          style={{
            fontSize: 'var(--fs-body)',
            lineHeight: 1.7,
          }}
        >
          {info.description}
        </p>
      </div>

      {/* 5. Blocs de coordonnées (chacun observé individuellement, stagger 140ms) */}
      <address className="not-italic space-y-5 mb-7">
        <CoordItem
          icon={MapPin}
          delay={0}
          title={address.title || 'Siège opérationnel'}
          main={address.city}
          sub={address.street}
        />
        <CoordItem
          icon={Phone}
          delay={140}
          title="Téléphones"
          links={phones}
        />
        <CoordItem
          icon={Mail}
          delay={280}
          title="Courriel officiel"
          main={email.display}
          href={email.href}
        />
      </address>

      {/* 6 & 7. Séparateur et Réseaux sociaux */}
      <div ref={footerRef}>
        {/* 6. Séparateur fin 1px */}
        <div
          className={`contact-sep-line ${
            isFooterVisible ? 'is-visible' : ''
          } border-t border-[var(--gris-bordure)] my-6`}
          aria-hidden="true"
        />

        {/* 7. Réseaux sociaux */}
        <div
          className={`contact-hours ${
            isFooterVisible ? 'is-visible' : ''
          } flex flex-wrap items-center gap-3 mb-5`}
        >
          <span
            className="uppercase tracking-wider text-[var(--gris-texte)] font-semibold"
            style={{ fontSize: 'var(--fs-micro)' }}
          >
            Suivez-nous :
          </span>
          <div className="flex items-center gap-2.5">
            {socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] border border-[var(--gris-bordure)] bg-white text-[var(--texte-titre)] hover:border-[var(--vert-accent)] hover:text-[var(--vert-principal)] transition-colors duration-250 font-semibold"
                style={{ fontSize: 'var(--fs-small)' }}
              >
                <span style={{ color: 'var(--vert-accent)' }}>
                  {social.id === 'facebook' ? <FacebookIcon /> : <LinkedInIcon />}
                </span>
                <span>{social.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 8. Carte d'urgence avec point vert et onde unique discrète */}
      <div
        ref={emergencyRef}
        className={`contact-emergency-card ${
          isEmergencyVisible ? 'is-visible' : ''
        } ${isEmergencyDone ? 'is-done' : ''} bg-[var(--gris-fond)] border border-[var(--gris-bordure)] rounded-[12px] p-[14px_18px] flex flex-wrap sm:flex-nowrap items-center justify-between gap-3`}
      >
        <div className="flex items-center gap-2.5">
          <div className="contact-emergency-dot-wrap relative flex items-center justify-center shrink-0">
            <span className="contact-emergency-ring" aria-hidden="true" />
            <span
              className="contact-emergency-dot w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: 'var(--vert-accent)' }}
              aria-hidden="true"
            />
          </div>
          <span
            className="font-medium text-[var(--texte-titre)]"
            style={{ fontSize: 'var(--fs-small)' }}
          >
            {emergency.label}
          </span>
        </div>

        <span
          className="font-semibold rounded-[6px] px-2.5 py-1 uppercase tracking-wider shrink-0"
          style={{
            backgroundColor: 'var(--vert-pale)',
            color: 'var(--vert-principal)',
            fontSize: 'var(--fs-micro)',
          }}
        >
          {emergency.badge}
        </span>
      </div>
    </div>
  )
}
