export type Locale = "es" | "en";

/* ─── Shared ─── */

export interface NavDictionary {
  home: string;
  portfolio: string;
  services: string;
  about: string;
  news: string;
  contact: string;
  quote: string;
  openMenu: string;
  closeMenu: string;
  language: string;
  spanish: string;
  english: string;
}

export interface FooterDictionary {
  navAria: string;
  portfolio: string;
  services: string;
  about: string;
  news: string;
  contact: string;
  location: string;
  imageAlt: string;
}

/* ─── Home ─── */

export interface HeroDictionary {
  headlineLineOne: string;
  headlineLineTwo: string;
  headlineLineThree: string;
  headlineAccent: string;
  subtext: string;
  quoteCta: string;
  portfolioCta: string;
  clientsLabel: string;
}

export interface AboutTeaserDictionary {
  title: string;
  titleAccent: string;
  lead: string;
  body: string;
  cta: string;
  caption: string;
  location: string;
}

export interface StudioStripDictionary {
  label: string;
  handle: string;
}

export interface ServiceTeaserItem {
  title: string;
  description: string;
  tags: string[];
}

export interface ServicesTeaserDictionary {
  badge: string;
  title: string;
  titleAccent: string;
  viewAll: string;
  quote: string;
  items: ServiceTeaserItem[];
}

export interface ClientsStatItem {
  label: string;
  highlight: string;
  subtitle: string;
}

export interface ClientsStatsDictionary {
  title: string;
  titleAccent: string;
  description: string;
  stats: ClientsStatItem[];
}

export interface CapabilityCopy {
  category: string;
  title: string;
  description: string;
  linkText: string;
  imageAlt: string;
}

export interface WhyUmpDictionary {
  title: string;
  titleAccent: string;
  description: string;
  items: CapabilityCopy[];
}

export interface TeamTeaserMemberCopy {
  name: string;
  role: string;
}

export interface TeamTeaserDictionary {
  title: string;
  titleAccent: string;
  description: string;
  cta: string;
  members: TeamTeaserMemberCopy[];
}

export interface LaFamilyDictionary {
  backLink: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  playNow: string;
  playlistLabel: string;
  galleryEyebrow: string;
  galleryTitle: string;
}

export interface EquipmentShowcaseDictionary {
  eyebrow: string;
  title: string;
}

export interface DigitalSolutionsDictionary {
  eyebrow: string;
  title: string;
  description: string;
  supportTitle: string;
  supportDescription: string;
  supportInfo: string;
}

export interface DigitalCombosDictionary {
  badge: string;
  title: string;
  description: string;
  unificadoTitle: string;
  unificadoDescription: string;
  escalabilidadTitle: string;
  escalabilidadDescription: string;
  ventasTitle: string;
  ventasDescription: string;
}

export interface CommunityCTADictionary {
  eyebrow: string;
  title: string;
  titleAccent: string;
  description: string;
  instagramLabel: string;
  youtubeLabel: string;
  whatsappLabel: string;
}

export interface ShowcaseProjectCopy {
  title: string;
  category: string;
  description: string;
}

