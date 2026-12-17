// Importations propres des assets
import logoLuciole from '../assets/images/logo-luciole.jpg'
import heroImg from '../assets/images/hero-acceuil.webp'
import identiteImg from '../assets/images/identité-img.webp'
import expertise1Img from '../assets/images/domaine-expertise1.webp'
import expertise2Img from '../assets/images/domaine-expertise2.webp'
import expertise3Img from '../assets/images/domaine-expertise3.webp'
import expertise4Img from '../assets/images/domaine-expertise4.webp'
import expertise5Img from '../assets/images/domaine-expertise5.webp'
import ctaDevisImg from '../assets/images/image-devis.webp'

// Logos officiels des marques, références et agréments
import logoSchneider from '../assets/logos/schneider-electric.svg'
import logoSiemens from '../assets/logos/siemens.svg'
import logoIngersollRand from '../assets/logos/ingersoll-rand.svg'
import logoRockwell from '../assets/logos/rockwell-automation.svg'
import logoBR from '../assets/logos/br-automation.svg'
import logoSKF from '../assets/logos/skf.svg'
import logoSEW from '../assets/logos/sew-eurodrive.svg'
import logoLegrand from '../assets/logos/legrand.svg'
import logoCAT from '../assets/logos/cat.svg'
import logoCarrier from '../assets/logos/carrier.svg'
import logoABB from '../assets/logos/abb.svg'
import logoSAPH from '../assets/logos/saph.svg'
import logoIFM from '../assets/logos/ifm.svg'
import logoNeskao from '../assets/logos/neskao.svg'
import logoRaxio from '../assets/logos/raxio.svg'
import logoPALMCI from '../assets/logos/palmci.svg'
import logoSACO from '../assets/logos/saco.svg'
import logoCieSchneider from '../assets/logos/cie-schneider.svg'
import logoISO from '../assets/logos/iso-9001.svg'

export { projects as projectsData } from './projects'

export const assets = {
  logo: logoLuciole,
  hero: heroImg,
  identite: identiteImg,
  ctaDevis: ctaDevisImg,
}

// Bandeau marques, références et agréments
export const partnersData = [
  // Marques
  { id: 'schneider', name: 'Schneider Electric', type: 'brand', logo: logoSchneider },
  { id: 'siemens', name: 'Siemens', type: 'brand', logo: logoSiemens },
  { id: 'ingersoll-rand', name: 'Ingersoll Rand', type: 'brand', logo: logoIngersollRand },
  { id: 'rockwell', name: 'Rockwell Automation', type: 'brand', logo: logoRockwell },
  { id: 'br', name: 'B&R', type: 'brand', logo: logoBR },
  { id: 'skf', name: 'SKF', type: 'brand', logo: logoSKF },
  { id: 'sew-eurodrive', name: 'SEW Eurodrive', type: 'brand', logo: logoSEW },
  { id: 'legrand', name: 'Legrand', type: 'brand', logo: logoLegrand },
  { id: 'cat', name: 'CAT', type: 'brand', logo: logoCAT },
  { id: 'carrier', name: 'Carrier', type: 'brand', logo: logoCarrier },
  { id: 'abb', name: 'ABB', type: 'brand', logo: logoABB },
  // Références clients
  { id: 'saph', name: 'SAPH', type: 'client', logo: logoSAPH },
  { id: 'ifm', name: 'Ivoire Facility Management', type: 'client', logo: logoIFM },
  { id: 'neskao', name: 'Neskao Cocoa Products', type: 'client', logo: logoNeskao },
  { id: 'raxio', name: 'Raxio', type: 'client', logo: logoRaxio },
  { id: 'palmci', name: 'PALMCI', type: 'client', logo: logoPALMCI },
  { id: 'saco', name: 'SACO', type: 'client', logo: logoSACO },
  // Agréments
  { id: 'cie-schneider', name: 'CIE – Authorized Services Reseller Schneider Electric', type: 'certification', logo: logoCieSchneider },
  { id: 'iso', name: 'ISO 9001 version 2015', type: 'certification', logo: logoISO },
]

// 5 Domaines d'Expertise (ordre et contenus conformes à la plaquette)
export const expertisesData = [
  {
    id: '01',
    num: '01',
    category: '01',
    title: 'Électricité HT/BT',
    subtitle: '',
    description: "LUCIOLE ENERGY accompagne les entreprises dans l'étude, la conception, la réalisation et la maintenance de leurs installations électriques HT/BT.",
    tags: ['Lignes électriques HT', 'Électricité industrielle & bâtiment', 'Tableauterie'],
    image: expertise1Img,
    isLarge: true,
  },
  {
    id: '02',
    num: '02',
    category: '02',
    title: 'Générateurs de secours & Data Center',
    subtitle: '',
    description: 'LUCIOLE ENERGY déploie des solutions de secours pour garantir la continuité des activités et sécuriser les équipements sensibles.',
    tags: ['Groupes électrogènes', 'Onduleurs', 'Infrastructures Data Center'],
    image: expertise2Img,
    isLarge: true,
  },
  {
    id: '03',
    num: '03',
    category: '03',
    title: 'Climatisation, Froid & Plomberie',
    subtitle: '',
    description: 'LUCIOLE ENERGY conçoit, réalise et maintient des installations de climatisation, froid et plomberie adaptées à chaque environnement.',
    tags: ['Climatisation', 'Plomberie', 'Froid industriel et commercial'],
    image: expertise3Img,
    isLarge: false,
  },
  {
    id: '04',
    num: '04',
    category: '04',
    title: 'Éclairage public',
    subtitle: '',
    description: "LUCIOLE ENERGY conçoit, installe et maintient des solutions d'éclairage adaptées aux voiries, sites industriels et espaces professionnels.",
    tags: ['Candélabres et luminaires', 'Éclairage solaire autonome'],
    image: expertise5Img,
    isLarge: false,
  },
  {
    id: '05',
    num: '05',
    category: '05',
    title: 'Énergie renouvelable',
    subtitle: '',
    description: "LUCIOLE ENERGY développe des solutions énergétiques durables pour réduire les consommations et renforcer l'autonomie de ses clients.",
    tags: ['Installations photovoltaïques', 'Stockage par batteries'],
    image: expertise4Img,
    isLarge: false,
  },
]

// Indicateurs clés (bande verte)
export const statsData = [
  {
    id: 'stat-1',
    value: '24h/7j',
    numericTarget: null,
    suffix: '',
    label: 'Équipe opérationnelle',
  },
  {
    id: 'stat-2',
    value: 'ISO 9001',
    numericTarget: null,
    suffix: '',
    label: 'Version 2015',
  },
  {
    id: 'stat-3',
    value: '7',
    numericTarget: 7,
    suffix: '',
    label: "Représentations permanentes à l'intérieur du pays",
  },
  {
    id: 'stat-4',
    value: '5',
    numericTarget: 5,
    suffix: '',
    label: "Domaines d'expertise",
  },
]