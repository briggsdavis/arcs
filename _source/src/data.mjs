export const site = {
  url: 'https://arcs-resilience.org',
  name: 'ARCS Consortium',
  linkedin: 'https://www.linkedin.com/company/arcs-consortium/posts/',
  email: 'renata.jagustovic@nrc.no',
}

// Home page counters. `value` is what the number counts up to.
export const stats = [
  { value: 2, suffix: '', label: 'Current countries of operation' },
  { value: 18, suffix: '', label: 'Partner organisations' },
  { value: 100000, suffix: '', label: 'Farmers targeted' },
]

// Current Operations section on the home page
export const operations = [
  { name: 'Malawi', map: 'malawi',
    text: 'Over 80 percent of Malawi’s population depends on rainfed agriculture, and delayed rains, prolonged dry spells and crop failure are pushing millions into food insecurity. ARCS works in four districts: Rumphi, Mzimba, Ntchisi and Machinga.' },
  { name: 'Ethiopia', map: 'ethiopia', credit: 'District boundaries: OCHA, CC BY-IGO',
    text: 'Droughts, floods and conflict threaten smallholder livelihoods, with over 10 million people affected by food insecurity. ARCS builds resilience through tailored climate information in Tigray, Amhara, Oromia and Southern Ethiopia.' },
]

// Ethiopian woredas (districts) on the home page map, north to south: [name, Amharic name, region].
// Outlines are in ethiopia-map.json under the same English names. Amharic spellings need checking by a native reader.
export const woredas = [
  ['Adwa', 'አድዋ', 'Tigray'],
  ['Zana', 'ዛና', 'Tigray'],
  ['Abergelle', 'አበርገሌ', 'Amhara'],
  ['Sahila', 'ሰሃላ', 'Amhara'],
  ['Ziquala', 'ዝቋላ', 'Amhara'],
  ['Tsagbji', 'ፃግብጂ', 'Amhara'],
  ['Dehana', 'ደሃና', 'Amhara'],
  ['Gazgiblla', 'ጋዝጊብላ', 'Amhara'],
  ['Menz Mama', 'መንዝ ማማ', 'Amhara'],
  ['Menz Lalo', 'መንዝ ላሎ', 'Amhara'],
  ['Kimbibit', 'ኪምቢቢት', 'Oromia'],
  ['Aleltu', 'አለልቱ', 'Oromia'],
  ['Gimbichu', 'ጊምቢቹ', 'Oromia'],
  ["Ada'a", 'አድአ', 'Oromia'],
  ['Boloso Sore', 'ቦሎሶ ሶሬ', 'South Ethiopia'],
  ['Boloso Bombe', 'ቦሎሶ ቦምቤ', 'South Ethiopia'],
]

// SAMPLE CONTENT: placeholder names and shapes on the Malawi map until ARCS sends the real list: [name, line below it].
// Replace these together with the shapes of the same names in malawi-map.json.
export const malawiDistricts = ['Rumphi', 'Mzimba', 'Ntchisi', 'Machinga'].flatMap((area, a) => [1, 2, 3].map((n) => [`Sample district ${a * 3 + n}`, area]))

// ARCS Approach wheel, clockwise from the top. `lines` is the wording inside the segment; `at` is where it sits.
export const approach = [
  { title: 'Understanding the context', lines: ['Understanding', 'the context'], at: [1071, 380], by: ['cmi'],
    text: ['Good climate services start with how decisions are really made. ARCS studies local institutions, decision-making processes and what smallholder farmers need from a forecast.', 'In August 2024, fieldwork in Malawi engaged over 140 participants through 55 group interviews and meetings with NGOs, government and universities. Institutional mapping reports now cover both countries.'] },
  { title: 'CIS co-production and development', lines: ['CIS co-production', 'and development'], at: [1176, 675], by: ['norce', 'norcap'],
    text: ['Climate information services (CIS) are developed together with the national meteorological services, DCCMS in Malawi and EMI in Ethiopia, so forecasts are timely, local and lasting.', 'Reviews of existing forecasts showed gaps in predicting when rains begin and when dry spells will hit. A prototype forecast tool is being developed in response.'] },
  { title: 'Delivery to end-users and integration with existing programs', lines: ['Delivery to end-', 'users and', 'integration with', 'existing programs'], at: [888, 924], by: ['df-tagline'],
    text: ['ARCS works through existing structures such as extension officers, district forums and local partners to bring advice directly to farmers.', 'Practical support goes with it. In Ethiopia this has included improved seeds, tools and irrigation pumps, alongside climate advisory training for government experts.'] },
  { title: 'Impact Evaluation', lines: ['Impact', 'Evaluation'], at: [594, 687], by: ['cmi'],
    text: ['A rigorous evaluation, using a randomised control trial, tests what difference the programme makes and whether it can be scaled.', 'The team works with local experts to survey carefully chosen villages and households, so that the comparison is fair and the results are meaningful.'] },
  { title: 'Long-term capacity building and sustainability', lines: ['Long-term', 'capacity building', 'and sustainability'], at: [705, 380], by: ['norcap'],
    text: ['For services to last, national institutions need to own them. ARCS strengthens skills and shares knowledge so the work continues beyond the project.', 'In Malawi, climate communication experts have been deployed to the national meteorological service, training staff and helping updates reach communities by radio and mobile in local languages.'] },
]