export interface ShowcaseDictionary {
  title: string;
  titleAccent: string;
  description: string;
  cta: string;
  productionLabel: string;
  details: string;
  projects: ShowcaseProjectCopy[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export interface VideoShowcaseDictionary {
  eyebrow: string;
  title: string;
  description: string;
  showreelTitle: string;
  showreelCategory: string;
  essenceTitle: string;
  essenceCategory: string;
  ariaPlay: string;
  ariaPause: string;
}

export interface TestimonialsDictionary {
  eyebrow: string;
  title: string;
  titleAccent: string;
  items: Testimonial[];
}

export interface CtaFinalDictionary {
  title: string;
  titleAccent: string;
  kicker: string;
  description: string;
  startCta: string;
  worksCta: string;
  emailLabel: string;
  copy: string;
  copied: string;
}

/* ─── Services FAQ ─── */

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqDictionary {
  title: string;
  titleAccent: string;
  description: string;
  items: FaqItem[];
}

/* ─── About page ─── */

export interface TeamMemberCopy {
  name: string;
  role: string;
}

export interface StatCopy {
  value: string;
  label: string;
}

export interface PrincipleCopy {
  title: string;
  description: string;
}

export interface AboutPageDictionary {
  title: string;
  eyebrow: string;
  statementBold: string;
  statementRest: string;
  intro: string;
  context: string;
  bannerEyebrow: string;
  bannerTitle: string;
  bannerAlt: string;
  storyEyebrow: string;
  storyLead: string;
  storyBody: string;
  teamEyebrow: string;
  team: TeamMemberCopy[];
  stats: StatCopy[];
  approachTitle: string;
  approachTitleAccent: string;
  approachBody: string;
  approachCta: string;
  mapAlt: string;
  clientsTitle: string;
  clientsYears: string;
  essenceEyebrow: string;
  essenceTitle: string;
  principles: PrincipleCopy[];
}

/* ─── Services page ─── */

export interface ServicePageBlock {
  title: string;
  subtitle: string;
  delivery: string;
  description: string;
  features: string[];
  imageAlt: string;
  cta: string;
  whatsappMessage: string;
}

export interface ServicesPageDictionary {
  titleLine: string;
  titleAccent: string;
  titleTail: string;
  intro: string;
  deliveryPrefix: string;
  deliverablesLabel: string;
  photoSessions: PhotoSessionsDictionary;
  services: ServicePageBlock[];
}

export interface PhotoSessionsDictionary {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  caption: string;
  whatsappMessage: string;
  nextPhoto: string;
  dragHint: string;
}

/* ─── Portfolio page ─── */

export interface PortfolioFiltersDictionary {
  all: string;
  production: string;
  photography: string;
  branding: string;
  content: string;
}

export interface PortfolioPageDictionary {
  label: string;
  projectSingular: string;
  projectPlural: string;
  title: string;
  titleAccent: string;
  descriptionBold: string;
  descriptionRest: string;
  filtersAria: string;
  filters: PortfolioFiltersDictionary;
  empty: string;
  viewProject: string;
  detailSpecs: string;
  detailClient: string;
  detailYear: string;
  detailCategory: string;
  detailServices: string;
  detailTeam: string;
  detailGallery: string;
  nextProject: string;
  allProjects: string;
  backToPortfolio: string;
  closeImage: string;
  previousImage: string;
  nextImage: string;
  playVideo: string;
}

/* ─── News page ─── */

export interface NewsPageDictionary {
  title: string;
  statementBold: string;
  statementRest: string;
  context: string;
  empty: string;
  backToNews: string;
  aboutLabel: string;
  aboutBody: string;
  aboutMore: string;
  topicsLabel: string;
  tocAria: string;
  indexLabel: string;
  authorsLabel: string;
  shareLabel: string;
  readingTimeSuffix: string;
  teamLabel: string;
  shareOnX: string;
  shareOnWhatsApp: string;
  shareOnFacebook: string;
  shareOnInstagram: string;
  shareOnLinkedIn: string;
  copyLink: string;
  copiedLink: string;
}

/* ─── Contact page ─── */

export interface ContactPageDictionary {
  title: string;
  statementBold: string;
  statementRest: string;
  teamRole: string;
  successTitle: string;
  /** Contains a `{name}` token; replace it with ", Name" or "". */
  successBody: string;
  sendAnother: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  messagePlaceholder: string;
  submit: string;
  submitting: string;
  disclaimer: string;
  directEmailLabel: string;
  whatsappLabel: string;
  copyEmailTitle: string;
}

/* ─── Root ─── */

export interface Dictionary {
  nav: NavDictionary;
  footer: FooterDictionary;
  hero: HeroDictionary;
  aboutTeaser: AboutTeaserDictionary;
  studioStrip: StudioStripDictionary;
  clientsStats: ClientsStatsDictionary;
  services: ServicesTeaserDictionary;
  whyUmp: WhyUmpDictionary;
  showcase: ShowcaseDictionary;
  videoShowcase: VideoShowcaseDictionary;
  teamTeaser: TeamTeaserDictionary;
  testimonials: TestimonialsDictionary;
  ctaFinal: CtaFinalDictionary;
  faq: FaqDictionary;
  laFamily: LaFamilyDictionary;
  equipmentShowcase: EquipmentShowcaseDictionary;
  digitalSolutions: DigitalSolutionsDictionary;
  digitalCombos: DigitalCombosDictionary;
  communityCta: CommunityCTADictionary;
  aboutPage: AboutPageDictionary;
  servicesPage: ServicesPageDictionary;
  portfolioPage: PortfolioPageDictionary;
  newsPage: NewsPageDictionary;
  contactPage: ContactPageDictionary;
}
