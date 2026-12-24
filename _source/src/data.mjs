export const site = {
  url: 'https://arcs-resilience.org',
  name: 'ARCS Consortium',
  linkedin: 'https://www.linkedin.com/company/arcs-consortium/posts/',
  email: 'renata.jagustovic@nrc.no',
}

// Home page counters. `value` is what the number counts up to; 'partners' counts the partner list below.
export const stats = [
  { value: 2, suffix: '', label: 'Current countries of operation' },
  { value: 'partners', suffix: '', label: 'Partner organisations' },
  { value: 100000, suffix: '', label: 'Smallholder farmers targeted' },
]

// Current Operations section on the home page
export const operations = [
  { name: 'Malawi', map: 'malawi',
    text: 'Over 80 percent of Malawi’s population depends on rainfed agriculture, and delayed rains, prolonged dry spells and crop failure are pushing millions into food insecurity. ARCS works in four districts: Rumphi, Mzimba, Ntchisi and Machinga.' },
  { name: 'Ethiopia', map: 'ethiopia',
    text: 'Nearly 80 percent of rural communities in Ethiopia live in poverty, and drought, floods and fragility threaten farming livelihoods, with over 10 million people affected by food insecurity. ARCS works in four regions: Tigray, Amhara, Oromia and Southern Ethiopia.' },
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

// Top of the home page: rotating photos, each with its own caption, in the order shown. The first photo loads with the page, the others just before they are shown. `at` is the part to keep in view, `phone` the same for narrow screens.
export const heroSlides = [
  { image: 'farmer-with-phone', at: '68% 45%', alt: 'A farmer reading a message on a mobile phone beside banana trees', text: 'Advice reaches farmers by phone, radio and extension officers' },
  { image: 'mary-group', at: '50% 40%', alt: 'A group talking together under trees in a Malawian village', text: 'Forecasts are translated into local advice' },
  { image: 'farmer-looking-out', at: '66% 15%', alt: 'A farmer looking out across a harvested field', text: 'Farmers use it to decide what to plant and when' },
  { image: 'christina-crop', at: '50% 40%', phone: '64% 40%', alt: 'A smiling farmer tending young vegetable plants', text: 'Climate-smart practices help protect the harvest' },
  { image: 'afms-emi', at: '50% 30%', phone: '34% 30%', alt: 'ARCS and Ethiopian Meteorology Institute staff standing in front of the institute’s emblem', text: 'National institutions turn climate science into forecasts' },
]

// The four numbered cards at the top of the ARCS Approach page, each with a photo
export const principles = [
  { title: 'A holistic, systems-based approach across the climate information services value chain', image: 'afms-engineer', alt: 'An engineer connecting cables in a server rack',
    text: ['ARCS works across the entire climate information services value chain, connecting climate science, modelling and forecasting with the translation of forecasts into locally relevant agro-meteorological advisories, communication, last-mile delivery and farmer-level action.', 'Rather than addressing individual components in isolation, ARCS strengthens the linkages between institutions, information providers and end users.'] },
  { title: 'Building capacity and strengthening systems at multiple levels', image: 'afms-ministry', alt: 'ARCS and partner staff outside the Ministry of Agriculture in Ethiopia',
    text: ['ARCS works across different institutional and administrative levels, from national institutions and meteorological services to regional and subnational structures, extension departments and platforms, and ultimately communities and farmers.', 'This includes strengthening technical capacities, developing and applying forecasting and agro-meteorological tools and models, translating forecasts into actionable advisories, and strengthening extension systems and communication channels to ensure information reaches farmers.', 'The approach recognises that effective climate information services require capacities and coordination at every level.'] },
  { title: 'Integrating research, development and continuous learning', image: 'mary-group', alt: 'People with microphones talking with farmers in a Malawian village',
    text: ['The consortium brings together research and development partners to ensure that interventions are grounded in evidence, informed by local contexts and continuously improved through learning.', 'Understanding farmers\' needs, institutional capacities, barriers and enabling conditions is essential to designing appropriate interventions. Research and rigorous impact evaluation help establish what works, for whom and under what conditions. Findings and feedback inform programme implementation, future adaptation and potential scaling.', 'ARCS implementation sites also serve as learning and development sites, generating evidence and practical lessons that can inform wider policies, programmes and investments in climate information services.'] },
  { title: 'Linking climate information with enabling activities and resources', image: 'felix-seedlings', alt: 'A Lead Farmer tending tree seedlings in Malawi',
    text: ['Access to reliable climate information alone does not necessarily enable farmers to act. Farmers also need appropriate resources, agricultural inputs, skills, knowledge and access to other enabling services.', 'ARCS therefore integrates climate information services with complementary enabling activities and relevant agricultural inputs, helping farmers translate timely advisories into informed agricultural decisions and practical action.'] },
]

// ARCS Approach wheel, clockwise from the top. `lines` is the wording inside the segment; `at` is where it sits.
// `links` are [label, address] pairs shown under the text; `flow` is a list of steps shown in order.
export const approach = [
  { title: 'Understanding the context', lines: ['Understanding', 'the context'], at: [1071, 380], by: ['cmi'],
    text: ['Through fieldwork in Malawi and Ethiopia, ARCS researchers engage with smallholder women and men farmers, NGOs, government institutions and universities to understand local needs, challenges and opportunities. This helps identify the climate information and advisories farmers need, the barriers they face in accessing and understanding them, and the enabling conditions required to translate reliable climate information into informed agricultural decisions and action.'] },
  { title: 'CIS co-production and development', lines: ['CIS co-production', 'and development'], at: [1176, 675], by: ['norce', 'norcap'],
    text: ['Climate information services (CIS) are developed together with the national meteorological services, DCCMS in Malawi and EMI in Ethiopia, so forecasts are timely, local and lasting.', 'Reviews of existing forecasts showed gaps in predicting when rains begin and when dry spells will hit. A prototype dry-spell forecasting tool has been developed and is being used to inform the provision of agro-meteorological (agromet) advisories.'],
    links: [['Read the research paper on dry-spell forecasts', 'https://doi.org/10.1007/s00382-025-07920-4'], ['See the Dry-Spell Outlook for Malawi on LinkedIn', 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7529520985516089344/']] },
  { title: 'Delivery to end users and integration with enabling activities and inputs', lines: ['Delivery to', 'end users and', 'integration with', 'enabling activities', 'and inputs'], at: [893, 930], by: ['df-tagline'],
    text: ['Once forecasts have been produced and technically validated, they are translated into context-specific, hyper-local agro-meteorological advisories in collaboration with the Ministry of Agriculture. These advisories are disseminated to smallholder farmers through agricultural extension systems and digital communication channels, including voice messages in Malawi and SMS in Ethiopia.', 'Recognising that access to information alone is not sufficient, ARCS integrates climate advisories with complementary enabling activities and agricultural inputs, helping farmers access the resources and support needed to translate climate information into informed agricultural decisions and action.'],
    flow: ['Validated forecasts', 'Actionable local advisories', 'Last-mile dissemination', 'Enabling activities and inputs', 'Farmer action'] },
  // Baseline studies: add `links: [['Baseline study: Ethiopia (full title)', 'https://…'], ['Baseline study: Malawi (full title)', 'https://…']]` here once ARCS sends them.
  { title: 'Rigorous impact evaluation', lines: ['Rigorous impact', 'evaluation'], at: [594, 687], by: ['cmi'],
    text: ['A rigorous impact evaluation using a randomised controlled trial (RCT) tests what difference the ARCS programme makes and whether its approach can be scaled. The research team works with local experts to carefully survey households in treatment and control villages, ensuring fair comparisons and meaningful results.'] },
  { title: 'Long-term institutional capacity building and sustainability', lines: ['Long-term', 'institutional', 'capacity building', 'and sustainability'], at: [705, 380], by: ['norcap'],
    text: ['For services to last, national institutions need to own them. ARCS strengthens skills and shares knowledge so the work continues beyond the project.', 'In both Malawi and Ethiopia, ARCS has deployed climate modellers, forecasters, agrometeorologists and communication experts to national meteorological services and relevant government institutions, including the Ethiopian Meteorology Institute (EMI), the Department of Climate Change and Meteorological Services (DCCMS) and Ministries of Agriculture. Working alongside national counterparts, these experts strengthen institutional and technical capacities across the climate information services value chain, from climate modelling and forecasting to the translation, communication and delivery of actionable climate information to end users.', 'This approach promotes national ownership, institutional capacity and the long-term sustainability of climate information services.'] },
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
    text: 'In Malawi, the national meteorological service and the Ministry of Agriculture work alongside universities and farmer, environmental and advisory organisations. Together they help shape forecasts around local needs and carry clear advice through extension officers and district forums to farming communities in Rumphi, Mzimba, Ntchisi and Machinga.' },
  { id: 'ethiopia', title: 'Ethiopia partners', button: 'Meet the Ethiopia partners',
    text: 'In Ethiopia, the national meteorology institute and the Ministry of Agriculture work with universities and development organisations that have deep roots in rural communities. Together they connect climate information with training, tools and support for farming families in Tigray, Amhara, Oromia and Southern Ethiopia.' },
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
  { group: 'malawi', logo: 'luanar', name: 'Lilongwe University of Agriculture and Natural Resources (LUANAR)', country: 'Malawi', type: 'Public university', url: 'https://luanar.ac.mw/',
    text: 'A public university in Lilongwe, established by an Act of Parliament in 2011. It teaches and carries out research in agriculture, natural resources, the environment and climate change.' },
  { group: 'malawi', logo: 'cunima', name: 'Catholic University of Malawi', country: 'Malawi', type: 'Private university',
    text: 'A Catholic university established in 2004 by the Episcopal Conference of Malawi. Its faculties include science, social sciences, commerce, education, law and nursing.' },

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
  { group: 'ethiopia', logo: 'mekelle', name: 'Mekelle University', country: 'Ethiopia', type: 'Public university', url: 'https://www.mu.edu.et/',
    text: 'A university in Mekelle, in the Tigray region of northern Ethiopia. The Government of Ethiopia established it in 2000 by bringing two former colleges together.' },
  { group: 'ethiopia', logo: 'hawassa', name: 'Hawassa University', country: 'Ethiopia', type: 'Public university', url: 'https://www.hu.edu.et/',
    text: 'One of the first public universities in Ethiopia, based in the city of Hawassa. It began in 1976 as Awassa College of Agriculture, and agriculture is still one of its colleges.' },
]

// Publications hosted elsewhere. Articles hosted on this site live in content/publications.
export const externalPublications = [
  { order: 3, title: 'Skilful subseasonal forecasts of dry spells: a case study for Malawi', category: 'Journal article', authors: 'Erik W. Kolstad, Rondrotiana Barimalala, Douglas J. Parker', date: 'October 2025', image: 'christina-field', alt: 'A farmer working by hand in a dry field in Malawi', url: 'https://doi.org/10.1007/s00382-025-07920-4',
    excerpt: 'Presents a model that predicts whether a dry spell will occur in Malawi within the next three weeks, and does so more reliably than relying on past averages. It gives extension services a longer planning window than a weather forecast. Published in Climate Dynamics.' },
  { order: 4, title: 'Mapping the institutional landscape of climate service demand, development and delivery for agriculture in Malawi', category: 'Report', authors: 'Jesse Schrage, Mathias Venning, James Wintrup', date: 'February 2025', image: 'felix-seedlings', alt: 'A Lead Farmer tending tree seedlings in Malawi', url: 'https://hdl.handle.net/11250/3187164',
    excerpt: 'Maps who develops, delivers and uses climate information services for agriculture in Malawi, and the policies around them. It draws on policy documents, focus groups with farming communities in Machinga and interviews with national and district decision-makers. NORCE Report 8-2024.' },
  { order: 5, title: 'Institutional mapping of the climate service value chain for agriculture in Ethiopia', category: 'Report', authors: 'Jesse Schrage, Mathias Venning, James Wintrup, Marta Bruno Soares, Siri Veland', date: 'April 2025', image: 'afms-ministry', alt: "ARCS and partner staff outside Ethiopia's Ministry of Agriculture", url: 'https://hdl.handle.net/11250/5276323',
    excerpt: 'The companion report for Ethiopia. It shows how climate information moves from national institutions to the farmers who use it, and where capacities and knowledge already exist, based on policy documents, focus groups and interviews. NORCE Report 5-2025.' },
  { order: 6, title: 'Co-ordinating agricultural adaptation: seasonal forecasts and their influence on rural agricultural rhythms in Ethiopia', category: 'Journal article', authors: 'Mathias Venning, Bizuneh Bushaka', date: 'July 2024', image: 'weather-seeds', alt: 'An open hand holding seeds used to read the coming season', url: 'https://doi.org/10.1177/0961463X241260554',
    excerpt: 'Finds that seasonal forecasts often do not fit the timing of local farming decisions in the Sidama Region, which limits how useful they are. It sets out lessons for developing and communicating forecasts. Published in Time & Society.' },
]
export const featuredPublications = [1, 3, 6] // by `order`
export const featuredUpdates = [1, 2, 3]

export const faqs = [
  ['What is the ARCS Consortium?', 'ARCS stands for Agricultural Resilience through Climate Services. It is a consortium of Norwegian development and research organisations working with national partners in Ethiopia and Malawi to strengthen climate resilience in agriculture, by connecting climate science with reliable local information that smallholder farmers can act on.'],
  ['Who leads and who funds ARCS?', 'NORCAP leads the consortium with the Chr. Michelsen Institute (CMI), NORCE and the Development Fund of Norway. The project is funded by the Norwegian Agency for Development Cooperation (Norad).'],
  ['Where does ARCS work?', 'In Malawi, ARCS works in Rumphi, Mzimba, Ntchisi and Machinga districts. In Ethiopia, it works in Tigray, Amhara, Oromia and Southern Ethiopia.'],
  ['What are climate information services?', 'They turn weather and climate data into forecasts and advice people can use. For a farmer, that can mean a seasonal forecast, a dry-spell warning or guidance on when to plant and which seed to choose.'],
  ['How does climate information reach farmers?', 'Through national and district forums, extension officers, community meetings, radio, voice messages in Malawi and SMS in Ethiopia. Lead Farmers also share advisories and climate-smart practices with others in their community.'],
  ['How does ARCS measure its impact?', 'CMI leads a rigorous impact evaluation using a randomised controlled trial, with surveys of selected villages and households in both countries.'],
  ['How can I contact or work with ARCS?', 'Email Consortium Manager Renata Jagustovic at <a href="mailto:renata.jagustovic@nrc.no">renata.jagustovic@nrc.no</a>, or follow the consortium on <a href="https://www.linkedin.com/company/arcs-consortium/posts/" target="_blank" rel="noopener">LinkedIn</a>.'],
]

// People to choose from on the contact page. The first one is shown by default. `photo` is a name in public/images/photos; without it a blank portrait shows.
export const people = [
  { id: 'consortium', name: 'Renata Jagustovic', photo: 'renata', role: 'Consortium Manager – Ethiopia and Malawi, NORCAP', tab: 'Consortium Manager', email: 'renata.jagustovic@nrc.no', countries: 'Malawi and Ethiopia' },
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
