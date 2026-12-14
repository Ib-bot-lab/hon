export type Lang = 'en' | 'ha'
export type Text = Record<Lang, string>

/** Midnight in Nigeria (WAT) on the date in INEC's revised timetable. */
export const ELECTION_DATE = new Date('2027-01-16T00:00:00+01:00')

/** Turn off once his team has approved the site. */
export const IS_DRAFT = true

/** Campaign number, digits only with country code. Empty hides the contact button. */
export const CAMPAIGN_WHATSAPP = ''

export const ui = {
  draft: {
    en: 'Draft for review. Not yet approved by the campaign.',
    ha: 'Daftari ne don dubawa. Ba a amince da shi ba tukuna.',
  },
  placeholder: { en: 'Placeholder portrait', ha: 'Hoton wucin gadi' },
  skip: { en: 'Skip to content', ha: 'Tsallaka zuwa bayani' },
  navStory: { en: 'His story', ha: 'Tarihinsa' },
  navRecord: { en: 'Record', ha: 'Ayyuka' },
  navNext: { en: 'What’s next', ha: 'Mai zuwa' },
  navGallery: { en: 'Photos', ha: 'Hotuna' },
  heroKicker: { en: 'APC · House of Representatives', ha: 'APC · Majalisar Wakilai' },
  heroLine: { en: 'Keep Bichi building.', ha: 'Mu ci gaba da gina Bichi.' },
  heroBody: {
    en: 'Re-elect Hon. Abubakar Kabir Abubakar for Bichi Federal Constituency.',
    ha: 'Ku sake zaɓen Hon. Abubakar Kabir Abubakar, Mazaɓar Tarayya ta Bichi.',
  },
  heroCta: { en: 'See his record', ha: 'Duba ayyukansa' },
  voteOn: { en: 'Vote 16 January 2027', ha: 'Zaɓe 16 ga Janairu 2027' },
  storyTitle: { en: 'From Bichi, for Bichi.', ha: 'Daga Bichi, don Bichi.' },
  storyBody: {
    en: 'Known at home as Abba Bichi, he was born in Bichi and went to school here before studying energy management in New York. Voters first sent him to Abuja in 2019. Today he chairs the House committee that handles the federal budget.',
    ha: 'An fi saninsa da Abba Bichi. An haife shi a Bichi, ya yi karatu a nan kafin ya tafi New York. An fara zaɓensa a 2019. Yau shi ne shugaban kwamitin kasafin kuɗi na Majalisar Wakilai.',
  },
  recordTitle: { en: 'Work you can count.', ha: 'Aikin da ake gani.' },
  nextTitle: { en: 'Next: a hospital that keeps care close to home.', ha: 'Gaba: asibiti kusa da gida.' },
  nextNote: {
    en: 'Announced in July 2026. Projects still need government approval.',
    ha: 'An sanar a Yuli 2026. Ana jiran amincewar gwamnati.',
  },
  galleryTitle: { en: 'On the road with Abba Bichi', ha: 'Tare da Abba Bichi' },
  days: { en: 'days until Bichi votes', ha: 'kwanaki kafin zaɓe' },
  today: { en: 'Bichi votes today', ha: 'Yau ake zaɓe' },
  past: { en: 'Thank you, Bichi', ha: 'Mun gode, Bichi' },
  ctaTitle: { en: 'Bring someone with you.', ha: 'Ka zo da wani.' },
  ctaBody: {
    en: 'Share this page with family and friends in Bichi.',
    ha: 'Aika wa ’yan uwa da abokai a Bichi.',
  },
  share: { en: 'Share on WhatsApp', ha: 'Aika ta WhatsApp' },
  contact: { en: 'Message the campaign', ha: 'Tuntuɓi kamfen' },
  sources: { en: 'Sources', ha: 'Majiyoyi' },
} satisfies Record<string, Text>

export type Milestone = { year: string; text: Text }

export const milestones: Milestone[] = [
  { year: '2019', text: { en: 'Elected to the House, and chairs the Committee on Works', ha: 'An zaɓe shi Majalisa, ya shugabanci kwamitin ayyuka' } },
  { year: '2023', text: { en: 'Becomes chairman of the Appropriations Committee', ha: 'Ya zama shugaban kwamitin kasafin kuɗi' } },
  { year: '2024', text: { en: 'Receives an honorary doctorate and the Reps of the Year award', ha: 'Ya samu digirin girmamawa da lambar yabo' } },
  { year: '2026', text: { en: 'Named APC’s sole candidate for Bichi', ha: 'Ya zama ɗan takarar APC ɗaya tilo a Bichi' } },
]

