import type { Photo } from './media'
import type { Source, Text } from './site'
import { photos } from './media'
import { say, sources } from './site'

/* ---------- Home: one day in Bichi ---------- */


export type DayStop = {
  time: string
  title: Text
  body: Text
  facts: Text[]
  link: string
  photo?: Photo
  /** Headline figure for cards without a photo. */
  stat?: number
}

export const dayTitle = say('One day in Bichi', 'Yini ɗaya a Bichi')
export const dayIntro = say(
  'From first light to nightfall, the work that has changed daily life across the constituency.',
  'Daga asuba har dare, ayyukan da suka sauya rayuwa a mazaɓar.',
)

export const dayStops: DayStop[] = [
  {
    time: '05:45',
    title: say('Fagolo wakes to light and water', 'Fagolo ta tashi da wuta da ruwa'),
    body: say(
      'Before the call to prayer ends, the bulbs are on. Power lines now reach Fagolo, a solar borehole fills the buckets, and a new mosque stands beside an eight-classroom Islamiyya.',
      'Kafin a gama kiran sallah, fitilu sun kunna. Wuta ta isa Fagolo, rijiyar sola na ba da ruwa, sabon masallaci kuma yana tare da Islamiyya mai ajujuwa takwas.',
    ),
    facts: [say('Islamiyya classrooms', 'Ajujuwan Islamiyya'), say('Electricity extended', 'An kai wuta'), say('Solar borehole', 'Rijiyar sola')],
    link: '/projects/roads-and-power',
    stat: 8,
  },
  {
    time: '07:30',
    title: say('The school that nearly fell down', 'Makarantar da ta kusa rushewa'),
    body: say(
      'Hagagawa Primary opened in 1930 and was close to collapse. He was a pupil here himself. In January 2026 it reopened with a library, a computer lab and a mini-stadium.',
      'An buɗe Hagagawa a 1930, ta kusa rushewa. A nan ya yi firamare. A Janairu 2026 aka sake buɗe ta da ɗakin karatu, kwamfuta da filin wasa.',
    ),
    facts: [say('500 teachers employed', 'Malamai 500'), say('₦60,000 a month each', '₦60,000 a wata kowanne'), say('Library and computer lab', 'Ɗakin karatu da kwamfuta')],
    link: '/projects/education',
    photo: photos.school,
  },
  {
    time: '08:15',
    title: say('Thirteen buses leave for campus', 'Bas 13 zuwa jami’o’i'),
    body: say(
      'To ease the trip to class, in July 2025, nine institutions across Kano received new 16-seaters.',
      'Don sauƙaƙa zuwa makaranta, a Yuli 2025, makarantu tara a Kano suka samu sababbin bas.',
    ),
    facts: [say('new buses', 'sababbin bas'), say('9 institutions', 'Makarantu 9')],
    link: '/projects/farms-and-transport',
    stat: 13,
  },
  {
    time: '10:00',
    title: say('Someone is at the clinic', 'Akwai ma’aikaci a asibiti'),
    body: say(
      'A clinic without staff is just a building. In July 2026, 120 health workers took up posts at primary healthcare centres around Bichi.',
      'Asibiti babu ma’aikata gini ne kawai. A Yuli 2026, ma’aikatan lafiya 120 suka fara aiki a cibiyoyin lafiya na Bichi.',
    ),
    facts: [say('120 health workers', 'Ma’aikata 120'), say('4 dialysis machines', 'Na’urar dialysis 4'), say('Digital X-ray', 'X-ray na zamani')],
    link: '/projects/health',
    photo: photos.health,
  },
  {
    time: '13:20',
    title: say('A tractor for every ward', 'Tarakta ga kowace mazaɓa'),
    body: say(
      'Eleven tractors and four combine harvesters, shared across all 11 wards: one machine for each, and harvesters to share.',
      'Tarakta 11 da injin girbi 4 a mazaɓu 11: tarakta ɗaya ga kowacce.',
    ),
    facts: [say('tractors', 'tarakta'), say('4 combine harvesters', 'Injin girbi 4')],
    link: '/projects/farms-and-transport',
    stat: 11,
  },
  {
    time: '17:40',
    title: say('The road home is shorter', 'Hanyar gida ta gajarta'),
    body: say(
      'Village by village, the map is filling in. Councillors list new roads joining Fagolo, Kungu, Yatsi, Saye, Baura and their neighbours.',
      'Ƙauye bayan ƙauye, hanyoyi na haɗuwa. Kansiloli sun lissafa hanyoyin Fagolo, Kungu, Yatsi, Saye, Baura da maƙwabtansu.',
    ),
    facts: [say('rural road links', 'hanyoyin karkara'), say('Fagolo to Wajila', 'Fagolo zuwa Wajila'), say('Saye to Fatau and Kungu', 'Saye zuwa Fatau da Kungu'), say('Baura to Kadage', 'Baura zuwa Kadage')],
    link: '/projects/roads-and-power',
    stat: 7,
  },
  {
    time: '21:10',
    title: say('A flight out, and a promise to return', 'Tafiya, da alkawarin dawowa'),
    body: say(
      'Twenty-one young people flew to Malaysia and came home with Master’s degrees. Six already have federal jobs. Now 38 more are packing.',
      'Matasa 21 sun je Malaysia sun dawo da Masters. Shida sun samu aikin tarayya. Yanzu wasu 38 na shiri.',
    ),
    facts: [say('21 graduates home', '21 sun dawo'), say('38 leaving next', '38 za su tafi'), say('6 federal jobs', 'Ayyuka 6')],
    link: '/projects/education',
    photo: photos.scholarTwo,
  },
]

