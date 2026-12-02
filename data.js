/* ============================================================
   SITE DATA — Drew D. Syverson
   Edit this file to update publications, funding, team, and the
   CV timeline. Every page reads from here.
   ============================================================ */

const SITE = {
  name: 'Drew D. Syverson, PhD',
  title: 'Research Assistant Professor',
  group: 'Hydrothermal Geochemistry Team (HydroGeoTeam)',
  dept: 'Department of Earth, Environmental and Geographical Sciences',
  inst: 'UNC Charlotte',
  address: '9201 University City Blvd, Charlotte, NC 28233, USA',
  email: 'dsyverso@charlotte.edu',
  phone: '(612) 475-0575',
  scholar: 'https://scholar.google.com/citations?user=jLQl0R0AAAAJ&hl=en',
  oldSite: 'https://sites.google.com/view/drewsyverson/home',
  cvDrive: 'pdf/CV_Syverson.pdf',
  logo: 'img/drew-syverson.jpg',
  homeImages: ['img/photo-1.jpg', 'img/photo-3.jpg'],
  researchImages: ['img/photo-2.jpg', 'img/photo-4.jpg']
};

/* ---------- PUBLICATIONS ----------
   pdf: optional path to a local PDF (e.g. 'pdf/15_syverson_2023_geology.pdf').
   If present, paper.html shows it in an iframe. Otherwise it shows a
   Google Scholar lookup and the citation.
   doi: optional. mentee: true marks a †-student paper; joint: true a *-paper.
*/
const PUBLICATIONS = [
  { n: 20, year: 2026, status: 'published', pdf: 'pdf/20_ibitogbe_2026_rser_hydrogen.pdf', authors: 'Ibitogbe, E., Gao, J., Syverson, D.D., Zhang, Q., Awolayo, A.N.', title: 'Mechanistic controls on hydrogen migration, trapping, and recovery in porous reservoirs', journal: 'Renewable and Sustainable Energy Reviews', vol: '242, 1-28' },
  { n: 19, year: 2026, status: 'published', pdf: 'pdf/19_fullerton_2026_envmicro_vent_communities.pdf', authors: 'Fullerton, H., Patel, N., Syverson, D.D., Moyer, C.L., Sylvan, J.B.', title: 'Establishing community structure and diversity within hydrothermal vent bacterial communities of the East Pacific Rise at 9°50′N', journal: 'Environmental Microbiology', vol: '14, 1-17' },
  { n: 18, year: 2025, status: 'published', authors: 'Syverson, D.D., Evans, G.', title: 'Experimental geochemistry techniques applied to the interpretation of high-temperature inorganic geochemistry of mid-ocean ridge hydrothermal systems', journal: 'AGU Geophysical Monograph Series: Hydrothermal Circulation and Seawater Chemistry', vol: 'eds L.A. Coogan, S. Turchyn, A.G. Dunlea and W. Bach' },
  { n: 17, year: 2025, status: 'published', authors: 'Yohe, L.R., Syverson, D.D.', title: 'A review of macrobiology-microbiology interactions at mid-ocean ridge hydrothermal systems and their role in mediating element fluxes into the ocean', journal: 'AGU Geophysical Monograph Series: Hydrothermal Circulation and Seawater Chemistry', vol: 'eds L.A. Coogan, S. Turchyn, A.G. Dunlea and W. Bach' },
  { n: 16, year: 2025, status: 'published', pdf: 'pdf/16_slagter_2025_gca_si_isotopes.pdf', mentee: true, authors: '†Slagter, S., Wang, J., Syverson, D.D., Asael, D., Planavsky, N.J., Tarhan, L.G.', title: 'Silicon isotope exchange in silica biomineralizers', journal: 'Geochimica et Cosmochimica Acta', vol: '405, 1-14' },
  { n: 15, year: 2023, status: 'published', authors: 'Syverson, D.D., Awolayo, A.N., Tutolo, B.M.', title: 'Seafloor spreading and the delivery of sulfur and metals to Earth’s oceans', journal: 'Geology', vol: '51, 1168–1172' },
  { n: 14, year: 2023, status: 'published', authors: 'Hughes, E.R., Waldeck, A., Moriarty, S., Jamieson, J., Martin, A., Scheuermann, P., Syverson, D.D., Seyfried, W.E., Reeves, E., Johnston, D.', title: 'The influence of submarine hydrothermal systems on seawater sulfate', journal: 'Geochimica et Cosmochimica Acta', vol: '344, 73–89' },
  { n: 13, year: 2021, status: 'published', mentee: true, joint: true, authors: '*†Katchinoff, J.A.R., *Syverson, D.D., Evans, E., Planavsky, N.J., Rooney, A.D.', title: 'Cenozoic seawater chemistry controls on the mid-ocean ridge hydrothermal flux of osmium', journal: 'Geophysical Research Letters', vol: '28, e2021GL095558' },
  { n: 12, year: 2021, status: 'published', pdf: 'pdf/12_zhang_2021_sciadv_end_permian.pdf', authors: 'Zhang, H., Zhang, F., Chen, J., Erwin, D.H., Syverson, D.D., Ni, P., Rampino, M., Chi, Z., Cai, Y., Xiang, L., Li, W., Liu, S., Wang, R., Wang, X., Feng, Z., Li, H., Zhang, T., Cai, H., Zheng, W., Cui, Y., Zhu, X., Hou, Z., Wu, F., Xu, Y., Planavsky, N.J., Shen, S.', title: 'Felsic volcanism as a factor driving the end-Permian mass extinction', journal: 'Science Advances', vol: '7, eabh1390' },
  { n: 11, year: 2021, status: 'published', pdf: 'pdf/11_syverson_2021_grl_nutrient_supply.pdf', mentee: true, joint: true, authors: '*Syverson, D.D., *Reinhard, C., †Tang, T., †Holstege, C., †Katchinoff, J.A.R., Tutolo, B.M., Etschmann, B., Brugger, J., Planavsky, N.J.', title: 'Nutrient supply to planetary biospheres from anoxic weathering of mafic oceanic crust', journal: 'Geophysical Research Letters', vol: '48, e2021GL094442' },
  { n: 10, year: 2021, status: 'published', pdf: 'pdf/10_syverson_2021_gca_cu_isotopes.pdf', authors: 'Syverson, D.D., Borrok, D.M., Niebuhr, S., Seyfried Jr., W.E.', title: 'Chalcopyrite-dissolved Cu isotope exchange at hydrothermal conditions: Experimental constraints at 350 °C and 50 MPa', journal: 'Geochimica et Cosmochimica Acta', vol: '298, 191-206' },
  { n: 9, year: 2021, status: 'published', mentee: true, authors: 'Syverson, D.D., †Katchinoff, J.A.R., Yohe, L.R., Tutolo, B.M., Seyfried Jr., W.E., Rooney, A.', title: 'Experimental partitioning of osmium between pyrite and fluid: Constraints on the mid-ocean ridge hydrothermal flux of osmium to seawater', journal: 'Geochimica et Cosmochimica Acta', vol: '293, 240-255' },
  { n: 8, year: 2019, status: 'published', authors: 'Syverson, D.D., Etschmann, B., Liu, W., Ram, R., Mei, Y., Lanzirotti, T., Mercadier, J., Brugger, J.', title: 'Oxidation state and coordination environment of Pb in U-bearing minerals', journal: 'Geochimica et Cosmochimica Acta', vol: '265, 109-131' },
  { n: 7, year: 2018, status: 'published', pdf: 'pdf/07_syverson_2018_gca_ca_sr_anhydrite.pdf', mentee: true, authors: 'Syverson, D.D., †Scheuermann, P.P., Higgins, J.A., Pester, N.J., Seyfried Jr., W.E.', title: 'Experimental partitioning of Ca isotopes and Sr into anhydrite: Consequences for the cycling of Ca and Sr in subseafloor mid-ocean ridge hydrothermal systems', journal: 'Geochimica et Cosmochimica Acta', vol: '236, 160-178' },
  { n: 6, year: 2018, status: 'published', pdf: 'pdf/06_scheuermann_2018_gca_ca_isotopes.pdf', mentee: true, authors: '†Scheuermann, P.P., Syverson, D.D., Higgins, J.A., Pester, N.J., Seyfried Jr., W.E.', title: 'Calcium isotope systematics at hydrothermal conditions: Mid-ocean ridge vent fluids and experiments in the CaSO4-NaCl-H2O system', journal: 'Geochimica et Cosmochimica Acta', vol: '226, 18-35' },
  { n: 5, year: 2017, status: 'published', pdf: 'pdf/05_syverson_2017_chemgeo_serpentinization.pdf', authors: 'Syverson, D.D., Tutolo, B.M., Borrok, D.M., Seyfried Jr., W.E.', title: 'Serpentinization of olivine at 300 °C and 500 bars: An experimental study examining the role of silica on the reaction path and oxidation state of iron', journal: 'Chemical Geology', vol: '475, 122-134' },
  { n: 4, year: 2017, status: 'published', pdf: 'pdf/04_syverson_2017_gca_fe_chalcopyrite.pdf', authors: 'Syverson, D.D., Luhmann, A.J., Tan, C., Borrok, D.M., Ding, K., Seyfried Jr., W.E.', title: 'Fe isotope fractionation between chalcopyrite and dissolved Fe during hydrothermal recrystallization: An experimental study at 350 °C and 500 bars', journal: 'Geochimica et Cosmochimica Acta', vol: '200, 87-109' },
  { n: 3, year: 2015, status: 'published', pdf: 'pdf/03_syverson_2015_gca_sulfur_isotopes.pdf', authors: 'Syverson, D.D., Ono, S., Shanks III, W.C., Seyfried Jr., W.E.', title: 'Multiple sulfur isotope fractionation and mass transfer processes during pyrite precipitation and recrystallization: An experimental study at 300 and 350 °C', journal: 'Geochimica et Cosmochimica Acta', vol: '165, 418-434' },
  { n: 2, year: 2014, status: 'published', pdf: 'pdf/02_syverson_2014_epsl_phase_separation.pdf', authors: 'Syverson, D.D., Pester, N.J., Craddock, P.R., Seyfried Jr., W.E.', title: 'Fe isotope fractionation during phase separation in the NaCl-H2O system: An experimental study with implications for seafloor hydrothermal vents', journal: 'Earth and Planetary Science Letters', vol: '406, 223-232' },
  { n: 1, year: 2013, status: 'published', pdf: 'pdf/01_syverson_2013_gca_fe_pyrite.pdf', authors: 'Syverson, D.D., Borrok, D.M., Seyfried Jr., W.E.', title: 'Experimental determination of equilibrium Fe isotopic fractionation between pyrite and dissolved Fe under hydrothermal conditions', journal: 'Geochimica et Cosmochimica Acta', vol: '122, 170-183' },

  /* Non peer-reviewed */
  { n: 21, year: null, status: 'report', authors: 'Dobson, P., Araya, N., Brounce, M., Busse, M.M., Camarillo, M.K., Dong, W., English, L., Humphreys, J., Kalderon-Asael, B., McKibben, M.A., Millstein, D., Molins, S., Nakata, N., O’Sullivan, J., Planavsky, N., Popineau, J., Renaud, T., Riffault, J., Slattery, M., Sonnenthal, E., Spycher, N., Syverson, D.D., Stokes-Draut, J., Stringfellow, W.T., Wang, Y., White, M.C.A.', title: 'Chapter 6: Improved Constraints on Lithium Evolution and Reservoir Sustainability from Reactive Transport Modeling Combined with Experiments and Observations', journal: 'DOE Report', vol: '' },

  /* In review / in preparation */
  { n: 22, year: null, status: 'in review', note: 'In review, GCA', joint: true, authors: '*Syverson, D.D., Ono, S., Rouxel, O., Scheuermann, P.P., Seyfried, W.E.', title: 'Experimental Constraints on Zinc and Multiple Sulfur Isotope Fractionation Systematics Between Sphalerite and Hydrothermal Fluid at 300 °C and 500 bar', journal: 'Geochimica et Cosmochimica Acta', vol: '' },
  { n: 23, year: null, status: 'in preparation', mentee: true, authors: '†Wang, Y., Gilbert, B., Sonnenthal, E., Zarzycki, P., Syverson, D.D.', title: 'The effect of dissolved SiO2 on serpentinization and H2 generation', journal: '', vol: '' },
  { n: 24, year: null, status: 'in preparation', mentee: true, authors: '†Brooks, L., Syverson, D.D.', title: 'Using silicon isotopes to constrain the efficiency of enhanced rock weathering on sequestration of atmospheric carbon dioxide', journal: '', vol: '' },
  { n: 25, year: null, status: 'in preparation', mentee: true, authors: 'Syverson, D.D., †Reershemius, R., Romaniello, S.', title: 'Testing the viability of marine olivine weathering on atmospheric CO2 sequestration', journal: '', vol: '' },
  { n: 26, year: null, status: 'in preparation', joint: true, authors: '*Yohe, L.R., *Syverson, D.D., Etschmann, B., Crémière, A., Smith, T.D., Paterson, D., Brugger, J.', title: 'High-Energy Detox: Gut Pyrite Biomineralization Powers and Detoxifies Deep-Sea Vent Worms', journal: '', vol: '' },
  { n: 27, year: null, status: 'in preparation', authors: 'Syverson, D.D., Seewald, J., Evans, G., Rooney, A.D.', title: 'The geochemical controls regulating the flux of osmium to seawater from seafloor hydrothermal systems', journal: '', vol: '' },
  { n: 28, year: null, status: 'in preparation', joint: true, authors: '*Syverson, D.D., *Antonelli, M., Awolayo, A.N., Evans, G., Seyfried Jr., W.E., Schauble, E.', title: 'Experimental–theoretical constraints on scheelite – dissolved calcium fractionation under hydrothermal conditions: Implications for understanding the formation of calcium-tungsten deposits', journal: '', vol: '' },
  { n: 29, year: null, status: 'in preparation', mentee: true, authors: '†Holloway, S., Syverson, D.D.', title: 'Quantifying the role of adsorption of osmium onto iron-oxide minerals from seafloor hydrothermal systems on the marine osmium cycle', journal: '', vol: '' }
];