export type RecordItem = {
  id: 'education' | 'health' | 'classrooms'
  value: number
  suffix?: string
  title: Text
  body: Text
  image?: { src: string; alt: string; credit: string }
}

export const record: RecordItem[] = [
  {
    id: 'education',
    value: 122,
    title: { en: 'postgraduate scholarships', ha: 'tallafin karatun digiri na gaba' },
    body: {
      en: '₦25.85 million for Master’s and PhD students in the programme’s fourth edition. Another 21 constituents were sponsored to study in Malaysia.',
      ha: 'Naira miliyan 25.85 ga ɗaliban Masters da PhD a karo na huɗu. An kuma tura mutum 21 karatu Malaysia.',
    },
  },
  {
    id: 'health',
    value: 120,
    title: { en: 'health workers for local clinics', ha: 'ma’aikatan lafiya a asibitoci' },
    body: {
      en: 'Temporary staff commissioned in July 2026 for primary healthcare centres across Bichi.',
      ha: 'Ma’aikatan wucin gadi da aka ɗauka a Yuli 2026 don cibiyoyin lafiya a faɗin Bichi.',
    },
    image: {
      src: '/img/health.jpg',
      alt: 'Hon. Abubakar Kabir Abubakar, in a blue cap, with newly commissioned health workers',
      credit: 'Abbalolo Photography / The Guardian Nigeria',
    },
  },
  {
    id: 'classrooms',
    value: 500,
    suffix: '+',
    title: { en: 'classrooms built', ha: 'azuzuwa da aka gina' },
    body: {
      en: 'By his own account, across Bichi Local Government, along with 150 temporary teachers recruited for local schools.',
      ha: 'Kamar yadda ya bayyana, a faɗin ƙaramar hukumar Bichi, tare da malamai 150 na wucin gadi.',
    },
  },
]

export const nextSteps: Text[] = [
  { en: 'A teaching hospital in Bichi', ha: 'Asibitin koyarwa a Bichi' },
  { en: 'Bichi General Hospital upgraded, with dialysis and CT scanning', ha: 'Inganta Babban Asibitin Bichi da na’urar dialysis da CT' },
  { en: 'Danzabuwa and Saye clinics raised to general hospitals', ha: 'Ɗaga asibitocin Danzabuwa da Saye' },
]

export type Photo = { src: string; width: number; height: number; caption: Text; credit: string }

export const photos: Photo[] = [
  { src: '/img/rally.jpg', width: 1080, height: 720, caption: { en: 'With Governor Abba Kabir Yusuf', ha: 'Tare da Gwamna Abba Kabir Yusuf' }, credit: 'Kano State Government / Daily Trust' },
  { src: '/img/president.jpg', width: 720, height: 480, caption: { en: 'With President Bola Ahmed Tinubu', ha: 'Tare da Shugaba Bola Ahmed Tinubu' }, credit: 'Leadership' },
  { src: '/img/doctorate.jpg', width: 1280, height: 853, caption: { en: 'Honorary doctorate, Federal University Dutsin-Ma', ha: 'Digirin girmamawa, Jami’ar Tarayya Dutsin-Ma' }, credit: 'Leadership' },
  { src: '/img/meeting.jpg', width: 1080, height: 810, caption: { en: 'With Kano APC leaders, October 2026', ha: 'Tare da shugabannin APC na Kano' }, credit: 'Daily Nigerian' },
]

export const sources = [
  { label: 'Daily Trust', href: 'https://dailytrust.com/abubakar-kabir-emerges-as-apc-sole-rep-candidate-for-bichi-hails-tinubu-gov-yusuf/' },
  { label: 'Leadership: scholarships', href: 'https://leadership.ng/kano-rep-offers-postgraduate-scholarships-to-122-constituents/' },
  { label: 'Leadership: Malaysia', href: 'https://leadership.ng/hon-bichi-offers-scholarship-to-21-constituents-to-study-in-malaysia' },
  { label: 'The Guardian: health workers', href: 'https://guardian.ng/?p=2886290' },
]