// "What this looks like in practice" on the ARCS Information page
export const practice = [
  { title: 'Forecast', image: 'afms-engineer', alt: 'An engineer connecting cables in a server rack', text: 'National meteorological services turn climate data into forecasts, backed by stronger technology and training.' },
  { title: 'Advice', image: 'mary-group', alt: 'A group talking together under trees in a Malawian village', text: 'Forecasts become practical advice that communities, extension officers and Lead Farmers can discuss and share.' },
  { title: 'Action', image: 'christina-crop', alt: 'A smiling farmer tending young vegetable plants', text: 'Farmers use that advice to decide what to plant, when to plant it and how to look after their soil.' },
]

// Who We Are page: one section per partner group
export const groups = [
  { id: 'consortium', title: 'Consortium members', button: 'Meet the consortium members',
    text: 'Four Norwegian organisations guide the work of ARCS. NORCAP leads the consortium and helps national institutions build lasting skills. CMI and NORCE bring the research, from climate science and forecasting to measuring impact. The Development Fund of Norway helps turn that knowledge into practical support that reaches farmers.' },
  { id: 'malawi', title: 'Malawi partners', button: 'Meet the Malawi partners',
    text: 'In Malawi, the national meteorological service and the Ministry of Agriculture work alongside farmer, environmental, academic and advisory organisations. Together they help shape forecasts around local needs and carry clear advice through extension officers and district forums to farming communities in Rumphi, Mzimba, Ntchisi and Machinga.' },
  { id: 'ethiopia', title: 'Ethiopia partners', button: 'Meet the Ethiopia partners',
    text: 'In Ethiopia, the national meteorology institute and the Ministry of Agriculture work with development organisations that have deep roots in rural communities. Together they connect climate information with training, tools and support for farming families in Tigray, Amhara, Oromia and Southern Ethiopia.' },
]

// SAMPLE CONTENT: placeholder people on the Who We Are page until ARCS sends the real ones.
// For a photo, add `photo: 'name'` (name.webp and name-sm.webp in public/images/photos). `linkedin` is the person's own profile;
// without it the icon opens the ARCS page. Once these are real, remove `index: false` from this page in build.mjs so search engines list it.
const sampleBio = 'This is a sample biography. Use two or three sentences to introduce this person: what they do in the consortium, the experience they bring, and what they are working on in Malawi and Ethiopia.'
const sample = (count) => Array.from({ length: count }, () => ({ name: 'Name Surname', title: 'Job title', organisation: 'Organisation', bio: sampleBio }))
export const team = [
  { title: 'Steering committee', members: sample(2) },
  { title: 'Global team', members: sample(3) },
  { title: 'Malawi team', members: sample(3) },
  { title: 'Ethiopia team', members: sample(3) },
  { title: 'Researchers', members: sample(3) },
]

// Filter buttons on the partners page
export const partnerFilters = [['all', 'All'], ['malawi', 'Malawi'], ['ethiopia', 'Ethiopia'], ['consortium', 'Consortium Members']]

// LinkedIn posts shown above the feed on the updates page, newest first.
// `id` is the number in the LinkedIn embed code and `height` is the embed height.
export const linkedinPosts = [
  { id: '7529520985516089344', height: 1029, title: 'Dry-Spell Outlook for Malawi' },
  { id: '7524133522572275714', height: 1657, title: 'ARCS partners take stock as Phase II approaches' },
  { id: '7513208338659336192', height: 1447, title: 'AI-powered agrometeorological advisories' },
  { id: '7501592976813461504', height: 1384, title: 'From forecast to action: National Climate Outlook Forum' },
]