/* ---------- About ---------- */

export type Chapter = { mark: string; title: Text; body: Text[]; photos: Photo[] }

export const chapters: Chapter[] = [
  {
    mark: '1981',
    title: say('A son of Bichi', 'Ɗan Bichi'),
    body: [
      say('Abubakar Kabir Abubakar was born in Bichi on 2 October 1981. Almost everyone here calls him Abba Bichi.', 'An haifi Abubakar Kabir Abubakar a Bichi ranar 2 ga Oktoba 1981. Kusan kowa yana kiransa Abba Bichi.'),
      say('Public service ran in the family. His father, Alhaji Kabiru Abubakar, chaired Bichi Local Government and later served as a state commissioner.', 'Hidimar jama’a gado ce. Mahaifinsa, Alhaji Kabiru Abubakar, ya shugabanci ƙaramar hukumar Bichi, daga baya ya zama kwamishina.'),
      say('He started at Hagagawa Primary School, then Government Junior Secondary School Bichi, and finished at Dawakin Tofa Science College.', 'Ya fara a firamaren Hagagawa, sannan GJSS Bichi, ya kammala a Kwalejin Kimiyya ta Dawakin Tofa.'),
    ],
    photos: [photos.blue],
  },
  {
    mark: 'NYC',
    title: say('An engineer’s training', 'Karatun injiniya'),
    body: [
      say('He studied at the New York Institute of Technology, taking a bachelor’s degree in interdisciplinary studies and a master’s in energy management.', 'Ya yi karatu a New York Institute of Technology, ya samu digiri na farko da Masters a fannin sarrafa makamashi.'),
      say('Power, roads and buildings became the language he would later use in Parliament.', 'Wuta, hanyoyi da gine-gine suka zama harshen da yake amfani da shi a Majalisa.'),
    ],
    photos: [photos.briefing],
  },
  {
    mark: '2019',
    title: say('Bichi sends him to Abuja', 'Bichi ta tura shi Abuja'),
    body: [
      say('Voters elected him to the House of Representatives on the APC ticket. INEC’s results give him 37,573 votes.', 'Masu zaɓe suka tura shi Majalisar Wakilai a jam’iyyar APC. Sakamakon INEC ya nuna ƙuri’u 37,573.'),
      say('In his first term he was handed the Committee on Works, overseeing the country’s biggest federal roads.', 'A zangonsa na farko aka ba shi kwamitin ayyuka, mai kula da manyan hanyoyin tarayya.'),
    ],
    photos: [photos.floor, photos.plenary],
  },
  {
    mark: '2023',
    title: say('The budget chair', 'Shugaban kasafin kuɗi'),
    body: [
      say('Re-elected, he became chairman of the Appropriations Committee, widely seen as one of the most influential posts in the House.', 'Da aka sake zaɓensa, ya zama shugaban kwamitin kasafin kuɗi, ɗaya daga cikin manyan muƙaman Majalisa.'),
      say('Every federal naira the House approves passes across that table first.', 'Duk kuɗin tarayya da Majalisa ke amincewa yana bi ta wannan kwamiti.'),
    ],
    photos: [photos.committee, photos.seated],
  },
  {
    mark: '2024',
    title: say('Doctor, twice over', 'Digirin girmamawa biyu'),
    body: [
      say('Federal University Dutsin-Ma gave him an honorary doctorate in engineering and named a 200-seat auditorium after him. Federal University Kashere followed in July 2025.', 'Jami’ar Dutsin-Ma ta ba shi digirin girmamawa a injiniya, ta sa wa ɗakin taro sunansa. Jami’ar Kashere ta biyo baya a Yuli 2025.'),
      say('Democracy Heroes Award Africa named him Reps of the Year 2024.', 'Democracy Heroes Award Africa ta ba shi lambar Reps of the Year 2024.'),
    ],
    photos: [photos.doctorate, photos.kashere, photos.kasherePortrait],
  },
  {
    mark: '2026',
    title: say('Back where he started', 'Inda ya fara'),
    body: [
      say('In January 2026 he cut the ribbon on a rebuilt Hagagawa: the same school where he once sat as a pupil.', 'A Janairu 2026 ya buɗe sabuwar Hagagawa: makarantar da ya yi karatu yana yaro.'),
      say('Four months later, all 11 APC ward chairmen in Bichi endorsed him to run again.', 'Bayan wata huɗu, duk shugabannin APC na mazaɓu 11 suka amince ya sake tsayawa.'),
    ],
    photos: [photos.school, photos.rally],
  },
]

