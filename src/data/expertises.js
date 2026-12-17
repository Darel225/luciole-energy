import heroImage from '../assets/images/hero-expertise.webp'
import pole1Image from '../assets/images/expertise1.webp'
import pole2Image from '../assets/images/expertise2.webp'
import pole3Image from '../assets/images/expertise3.webp'
import pole4Image from '../assets/images/expertise4.webp'
import pole5Image from '../assets/images/expertise5.webp'

export const expertisesPageData = {
  hero: {
    badge: "Nos domaines d'expertise",
    title: 'Notre savoir-faire donne de la force à vos projets.',
    titleDot: '',
    description: 'Luciole Energy allie expertise, sécurité et performance.',
    image: heroImage,
    imageAlt: 'Ingénieurs Luciole Energy supervisant des installations électriques',
    breadcrumbs: [
      { label: 'Accueil', path: '/' },
      { label: 'Expertises', path: '/expertises' },
    ],
  },
  intro: {
    label: "Nos domaines d'expertise",
    title: 'Notre savoir-faire donne de la force à vos projets.',
    description:
      "Notre expertise couvre l'Électricité HT/BT, les Générateurs de Secours & Data Center, la Climatisation, le Froid & la Plomberie, l'Éclairage public ainsi que les Énergies renouvelables.",
  },
  poles: [
    {
      id: '01',
      label: "Pôle d'expertise 01",
      title: 'Électricité HT/BT',
      description:
        "LUCIOLE ENERGY accompagne les entreprises dans l'étude, la conception, la réalisation et la maintenance de leurs installations électriques HT/BT. Nos solutions sont conçues pour garantir la sécurité, la fiabilité et la continuité de l'alimentation électrique des bâtiments, sites industriels et infrastructures techniques.",
      listHeading: 'Nos domaines',
      list: [
        { label: 'Lignes électriques HT' },
        { label: 'Électricité industrielle & bâtiment' },
        { label: 'Réalisation de tableauterie' },
        { label: 'Tableaux et armoires électriques' },
        { label: 'Maintenance des installations électriques' },
      ],
      legend: '',
      image: pole1Image,
      alt: 'Techniciens Luciole Energy devant un poste de transformation haute tension',
      width: 1024,
      height: 1024,
      reverse: false,
      objectPosition: 'center 40%',
    },
    {
      id: '02',
      label: "Pôle d'expertise 02",
      title: 'Générateurs de secours & Data Center',
      description:
        'LUCIOLE ENERGY déploie des solutions de secours pour garantir la continuité des activités et sécuriser les équipements sensibles.',
      listHeading: 'Nos solutions – Installation et maintenance de :',
      list: [
        { label: 'Groupes électrogènes toutes marques et puissances' },
        { label: 'Vente et location de groupes électrogènes' },
        { label: 'Onduleurs' },
        { label: 'Régulateurs de tension' },
        { label: 'Infrastructures Data Center' },
      ],
      legend: '',
      image: pole4Image,
      alt: 'Équipements de secours électrique et groupes électrogènes sur site',
      width: 1200,
      height: 896,
      reverse: true,
      objectPosition: 'center 40%',
    },
    {
      id: '03',
      label: "Pôle d'expertise 03",
      title: 'Climatisation, Froid & Plomberie',
      description:
        'LUCIOLE ENERGY conçoit, réalise et maintient des installations de climatisation, froid et plomberie adaptées à chaque environnement.',
      listHeading: 'Nos domaines',
      list: [
        { label: 'Climatisation tertiaire, domestique et centralisée' },
        { label: 'Froid industriel et commercial' },
        { label: 'Groupes froids' },
        { label: 'Installations sanitaires' },
        { label: 'Réseaux de plomberie' },
        { label: 'Assainissement' },
      ],
      legend: '',
      image: pole3Image,
      alt: 'Installation de froid industriel et de climatisation sur un site industriel',
      width: 1200,
      height: 896,
      reverse: false,
      objectPosition: 'center center',
    },
    {
      id: '04',
      label: "Pôle d'expertise 04",
      title: 'Éclairage public',
      description:
        "LUCIOLE ENERGY conçoit, installe et maintient des solutions d'éclairage adaptées aux voiries, sites industriels et espaces professionnels.",
      listHeading: 'Nos domaines',
      list: [
        { label: 'Éclairage de voiries, sites industriels' },
        { label: "Éclairage d'espaces publics et professionnels" },
        { label: 'Candélabres et luminaires' },
        { label: 'Éclairage solaire autonome' },
        { label: 'Installation et maintenance des équipements' },
      ],
      legend: '',
      image: pole5Image,
      alt: "Éclairage public solaire le long d'une avenue à Abidjan",
      width: 1200,
      height: 896,
      reverse: true,
      objectPosition: 'center center',
    },
    {
      id: '05',
      label: "Pôle d'expertise 05",
      title: 'Énergie renouvelable',
      description:
        "LUCIOLE ENERGY développe des solutions énergétiques durables pour réduire les consommations et renforcer l'autonomie de ses clients.",
      listHeading: 'Nos solutions',
      list: [
        { label: 'Installations photovoltaïques' },
        { label: 'Systèmes solaires autonomes' },
        { label: 'Solutions solaires hybrides' },
        { label: 'Stockage par batteries' },
        { label: 'Onduleurs solaires' },
        { label: 'Éclairage solaire' },
        { label: "Solutions d'autoconsommation" },
        { label: 'Maintenance et optimisation des installations' },
      ],
      legend: '',
      image: pole2Image,
      alt: 'Centrale solaire photovoltaïque au coucher du soleil',
      width: 388,
      height: 256,
      reverse: false,
      objectPosition: 'center center',
    },
  ],
}