export const partners = [
  { group: 'consortium', logo: 'norcap', name: 'NORCAP', country: 'Norway', type: 'NGO', url: 'https://www.nrc.no/norcap',
    text: 'NORCAP works to improve aid to better protect and empower people affected by crisis and climate change, by providing expertise and solutions to humanitarian, development and peacebuilding partners. It is part of the Norwegian Refugee Council.' },
  { group: 'consortium', logo: 'cmi', name: 'Chr. Michelsen Institute (CMI)', country: 'Norway', type: 'Research institute', url: 'https://www.cmi.no/',
    text: 'CMI is an independent development research institute in Norway. With a staff of 100 people, it generates knowledge that can be used to fight poverty, advance human rights, and promote sustainable social development.' },
  { group: 'consortium', logo: 'norce', name: 'Norwegian Research Centre (NORCE)', country: 'Norway', type: 'Research institute', url: 'https://www.norceresearch.no/',
    text: 'NORCE is an independent research institute that conducts research for both public and private sectors. It delivers research and innovation in energy, health care, climate, the environment, society and technology.' },
  { group: 'consortium', logo: 'df', name: 'Development Fund of Norway', country: 'Norway', type: 'NGO', url: 'https://www.utviklingsfondet.no/en',
    text: 'The Development Fund works to combat hunger and poverty. It strengthens small-scale farmers when climate change leads to extreme weather, and reaches half a million people every year in Africa, Asia, and Central America.' },

  { group: 'malawi', logo: 'dccms', name: 'Department of Climate Change and Meteorological Services (DCCMS)', country: 'Malawi', type: 'Government',
    text: 'DCCMS monitors, analyses, and provides timely weather and climate information to support early warning systems, guide decision-making across key socio-economic sectors, and contribute to national development.' },
  { group: 'malawi', logo: 'malawi', name: 'Ministry of Agriculture, Malawi', country: 'Malawi', type: 'Government',
    text: "The central government ministry responsible for Malawi's agricultural sector. Its mission includes increasing agricultural productivity, ensuring food security, promoting sustainable development, and fostering economic growth." },
  { group: 'malawi', logo: 'cepa', name: 'Centre for Environmental Policy and Advocacy (CEPA)', country: 'Malawi', type: 'NGO', url: 'https://cepa.org.mw/',
    text: 'CEPA is a policy research and advocacy organization dedicated to sustainable environmental management in Malawi, with programs focused on natural resource conservation, climate action, and biodiversity protection.' },
  { group: 'malawi', logo: 'fum', name: 'Farmers Union of Malawi (FUM)', country: 'Malawi', type: 'NGO', url: 'https://www.farmersunionofmalawi.org/',
    text: 'A farmer-owned and farmer-governed institution established in 2003. It promotes and safeguards the interests of all farmers in Malawi through advocacy, farmer organization, agribusiness and market development.' },
  { group: 'malawi', logo: 'tlc', name: 'Total LandCare (TLC)', country: 'Malawi', type: 'NGO',
    text: 'A leading non-profit working to transform rural households into prosperous communities on healthy lands across Southern Africa, through sustainable agriculture, land restoration, and community development.' },
  { group: 'malawi', logo: 'must', name: 'Malawi University of Science and Technology (MUST)', country: 'Malawi', type: 'Public university', url: 'https://www.must.ac.mw/about',
    text: "Malawi's fourth public university. It promotes the development, adaptation, transfer and application of science, technology and innovation for the economic development of Malawi." },
  { group: 'malawi', logo: 'cdm', name: 'Centre for Development Management (CDM)', country: 'Malawi', type: 'Private', url: 'https://www.cdmconsultmw.com/index.php',
    text: 'A registered private consulting and learning centre offering policy and technical advice, capacity building and strategic development management services in rural development, education, gender, natural resources and agriculture.' },

  { group: 'ethiopia', logo: 'emi', name: 'Ethiopian Meteorology Institute (EMI)', country: 'Ethiopia', type: 'Government', url: 'https://www.ethiomet.gov.et/',
    text: 'EMI operates the national network of meteorological stations, collects and manages weather data, and provides forecasts and early warnings on adverse weather conditions to institutions and the general public.' },
  { group: 'ethiopia', logo: 'ethiopia', name: 'Ministry of Agriculture, Ethiopia', country: 'Ethiopia', type: 'Government',
    text: "The federal institution responsible for guiding Ethiopia's agricultural and rural development agenda, from food security and small-scale irrigation to early warning systems and training in agricultural technologies." },
  { group: 'ethiopia', logo: 'helvetas', name: 'Helvetas Ethiopia', country: 'Ethiopia', type: 'NGO',
    text: 'Helvetas supports disadvantaged people and communities who want to actively improve their living conditions, through partnership-based development cooperation and humanitarian aid in times of crisis.' },
  { group: 'ethiopia', logo: 'ide', name: 'iDE', country: 'Ethiopia', type: 'NGO',
    text: 'A global team of 1,200 changemakers united by the belief that one entrepreneur can transform a community. iDE offers the training, tools, and connections needed to grow livelihoods and build long-term resilience.' },
  { group: 'ethiopia', logo: 'orda', name: 'ORDA Ethiopia', country: 'Ethiopia', type: 'NGO',
    text: 'A prominent NGO dedicated to sustainable development in rural communities across Ethiopia. It focuses on natural resource management, agricultural development, water access, and rural infrastructure.' },
  { group: 'ethiopia', logo: 'rest', name: 'Relief Society of Tigray (REST)', country: 'Ethiopia', type: 'NGO',
    text: 'An Ethiopian grassroots organization established in 1978 and committed to working with the poorest communities. Today it is the largest operational NGO in the region, running relief, rehabilitation and development programs.' },
  { group: 'ethiopia', logo: 'tda', name: 'Tigrai Development Association (TDA)', country: 'Ethiopia', type: 'NGO', url: 'https://tda-int.org/',
    text: 'A non-profit established in 1989 by the Tigraian diaspora and headquartered in Mekele. TDA implements development initiatives in education, health, and community resilience across the Tigray region.' },
]

