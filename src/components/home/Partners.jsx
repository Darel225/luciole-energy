import { useRef } from 'react'
import { partnersData } from '../../data/homeData'
import { useReveal } from '../../hooks/useReveal'

export default function Partners() {
  const sectionRef = useRef(null)
  useReveal(sectionRef, { threshold: 0.15 })

  // Rendu unitaire d'une carte de marque / référence / agrément avec son logo officiel
  const renderCard = (item, keySuffix = '', isAriaHidden = false) => (
    <div
      key={`${item.id}-${keySuffix}`}
      aria-hidden={isAriaHidden}
      title={item.name}
      className="marquee-card flex items-center justify-center px-5 py-3 bg-white rounded-[12px] border border-[var(--gris-bordure)] shadow-[0_1px_3px_rgba(0,0,0,0.03)] h-[68px] min-w-[132px] flex-shrink-0 select-none group"
    >
      <img
        src={item.logo}
        alt={isAriaHidden ? '' : item.name}
        className="h-9 sm:h-10 w-auto max-w-[200px] object-contain transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
        decoding="async"
      />
      {!isAriaHidden && <span className="sr-only">{item.name}</span>}
    </div>
  )

  return (
    <section
      ref={sectionRef}
      className="bg-[var(--gris-fond)] border-b border-[var(--gris-bordure)] overflow-hidden"
      style={{
        paddingTop: 'calc(0.6 * var(--espace-section))',
        paddingBottom: 'calc(0.6 * var(--espace-section))',
      }}
    >
      <div className="container-custom mb-5">
        {/* Entrée étiquette : fade + translateY(12px) */}
        <p className="reveal text-center text-[var(--fs-label)] uppercase tracking-[0.22em] font-semibold text-[var(--gris-texte)]">
          Quelques marques, références et agréments
        </p>
      </div>

      {/* Piste du marquee : fade en 800ms, vitesse constante, pause au survol */}
      <div className="reveal--fade stagger-2 relative w-full marquee-mask marquee-scroll-container overflow-hidden">
        <div className="animate-marquee-track flex gap-5 sm:gap-6 py-2">
          {/* Jeu 1 (Primaire - accessible) */}
          <div className="flex gap-5 sm:gap-6 flex-shrink-0">
            {partnersData.map((item) => renderCard(item, 'primary', false))}
          </div>

          {/* Jeu 2 (Duplicata - invisible lecteur d'écran pour boucle infinie parfaite à 50%) */}
          <div className="flex gap-5 sm:gap-6 flex-shrink-0" aria-hidden="true">
            {partnersData.map((item) => renderCard(item, 'dup-1', true))}
          </div>
        </div>
      </div>
    </section>
  )
}
