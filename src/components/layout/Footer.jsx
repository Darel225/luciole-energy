import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useDevisModal } from '../../context/DevisModalContext'
import { Phone, Mail, MapPin, ShieldCheck } from 'lucide-react'
import logoLuciole from '../../assets/images/logo-luciole.jpg'
import { companyContact } from '../../data/contact'
import { useReveal } from '../../hooks/useReveal'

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

export default function Footer() {
  const { openDevisModal } = useDevisModal()
  const currentYear = new Date().getFullYear()
  const footerRef = useRef(null)
  useReveal(footerRef, { threshold: 0.1 })

  return (
    <footer ref={footerRef} className="relative bg-[var(--bleu-nuit)] text-gray-300 pt-16 pb-10">
      {/* Bordure supérieure qui se dessine avec scaleX(0 -> 1) */}
      <div
        className="reveal--line absolute top-0 left-0 right-0 h-[1px] bg-white/10 origin-left"
        style={{ transitionDuration: '900ms' }}
        aria-hidden="true"
      />

      <div className="container-custom">
        
        {/* 4 Colonnes Principales en cascade 100ms */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-14">
          
          {/* Colonne 1 : Marque & Présentation (4 colonnes lg) */}
          <div
            style={{ '--delay': '0ms' }}
            className="reveal lg:col-span-4 flex flex-col items-start pr-0 lg:pr-6"
          >
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Retour à l'accueil Luciole Energy"
              className="mb-4 inline-block bg-white p-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vert-accent)]"
            >
              <img
                src={logoLuciole}
                alt="Logo Luciole Energy"
                className="h-9 w-auto object-contain"
                width="110"
                height="36"
                loading="lazy"
              />
            </Link>

            <span className="text-[0.75rem] text-[var(--vert-accent)] font-semibold uppercase tracking-wider mb-3">
              Génie énergétique & B2B – Côte d'Ivoire
            </span>

            <p className="text-[0.8125rem] text-gray-300 leading-relaxed mb-6">
              L'expertise au service de vos projets énergétiques en Côte d'Ivoire. Partenaire technique de référence pour les acteurs industriels et tertiaires.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[0.75rem] text-gray-200 mb-5">
              <ShieldCheck size={15} className="text-[var(--vert-accent)]" />
              <span>Certification ISO 9001</span>
            </div>

            <div className="flex items-center gap-2.5" aria-label="Réseaux sociaux Luciole Energy">
              {companyContact.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-[var(--vert-accent)] hover:bg-white/10 transition-colors duration-200"
                >
                  {social.id === 'facebook' ? <FacebookIcon /> : <LinkedInIcon />}
                </a>
              ))}
            </div>
          </div>

          {/* Colonne 2 : Liens Utiles (2 colonnes lg) */}
          <div
            style={{ '--delay': '100ms' }}
            className="reveal lg:col-span-2"
          >
            <h3 className="text-[0.8125rem] font-bold uppercase tracking-wider text-white mb-5">
              Liens utiles
            </h3>
            <ul className="space-y-3 text-[0.8125rem] text-gray-300">
              <li>
                <Link to="/" className="footer-link-hover hover:text-white transition-colors duration-200">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="footer-link-hover hover:text-white transition-colors duration-200">
                  À Propos
                </Link>
              </li>
              <li>
                <Link to="/realisations" className="footer-link-hover hover:text-white transition-colors duration-200">
                  Nos Réalisations
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openDevisModal()}
                  className="footer-link-hover hover:text-white transition-colors duration-200 text-left cursor-pointer"
                >
                  Demander un devis
                </button>
              </li>
              <li>
                <Link to="/contact" className="footer-link-hover hover:text-white transition-colors duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : Nos Expertises (3 colonnes lg) */}
          <div
            style={{ '--delay': '200ms' }}
            className="reveal lg:col-span-3"
          >
            <h3 className="text-[0.8125rem] font-bold uppercase tracking-wider text-white mb-5">
              Nos expertises
            </h3>
            <ul className="space-y-3 text-[0.8125rem] text-gray-300">
              <li>
                <Link to="/expertises" className="footer-link-hover hover:text-white transition-colors duration-200">
                  Électricité HT/BT
                </Link>
              </li>
              <li>
                <Link to="/expertises" className="footer-link-hover hover:text-white transition-colors duration-200">
                  Générateurs & Data Center
                </Link>
              </li>
              <li>
                <Link to="/expertises" className="footer-link-hover hover:text-white transition-colors duration-200">
                  Climatisation & Plomberie
                </Link>
              </li>
              <li>
                <Link to="/expertises" className="footer-link-hover hover:text-white transition-colors duration-200">
                  Éclairage Public
                </Link>
              </li>
              <li>
                <Link to="/expertises" className="footer-link-hover hover:text-white transition-colors duration-200">
                  Énergies Renouvelables
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 4 : Contactez-nous (3 colonnes lg) */}
          <div
            style={{ '--delay': '300ms' }}
            className="reveal lg:col-span-3"
          >
            <h3 className="text-[0.8125rem] font-bold uppercase tracking-wider text-white mb-5">
              Contactez-nous
            </h3>
            <ul className="space-y-4 text-[0.8125rem] text-gray-300">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-[var(--vert-accent)] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[0.6875rem] uppercase tracking-wider text-gray-400 font-semibold mb-1">
                    Téléphones
                  </span>
                  <div className="flex flex-col space-y-1">
                    {companyContact.phones.map((item) => (
                      <a
                        key={item.raw}
                        href={item.href}
                        className="footer-link-hover hover:text-white text-gray-200 font-medium transition-colors w-fit"
                      >
                        {item.display}
                      </a>
                    ))}
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail size={16} className="text-[var(--vert-accent)] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[0.6875rem] uppercase tracking-wider text-gray-400 font-semibold mb-0.5">
                    Courriel officiel
                  </span>
                  <a href={companyContact.email.href} className="footer-link-hover hover:text-white text-gray-200 font-medium transition-colors">
                    {companyContact.email.display}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[var(--vert-accent)] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[0.6875rem] uppercase tracking-wider text-gray-400 font-semibold mb-0.5">
                    Siège opérationnel
                  </span>
                  <span className="text-gray-200 leading-snug">
                    {companyContact.address.full}
                  </span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Barre basse : fade simple 600ms */}
        <div
          className="reveal--fade pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[0.75rem] text-gray-400 gap-4"
          style={{ transition: 'opacity 600ms var(--ease-out) 400ms' }}
        >
          <p>© {currentYear} Luciole Energy. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <Link to="/mentions-legales" className="footer-link-hover hover:text-white transition-colors duration-200">
              Mentions Légales
            </Link>
            <span className="text-gray-600">•</span>
            <Link to="/politique-de-confidentialite" className="footer-link-hover hover:text-white transition-colors duration-200">
              Politique de Confidentialité
            </Link>
          </div>
        </div>

      </div>
    </footer>
  )
}