/* ---------- Parliament ---------- */

export const budgetSteps: { title: Text; body: Text; his?: boolean }[] = [
  { title: say('The President proposes', 'Shugaban ƙasa ya gabatar'), body: say('Section 81 of the Constitution says the President must lay the year’s spending plan before the National Assembly.', 'Sashe na 81 na kundin tsarin mulki ya ce Shugaba ya gabatar da kasafin shekara ga Majalisa.') },
  { title: say('Committees question', 'Kwamitoci su tambaya'), body: say('Each committee calls in its ministries and asks what every line is for.', 'Kowane kwamiti ya kira ma’aikatunsa ya tambayi amfanin kowane layi.') },
  { title: say('Appropriations puts it together', 'Kwamitin kasafi ya haɗa'), body: say('His committee collects every recommendation and turns them into one bill. The chairman coordinates; he cannot decide alone.', 'Kwamitinsa ya tattara shawarwari ya mai da su ƙudiri ɗaya. Shugaba yana daidaitawa; ba shi kaɗai ke yanke hukunci ba.'), his: true },
  { title: say('Both chambers vote', 'Majalisu biyu su kaɗa ƙuri’a'), body: say('The House and the Senate must pass the same figures.', 'Majalisar Wakilai da ta Dattawa su amince da lissafi ɗaya.') },
  { title: say('It becomes law', 'Ya zama doka'), body: say('The President signs, and the money can be spent.', 'Shugaba ya sa hannu, a fara kashe kuɗin.') },
]

export const worksYears: Text[] = [
  say('Pressed contractors over slow work on the Abuja–Kano and Lagos–Ibadan roads and the Second Niger Bridge.', 'Ya matsa wa ’yan kwangila kan jinkirin hanyoyin Abuja–Kano, Lagos–Ibadan da gadar Niger ta biyu.'),
  say('Led a 2020 inquiry that questioned the cost of the Abuja–Kaduna–Kano road.', 'A 2020 ya jagoranci binciken tsadar hanyar Abuja–Kaduna–Kano.'),
  say('Called in 2021 for at least ₦500 billion more for roads.', 'A 2021 ya nemi ƙarin akalla Naira biliyan 500 don hanyoyi.'),
]

/* ---------- Projects ---------- */

export type Project = {
  slug: string
  title: Text
  lead: Text
  hero?: Photo
  facts: { value: string; label: Text }[]
  sections: { title: Text; body: Text; photo?: Photo }[]
  sources: Source[]
}