/* ---------- FUNDING ---------- */
const GRANTS = [
  { agency: 'DOE Basic Energy Sciences — Chemical Sciences, Geosciences, and Biosciences program', amount: 100000, years: '2026 – 2028', title: 'Chemical-Mechanical Controls on Subsurface Resource', role: 'PI – Benjamin Gilbert; Co-PI – D.D. Syverson (LBNL and UNC Charlotte)' },
  { agency: 'Advanced Research Projects Agency–Energy (ARPA-E) — DOE', amount: 425810, years: '2024 – 2026', title: 'Orange hydrogen from catalytic low temperature serpentinization', role: 'PI – Benjamin Gilbert; Co-PI – D.D. Syverson (LBNL and UNC Charlotte)' },
  { agency: 'DOE', amount: 55400, years: '2024 – 2026', title: 'Constraints on Lithium Water-Rock-(CO2) Reactions Through Reactive-Transport Modeling and Hydrothermal Experiments', role: 'PIs – Eric Sonnenthal and Don DePaolo; Co-PI – D.D. Syverson (LBNL and UNC Charlotte)' },
  { agency: 'Yale Center for Natural Carbon Capture', amount: 58883, years: '2022 – 2025', title: 'Calibrating enhanced rock weathering with Os and Sr isotopes', role: 'PI – Alan Rooney; Co-PI – D.D. Syverson (Yale University and UNC Charlotte)' },
  { agency: 'NASA – NC Space Grant Award for Undergraduate Research', amount: 8000, years: '2022 – 2023', title: 'Phosphorus availability in seawater under different oxygenation conditions', role: 'PI – D.D. Syverson and undergraduate mentee Stephen Lail (UNC Charlotte)' },
  { agency: 'Project Vesta', amount: 17820, years: '2022 – 2023', title: 'Particle Size Analysis for the Developing of Coastal Enhanced Weathering Technologies', role: 'PI – D.D. Syverson' },
  { agency: 'NASA – CT Space Grant', amount: 20000, years: '2021 – 2022', title: 'Extreme PO4 biosignatures: Testing the thermal limits of the δ18O-PO4 biomarker at hydrothermal conditions', role: 'PI – R. Blake; Co-PI – D.D. Syverson (Yale University)' },
  { agency: 'Project Vesta (non-profit)', amount: 78000, years: '2021 – 2022', title: 'Testing the viability of marine olivine weathering on atmospheric CO2 sequestration', role: 'PI – D.D. Syverson (Yale University and Project Vesta)' }
];

