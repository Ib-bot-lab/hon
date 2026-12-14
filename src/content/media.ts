import type { Source, Text } from './site'
import { say, sources } from './site'

export type PhotoTopic = 'parliament' | 'education' | 'campaign' | 'health'
export type Photo = { src: string; width: number; height: number; caption: Text; credit: string; topic: PhotoTopic }

export const photos = {
  portrait: { src: '/img/portrait.jpg', width: 1067, height: 1079, caption: say('Hon. Abubakar Kabir Abubakar', 'Hon. Abubakar Kabir Abubakar'), credit: 'Daily Trust', topic: 'parliament' },
  school: { src: '/img/school.jpg', width: 1200, height: 675, caption: say('The rebuilt Hagagawa Mega Primary School', 'Sabuwar makarantar firamare ta Hagagawa'), credit: 'Leadership', topic: 'education' },
  plenary: { src: '/img/plenary.jpg', width: 1200, height: 675, caption: say('Speaking in the House of Representatives', 'Yana jawabi a Majalisar Wakilai'), credit: 'Legit.ng', topic: 'parliament' },
  committee: { src: '/img/committee.jpg', width: 1280, height: 853, caption: say('At a committee sitting', 'A zaman kwamiti'), credit: 'The Guardian Nigeria', topic: 'parliament' },
  floor: { src: '/img/floor.jpg', width: 960, height: 720, caption: say('On the floor of the House', 'A zauren Majalisa'), credit: 'Daily Trust', topic: 'parliament' },
  seated: { src: '/img/seated.jpg', width: 1080, height: 720, caption: say('During a House session', 'A lokacin zaman Majalisa'), credit: 'The Guardian Nigeria', topic: 'parliament' },
  briefing: { src: '/img/briefing.jpg', width: 720, height: 766, caption: say('At an official meeting', 'A wani taro'), credit: 'Blueprint', topic: 'campaign' },
  blue: { src: '/img/blue.jpg', width: 1012, height: 1063, caption: say('At a public event', 'A wani taron jama’a'), credit: 'Daily Trust', topic: 'campaign' },
  scholarOne: { src: '/img/scholar-1.jpg', width: 1500, height: 1000, caption: say('With a returning Master’s graduate, October 2026', 'Tare da wanda ya kammala Masters, Oktoba 2026'), credit: 'Mario Photography / Daily Trust', topic: 'education' },
  scholarTwo: { src: '/img/scholar-2.jpg', width: 1050, height: 700, caption: say('Celebrating overseas graduates in Bichi', 'Murnar waɗanda suka yi karatu a waje'), credit: 'Mario Photography / Leadership', topic: 'education' },
  sendoff: { src: '/img/sendoff.jpg', width: 1500, height: 906, caption: say('With scholarship students', 'Tare da ɗaliban tallafin karatu'), credit: 'Prime Time News', topic: 'education' },
  cheque: { src: '/img/cheque.jpg', width: 1500, height: 991, caption: say('₦25.85 million for postgraduate students, July 2026', 'Naira miliyan 25.85 ga ɗalibai, Yuli 2026'), credit: 'The Guardian Nigeria', topic: 'education' },
  doctorate: { src: '/img/doctorate.jpg', width: 1280, height: 853, caption: say('Honorary doctorate, Federal University Dutsin-Ma', 'Digirin girmamawa, Jami’ar Dutsin-Ma'), credit: 'Leadership', topic: 'education' },
  fudma: { src: '/img/fudma.jpg', width: 569, height: 470, caption: say('Convocation day, November 2024', 'Ranar yaye ɗalibai, Nuwamba 2024'), credit: 'The Guardian Nigeria', topic: 'education' },
  kashere: { src: '/img/kashere.jpg', width: 984, height: 656, caption: say('A second honorary doctorate, July 2025', 'Digirin girmamawa na biyu, Yuli 2025'), credit: 'Factsheet', topic: 'education' },
  kasherePortrait: { src: '/img/kashere-portrait.jpg', width: 651, height: 656, caption: say('In academic dress', 'Cikin kayan jami’a'), credit: 'Leadership', topic: 'education' },
  health: { src: '/img/health.jpg', width: 1606, height: 850, caption: say('Commissioning health workers, July 2026', 'Ƙaddamar da ma’aikatan lafiya, Yuli 2026'), credit: 'Abbalolo Photography / The Guardian Nigeria', topic: 'health' },
  rally: { src: '/img/rally.jpg', width: 1080, height: 720, caption: say('With Governor Abba Kabir Yusuf', 'Tare da Gwamna Abba Kabir Yusuf'), credit: 'Kano State Government / Daily Trust', topic: 'campaign' },
  president: { src: '/img/president.jpg', width: 720, height: 480, caption: say('With President Bola Ahmed Tinubu', 'Tare da Shugaba Bola Ahmed Tinubu'), credit: 'Leadership', topic: 'campaign' },
  primary: { src: '/img/primary.jpg', width: 1280, height: 852, caption: say('At the APC affirmation in Bichi, May 2026', 'Taron tabbatar da ɗan takara, Mayu 2026'), credit: 'Kano State Government / Independent Mirror', topic: 'campaign' },
  meeting: { src: '/img/meeting.jpg', width: 1080, height: 810, caption: say('With Kano APC leaders, October 2026', 'Tare da shugabannin APC na Kano'), credit: 'Daily Nigerian', topic: 'campaign' },
} satisfies Record<string, Photo>