export const projects: Project[] = [
  {
    slug: 'education',
    title: say('Education', 'Ilimi'),
    lead: say('From a child’s first classroom to a Master’s degree abroad.', 'Daga ajin yaro na farko zuwa Masters a ƙasar waje.'),
    hero: photos.school,
    facts: [
      { value: '500', label: say('teachers employed', 'malaman da aka ɗauka') },
      { value: '₦360m', label: say('a year in teachers’ pay', 'albashin malamai a shekara') },
      { value: '59', label: say('Master’s scholars sent abroad in two batches', 'ɗaliban Masters a waje') },
      { value: '122', label: say('postgraduates backed in 2026', 'ɗaliban da aka tallafa a 2026') },
    ],
    sections: [
      { title: say('Hagagawa, rebuilt', 'Sabuwar Hagagawa'), body: say('Founded in 1930, the school was on the verge of collapse. It now has new classrooms, a computer lab, a library and a mini-stadium. He has pledged similar schools in Danzabuwa, Saye and Ciranci.', 'An kafa ta a 1930, ta kusa rushewa. Yanzu tana da sababbin ajujuwa, kwamfuta, ɗakin karatu da filin wasa. Ya yi alkawarin irinta a Danzabuwa, Saye da Ciranci.'), photo: photos.school },
      { title: say('A teacher in every room', 'Malami a kowane aji'), body: say('In January 2026 he announced 180 more teachers, bringing the total to 500. Each earns ₦60,000 a month, a bill of ₦30 million every month.', 'A Janairu 2026 ya sanar da ƙarin malamai 180, jimilla 500. Kowanne na karɓar ₦60,000 a wata, jimillar Naira miliyan 30.') },
      { title: say('Malaysia and back', 'Malaysia da dawowa'), body: say('Twenty-one students finished Master’s degrees in fields such as cybersecurity and software engineering. Six have federal jobs. A second batch of 38 was flagged off in October 2026.', 'Ɗalibai 21 sun kammala Masters a fannoni kamar tsaron yanar gizo da injiniyan manhaja. Shida sun samu aikin tarayya. An ƙaddamar da rukunin 38 a Oktoba 2026.'), photo: photos.scholarOne },
      { title: say('Four editions of postgraduate support', 'Tallafin karatu karo huɗu'), body: say('In 2024, 200 students were sponsored: 37 for PhDs and 163 for Master’s degrees. The fourth edition in 2026 shared ₦25.85 million among 122 more.', 'A 2024, an tallafa wa 200: 37 na PhD, 163 na Masters. Karo na huɗu a 2026 ya raba Naira miliyan 25.85 ga wasu 122.'), photo: photos.cheque },
    ],
    sources: [sources.school, sources.scholars, sources.postgraduate, sources.postgraduate2024],
  },
  {
    slug: 'health',
    title: say('Health', 'Lafiya'),
    lead: say('Care close enough to reach in time.', 'Kulawa kusa da kai kafin lokaci ya ƙure.'),
    hero: photos.health,
    facts: [
      { value: '120', label: say('temporary health workers', 'ma’aikatan lafiya') },
      { value: '40', label: say('oxygen machines installed', 'na’urorin iskar oxygen') },
      { value: '4', label: say('dialysis machines, with four more expected', 'na’urorin dialysis, huɗu na tafe') },
    ],
    sections: [
      { title: say('Staff for the clinics', 'Ma’aikata ga asibitoci'), body: say('The Kabir Abubakar Bichi Foundation commissioned 120 temporary workers for primary healthcare centres. He has asked Kano State to make them permanent.', 'Gidauniyar Kabir Abubakar Bichi ta ƙaddamar da ma’aikata 120. Ya roƙi gwamnatin Kano ta mai da su dindindin.'), photo: photos.health },
      { title: say('Bichi General, re-equipped', 'Sabon Babban Asibitin Bichi'), body: say('He says radiology equipment is in place: digital X-ray, 40 oxygen machines and four dialysis machines. A 64-slice CT scanner was still awaited in July 2026.', 'Ya ce an kammala kayan radiology: X-ray, oxygen 40 da dialysis huɗu. Ana jiran CT scan a Yuli 2026.') },
      { title: say('Why it matters', 'Me ya sa yake da muhimmanci'), body: say('The aim is to take pressure off the crowded referral hospitals in Kano city, so more people in Bichi can be treated near home.', 'Manufar ita ce rage cunkoso a asibitocin birnin Kano, don a yi wa mutanen Bichi magani kusa da gida.') },
    ],
    sources: [sources.clinics, sources.hospital],
  },
  {
    slug: 'roads-and-power',
    title: say('Roads, power & water', 'Hanyoyi, wuta da ruwa'),
    lead: say('Joining up the villages.', 'Haɗa ƙauyuka wuri guda.'),
    facts: [
      { value: '7', label: say('rural road links named by Fagolo councillors', 'hanyoyin karkara da kansiloli suka lissafa') },
      { value: '8', label: say('new Islamiyya classrooms in Fagolo', 'sababbin ajujuwan Islamiyya a Fagolo') },
    ],
    sections: [
      { title: say('A network of roads', 'Hanyoyi masu haɗuwa'), body: say('Fagolo to Wajila. Fagolo to Kungu and Yatsi. Saye to Fatau and Kungu. Baura to Kadage. Jauro to Yatsi. Fagolo to Jarkasa and Yallami.', 'Fagolo zuwa Wajila. Fagolo zuwa Kungu da Yatsi. Saye zuwa Fatau da Kungu. Baura zuwa Kadage. Jauro zuwa Yatsi. Fagolo zuwa Jarkasa da Yallami.') },
      { title: say('Lights on in Fagolo', 'Wuta a Fagolo'), body: say('Electricity has been extended to Fagolo, and a line to Kungu was nearing completion in August 2026.', 'An kai wuta Fagolo, kuma ta Kungu ta kusa kammala a Agusta 2026.') },
      { title: say('Water from the sun', 'Ruwa daga rana'), body: say('A solar-powered borehole gives Fagolo clean water without a fuel bill. The community also gained a mosque and an Islamiyya school.', 'Rijiyar sola na ba Fagolo ruwa ba tare da sayen mai ba. An kuma gina masallaci da Islamiyya.') },
    ],
    sources: [sources.fagolo],
  },
  {
    slug: 'farms-and-transport',
    title: say('Farms & transport', 'Noma da sufuri'),
    lead: say('Machines that save people time.', 'Injinan da ke ceton lokaci.'),
    facts: [
      { value: '11', label: say('tractors', 'tarakta') },
      { value: '4', label: say('combine harvesters', 'injin girbi') },
      { value: '13', label: say('campus buses', 'bas na makarantu') },
    ],
    sections: [
      { title: say('One for every ward', 'Ɗaya ga kowace mazaɓa'), body: say('Eleven tractors went to Bichi’s 11 wards in July 2025, with four combine harvesters shared across the local government.', 'Tarakta 11 sun je mazaɓu 11 a Yuli 2025, tare da injinan girbi huɗu.') },
      { title: say('Students on the move', 'Ɗalibai a hanya'), body: say('Thirteen 16-seat buses went to nine universities and colleges, including Bayero University, Kano Polytechnic and FCE (Technical) Bichi.', 'Bas 13 sun je jami’o’i da kwalejoji tara, ciki har da Bayero, Kano Poly da FCE Bichi.') },
    ],
    sources: [sources.buses],
  },
]