const FELLOWSHIPS = [
  { name: 'Flint Postdoctoral Fellowship', inst: 'Yale University', years: '2017 – 2019', amount: 110000, desc: 'Studied marine weathering and hydrothermal processes associated with the early Earth phosphorus and osmium cycles to better understand planetary habitability.' },
  { name: 'Cu-U ARC Postdoctoral Fellowship', inst: 'Monash University', years: '2015 – 2017', amount: 120000, desc: 'Experimental and synchrotron research to better understand the fate of high-activity radionuclides during mineral ore-processing and within uranium-minerals. Built a high temperature/pressure gold-cell reactor laboratory ($150,000).' },
  { name: 'Doctoral Dissertation Fellowship', inst: 'University of Minnesota', years: '2014 – 2015', amount: 40000, desc: 'Experimental research that calibrated the iron, sulfur, and copper isotopic systems with respect to hydrothermal processes taking place within the subseafloor.' },
  { name: 'John Gruner Award', inst: 'University of Minnesota', years: '2012 – 2013' },
  { name: 'Samuel Goldich Award', inst: 'University of Minnesota', years: '2010 – 2011, 2011 – 2012' },
  { name: 'Outstanding Student Paper Award', inst: 'American Geophysical Union Fall Meeting', years: '2010' },
  { name: 'Outstanding Teaching Assistant Award', inst: 'University of Minnesota', years: '2009 – 2010' },
  { name: 'Coca-Cola Research/Travel Grant', inst: 'University of Minnesota', years: '2010' }
];