// Publications hosted elsewhere. Articles hosted on this site live in content/publications.
export const externalPublications = [
  { order: 3, title: 'Mapping the institutional landscape of climate service demand, development and delivery for agriculture in Malawi', category: 'Report', date: '2024', image: 'felix-seedlings', alt: 'A Lead Farmer tending tree seedlings in Malawi', url: 'https://hdl.handle.net/11250/3187164',
    excerpt: "A detailed map of the organisations, mandates and relationships that shape climate services for agriculture in Malawi. NORCE Report 8-2024." },
  { order: 4, title: 'Institutional mapping of the climate service value chain for agriculture in Ethiopia', category: 'Report', image: 'afms-ministry', alt: "ARCS and partner staff outside Ethiopia's Ministry of Agriculture", url: 'https://drive.google.com/file/d/1hWH_PFByIEBHweKInBFsTOyapLRPQnwm/view?usp=sharing',
    excerpt: 'The companion report for Ethiopia, showing how climate information moves from national institutions to the farmers who use it.' },
  { order: 5, title: 'Co-ordinating agricultural adaptation: seasonal forecasts and their influence on rural agricultural rhythms in Ethiopia', category: 'Journal article', date: 'July 2024', image: 'weather-seeds', alt: 'An open hand holding seeds used to read the coming season', url: 'https://doi.org/10.1177/0961463X241260554',
    excerpt: 'Research published in the journal Time & Society on how seasonal forecasts influence the rhythms of rural agriculture in Ethiopia.' },
]
export const featuredPublications = [1, 3, 5] // by `order`
export const featuredUpdates = [1, 2, 3]

export const faqs = [
  ['What is the ARCS Consortium?', 'ARCS stands for Agricultural Resilience through Climate Services. It is a consortium project that improves access to reliable climate information services so smallholder farmers in Malawi and Ethiopia can make informed agricultural decisions.'],
  ['Who leads and who funds ARCS?', 'NORCAP leads the consortium with the Chr. Michelsen Institute (CMI), NORCE and the Development Fund of Norway. The project is funded by the Norwegian Agency for Development Cooperation (Norad).'],
  ['Where does ARCS work?', 'In Malawi, ARCS works in Rumphi, Mzimba, Ntchisi and Machinga districts. In Ethiopia, it works in Tigray, Amhara, Oromia and Southern Ethiopia.'],
  ['What are climate information services?', 'They turn weather and climate data into forecasts and advice people can use. For a farmer, that can mean a seasonal forecast, a dry-spell warning or guidance on when to plant and which seed to choose.'],
  ['How does climate information reach farmers?', 'Through national and district forums, extension officers, community meetings, radio and voice messages on mobile phones. Lead Farmers also share advisories and climate-smart practices with others in their community.'],
  ['How does ARCS measure its impact?', 'CMI leads a rigorous impact evaluation using a randomised control trial, with surveys of selected villages and households in both countries.'],
  ['How can I contact or work with ARCS?', 'Email Consortium Manager Renata Jagustovic at <a href="mailto:renata.jagustovic@nrc.no">renata.jagustovic@nrc.no</a>, or follow the consortium on <a href="https://www.linkedin.com/company/arcs-consortium/posts/" target="_blank" rel="noopener">LinkedIn</a>.'],
]