/* ---------- Plans ---------- */

export type Plan = { title: Text; body: Text; status: Text }

export const plans: Plan[] = [
  { title: say('A teaching hospital in Bichi', 'Asibitin koyarwa a Bichi'), body: say('He is working with the Minister of Health and Aminu Kano Teaching Hospital to bring one here.', 'Yana aiki da Ministan Lafiya da Asibitin Aminu Kano don kawo shi.'), status: say('Awaiting the President’s approval', 'Ana jiran amincewar Shugaba') },
  { title: say('Bichi General becomes a specialist hospital', 'Babban Asibitin Bichi ya zama na ƙwararru'), body: say('A CT scanner, more dialysis machines and a modern operating theatre.', 'CT scan, ƙarin dialysis da ɗakin tiyata na zamani.'), status: say('Equipment partly installed', 'An fara sa kayan aiki') },
  { title: say('Two clinics grow up', 'Asibitoci biyu su girma'), body: say('Danzabuwa and Saye health centres raised to general hospitals.', 'Ɗaga Danzabuwa da Saye zuwa manyan asibitoci.'), status: say('Requested from Kano State', 'An nema daga gwamnatin Kano') },
  { title: say('Three more model schools', 'Ƙarin makarantu uku'), body: say('Schools like Hagagawa for Danzabuwa, Saye and Ciranci.', 'Makarantu irin Hagagawa a Danzabuwa, Saye da Ciranci.'), status: say('Pledged January 2026', 'Alkawarin Janairu 2026') },
  { title: say('Power to more villages', 'Wuta ga ƙarin ƙauyuka'), body: say('Finish the Kungu line and keep extending to neighbouring communities.', 'Kammala layin Kungu da ci gaba zuwa maƙwabta.'), status: say('Kungu nearly complete', 'Kungu ta kusa kammala') },
  { title: say('38 new Master’s graduates', 'Sababbin Masters 38'), body: say('The second overseas scholarship batch is on its way.', 'Rukuni na biyu na karatu a waje yana tafe.'), status: say('Flagged off October 2026', 'An ƙaddamar Oktoba 2026') },
]