/* ---------- TEAM ---------- */
const TEAM = [
  { group: 'PI – HydroGeo Team', members: [
    { name: 'Drew Syverson, PhD', img: 'img/drew-syverson.jpg',
      bio: 'Drew is a geochemist who studies how water–rock interactions in hydrothermal and weathering systems shape the chemistry of the oceans, atmosphere, and biosphere. At UNC Charlotte he combines laboratory experiments, geochemical modeling, and deep-sea fieldwork to understand the cycling of metals, gases, and nutrients. He has taken part in several oceanographic expeditions, including dives in the submersible Alvin, and his work has been funded by the U.S. Department of Energy, NASA, and private foundations. He holds a PhD in Geochemistry from the University of Minnesota and completed postdoctoral fellowships at Monash University and Yale University. He serves on the USA InterRidge Steering Committee and is committed to mentoring students in experimental and field geochemistry.' }
  ]},
  { group: 'Postdoctoral Researchers', members: [
    { name: 'Yanling Wang, PhD', img: 'img/yanling-wang.png',
      bio: 'Yanling joined the Syverson Lab in January 2025 as a postdoctoral fellow. She earned her PhD in Earth Science from the University of Rochester in 2021 and then spent three years as a research technologist at the Arizona LaserChron Center. Her research interests span experimental, trace element, and hydrothermal geochemistry, and geochronology. Her current work, funded by DOE/ARPA-E, focuses on optimizing molecular hydrogen generation during serpentinization of ultramafic rocks at moderate hydrothermal conditions, with the goal of developing “geologic hydrogen” as a carbon-free energy source. She uses isotopic tracers, thermodynamic modeling, and advanced analytical techniques, and her work also sheds light on serpentinization on the early Earth.' }
  ]},
  { group: 'Masters Students', members: [
    { name: 'Isabella Andrade', img: 'img/isabella-andrade.jpg',
      bio: 'Isabella is an M.S. student in Earth Sciences with an expected graduation in Spring 2028. Her research focuses on geochemistry, including serpentinization and water–silicate mineral reactions, as well as geologic hydrogen production. She received her B.S. in Geosciences from Virginia Tech in May 2026. Prior to graduate school she conducted research in carbon capture and storage (CCS), including assessment and feasibility studies involving subsurface characterization, numerical modeling and geologic simulation. Aside from energy geoscience and geochemistry, Isabella enjoys traveling, skiing, golfing, yoga and hiking.' }
  ]},
  { group: 'Undergraduate Students', members: [
    { name: 'Lena Jernigan', img: 'img/elbaite.jpg', bio: 'Coming soon.' },
    { name: 'Carmen Palao', img: 'img/tourmaline.jpg', bio: 'Coming soon. Chemistry and Geology double major at UNC Charlotte.' }
  ]},
  { group: 'Past Lab Members', members: [
    { name: 'Sarah Holloway', img: 'img/sarah-holloway.png',
      bio: 'Sarah earned a B.S. in Geology from UNC Charlotte in Spring 2023 after 17 years as an insurance agent. She completed an M.S. in Earth Science advised by Dr. Syverson, researching the adsorptive behavior of Os–Re in hydrothermal and estuary environments. Her awards include Outstanding Earth Sciences Masters Student (2024) and the AEG Carolinas Scholarship (2023), and she is President of the Epsilon Sigma chapter of Sigma Gamma Epsilon. Outside the lab she enjoys whitewater activities at the Whitewater Center, travel, watercolor painting, reading, and hiking.' },
    { name: 'Liam Rogers', img: 'img/liam-rogers.jpg',
      bio: 'Liam completed his Earth Science M.S. in 2026. His research focuses on geologic hydrogen production through serpentinization. He earned a B.S. in Geology from UNC Charlotte, graduating with honors, and is interested in volcanoes, their effects on people and the environment, and predicting eruptions. His hobbies include golf, hiking, and outdoor activities.' },
    { name: 'Ramon Rodriguez', img: 'img/ramon-rodriguez.jpg',
      bio: 'Ramon was an undergraduate researcher in the lab. He grew up in New Jersey and enlisted in the U.S. Marine Corps as a cannon crew member; his contract ended in December 2021. He moved to Charlotte in January 2022 to pursue a B.S. in Geology at UNC Charlotte. His interest in geology began in childhood through space exploration and planetary science, and his goal is to become a planetary scientist at NASA and join the Astronaut Corps for lunar and Mars missions. He enjoys hiking, camping, volunteering, talking about space, and hanging out.' },
    { name: 'Rokia Sissoko', img: 'img/rokia-sissoko.jpg',
      bio: 'Rokia was an undergraduate researcher in the lab; she is a dual major in Geology and Chemistry at UNC Charlotte, expected to graduate in 2028. Her interest in the environment was sparked by contamination in the Haw River near her hometown of Pittsboro, NC. She serves on the Student Leadership Team for Charlotte’s Undergraduate Research Conference, is on the Niner Guide team, and is a member of GEO Club. She enjoys nature sketching, hiking, reading, movies, and weightlifting, and plans to join the Peace Corps before pursuing graduate study in geochemistry.' },
    { name: 'Logan Brooks', img: 'img/logan-brooks.jpg',
      bio: 'Logan earned a B.S. in Geology from UNC Charlotte in 2021 and worked in consulting before returning for an M.S. in Earth Sciences, where he worked as a research assistant on enhanced rock weathering experiments under Dr. Syverson. His interests include geology, geochemistry, and data management with RStudio. He received his M.S. in May 2025 along with the departmental Outstanding Master’s in Earth Sciences Award. He now works as a hydrogeologist in the solid waste and mining industries and is a licensed geologist in North Carolina.' },
    { name: 'Jackson Williams', img: 'img/jackson-williams.png',
      bio: 'Jackson was an undergraduate senior majoring in Earth and Environmental Science at UNC Charlotte, working for Dr. Syverson as an undergraduate researcher and teaching assistant. He hopes to work for a startup or the government on climate change solutions. He is an Eagle Scout and a member of Sigma Gamma Epsilon, and enjoys concerts, the gym, and playing guitar.' },
    { name: 'Stephen Lail', img: 'img/stephen-lail.jpg',
      bio: 'Stephen was a research assistant in Dr. Syverson’s lab during his senior year (2022–2023). He worked with Vesta in Hawai‘i on the effects of olivine sand on CO2 sequestration, and with Charlie McPherson on grain-size analyses of beach sediments. He received NC Space Grant funding to study phosphorus release from anoxic weathering of an olivine seafloor. He went on to earn a Master of Marine Science at UNC Wilmington, with a thesis on dissolved oxygen dynamics in tidal creeks.' },
    { name: 'Charlie McPherson', img: 'img/charlie-mcpherson.jpg',
      bio: 'Charlie was a research assistant in Dr. Syverson’s lab during his senior year (2022–2023), working on a Vesta project on enhanced chemical weathering using olivine sand to increase ocean CO2 sequestration. He earned a Master’s in Environmental Science at UNC Wilmington in May 2025 and now works at a PFAS laboratory, a job he attributes in part to his research experience at UNC Charlotte.' }
  ]}
];