export const topics: { id: PhotoTopic | 'all'; label: Text }[] = [
  { id: 'all', label: say('All photos', 'Duka hotuna') },
  { id: 'parliament', label: say('Parliament', 'Majalisa') },
  { id: 'education', label: say('Education', 'Ilimi') },
  { id: 'health', label: say('Health', 'Lafiya') },
  { id: 'campaign', label: say('Campaign', 'Kamfen') },
]

export type Article = { date: string; title: Text; summary: Text; photo: Photo; source: Source }

export const articles: Article[] = [
  { date: '2026-11-02', photo: photos.meeting, source: sources.meeting, title: say('Forty candidates, one room in Bichi', '’Yan takara arba’in a ɗaki ɗaya'), summary: say('He hosts APC state lawmakers and candidates at his Bichi office to coordinate the 2027 campaign.', 'Ya karɓi baƙuncin ’yan majalisa da ’yan takarar APC a ofishinsa na Bichi don shirin 2027.') },
  { date: '2026-10-06', photo: photos.scholarOne, source: sources.scholars, title: say('21 come home with Master’s degrees. 38 set off.', '21 sun dawo da Masters. 38 za su tafi.'), summary: say('The first overseas scholars return to Bichi and six have secured federal jobs.', 'Rukunin farko sun dawo Bichi, shida sun samu aikin gwamnatin tarayya.') },
  { date: '2026-08-10', photo: photos.blue, source: sources.fagolo, title: say('Light, water and new roads reach Fagolo', 'Wuta, ruwa da hanyoyi sun isa Fagolo'), summary: say('Councillors list electricity, a solar borehole, a mosque, an Islamiyya school and several roads.', 'Kansiloli sun lissafa wuta, rijiyar sola, masallaci, Islamiyya da hanyoyi.') },
  { date: '2026-07-27', photo: photos.health, source: sources.clinics, title: say('120 health workers start in local clinics', 'Ma’aikatan lafiya 120 sun fara aiki'), summary: say('Temporary staff are commissioned, and he sets out plans for a teaching hospital.', 'An ƙaddamar da ma’aikata, kuma ya bayyana shirin asibitin koyarwa.') },
  { date: '2026-07-15', photo: photos.cheque, source: sources.postgraduate, title: say('₦25.85 million for 122 postgraduates', 'Naira miliyan 25.85 ga ɗalibai 122'), summary: say('The fourth edition supports Master’s and PhD students across Nigeria.', 'Karo na huɗu na tallafa wa ɗaliban Masters da PhD.') },
  { date: '2026-05-17', photo: photos.primary, source: sources.candidate, title: say('All 11 wards back him for 2027', 'Mazaɓu 11 duka sun goya masa baya'), summary: say('Every APC ward chairman in Bichi endorses him as the sole candidate.', 'Duk shugabannin APC na mazaɓu sun amince da shi shi kaɗai.') },
  { date: '2026-01-30', photo: photos.school, source: sources.school, title: say('A 1930 school rises again', 'Makarantar 1930 ta sake tashi'), summary: say('Hagagawa Primary reopens with a library, computer lab and mini-stadium.', 'An buɗe Hagagawa da ɗakin karatu, kwamfuta da ƙaramin filin wasa.') },
  { date: '2024-11-03', photo: photos.doctorate, source: sources.fudma, title: say('A university names a hall after him', 'Jami’a ta sa wa ɗaki sunansa'), summary: say('Dutsin-Ma awards an honorary doctorate and names a 200-seat auditorium for him.', 'Dutsin-Ma ta ba shi digirin girmamawa kuma ta sa wa ɗakin taro sunansa.') },
]
