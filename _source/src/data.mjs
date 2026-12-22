export const site = {
  url: 'https://arcs-resilience.org',
  name: 'ARCS Consortium',
  linkedin: 'https://www.linkedin.com/company/arcs-consortium/posts/',
  email: 'renata.jagustovic@nrc.no',
}

// Home page counters. `value` is what the number counts up to.
export const stats = [
  { value: 2, suffix: '', label: 'Countries we work in: Malawi and Ethiopia' },
  { value: 18, suffix: '', label: 'Partner organisations' },
  { value: 100000, suffix: '', label: 'Farmers reached' },
]

export const partnerGroups = [
  { id: 'consortium', title: 'Consortium members', intro: 'Four Norwegian organisations lead the consortium, with NORCAP as consortium lead.' },
  { id: 'malawi', title: 'Partners in Malawi', intro: 'ARCS works in Rumphi, Mzimba, Ntchisi and Machinga districts, in close partnership with key institutions.' },
  { id: 'ethiopia', title: 'Partners in Ethiopia', intro: 'ARCS works in Tigray, Amhara, Oromia and Southern Ethiopia with national institutions and NGOs.' },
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

export const contacts = [
  { name: 'Jon Einar Flåtnes', role: 'Senior Researcher, CMI', email: 'joneinar.flatnes@cmi.no' },
  { name: 'Rondrotiana Barimalala', role: 'Senior Researcher, NORCE', email: 'ronb@norceresearch.no' },
  { name: 'Jesse Schrage', role: 'Senior Researcher, NORCE', email: 'jesc@norceresearch.no' },
]