const HONORARY = [
  { name: 'Tempest', img: 'img/tempest.jpg' },
  { name: 'Meowry Povich', img: 'img/meowry-povich.jpg' }
];

/* ---------- CV TIMELINE ----------
   kind: appointment | education | award | funding | fellowship | fieldwork |
         talk | service | teaching | workshop | beamtime
   start/end are years (end null = ongoing, end === start = point event).
*/
const CV_EVENTS = [
  /* Appointments */
  { kind: 'appointment', start: 2021, end: null, title: 'Research Assistant Professor', where: 'UNC Charlotte', desc: 'Department of Earth, Environmental and Geographical Sciences.' },
  { kind: 'appointment', start: 2019, end: 2021, title: 'Research Associate', where: 'Yale University' },
  { kind: 'appointment', start: 2017, end: 2019, title: 'Flint Postdoctoral Fellow', where: 'Yale University', desc: 'Mentors: Drs. Alan Rooney and Noah Planavsky.' },
  { kind: 'appointment', start: 2015, end: 2017, title: 'Cu-U ARC Research Fellow', where: 'Monash University (AU)', desc: 'Mentor: Dr. Joël Brugger.' },

  /* Education */
  { kind: 'education', start: 2009, end: 2015, title: 'PhD, Geology and Geophysics', where: 'University of Minnesota', desc: 'Specialty: Oceanic Hydrothermal Systems. Advisor: Dr. William E. Seyfried Jr.' },
  { kind: 'education', start: 2004, end: 2009, title: 'BSc, Geology and Geophysics (double major)', where: 'University of Minnesota', desc: 'Advisor: Dr. William E. Seyfried Jr.' },

  /* Fellowships & awards */
  { kind: 'fellowship', start: 2017, end: 2019, title: 'Flint Postdoctoral Fellowship ($110,000)', where: 'Yale University', desc: 'Marine weathering and hydrothermal processes associated with the early Earth phosphorus and osmium cycles.' },
  { kind: 'fellowship', start: 2015, end: 2017, title: 'Cu-U ARC Postdoctoral Fellowship ($120,000)', where: 'Monash University', desc: 'Experimental and synchrotron research on radionuclides in ore processing; built a high T/P gold-cell reactor laboratory ($150,000).' },
  { kind: 'fellowship', start: 2014, end: 2015, title: 'Doctoral Dissertation Fellowship ($40,000)', where: 'University of Minnesota', desc: 'Calibrated the Fe, S, and Cu isotopic systems with respect to subseafloor hydrothermal processes.' },
  { kind: 'award', start: 2012, end: 2013, title: 'John Gruner Award', where: 'University of Minnesota' },
  { kind: 'award', start: 2010, end: 2012, title: 'Samuel Goldich Award (×2)', where: 'University of Minnesota' },
  { kind: 'award', start: 2010, end: 2010, title: 'Outstanding Student Paper Award', where: 'AGU Fall Meeting' },
  { kind: 'award', start: 2010, end: 2010, title: 'Coca-Cola Research/Travel Grant', where: 'University of Minnesota' },
  { kind: 'award', start: 2009, end: 2010, title: 'Outstanding Teaching Assistant Award', where: 'University of Minnesota' },

  /* Grants */
  { kind: 'funding', start: 2026, end: 2028, title: 'DOE Basic Energy Sciences ($100,000)', where: 'Co-PI, with B. Gilbert (LBNL)', desc: 'Chemical-Mechanical Controls on Subsurface Resource.' },
  { kind: 'funding', start: 2024, end: 2026, title: 'ARPA-E / DOE ($425,810)', where: 'Co-PI, with B. Gilbert (LBNL)', desc: 'Orange hydrogen from catalytic low temperature serpentinization.' },
  { kind: 'funding', start: 2024, end: 2026, title: 'DOE ($55,400)', where: 'Co-PI, with E. Sonnenthal & D. DePaolo (LBNL)', desc: 'Constraints on Lithium Water-Rock-(CO2) Reactions Through Reactive-Transport Modeling and Hydrothermal Experiments.' },
  { kind: 'funding', start: 2022, end: 2025, title: 'Yale Center for Natural Carbon Capture ($58,883)', where: 'Co-PI, with A. Rooney (Yale)', desc: 'Calibrating enhanced rock weathering with Os and Sr isotopes.' },
  { kind: 'funding', start: 2022, end: 2023, title: 'NASA – NC Space Grant ($8,000)', where: 'PI, with undergraduate S. Lail', desc: 'Phosphorus availability in seawater under different oxygenation conditions.' },
  { kind: 'funding', start: 2022, end: 2023, title: 'Project Vesta ($17,820)', where: 'PI', desc: 'Particle Size Analysis for the Developing of Coastal Enhanced Weathering Technologies.' },
  { kind: 'funding', start: 2021, end: 2022, title: 'NASA – CT Space Grant ($20,000)', where: 'Co-PI, with R. Blake (Yale)', desc: 'Extreme PO4 biosignatures: thermal limits of the δ18O-PO4 biomarker at hydrothermal conditions.' },
  { kind: 'funding', start: 2021, end: 2022, title: 'Project Vesta ($78,000)', where: 'PI (Yale University and Project Vesta)', desc: 'Testing the viability of marine olivine weathering on atmospheric CO2 sequestration.' },

  /* Field work & cruises */
  { kind: 'fieldwork', start: 2022, end: 2022, title: 'Hawaiʻi coastal fieldwork', where: 'July – August 2022', desc: 'Olivine-rich vs quartz-rich beaches as analogues for coastal enhanced weathering and CO2 capture.' },
  { kind: 'fieldwork', start: 2019, end: 2019, title: 'Vietnam river sampling', where: 'June 2019', desc: 'Rivers sampled along the length of Vietnam to constrain tropical weathering fluxes via Li isotopes.' },
  { kind: 'fieldwork', start: 2018, end: 2018, title: 'OASIS-II / Early Career Chief Scientist Training Cruise', where: 'R/V Atlantis + HOV Alvin, East Pacific Rise 9°50′N, Nov – Dec 2018', desc: 'Three-week expedition; sampled hydrothermal fluids and minerals to constrain trace-metal fluxes. Public outreach event in San Diego.' },
  { kind: 'fieldwork', start: 2008, end: 2008, title: 'Mid-Atlantic Ridge research cruise', where: 'R/V Revelle + ROV JASON, July – August 2008', desc: 'Six-week expedition sampling fluids and minerals from five hydrothermal systems along the Mid-Atlantic Ridge.' },

  /* Synchrotron beam time */
  { kind: 'beamtime', start: 2023, end: 2023, title: 'Australian Synchrotron (PI)', where: 'UNC Charlotte / Monash, August 2023' },
  { kind: 'beamtime', start: 2018, end: 2018, title: 'Australian Synchrotron (PI)', where: 'Flint Fellowship research, June 2018' },
  { kind: 'beamtime', start: 2016, end: 2016, title: 'Advanced Photon Source · Advanced Light Source · Australian Synchrotron (PI)', where: 'Cu-U ARC Fellowship research & EXAFS Summer School, 2016' },
  { kind: 'beamtime', start: 2015, end: 2015, title: 'Advanced Photon Source', where: 'Cu-U ARC Fellowship research, Nov – Dec 2015' },

  /* Workshops */
  { kind: 'workshop', start: 2018, end: 2018, title: 'OOI Early Career Data Workshop – Geology', where: 'Rutgers University, July 2018' },
  { kind: 'workshop', start: 2016, end: 2016, title: 'EXAFS Summer School', where: 'Stanford Synchrotron Radiation Lightsource, July 2016' },
  { kind: 'workshop', start: 2015, end: 2015, title: 'CIDER 2015 – Solid Earth Dynamics and Climate', where: 'UC Berkeley, June – July 2015' },

  /* Teaching */
  { kind: 'teaching', start: 2023, end: null, title: 'Advanced Geochemistry (Professor)', where: 'UNC Charlotte' },
  { kind: 'teaching', start: 2022, end: null, title: 'Oceanography (Professor)', where: 'UNC Charlotte' },
  { kind: 'teaching', start: 2017, end: 2021, title: 'Isotope Geochemistry (Guest Lecturer)', where: 'Yale University' },
  { kind: 'teaching', start: 2015, end: 2016, title: 'Isotope Geochemistry (Guest Lecturer)', where: 'Monash University' },
  { kind: 'teaching', start: 2014, end: 2015, title: 'Oceanography & Isotope Geology (Guest Lecturer)', where: 'University of Minnesota' },
  { kind: 'teaching', start: 2012, end: 2014, title: 'Oceanography (Lead Lab Instructor)', where: 'University of Minnesota' },
  { kind: 'teaching', start: 2009, end: 2012, title: 'Introduction to Geology and Earth Sciences (Lead Lab Instructor & Field Trips)', where: 'University of Minnesota' },

  /* Service */
  { kind: 'service', start: 2022, end: null, title: 'USA InterRidge Steering Committee Member', where: 'Represented the USA at the InterRidge meeting in Seoul, South Korea (Sept 2023); US InterRidge Town Hall chair, AGU 2023.' },
  { kind: 'service', start: 2020, end: 2026, title: 'Proposal Review Panel Member', where: 'NSF Division of Ocean Sciences; ACS Petroleum Research Fund; DFG (Germany); ANR (France)' },
  { kind: 'service', start: 2017, end: 2025, title: 'Session Chair', where: 'Goldschmidt 2017 – 2025; AGU 2017, 2023', desc: 'Low and high temperature hydrothermal processes on modern and ancient Earth.' },

  /* Invited talks */
  { kind: 'talk', start: 2026, end: 2026, title: 'From Subseafloor to Biosphere: metal and sulfur cycling in hydrothermal systems', where: 'Caltech & Princeton University, March 2026' },
  { kind: 'talk', start: 2025, end: 2025, title: 'Evaluating enhanced rock weathering with silicon isotopes', where: 'UC Berkeley – LBNL, March 2025' },
  { kind: 'talk', start: 2024, end: 2024, title: 'Geophysical–geochemical controls on the distribution of metals in the subseafloor', where: 'UC Berkeley – LBNL, April 2024' },
  { kind: 'talk', start: 2024, end: 2024, title: 'High-quality samples of high-temperature hydrothermal fluids to define baseline fluid chemistry', where: 'University of Victoria – Oceans Network Canada, November 2024' },
  { kind: 'talk', start: 2023, end: 2023, title: 'Fate of siderophile metals during sulfide mineralization and plume formation: the osmium system', where: 'AGU Chapman Conference, Cyprus, 2023' },
  { kind: 'talk', start: 2022, end: 2022, title: 'Bioavailability of nutrients delivered to seawater from seafloor hydrothermal environments', where: 'Rice University – NASA, October 2022' },
  { kind: 'talk', start: 2021, end: 2021, title: 'Secular change in ocean chemistry and seafloor hydrothermal fluxes of metals and nutrients', where: 'Woods Hole Oceanographic Institution, June 2021' },
  { kind: 'talk', start: 2021, end: 2021, title: 'Water-rock reactions, element cycling in Earth’s oceans, and atmospheric CO2', where: 'UNC Charlotte, May 2021' },
  { kind: 'talk', start: 2020, end: 2020, title: 'Metal cycling at mid-ocean ridge hydrothermal systems', where: 'Bayreuth Geoinstitut, June 2020' },
  { kind: 'talk', start: 2019, end: 2019, title: 'Metal and nutrient cycling at mid-ocean ridge hydrothermal systems', where: 'James Cook University, September 2019' },
  { kind: 'talk', start: 2019, end: 2019, title: 'Anoxic weathering of mafic oceanic crust promotes atmospheric oxygenation', where: 'Jet Propulsion Laboratory – NASA, June 2019' },
  { kind: 'talk', start: 2016, end: 2016, title: 'Mid-ocean ridge hydrothermal processes: Fe isotope fractionation systematics', where: 'University of Melbourne, 2016' }
];

const KIND_META = {
  appointment: { label: 'Appointment', color: '#0000EE' },
  education:   { label: 'Education',   color: '#000000' },
  fellowship:  { label: 'Fellowship',  color: '#7b2cbf' },
  award:       { label: 'Award',       color: '#c9a200' },
  funding:     { label: 'Grant',       color: '#1b8a3a' },
  fieldwork:   { label: 'Field / Sea', color: '#0a7c9c' },
  beamtime:    { label: 'Beam time',   color: '#d1495b' },
  workshop:    { label: 'Workshop',    color: '#8c6d3f' },
  teaching:    { label: 'Teaching',    color: '#e07a1f' },
  service:     { label: 'Service',     color: '#555555' },
  talk:        { label: 'Invited talk',color: '#2a9d8f' }
};
