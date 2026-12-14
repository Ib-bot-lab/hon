export type Lang = 'en' | 'ha'
export type Text = Record<Lang, string>

/** Pairs an English line with its Hausa version. */
export const say = (en: string, ha: string): Text => ({ en, ha })

/** Midnight in Nigeria (WAT) on the date in INEC's revised timetable. */
export const ELECTION_DATE = new Date('2027-01-16T00:00:00+01:00')

/** Turn off once his team has approved the site. */
export const IS_DRAFT = true

/** Campaign number, digits only with country code. Empty hides the contact button. */
export const CAMPAIGN_WHATSAPP = ''

export const ui = {
  draft: say('Draft for review. Not yet approved by the campaign.', 'Daftari ne don dubawa. Ba a amince da shi ba tukuna.'),
  placeholder: say('Placeholder portrait', 'Hoton wucin gadi'),
  skip: say('Skip to content', 'Tsallaka zuwa bayani'),
  menu: say('Menu', 'Menu'),
  close: say('Close', 'Rufe'),
  heroKicker: say('APC · House of Representatives', 'APC · Majalisar Wakilai'),
  heroLine: say('Keep Bichi building.', 'Mu ci gaba da gina Bichi.'),
  heroBody: say(
    'Re-elect Hon. Abubakar Kabir Abubakar for Bichi Federal Constituency.',
    'Ku sake zaɓen Hon. Abubakar Kabir Abubakar, Mazaɓar Tarayya ta Bichi.',
  ),
  heroCta: say('See his work', 'Duba ayyukansa'),
  voteOn: say('Vote 16 January 2027', 'Zaɓe 16 ga Janairu 2027'),
  readMore: say('Read more', 'Ƙara karantawa'),
  sources: say('Sources', 'Majiyoyi'),
  days: say('days until Bichi votes', 'kwanaki kafin zaɓe'),
  today: say('Bichi votes today', 'Yau ake zaɓe'),
  past: say('Thank you, Bichi', 'Mun gode, Bichi'),
  closingTitle: say('Bring someone with you.', 'Ka zo da wani.'),
  closingBody: say('Share this page with family and friends in Bichi.', 'Aika wa ’yan uwa da abokai a Bichi.'),
  share: say('Share on WhatsApp', 'Aika ta WhatsApp'),
  contact: say('Message the campaign', 'Tuntuɓi kamfen'),
  notFound: say('This page doesn’t exist.', 'Babu wannan shafi.'),
  goHome: say('Go to the home page', 'Koma shafin farko'),
} satisfies Record<string, Text>

export const pages = [
  { path: '/about', label: say('About him', 'Game da shi') },
  { path: '/parliament', label: say('In Parliament', 'A Majalisa') },
  { path: '/projects', label: say('Projects', 'Ayyuka') },
  { path: '/plans', label: say('Plans', 'Shirye-shirye') },
  { path: '/news', label: say('News & photos', 'Labarai') },
  { path: '/join', label: say('Get involved', 'Shiga ciki') },
]

export type Source = { label: string; href: string }

export const sources = {
  school: { label: 'Leadership, Jan 2026', href: 'https://leadership.ng/kano-rep-bichi-rebuilds-school-engages-more-teachers/' },
  scholars: { label: 'Leadership, Oct 2026', href: 'https://leadership.ng/?p=721726' },
  postgraduate: { label: 'The Guardian, Jul 2026', href: 'https://guardian.ng/?p=2878820' },
  postgraduate2024: { label: 'Leadership, Sep 2024', href: 'https://leadership.ng/foundation-sponsors-200-postgraduate-scholars' },
  fudma: { label: 'Tribune, Nov 2024', href: 'https://tribuneonlineng.com/fudma-lauds-reps-members-giant-strides-in-education/' },
  clinics: { label: 'The Guardian, Jul 2026', href: 'https://guardian.ng/?p=2886290' },
  hospital: { label: 'Daily Trust', href: 'https://dailytrust.com/efforts-underway-to-upgrade-bichi-general-hospital-rep-abubakar/' },
  fagolo: { label: 'Triumph, Aug 2026', href: 'https://triumphnewspapers.ng/abba-bichis-development-projects-boost-fagolo-community-councillors/' },
  buses: { label: 'Blueprint, Jul 2025', href: 'https://blueprint.ng/rep-bichi-donates-13-buses-11-tractors-to-varsities-constituents/' },
  candidate: { label: 'Daily Trust, May 2026', href: 'https://dailytrust.com/abubakar-kabir-emerges-as-apc-sole-rep-candidate-for-bichi-hails-tinubu-gov-yusuf/' },
  award: { label: 'Daily Trust, 2024', href: 'https://dailytrust.com/rep-abubakar-kabir-bags-reps-of-the-year-2024-award' },
  budget: { label: 'ICIR, Dec 2023', href: 'https://www.icirnigeria.org/why-we-increased-budget-by-n1-2trn-appropriation-committee/' },
  profile: { label: 'Daily Trust, Oct 2026', href: 'https://dailytrust.com/?p=1965656' },
  worksBudget: { label: 'Peoples Gazette, Oct 2021', href: 'https://gazettengr.com/?p=56263' },
  wikipedia: { label: 'Wikipedia', href: 'https://en.wikipedia.org/wiki/Abubakar_Kabir_Abubakar' },
  meeting: { label: 'Tribune, Nov 2026', href: 'https://tribuneonlineng.com/2027-rep-bichi-meets-kano-apc-lawmakers-40-candidates-over-tinubu-yusufs-reelection/' },
} satisfies Record<string, Source>