// People to choose from on the contact page. The first one is shown by default.
export const people = [
  { id: 'consortium', name: 'Renata Jagustovic', role: 'Consortium Manager, ARCS, NORCAP', tab: 'Consortium Manager', email: 'renata.jagustovic@nrc.no', countries: 'Malawi and Ethiopia' },
  { id: 'malawi', name: 'Phillip Tegha', role: 'Malawi contact, ARCS', tab: 'Malawi', email: 'phillip@developmentfund.no', countries: 'Malawi' },
  { id: 'ethiopia', name: 'Deborah Jacqueline Smith', role: 'Ethiopia contact, ARCS', tab: 'Ethiopia', email: 'deborah@developmentfund.no', countries: 'Ethiopia' },
]

export const contacts = [
  { name: 'Jon Einar Flåtnes', role: 'Senior Researcher, CMI', email: 'joneinar.flatnes@cmi.no' },
  { name: 'Rondrotiana Barimalala', role: 'Senior Researcher, NORCE', email: 'ronb@norceresearch.no' },
  { name: 'Jesse Schrage', role: 'Senior Researcher, NORCE', email: 'jesc@norceresearch.no' },
]

// Photo and green text box above the footer. `at` is the part of the photo to keep in view (across, down); `phone` is the section height on phones, if not 760.
// `box`: 'top left', 'top right', 'bottom left', 'bottom right', or 'above' to put it before the photo. On tablets and phones, boxes on the photo sit at the bottom.
export const closingPhotos = {
  'felix-field': { at: '22% 0%', alt: 'A farmer breaking ground with a hoe beneath green hills' },
  'field-visit': { at: '50% 100%', phone: 860, alt: 'A group of people standing together at the far side of a green bean field' },
  'papaya-growers': { at: '52% 5%', phone: 860, alt: 'Two smiling farmers beside papaya trees heavy with fruit' },
  'farmers-embracing': { at: '54% 20%', alt: 'Two farmers embracing in a harvested field' },
  'farmer-looking-out': { at: '66% 15%', alt: 'A farmer looking out across a harvested field' },
  'farmer-red-dress': { at: '49% 45%', alt: 'A farmer in a red dress standing in a harvested maize field' },
  'farmers-smiling': { at: '48% 40%', alt: 'Two farmers laughing together in their field' },
  'farmer-with-phone': { at: '68% 45%', phone: 860, alt: 'A farmer using a mobile phone beside banana trees' },
  'farmers-holding-hands': { at: '74% 0%', phone: 640, alt: 'Two older farmers holding hands among trees' },
}
export const closings = {
  home: { photo: 'field-visit', box: 'bottom left', title: 'From national forecasts to everyday decisions', text: 'ARCS brings together meteorological services, ministries, researchers and farmers in Malawi and Ethiopia, so climate information reaches the people whose harvests depend on it.' },
  approach: { photo: 'felix-field', box: 'top right', title: 'A forecast only helps if it reaches the field', text: 'That is why ARCS works along the whole chain. We help national meteorological services improve their forecasts, turn those forecasts into local advice, and support farmers to act on it in time for the season ahead.' },
  partners: { photo: 'papaya-growers', box: 'top left', title: 'Stronger because we work together', text: 'Government services, NGOs, researchers and farmer organisations each bring something different. Together, they turn climate information into practical support for smallholder farmers.' },
  updates: { photo: 'farmers-embracing', box: 'top left', title: 'Farmers learning from farmers', text: 'Lead Farmers share climate advice and climate-smart practices with others in their community, so what works in one field can help the next.' },
  publications: { photo: 'farmer-looking-out', box: 'top left', title: 'Research that starts with farmers', text: 'Our research looks at how climate information is produced, shared and used, so that services can be shaped around the decisions farmers make each season.' },
  contact: { photo: 'farmer-red-dress', box: 'above', title: 'Let’s work together', text: 'If you work in climate services, agriculture, research or government, we would like to hear from you. Choose a contact above and tell us what you are working on.' },
  information: { photo: 'farmers-smiling', box: 'bottom right', title: 'Climate information farmers can use', text: 'When farmers know what the season may bring, they can decide what to plant, when to plant it and how to look after their soil. ARCS works to make that information timely, local and easy to act on.' },
  faq: { photo: 'farmer-with-phone', box: 'bottom left', title: 'Advice that reaches farmers where they are', text: 'Forecasts and advisories are shared through extension officers, community meetings, radio and voice messages on mobile phones, so farmers can plan ahead.' },
  general: { photo: 'farmers-holding-hands', box: 'top left', title: 'Working with smallholder farmers', text: 'ARCS improves access to reliable climate information in Malawi and Ethiopia, helping farming families prepare for dry spells, delayed rains and changing seasons.' },
}
