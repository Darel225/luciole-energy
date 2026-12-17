// Données centralisées pour la page Contact et les coordonnées de l'entreprise
import contactHeroImg from '../assets/images/contact-hero.webp'

export const companyContact = {
  name: 'Luciole Energy',
  phones: [
    {
      display: '+225 27 23 433 860',
      href: 'tel:+2252723433860',
      raw: '+2252723433860',
    },
    {
      display: '+225 07 07 237 353',
      href: 'tel:+2250707237353',
      raw: '+2250707237353',
    },
    {
      display: '+225 05 45 489 480',
      href: 'tel:+2250545489480',
      raw: '+2250545489480',
    },
    {
      display: '+225 07 69 396 250',
      href: 'tel:+2250769396250',
      raw: '+2250769396250',
    },
  ],
  email: {
    display: 'info@luciole-energy.com',
    href: 'mailto:info@luciole-energy.com',
  },
  address: {
    city: 'Abidjan, Côte d\'Ivoire',
    street: 'Yopougon Batim 3, Rue S153',
    full: 'Abidjan, Côte d\'Ivoire – Yopougon Batim 3, Rue S153',
  },
  socials: [
    {
      id: 'facebook',
      name: 'Facebook',
      href: 'https://www.facebook.com/share/18ESBYpsrH/',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/luciole-%C3%A9nergie-ci/',
    },
  ],
  emergency: {
    label: 'Disponibilité intervention d\'urgence',
    badge: '24/7 Astreinte',
  },
}

export const contactPageData = {
  hero: {
    badge: 'Contact',
    title: 'Discutons de vos projets',
    titleDot: '.',
    description:
      'Une équipe d\'experts à votre écoute pour dimensionner, chiffrer et déployer vos infrastructures énergétiques en Côte d\'Ivoire.',
    breadcrumbs: [
      { label: 'Accueil', path: '/' },
      { label: 'Contact', path: '/contact' },
    ],
    image: contactHeroImg,
    imageAlt:
      'Deux responsables de Luciole Energy se serrant la main devant une installation solaire',
  },
  info: {
    label: 'Contactez-nous',
    title: 'Concrétisons vos ambitions énergétiques.',
    description:
      'Nos ingénieurs sont à votre disposition pour analyser vos infrastructures et vous proposer des solutions techniques sur-mesure en Côte d\'Ivoire et dans la sous-région.',
  },
  form: {
    cardTitle: 'Demande de devis & étude',
    cardSubtitle:
      'Remplissez les détails ci-dessous. Un ingénieur d\'affaires étudiera votre cahier des charges.',
    consent:
      'En envoyant ce formulaire, vous acceptez d\'être recontacté au sujet de votre demande.',
    buttonText: 'Demander une consultation',
    services: [
      { value: '', label: 'Sélectionnez votre domaine technique', disabled: true },
      { value: 'electricite-ht-bt', label: 'Électricité HT/BT' },
      { value: 'generateurs-secours', label: 'Générateurs de secours & Data Center' },
      { value: 'climatisation-froid', label: 'Climatisation, froid & plomberie' },
      { value: 'eclairage-public', label: 'Éclairage public' },
      { value: 'energies-renouvelables', label: 'Énergies renouvelables' },
      { value: 'autre', label: 'Autre demande' },
    ],
  },
}
