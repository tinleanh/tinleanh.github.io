/* ============================================================================
   Tin Le Anh — Complete Portfolio & Global Footprint Data
   Synchronized 100% with the full 24-page Curriculum Vitae (CV Tin LE ANH).
   Total: 33 distinct assignments across 14 project jurisdictions.
   ============================================================================ */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Tin Le Anh",
    title: "Environmental Specialist & International ESHS Consultant",
    currentRole: "Senior Environmental Consultant",
    currentOrg: "RINA Consulting Co. Ltd.",
    email: "tinleanh@gmail.com",
    phone: "+84 972 478 870",
    phoneHref: "+84972478870",
    linkedin: "https://www.linkedin.com/in/tin-le-anh-776973155/",
    location: "Ho Chi Minh City, Viet Nam"
  },

  standards: [
    "ADB SPS",
    "IFC Performance Standards",
    "CGIF E&S Safeguards",
    "Equator Principles IV",
    "WBG/IFC EHS Guidelines",
    "TCFD & IPCC SSP",
    "ISO 14001:2026",
    "ISO 45001:2018",
    "ILO Core Labour Standards",
    "GIIP"
  ],

  /* 14 Project Jurisdictions (synced with all 33 CV assignments) */
  countries: [
    {
      isoNumeric: "704",
      isoAlpha2: "VN",
      name: "Viet Nam",
      note: "Home Base & Major Portfolio",
      isHomeBase: true,
      hasPin: true,
      pinLabel: "HCMC",
      coords: [106.6297, 10.8231],
      projects: [
        { title: "Quang Binh 1 (QB1) 100 MW Wind Power Project – ESIA Scoping", client: "SARA Wind", year: "10/2026–Ongoing" },
        { title: "Thuan Hai Energy Corporation – 7 Biomass Boiler Systems ESDD & ESMS", client: "CGIF / THE", year: "08/2026–12/2026" },
        { title: "Ben Thanh – Can Gio High-Speed Railway (54 km) – International ESIA Advisory", client: "VinSpeed", year: "03/2026" },
        { title: "Ha Noi – Quang Ninh High-Speed Railway (120.2 km) – International ESIA Advisory", client: "VinSpeed", year: "03/2026" },
        { title: "LDC Climate-Resilient Smallholder Farmer Project – ESMS Audit & ESCA", client: "ADB", year: "11/2025–03/2026" },
        { title: "CMC Corporation – Project Starlake Data Center, Office & R&D ESDD", client: "CGIF", year: "07/2025–10/2025" },
        { title: "Seojin Vietnam & Seojin Auto – IH/OHS Assessment (Bac Giang & Bac Ninh)", client: "IFC", year: "06/2025–09/2025" },
        { title: "ECOM Agro-Industrial Project – ESMS Audit & ESCA", client: "ADB", year: "10/2024–12/2024" },
        { title: "Vinschool Sustainable Education Project – 9 Campuses IESE", client: "ADB", year: "10/2024–11/2024" },
        { title: "Project Power – 100 MW Onshore Wind Farm Expansion ESDD, Ninh Thuan", client: "SUSI Partners", year: "05/2024" },
        { title: "Yen Bai & Tuyen Quang Biomass Power Plants (2x50 MW & 220kV Line) IESE", client: "ADB", year: "11/2023–05/2024" },
        { title: "GOERTEK IH/OHS & Hearing Conservation Assessment, Bac Ninh", client: "IFC", year: "12/2022–10/2023" },
        { title: "Nutifood Nutrition ESDD & Corporate ESMS Audit (Binh Duong & Hung Yen)", client: "CGIF", year: "05/2022–07/2022" },
        { title: "HCMC Urban Railway Metro Line 1 – Package 3 (E&M, Rolling Stock & Track)", client: "MAUR / Hitachi", year: "05/2018–03/2022" },
        { title: "Central Mekong Delta Region Connectivity Project (CMDRCP) – Cao Lanh & Vam Cong Bridges", client: "Cuu Long CIPM / CDM Smith / ADB", year: "06/2016–03/2018" },
        { title: "Thanh Tri Bridge – NH5 Interchange Modification", client: "Thang Long PMU / OCG", year: "08/2015–05/2016" },
        { title: "POP-Pesticides Pilot Treatment (DARAMEND® Non-Burning Technology, Nghe An)", client: "POP-Pesticides PMU / UNDP", year: "12/2014–05/2015" },
        { title: "Municipal Solid Waste Treatment Plant (495 t/day, Can Tho)", client: "Ecotech Company", year: "03/2014–03/2015" },
        { title: "Non-Hazardous & Municipal Solid Waste Treatment Plant (15 t/day, Thanh Hoa)", client: "Ecotech Company", year: "01/2014–08/2014" },
        { title: "Nicotex Thanh Thai JSC Pesticide Pollution Remediation", client: "Thanh Hoa Province", year: "10/2013–02/2014" },
        { title: "POP-Pesticides Soil Excavation, Packaging & Isolation (1,256.87 tons)", client: "POP-Pesticides PMU (MONRE)", year: "05/2013–09/2013" }
      ]
    },
    {
      isoNumeric: "626",
      isoAlpha2: "TL",
      name: "Timor-Leste",
      note: "Onshore Wind PPP Scoping",
      hasPin: true,
      isPulsePin: true,
      pinLabel: "Timor-Leste",
      coords: [126.45, -8.72],
      projects: [
        { title: "Timor-Leste Onshore Wind PPP Project (up to 50 MW) – Lariguto & Oeleu E&S Scoping", client: "IFC", year: "12/2026–Ongoing" }
      ]
    },
    {
      isoNumeric: "116",
      isoAlpha2: "KH",
      name: "Cambodia",
      note: "Solar PV & Industrial SEZ",
      projects: [
        { title: "Project Jupiter – 350 MWac Solar PV & 35kV Line ESDD (Pursat)", client: "CGIF", year: "03/2026–08/2026" },
        { title: "SchneiTec Sunflower – 60 MW Solar PV ESDD", client: "CGIF", year: "08/2024–11/2024" },
        { title: "Royal Group Kandal Special Economic Zone ESDD", client: "CGIF", year: "03/2024–07/2024" }
      ]
    },
    {
      isoNumeric: "608",
      isoAlpha2: "PH",
      name: "Philippines",
      note: "Utility-Scale Solar & Transmission",
      projects: [
        { title: "GIGA ACE 8 – 230kV Double Circuit Transmission Line (22 km, 68 towers) IESE", client: "ADB", year: "06/2024–12/2025" },
        { title: "GIGA ACE 8 – 300 MWp Solar Power Project (275 ha) IESE", client: "ADB", year: "06/2024–08/2024" }
      ]
    },
    {
      isoNumeric: "496",
      isoAlpha2: "MN",
      name: "Mongolia",
      note: "Onshore Wind PPP",
      projects: [
        { title: "Mongolia Onshore Wind PPP Project (100 MW) – Mandalgovi & Uvurkhangai E&S Scoping", client: "IFC", year: "03/2025–Ongoing" }
      ]
    },
    {
      isoNumeric: "764",
      isoAlpha2: "TH",
      name: "Thailand",
      note: "Climate Risk Advisory",
      projects: [
        { title: "Maersk Logistics & Services – Physical Climate Risk Assessment (PCRA) at OCF Wangnoi & Bang Pa-In", client: "Maersk", year: "12/2024–02/2025" }
      ]
    },
    {
      isoNumeric: "418",
      isoAlpha2: "LA",
      name: "Laos",
      note: "Logistics & ESMS Development",
      projects: [
        { title: "Thanaleng Dry Port Project – SESMMP & ESMS Development (Vientiane)", client: "IFC", year: "03/2023–04/2023" }
      ]
    },
    {
      isoNumeric: "050",
      isoAlpha2: "BD",
      name: "Bangladesh",
      note: "Floating Solar & GIS Screening",
      projects: [
        { title: "Floating Solar Photovoltaic (FSPV) – E&S Risk Screening & GIS Mapping", client: "IFC", year: "04/2022–02/2023" }
      ]
    },
    {
      isoNumeric: "356",
      isoAlpha2: "IN",
      name: "India",
      note: "Multi-Country Agro-Industrial Audits",
      projects: [
        { title: "LDC Climate-Resilient Smallholder Farmer ESMS Audit & Site Visits", client: "ADB", year: "11/2025–03/2026" },
        { title: "ECOM Agro-Industrial ESMS Audit & ESCA", client: "ADB", year: "10/2024–12/2024" }
      ]
    },
    {
      isoNumeric: "360",
      isoAlpha2: "ID",
      name: "Indonesia",
      note: "Floating Solar & Agro-Industrial Audits",
      projects: [
        { title: "Periodic E&S Monitoring for 145 MW Cirata Floating Solar PV Project, West Java (LTA)", client: "Project Lenders / PMSE", year: "05/2025–Ongoing" },
        { title: "LDC Climate-Resilient Smallholder Farmer Virtual Facility Audit", client: "ADB", year: "11/2025–03/2026" },
        { title: "ECOM Agro-Industrial ESMS Audit & ESCA", client: "ADB", year: "10/2024–12/2024" }
      ]
    },
    {
      isoNumeric: "586",
      isoAlpha2: "PK",
      name: "Pakistan",
      note: "Multi-Country Virtual Facility Audit",
      projects: [
        { title: "LDC Climate-Resilient Smallholder Farmer Virtual Facility Audit", client: "ADB", year: "11/2025–03/2026" }
      ]
    },
    {
      isoNumeric: "598",
      isoAlpha2: "PG",
      name: "Papua New Guinea",
      note: "Multi-Country ESMS Audit",
      projects: [
        { title: "ECOM Agro-Industrial ESMS Audit & ESCA", client: "ADB", year: "10/2024–12/2024" }
      ]
    },
    {
      isoNumeric: "702",
      isoAlpha2: "SG",
      name: "Singapore",
      note: "Pulsing Location Pin",
      hasPin: true,
      isPulsePin: true,
      pinLabel: "Singapore",
      coords: [103.8198, 1.3521],
      projects: [
        { title: "Equatic Ocean Carbon Removal & Green Hydrogen Pilot ESDD", client: "Pegasus", year: "02/2025–04/2025" }
      ]
    },
    {
      isoNumeric: "840",
      isoAlpha2: "US",
      name: "United States",
      note: "Los Angeles Pilot Site",
      hasPin: true,
      isPulsePin: true,
      pinLabel: "Los Angeles",
      coords: [-118.2437, 34.0522],
      projects: [
        { title: "Equatic Ocean Carbon Removal & Green Hydrogen Pilot ESDD – Los Angeles", client: "Pegasus", year: "02/2025–04/2025" }
      ]
    }
  ],

  /* Complete 33 Projects Portfolio (every assignment from the 24-page CV, newest first) */
  featuredProjects: [
    {
      id: "timor-leste-wind",
      title: "Timor-Leste Onshore Wind PPP (up to 50 MW)",
      client: "IFC",
      country: "Timor-Leste",
      year: "12/2026–Ongoing",
      category: "Renewable Energy",
      summary: "E&S scoping for an IPP/PPP onshore wind farm (~24 WTGs) assisting the Ministry of Public Works and EDTL, with Lariguto (Baucau & Viqueque) as preferred site and Oeleu (Bobonaro) as back-up.",
      standards: ["IFC Performance Standards", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Conducted desktop review, reconnaissance site visits, and preliminary E&S scoping covering Mundo Perdido Key Biodiversity Area, adjacent Protected Areas, cultural heritage, and land tenure.",
        "Performed IFC PS6 habitat mapping and one-season baseline bird and bat surveys at Lariguto (evaluating Bonelli's Eagle, Large Flying Fox, and cave-roosting bats) to inform WTG micro-siting and 33 kV routing.",
        "Executed operational noise and shadow flicker modelling using WindPRO for Lariguto and Oeleu turbine layouts against IFC EHS Guidelines for Wind Energy.",
        "Provided climate change, biodiversity, IFC PS5/PS6/PS7/PS8 screening, RAP/LRP/CHMP needs, and PPP lender risk-allocation recommendations."
      ]
    },
    {
      id: "quang-binh-1-wind",
      title: "Quang Binh 1 (QB1) 100 MW Wind Power Project",
      client: "SARA Wind",
      country: "Viet Nam",
      year: "10/2026–Ongoing",
      category: "Renewable Energy",
      summary: "ESIA scoping for a 100 MW ridge-top wind farm (16 × 6.25 MW WTGs), 35/110 kV substation, 5.5 km 110 kV transmission line, and 22.7 km access roads in Quang Tri Province.",
      standards: ["IFC Performance Standards", "WBG/IFC EHS Guidelines", "Equator Principles IV", "GIIP"],
      activities: [
        "Supported ESIA scoping covering forest land (including protection forest), biodiversity, community health and safety, land acquisition, visual, noise, and shadow flicker impacts.",
        "Conducted operational noise and shadow flicker modelling using WindPRO software for the 16-turbine layout to identify sensitive receptors against IFC EHS Guidelines for Wind Energy.",
        "Developed GIS-based topographic maps and natural hazard modelling for soil erosion and flood susceptibility across the steep ridge terrain and access roads."
      ]
    },
    {
      id: "thuan-hai",
      title: "Thuan Hai Energy Biomass Boilers (7 Systems)",
      client: "CGIF / Thuan Hai Energy",
      country: "Viet Nam",
      year: "08/2026–12/2026",
      category: "Renewable Energy",
      summary: "ESDD, ESCA, corporate ESMS audit, CAP, ESMS development, and training covering seven industrial biomass boiler systems across Viet Nam.",
      standards: ["CGIF E&S Safeguards", "ADB SPS", "ILO Core Labour Standards", "GIIP"],
      activities: [
        "Supported ESDD covering construction and operation risks: permitting, air emissions, wastewater, hazardous materials, fire safety, OHS, labour, biomass fuel supply chain, and grievance management.",
        "Conducted climate risk screening and estimated operation-phase greenhouse gas (GHG) emissions following IPCC guidance.",
        "Contributed to corporate ESMS review, gap analysis, Corrective Action Plan (CAP), and ESMS enhancement recommendations aligned with CGIF, ADB SPS, and Vietnamese law."
      ]
    },
    {
      id: "ben-thanh-can-gio",
      title: "Ben Thanh – Can Gio High-Speed Railway (54 km)",
      client: "VinSpeed",
      country: "Viet Nam",
      year: "03/2026",
      category: "Transport & Infra",
      summary: "International ESIA advisory for a 54 km electrified double-track high-speed rail corridor linking central Ho Chi Minh City with coastal mangrove environments in Can Gio.",
      standards: ["IFC Performance Standards", "ADB SPS", "Equator Principles IV", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Supported ESIA scoping and baseline design across urban, rural, river-crossing, and natural/planted mangrove forest areas.",
        "Conducted operational noise modelling using SoundPLAN software for train pass-by, station, and depot/maintenance facility sources.",
        "Developed GIS-based topographic maps and natural hazard modelling for soil erosion and flood susceptibility along the 54 km corridor.",
        "Contributed to biodiversity baseline planning, climate change risk assessment, ESMS, and Construction ESMP development."
      ]
    },
    {
      id: "hanoi-quang-ninh",
      title: "Ha Noi – Quang Ninh High-Speed Railway (120.2 km)",
      client: "VinSpeed",
      country: "Viet Nam",
      year: "03/2026",
      category: "Transport & Infra",
      summary: "International ESIA advisory for a 120.2 km double-track high-speed rail corridor connecting Co Loa (Ha Noi) to Tuan Chau (Quang Ninh).",
      standards: ["IFC Performance Standards", "Equator Principles IV", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Supported lender-grade ESIA scoping, baseline planning, and E&S impact assessment covering air, noise, vibration, water, soil, biodiversity, physical climate risk, and cumulative impacts.",
        "Conducted operational noise modelling using SoundPLAN software for pass-by, station, and depot noise sources.",
        "Developed GIS-based topographic maps and natural hazard modelling for soil erosion and flood susceptibility along the linear corridor.",
        "Contributed to ESMS, C-ESMP, and monitoring frameworks aligned with IFC PS, Equator Principles IV, and WBG EHS Guidelines for Railways."
      ]
    },
    {
      id: "project-jupiter",
      title: "Project Jupiter (350 MWac Solar PV)",
      client: "CGIF",
      country: "Cambodia",
      year: "03/2026–08/2026",
      category: "Renewable Energy",
      summary: "ESDD for a 350 MWac ground-mounted solar PV plant (Schneitec Jupiter Co., Ltd., BOO) and 35 kV transmission line connection to EDC in Pursat Province.",
      standards: ["CGIF E&S Safeguards", "ADB SPS", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Prepared the ESDD report and supported site visit, management interviews, and stakeholder interviews covering E&S permitting, OHS, hazardous materials, drainage, erosion, labour, and grievance management.",
        "Assessed compliance against CGIF E&S Safeguards, ADB SPS, Cambodian law, and GIIP.",
        "Developed corrective action recommendations including O-ESMP, biodiversity assessment, land acquisition audit, water use assessment, and annual E&S reporting."
      ]
    },
    {
      id: "ldc-smallholder",
      title: "Louis Dreyfus Company (LDC) Climate-Resilient Smallholder",
      client: "ADB",
      country: "India, Pakistan, Indonesia, Viet Nam",
      year: "11/2025–03/2026",
      category: "Agro & Industrial",
      summary: "Corporate ESMS audit and ESCA supporting ~15,000 smallholder farmers across coffee and cotton supply chains in four countries.",
      standards: ["ADB SPS", "GIIP"],
      activities: [
        "Reviewed LDC's corporate-level ESMS, supply chain governance, stakeholder engagement, and social management frameworks.",
        "Conducted management interviews with corporate and Global SHE teams and physical site visits across coffee and cotton operations in India.",
        "Executed virtual facility-level audits in Pakistan, Indonesia, and Viet Nam to verify ESMS compliance and develop ESDD corrective actions."
      ]
    },
    {
      id: "cmc-starlake",
      title: "CMC Corporation Project Starlake (Data Center)",
      client: "CGIF",
      country: "Viet Nam",
      year: "07/2025–10/2025",
      category: "Climate & Tech",
      summary: "Project-level ESDD, ESCA, corporate ESMS audit, CAP, and training for a data center, office building, and R&D centre in Hanoi Starlake Urban Area.",
      standards: ["CGIF E&S Safeguards", "ADB SPS", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Assessed construction and operation-phase E&S risks: air, noise, waste, hazardous materials, wastewater, energy/water efficiency, OHS, and community safety.",
        "Contributed to corporate ESMS gap assessment, CAP development, and safeguard enhancement recommendations aligned with CGIF and ADB SPS."
      ]
    },
    {
      id: "seojin-ih-ohs",
      title: "Seojin Vietnam & Seojin Auto (IH/OHS Assessment)",
      client: "IFC",
      country: "Viet Nam",
      year: "06/2025–09/2025",
      category: "Agro & Industrial",
      summary: "Independent IH/OHS assessment of operational and construction activities across Seojin Vietnam and Seojin Auto facilities in Bac Giang and Bac Ninh Provinces.",
      standards: ["IFC Performance Standards", "WBG/IFC EHS Guidelines", "ISO 45001:2018", "GIIP"],
      activities: [
        "Reviewed corporate-level OHS Management System structure, policies, ISO 45001:2018 certification, PTW, LOTO, risk assessment, emergency response, and contractor management procedures.",
        "Assessed IH/OHS organizational capacity from corporate level down to site EHS teams via management interviews and DRL document tracking.",
        "Prepared the IH/OHS Assessment report detailing compliance gaps and practical improvement recommendations."
      ]
    },
    {
      id: "cirata-floating-solar",
      title: "145 MW Cirata Floating Solar PV Project (LTA Monitoring)",
      client: "Project Lenders / PMSE (Masdar JV)",
      country: "Indonesia",
      year: "05/2025–Ongoing",
      category: "Renewable Energy",
      summary: "Lender's Technical Advisor (LTA) periodic six-monthly operational E&S monitoring for the 145 MW Cirata Floating Solar PV Project (West Java), developed by PMSE under a 25-year PPA with PLN (COD 13 Nov 2023).",
      standards: ["IFC Performance Standards", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Participated in periodic (six-monthly) site visits, document reviews, and management/worker interviews verifying operational-phase HSSE, training, incidents, CAR tracker, waste, wastewater, and permit status.",
        "Reviewed ESAP and EMMP implementation, environmental and biodiversity monitoring records, regulatory permits/waivers, and updated the Environmental & Social Risk Register with recommended corrective actions.",
        "Assessed labour and working conditions, grievance redress mechanism, and RAP close-out documentation (IFC PS1, PS2 & PS5) and contributed to LTA operational monitoring reports issued to Lenders and PMSE."
      ]
    },
    {
      id: "mongolia-wind",
      title: "Mongolia Onshore Wind PPP (100 MW)",
      client: "IFC",
      country: "Mongolia",
      year: "03/2025–Ongoing",
      category: "Renewable Energy",
      summary: "E&S scoping assisting the Ministry of Energy in structuring a 100 MW onshore wind PPP with candidate sites in Mandalgovi and Uvurkhangai.",
      standards: ["IFC Performance Standards", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Conducted desktop review, reconnaissance site visits, and preliminary ESHS scoping covering grid/substation interfaces, biodiversity constraints, and land use.",
        "Executed operational noise and shadow flicker modelling using WindPRO software for candidate turbine layouts against IFC EHS Guidelines for Wind Energy.",
        "Provided ESHS risk characterization, stakeholder engagement needs, RAP-related screening, and PPP risk-allocation recommendations."
      ]
    },
    {
      id: "equatic-pilot",
      title: "Equatic Ocean Carbon Removal Pilot",
      client: "Pegasus",
      country: "USA & Singapore",
      year: "02/2025–04/2025",
      category: "Climate & Tech",
      summary: "Cross-border ESDD for Equatic's seawater electrolysis carbon dioxide removal (over 75,000 tonnes CO₂ under contract) and green hydrogen pilots in Los Angeles and Singapore.",
      standards: ["IFC Performance Standards", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Conducted desktop ESHS/E&S due diligence across process safety interfaces, hydrogen production, marine water discharge, and carbon-removal operations in Los Angeles and Singapore.",
        "Evaluated permitting, OHS controls, emergency preparedness, waste/by-product management, and monitoring against IFC reference frameworks and US/Singapore law.",
        "Delivered consolidated ESDD gap findings, mitigation measures, and ESMS improvement needs."
      ]
    },
    {
      id: "maersk-pcra",
      title: "Maersk Logistics & Services (PCRA)",
      client: "Maersk",
      country: "Thailand",
      year: "12/2024–02/2025",
      category: "Climate & Tech",
      summary: "Physical Climate Risk Assessment (PCRA) with adaptation cost estimations for OCF Wangnoi and OCF Bang Pa-In logistics sites.",
      standards: ["TCFD & IPCC SSP", "GIIP"],
      activities: [
        "Screened acute and chronic physical climate hazards including flooding, drainage, heat stress, and operational resilience risks across both facilities.",
        "Applied TCFD-aligned methodology and IPCC SSP scenarios (including SSP2-4.5 and SSP5-8.5/SSP4-8.5) to evaluate exposure, sensitivity, and adaptive capacity.",
        "Developed climate adaptation recommendations with preliminary cost considerations and emergency preparedness actions."
      ]
    },
    {
      id: "vinschool-9-campuses",
      title: "Vinschool Sustainable Education Project (9 Campuses)",
      client: "ADB",
      country: "Viet Nam",
      year: "10/2024–11/2024",
      category: "Transport & Infra",
      summary: "IESE for 9 new Vinschool campuses across 4 Vinhomes complexes (Smart City, Ocean Park, Co Loa in Ha Noi & Grand Park in HCMC) for an ADB corporate loan.",
      standards: ["ADB SPS", "IFC Performance Standards", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Conducted environmental and E&S assessment covering construction-phase ESHS risks, traffic safety, community health and safety, waste/wastewater, noise/dust control, and contractor management.",
        "Prepared environmental management and monitoring measures aligned with ADB SPS, Vietnamese regulations, and GIIP.",
        "Reviewed E&S interfaces with surrounding residential developments, stakeholder concerns, and OHS requirements."
      ]
    },
    {
      id: "ecom-agro-industrial",
      title: "ECOM Agro-Industrial Project (ESMS Audit & ESCA)",
      client: "ADB",
      country: "Indonesia, India, Papua New Guinea, Viet Nam",
      year: "10/2024–12/2024",
      category: "Agro & Industrial",
      summary: "Multi-country corporate ESMS Audit and ESCA for ECOM's vertically integrated coffee and agricultural supply chain aligned with ADB SPS.",
      standards: ["ADB SPS", "GIIP"],
      activities: [
        "Conducted site observations and interviews with management, facility representatives, and contracted farmers across supply-chain governance, labour, and OSHS.",
        "Reviewed corporate ESMS policies, implementation records, supplier management, grievance mechanisms, and corrective action processes.",
        "Developed the Corporate ESMS Audit and ESCA report detailing ESHS gaps, supply-chain risks, and corrective action recommendations."
      ]
    },
    {
      id: "schneitec-sunflower",
      title: "SchneiTec Sunflower (60 MW Solar PV)",
      client: "CGIF",
      country: "Cambodia",
      year: "08/2024–11/2024",
      category: "Renewable Energy",
      summary: "ESDD for a 60 MW build-own-operate solar PV power plant supplying EDC under the SchneiTec Dynamic PPA in Cambodia.",
      standards: ["CGIF E&S Safeguards", "ADB SPS", "IFC Performance Standards", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Conducted site observations and interviews assessing ESHS governance, staffing, OHS arrangements, contractor management, emergency preparedness, and grievance mechanisms.",
        "Reviewed solar PV operational risks, grid interconnection, electrical safety, hazardous materials, waste, and community safety.",
        "Developed the ESCA report and OESMP aligned with CGIF E&S Safeguards."
      ]
    },
    {
      id: "giga-ace-8-tl",
      title: "GIGA ACE 8 – 230kV Double Circuit Transmission Line (22 km)",
      client: "ADB",
      country: "Philippines",
      year: "06/2024–12/2025",
      category: "Renewable Energy",
      summary: "IESE for the 22 km 230kV double-circuit transmission line (68 towers, 40m RoW) connecting GIGA ACE 8 Solar to NGCP Botolan Substation in Zambales.",
      standards: ["ADB SPS", "IFC Performance Standards", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Conducted site observation and ESHS due diligence for tower locations, RoW corridor, substation interconnection, access routes, and nearby receptors.",
        "Assessed RAP-related RoW physical/economic displacement risks, livelihood impacts, stakeholder engagement, and grievance management.",
        "Developed construction/operation ESHS clauses, OSHS controls, erosion/sediment, vegetation clearance, and monitoring frameworks."
      ]
    },
    {
      id: "giga-ace-8-solar",
      title: "GIGA ACE 8 – 300 MWp Solar Power Project (275 ha)",
      client: "ADB",
      country: "Philippines",
      year: "06/2024–08/2024",
      category: "Renewable Energy",
      summary: "IESE for ACEN's 300 MWp greenfield standalone solar farm covering 275 ha in Palauig, Zambales supplying the Luzon grid.",
      standards: ["ADB SPS", "IFC Performance Standards", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Assessed project footprint, access roads, drainage, construction laydown areas, OHS risks, and environmental sensitivities.",
        "Conducted PV glare and visual impact modelling using WindPRO software for the 300 MWp solar farm and 230kV interconnection.",
        "Prepared EMP inputs, mitigation measures, monitoring indicators, and reporting requirements for ADB review."
      ]
    },
    {
      id: "project-power-wind",
      title: "Project Power – 100 MW Onshore Wind Expansion",
      client: "SUSI Partners",
      country: "Viet Nam",
      year: "05/2024",
      category: "Renewable Energy",
      summary: "IFC-aligned ESDD for the greenfield expansion of an operational onshore wind farm in Ninh Thuan Province for up to 100 MW additional capacity.",
      standards: ["IFC Performance Standards", "WBG/IFC EHS Guidelines", "TCFD & IPCC SSP", "GIIP"],
      activities: [
        "Reviewed proposed expansion footprint, access roads, grid/T&D interfaces, biodiversity constraints, land use, and community interface risks.",
        "Prepared a physical climate risk assessment following the TCFD framework and conducted critical habitat screening aligned with IFC PS6.",
        "Assessed developer ESHS/ESMS readiness, organizational capacity, OHS, and contractor management against IFC requirements."
      ]
    },
    {
      id: "kandal-sez",
      title: "Royal Group Kandal Special Economic Zone",
      client: "CGIF",
      country: "Cambodia",
      year: "03/2024–07/2024",
      category: "Agro & Industrial",
      summary: "ESDD for Kandal SEZ infrastructure covering wastewater treatment plant, utilities (water, power, telecoms), backup power, and site preparation.",
      standards: ["CGIF E&S Safeguards", "ADB SPS", "IFC Performance Standards", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Assessed SEZ ESHS Management System governance, staffing, environmental monitoring, contractor controls, and grievance mechanisms via site visits and interviews.",
        "Reviewed risks across wastewater treatment, utilities installation, roads/culverts, backup power, hazardous materials, and tenant interfaces.",
        "Developed the ESCA report and ESMS aligned with CGIF E&S Safeguards."
      ]
    },
    {
      id: "yen-bai-biomass",
      title: "Biomass Power Plants (2 x 50 MW) in Tuyen Quang & Yen Bai",
      client: "ADB",
      country: "Viet Nam",
      year: "11/2023–05/2024",
      category: "Renewable Energy",
      summary: "IESE assessments for twin 50 MW wood-biomass steam condensing power plants and associated 220kV transmission line interconnection.",
      standards: ["ADB SPS", "IFC Performance Standards", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Conducted environmental, ESHS, and OSHS assessment covering boiler systems, turbines, fuel supply, ash/waste management, water systems, and 220kV T&D line.",
        "Performed air pollution dispersion modelling using AERMOD to support impact assessment and lender review.",
        "Prepared IESE, Environmental Management Plans (EMPs), and construction/operation monitoring indicators."
      ]
    },
    {
      id: "thanaleng-dry-port",
      title: "Thanaleng Dry Port Project (SESMMP & ESMS)",
      client: "IFC",
      country: "Laos",
      year: "03/2023–04/2023",
      category: "Transport & Infra",
      summary: "Development of a Supplementary Environmental & Social Management and Monitoring Plan (SESMMP) and ESMS for Vientiane Logistics Park's dry port.",
      standards: ["IFC Performance Standards", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Prepared the SESMMP and supported ESMS development covering ESHS organization, procedures, monitoring, stakeholder engagement, and corrective actions.",
        "Reviewed logistics/dry port operational and construction risks: traffic, OHS, hazardous materials, waste/wastewater, emergency preparedness, and contractor management."
      ]
    },
    {
      id: "bangladesh-fspv",
      title: "Floating Solar PV (FSPV) E&S Risk Screening",
      client: "IFC",
      country: "Bangladesh",
      year: "04/2022–02/2023",
      category: "Renewable Energy",
      summary: "Desktop E&S risk screening and GIS/remote sensing mapping of reservoir and riverbed candidate sites for floating solar PV across Bangladesh.",
      standards: ["IFC Performance Standards", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Screened natural hazards, biodiversity, land/water-use conflicts, legacy land issues, Indigenous Peoples, and physical/economic displacement risks.",
        "Applied satellite/historical imagery, IBAT biodiversity screening, GIS, and remote sensing to inform site selection and exclusion mapping."
      ]
    },
    {
      id: "goertek-ih-ohs",
      title: "GOERTEK IH/OHS & Hearing Conservation Assessment",
      client: "IFC",
      country: "Viet Nam",
      year: "12/2022–10/2023",
      category: "Agro & Industrial",
      summary: "Corporate and facility-level IH/OHS compliance audit in Bac Ninh Province, supporting development of a Hearing Conservation and Comprehensive OHS Program.",
      standards: ["IFC Performance Standards", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Assessed OHS/OSHS policies and facility performance across industrial hygiene, noise exposure, chemical management, machine safety, and emergency preparedness.",
        "Reviewed ESHS documentation, monitoring records, incident reporting, and corrective action management.",
        "Assisted GOERTEK in developing its Hearing Conservation Program and Comprehensive OHS/OSHS Program aligned with IFC standards."
      ]
    },
    {
      id: "nutifood-esdd",
      title: "Nutifood Nutrition ESDD & Corporate ESMS Audit",
      client: "CGIF",
      country: "Viet Nam",
      year: "05/2022–07/2022",
      category: "Agro & Industrial",
      summary: "Corporate-level ESMS audit and facility-level ESCA supporting capacity expansion at Nutifood's Binh Duong and Hung Yen manufacturing plants.",
      standards: ["CGIF E&S Safeguards", "ADB SPS", "IFC Performance Standards", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Conducted desktop review, management interviews, site inspections, and stakeholder consultations at Binh Duong and Hung Yen facilities.",
        "Verified compliance against Vietnamese regulations and international reference frameworks, identifying E&S gaps and corrective actions."
      ]
    },
    {
      id: "hcmc-metro-cp3",
      title: "HCMC Urban Railway (Metro Line 1 - CP3)",
      client: "MAUR / Hitachi",
      country: "Viet Nam",
      year: "05/2018–03/2022",
      category: "Transport & Infra",
      summary: "Senior environmental engineering oversight (47 months) for Contract Package 3: E&M, Rolling Stock, Track Work, Power Supply, and Maintenance.",
      standards: ["ADB SPS", "WBG/IFC EHS Guidelines", "GIIP"],
      activities: [
        "Produced and maintained EMPs, ESHS procedures, and monthly environmental monitoring across air, noise, vibration, water quality, waste, and spill prevention.",
        "Supervised subcontractors' ESHS/OSHS compliance during installation, testing, and commissioning, tracking non-conformances and corrective actions.",
        "Maintained documentation control, SOPs, inspection records, and continual improvement of the project ESHS Management System."
      ]
    },
    {
      id: "cmdrcp-mekong",
      title: "Central Mekong Delta Region Connectivity Project (CMDRCP)",
      client: "Cuu Long CIPM / CDM Smith / ADB",
      country: "Viet Nam",
      year: "06/2016–03/2018",
      category: "Transport & Infra",
      summary: "Environmental safeguard supervision (30.5 km) covering Cao Lanh cable-stayed bridge (2.027 km), connecting road (15.7 km), and Vam Cong bridge (2.97 km).",
      standards: ["ADB SPS", "GIIP"],
      activities: [
        "Monitored contractor EMP/CEMP implementation across large bridge and approach road construction works in compliance with ADB SPS and Vietnamese law.",
        "Coordinated with local authorities, CIPM, and contractors to resolve GRM/RAP-related construction grievances (cracked house walls, land subsidence, agricultural damage).",
        "Contributed to Component 4 IEE (NH91 – Long Xuyen bypass), including Rapid Environmental Assessment (REA) and Preliminary Climate Risk Screening."
      ]
    },
    {
      id: "thanh-tri-nh5",
      title: "Thanh Tri Bridge – NH5 Interchange Modification",
      client: "Thang Long PMU / OCG",
      country: "Viet Nam",
      year: "08/2015–05/2016",
      category: "Transport & Infra",
      summary: "Environmental and safety supervision for interchange ramp construction, NH5 overpass widening (4 to 6 lanes), and 2 km railway relocation in Ha Noi.",
      standards: ["GIIP"],
      activities: [
        "Supervised contractor compliance on dust/noise control, traffic safety, waste management, housekeeping, worker safety, and community health and safety.",
        "Conducted site ESHS inspections and recommended corrective actions, remediation measures, and follow-up tracking."
      ]
    },
    {
      id: "pop-daramend-pilot",
      title: "POP-Pesticides Pilot Treatment (DARAMEND® Technology)",
      client: "POP-Pesticides PMU / UNDP",
      country: "Viet Nam",
      year: "12/2014–05/2015",
      category: "Remediation & Waste",
      summary: "Non-burning DARAMEND® pilot remediation of 20 m³ pesticide-contaminated soil (20–100 ppm POP) in Dien Yen commune, Nghe An Province.",
      standards: ["GIIP"],
      activities: [
        "Prepared detailed remediation plan and AutoCAD designs for treatment zones, contaminated soil storage, treatment cells, and safe worker rest shelters.",
        "Collected pre-, during-, and post-treatment soil samples, evaluated results against QCVN 54:2013/BTNMT, and delivered UNDP/PMU reports plus site restoration."
      ]
    },
    {
      id: "can-tho-msw",
      title: "Municipal Solid Waste Treatment Plant (495 t/day, Can Tho)",
      client: "Ecotech Company",
      country: "Viet Nam",
      year: "03/2014–03/2015",
      category: "Remediation & Waste",
      summary: "Feasibility study, cost estimation, and construction/commissioning environmental supervision for a 495 tonnes/day municipal solid waste facility (ECOTECH-SH).",
      standards: ["GIIP"],
      activities: [
        "Conducted domestic waste generation field surveys and composition analyses in O Mon District, Can Tho City.",
        "Reviewed national and municipal waste-investment incentive policies and prepared the Feasibility Study (FS) report and cost estimate."
      ]
    },
    {
      id: "thanh-hoa-msw",
      title: "Solid Waste Treatment Plant (15 t/day, Thanh Hoa)",
      client: "Ecotech Company",
      country: "Viet Nam",
      year: "01/2014–08/2014",
      category: "Remediation & Waste",
      summary: "Feasibility study and cost estimation for a 15 tonnes/day non-hazardous domestic (5 t/day) and industrial (10 t/day) solid waste plant in Hoang Hoa District.",
      standards: ["GIIP"],
      activities: [
        "Studied national legislation promoting solid waste treatment investments.",
        "Analysed municipal waste components, calorific value, and waste volumes to size ECOTECH-SH incinerator capacity and prepare the FS report."
      ]
    },
    {
      id: "nicotex-thanh-thai",
      title: "Nicotex Thanh Thai Pesticide Pollution Remediation",
      client: "Thanh Hoa Province",
      country: "Viet Nam",
      year: "10/2013–02/2014",
      category: "Remediation & Waste",
      summary: "Excavation, scoping, and hazardous waste packaging package addressing severe pollution from illegally buried pesticides at Nicotex Thanh Thai JSC.",
      standards: ["GIIP"],
      activities: [
        "Conducted community consultations to achieve consensus prior to remediation works.",
        "Inspected worker excavation and packaging operations on-site to ensure environmental and safety compliance."
      ]
    },
    {
      id: "pop-collection-monre",
      title: "POP-Pesticides Soil Collection & Packaging (1,256.87 tons)",
      client: "POP-Pesticides PMU (MONRE)",
      country: "Viet Nam",
      year: "05/2013–09/2013",
      category: "Remediation & Waste",
      summary: "Nationwide hotspot remediation under Decision 1946/QD-TTg: excavating, packaging, and isolating 1,256.87 tons of POP-contaminated soil for licensed disposal.",
      standards: ["GIIP"],
      activities: [
        "Managed pre-treatment site preparation and post-treatment restoration across 3 hotspot sites with POP-Pesticides PMU and local authorities.",
        "Supervised clean-up activities and prepared as-built drawings and treatment-result reports."
      ]
    }
  ],

  /* 6 Career Timeline Entries (matched exactly to user's LinkedIn screenshots) */
  careerTimeline: [
    {
      period: "Apr 2022 – Present",
      duration: null,
      employmentType: "Full-time",
      location: "Ho Chi Minh City, Vietnam · On-site",
      org: "RINA",
      logo: "./assets/logo-rina.png",
      logoAlt: "RINA Logo",
      role: "Senior Environmental Consultant",
      isCurrent: true,
      groups: [
        {
          heading: null,
          bullets: [
            "Phase 1 Environmental Site Assessment;",
            "IH/OHS, and E&S Due Diligence;",
            "Environment and Social Impact Assessment;",
            "ESMS and EHS management plans/procedures development;",
            "Greenhouse gases (GHG) Emissions and Climate Change Risk Assessment;",
            "Environmental modeling (air pollution dispersion, occupational and ambient noise, shadow flicker, flood risk);",
            "Remote sensing/GIS analysis and mapping;",
            "Biodiversity and Ecosystem Services modeling and evaluation;",
            "Critical Habitat Assessment;",
            "Data and information visualization."
          ]
        }
      ]
    },
    {
      period: "May 2018 – Mar 2022",
      duration: "3 yrs 11 mos",
      employmentType: "Full-time",
      location: "Ho Chi Minh City, Viet Nam",
      org: "Hitachi",
      logo: "./assets/logo-hitachi.png",
      logoAlt: "Hitachi Logo",
      role: "Senior Environmental Engineer",
      isCurrent: false,
      project: "Ho Chi Minh City Urban Railway Construction Project: Ben Thanh – Suoi Tien Section (Line 1) / Contract Package 3: E&M, Rolling Stock, Track Work and Maintenance.",
      client: "Management Authority for Urban Railways (MAUR) – The People's Committee of HCMC / Funded by JICA",
      groups: [
        {
          heading: "Activities performed",
          bullets: [
            "Develop and maintain Environmental Management Plan and Procedure;",
            "Responsible for keeping up-to-date government policy and legislation on environmental protection and management;",
            "Cooperate with external providers for environmental services such as environmental monitoring, waste treatment and disposal;",
            "Supervise the contractors' environment performance on site and advise recommendations on environment corrective measures;",
            "Perform regular site environmental inspections & relevant reporting such as Standard Operating Procedures (SOPs) and Monthly Environmental Report;",
            "Perform environmental impacts assessment and potential environmental incident review for construction & installation works;",
            "Perform internal audits on environmental compliance;",
            "Motivate employees and workers to act with environmental awareness on solid waste management as per 3R's strategy, chemical spill/leakage response, hazardous waste management, carbon footprint reduction, waste recycling and material reuse in order to meet the policy of sustainable development;",
            "Supervise maintenance of COVID-19 sterilization at all workplaces on sites and offices by applying bio-chemical substances."
          ]
        }
      ]
    },
    {
      period: "Jun 2016 – Mar 2018",
      duration: "1 yr 10 mos",
      employmentType: "Full-time",
      location: "Dong Thap Province, Viet Nam",
      org: "CDM Smith",
      logo: "./assets/logo-cdm-smith.webp",
      logoAlt: "CDM Smith Logo",
      role: "Environmental Specialist",
      isCurrent: false,
      project: "Central Mekong Delta Region Connectivity Project (CMDRCP)",
      client: "Cuu Long CIPM – Ministry of Transport / Co-financed by the Asian Development Bank (ADB)",
      groups: [
        {
          heading: "Activities performed",
          bullets: [
            "Conduct daily site environmental inspection and oversee contractors' environmental performance to ensure compliance with Environmental Management Plan (EMP), ADB Safeguard Policy and Vietnamese Law on environmental protection;",
            "Review and approve periodic environmental monitoring reports prepared by contractors before submitting to the client;",
            "Cooperate with the International Environmental Specialist in preparing Semi-Annual Environmental Monitoring Reports (SEMRs) as per IFC's E&S Performance Standards and EHS Guidelines and ADB's safeguard policy;",
            "Responsible for writing monthly and periodic environmental and social reports;",
            "Cooperate with local authorities, client and contractors to address social dilemma and grievance regarding environmental incidents (cracked house walls, land subsidence and agricultural damage) as per Grievance Redress Mechanism (GRM) under ADB safeguard policy;",
            "Work with International Resettlement Specialist in developing the Reception Report in order to evaluate social impacts on local people's livelihood posed by land subsidence and propose income restoration and compensation resolution for affected people;",
            "Instruction and oversight of contractors' restoration plan upon construction work completion;",
            "Initial Environmental Examination (IEE) preparation for the project Component 4: Interconnecting Road to NH91 and Long Xuyen City Bypass – Central Mekong Delta Region Connectivity Project, under requirements of ADB's safeguard policy."
          ]
        }
      ]
    },
    {
      period: "Aug 2015 – Mar 2016",
      duration: "8 mos",
      employmentType: null,
      location: "Ha Noi, Viet Nam",
      org: "Oriental Consultants Global",
      logo: "./assets/logo-oc-global.png",
      logoAlt: "Oriental Consultants Global Logo",
      role: "Environmental Specialist",
      isCurrent: false,
      project: "Modification of interchange between Thanh Tri bridge and National highway No.5, Hanoi city",
      client: "Thang Long PMU – Ministry of Transport / Funded by JICA",
      groups: [
        {
          heading: "Activities performed",
          bullets: [
            "Supervise the contractors' compliance on environmental protection and safety assurance measures as per approved Environmental Management Plan;",
            "Conduct site inspection to determine outstanding environmental issues on site such as solid waste, wastewater, housekeeping maintenance and requiring corrective actions from contractors;",
            "Follow-up contractors' implementation of construction waste disposal at assigned landfill outside project area;",
            "Responsible for preparation of weekly and monthly environmental reports;",
            "Review and approve periodic environmental monitoring reports prepared by Contractors before submitting to the client – Thang Long PMU."
          ]
        }
      ]
    },
    {
      period: "May 2013 – May 2015",
      duration: "2 yrs 1 mo",
      employmentType: "Full-time",
      location: "Ha Noi, Viet Nam",
      org: "Vietnam Natural Resources & Environment Technology and Investment JSC (DTM)",
      role: "Environmental Engineer",
      isCurrent: false,
      groups: [
        {
          heading: "Environmental & Social Impact Assessment (ESIA)",
          bullets: [
            "Desk review of available project information and ESIA process under Vietnam regulations;",
            "Review of national and local laws/regulations and procedures relating to environment, health and safety, resettlement and rehabilitation, etc.;",
            "Field visits to collect data relevant to the study area;",
            "Environmental and social effects monitoring to establish the environmental and social baseline in the project area of influence;",
            "GIS-based environmental modeling;",
            "Determine potential environmental and social impacts and propose mitigation measures;",
            "Develop E&S Management Plans and finalization of ESIA reports;",
            "Work with State agencies for ESIA approval and related permissions."
          ]
        },
        {
          heading: "Pesticide contaminated soil remediation projects",
          bullets: [
            "Preparation of the alternative for POP contaminated soil remediation by using DARAMEND® technology and detailed treatment plan;",
            "Survey the pollution status, cooperate with licensed party to take samples for lab analysis;",
            "Develop evaluation reports for soil sampling, remediation results and submit to Ministry of Natural Resources and Environment (MONRE) and UNDP donor."
          ]
        },
        {
          heading: "Solid waste treatment projects",
          bullets: [
            "Desk review of government and local policy on solid waste management;",
            "Field survey of volume generation of municipal solid waste within project locations;",
            "Analyze fraction and calorific value of municipal solid waste and non-hazardous wastes;",
            "Develop Feasibility Study report and Cost estimation for the project based on incineration technology suitable with identified calorific characteristics of wastes."
          ]
        }
      ]
    },
    {
      period: "Aug 2010 – May 2013",
      duration: "2 yrs 10 mos",
      employmentType: "Full-time",
      location: "Ha Noi, Viet Nam",
      org: "Resources Environment Service and Consultant JSC (RENCO)",
      role: "Environmental Engineer",
      isCurrent: false,
      groups: [
        {
          heading: "Land use planning and Master and detailed construction planning for sustainable infrastructure development",
          bullets: [
            "Field survey of natural and social existing conditions within planned areas;",
            "Mapping by GIS and AutoCAD for protected areas, flood and landslide susceptibility areas;",
            "Application of remote sensing and GIS for Land use planning toward 2020;",
            "Develop detailed planning based on existing conditions of nature, residents, infrastructure, biodiversity, vulnerable zones and government's planning standards;",
            "Preparation of the final reports of planning alternatives."
          ]
        }
      ]
    }
  ],

  education: [
    {
      year: "2013",
      degree: "Master's Degree in Environmental Science",
      institution: "Centre for Natural Resources and Environmental Studies (CRES), Viet Nam National University",
      logo: "./assets/logo-vnu.png",
      logoAlt: "Viet Nam National University (VNU) Logo"
    },
    {
      year: "2010",
      degree: "Bachelor's Degree in Soil Science",
      institution: "Hanoi University of Science, Viet Nam National University",
      logo: "./assets/logo-hus.png",
      logoAlt: "Hanoi University of Science (HUS - VNU) Logo"
    }
  ]
};

/* ============================================================================
   GALLERY_ITEMS — Project Gallery (1 Card = 1 Project Album)
   ----------------------------------------------------------------------------
   Each entry represents ONE project card containing an `images` array of photos
   with per-photo `src`, `objectPosition`, and `caption`. The first item in
   `images` is shown as the card cover image.
   ============================================================================ */
window.GALLERY_ITEMS = [
  {
    id: "gallery-cirata",
    category: "Renewable Energy",
    title: "145 MW Cirata Floating Solar PV Project (LTA Monitoring)",
    location: "West Java, Indonesia",
    year: "2025–Ongoing",
    caption: "Periodic on-water inspection across the floating solar PV array during Lender's Technical Advisor (LTA) operational E&S monitoring.",
    image: "./assets/gallery/cirata-floating-solar-01.jpg",
    objectPosition: "center 52%",
    recommendedPath: "/assets/gallery/cirata-floating-solar-01.jpg",
    images: [
      {
        src: "./assets/gallery/cirata-floating-solar-01.jpg",
        objectPosition: "center 52%",
        caption: "Periodic on-water inspection across the floating solar PV array during Lender's Technical Advisor (LTA) operational E&S monitoring."
      },
      {
        src: "./assets/gallery/cirata-floating-solar-02.jpg",
        objectPosition: "center 38%",
        caption: "LTA monitoring visit with Masdar, PMSE, and PLN Nusantara Renewables representatives at the 192 MWp Cirata Floating Solar PV facility."
      }
    ]
  },
  {
    id: "gallery-ldc-india",
    category: "Agro & Industrial",
    title: "Louis Dreyfus Company (LDC) Climate-Resilient Smallholder",
    location: "India",
    year: "2025–2026",
    caption: "On-farm engagement with smallholder cotton growers assessing climate-resilient agricultural practices.",
    image: "./assets/gallery/ldc-india-07.jpg",
    objectPosition: "center 52%",
    recommendedPath: "/assets/gallery/ldc-india-07.jpg",
    images: [
      {
        src: "./assets/gallery/ldc-india-07.jpg",
        objectPosition: "center 52%",
        caption: "On-farm engagement with smallholder cotton growers assessing climate-resilient agricultural practices."
      },
      {
        src: "./assets/gallery/ldc-india-01.jpg",
        objectPosition: "center 20%",
        caption: "Cotton quality inspection and EHS walkthrough inside an LDC processing facility during the ESMS audit."
      },
      {
        src: "./assets/gallery/ldc-india-02.jpg",
        objectPosition: "center 52%",
        caption: "Field consultation and group visit with smallholder cotton farmers and local LDC agronomists."
      },
      {
        src: "./assets/gallery/ldc-india-03.jpg",
        objectPosition: "center 48%",
        caption: "Audit team and facility staff outside a cotton storage and ginning warehouse in India."
      },
      {
        src: "./assets/gallery/ldc-india-04.jpg",
        objectPosition: "center 32%",
        caption: "On-site stakeholder interview and utility/safety verification during the ESMS facility assessment."
      },
      {
        src: "./assets/gallery/ldc-india-05.jpg",
        objectPosition: "center 38%",
        caption: "Audit closing management meeting at the LDC's Bangalore regional office."
      },
      {
        src: "./assets/gallery/ldc-india-06.jpg",
        objectPosition: "center 46%",
        caption: "Audit team and local consultant partners during site visits in India."
      },
      {
        src: "./assets/gallery/ldc-india-08.jpg",
        objectPosition: "center 46%",
        caption: "Field audit wrap-up with local coffee supplier and ADB's representatives."
      }
    ]
  },
  {
    id: "gallery-mongolia-wind",
    category: "Renewable Energy",
    title: "Mongolia Onshore Wind PPP (100 MW)",
    location: "Mandalgovi & Uvurkhangai, Mongolia",
    year: "2025–Ongoing",
    caption: "Field survey of local herders' summer camps (gers) and livestock grazing areas across the proposed wind project steppe.",
    image: "./assets/gallery/mongolia-wind-02.jpg",
    objectPosition: "center 55%",
    recommendedPath: "/assets/gallery/mongolia-wind-02.jpg",
    images: [
      {
        src: "./assets/gallery/mongolia-wind-02.jpg",
        objectPosition: "center 55%",
        caption: "Field survey of local herders' summer camps (gers) and livestock grazing areas across the proposed wind project steppe."
      },
      {
        src: "./assets/gallery/mongolia-wind-01.jpg",
        objectPosition: "center 50%",
        caption: "Camels grazing across open rangeland within the E&S scoping study area in Mongolia."
      },
      {
        src: "./assets/gallery/mongolia-wind-03.jpg",
        objectPosition: "center 52%",
        caption: "Site team visiting a cluster of local herders' summer camps across the open grassland."
      },
      {
        src: "./assets/gallery/mongolia-wind-04.jpg",
        objectPosition: "center 30%",
        caption: "On-site reconnaissance at a traditional herder ger equipped with a small off-grid solar panel."
      },
      {
        src: "./assets/gallery/mongolia-wind-05.jpg",
        objectPosition: "center 55%",
        caption: "Cattle herds grazing across open pasture near the proposed wind turbine corridor and hills."
      }
    ]
  },
  {
    id: "gallery-giga-ace8-tl",
    category: "Infrastructure & Rail",
    title: "GIGA ACE 8 – 230kV Double Circuit Transmission Line (22 km)",
    location: "Zambales, Philippines",
    year: "2024–2025",
    caption: "Construction site verification at the 230kV substation interconnection and foundation works area.",
    image: "./assets/gallery/giga-ace8-tl-03.jpg",
    objectPosition: "center 45%",
    recommendedPath: "/assets/gallery/giga-ace8-tl-03.jpg",
    images: [
      {
        src: "./assets/gallery/giga-ace8-tl-03.jpg",
        objectPosition: "center 45%",
        caption: "Construction site verification at the 230kV substation interconnection and foundation works area."
      },
      {
        src: "./assets/gallery/giga-ace8-tl-01.jpg",
        objectPosition: "center 55%",
        caption: "Field survey along the proposed 230kV double-circuit transmission line corridor and right-of-way."
      },
      {
        src: "./assets/gallery/giga-ace8-tl-02.jpg",
        objectPosition: "center 55%",
        caption: "Biodiversity baseline survey assessing aquatic habitat and riverine ecosystem conditions along the corridor."
      }
    ]
  },
  {
    id: "gallery-project-jupiter",
    category: "Renewable Energy",
    title: "Project Jupiter (350 MWac Solar PV)",
    location: "Pursat, Cambodia",
    year: "2026",
    caption: "Aerial panoramic view of the 350 MWac Project Jupiter solar farm arrays, internal access roads, and substation area.",
    image: "./assets/gallery/project-jupiter-02.jpg",
    objectPosition: "center 55%",
    recommendedPath: "/assets/gallery/project-jupiter-02.jpg",
    images: [
      {
        src: "./assets/gallery/project-jupiter-02.jpg",
        objectPosition: "center 55%",
        caption: "Aerial panoramic view of the 350 MWac Project Jupiter solar farm arrays, internal access roads, and substation area."
      },
      {
        src: "./assets/gallery/project-jupiter-01.jpg",
        objectPosition: "center 55%",
        caption: "Panoramic overview of the solar PV farm and 35kV internal collection line corridor extending across the project site."
      }
    ]
  },
  {
    id: "gallery-goertek",
    category: "Site Inspections & Audits",
    title: "GOERTEK IH/OHS & Hearing Conservation Assessment",
    location: "Bac Ninh, Viet Nam",
    year: "2022–2023",
    caption: "Goertek Vina manufacturing facility in Bac Ninh, Viet Nam.",
    image: "./assets/gallery/goertek-01.jpg",
    objectPosition: "center 65%",
    recommendedPath: "/assets/gallery/goertek-01.jpg",
    images: [
      {
        src: "./assets/gallery/goertek-01.jpg",
        objectPosition: "center 65%",
        caption: "Goertek Vina manufacturing facility in Bac Ninh, Viet Nam."
      },
      {
        src: "./assets/gallery/goertek-02.jpg",
        objectPosition: "center 50%",
        caption: "IH/OHS training course for GOERTEK employees."
      },
      {
        src: "./assets/gallery/goertek-03.jpg",
        objectPosition: "center 40%",
        caption: "Personal Noise Dosimeter (Q-200) used for workplace noise exposure monitoring."
      },
      {
        src: "./assets/gallery/goertek-04.jpg",
        objectPosition: "center 55%",
        caption: "Firefighting and emergency response drill at the facility."
      },
      {
        src: "./assets/gallery/goertek-05.jpg",
        objectPosition: "center 28%",
        caption: "Guiding on how to wear a dosimeter device correctly for noise monitoring."
      }
    ]
  },
  {
    id: "gallery-seojin",
    category: "Site Inspections & Audits",
    title: "Seojin Vietnam & Seojin Auto (IH/OHS Assessment)",
    location: "Bac Ninh, Viet Nam",
    year: "2025",
    caption: "Seojin Auto manufacturing facility.",
    image: "./assets/gallery/seojin-01.jpg",
    objectPosition: "center 55%",
    recommendedPath: "/assets/gallery/seojin-01.jpg",
    images: [
      {
        src: "./assets/gallery/seojin-01.jpg",
        objectPosition: "center 55%",
        caption: "Seojin Auto manufacturing facility."
      },
      {
        src: "./assets/gallery/seojin-02.jpg",
        objectPosition: "center 45%",
        caption: "Inspection of the facility firefighting pump and fire protection system."
      },
      {
        src: "./assets/gallery/seojin-03.jpg",
        objectPosition: "center 40%",
        caption: "Medical room equipment inspection and interview with the on-site nurse."
      },
      {
        src: "./assets/gallery/seojin-04.jpg",
        objectPosition: "center 42%",
        caption: "Meeting with Seojin employees responsible for occupational health and safety (OHS) management."
      }
    ]
  },
  {
    id: "gallery-kandal-sez",
    category: "Site Inspections & Audits",
    title: "Royal Group Kandal Special Economic Zone",
    location: "Kandal, Cambodia",
    year: "2024",
    caption: "Expansion and site preparation works across the Royal Group Kandal Special Economic Zone.",
    image: "./assets/gallery/kandal-sez-01.jpg",
    objectPosition: "center 55%",
    recommendedPath: "/assets/gallery/kandal-sez-01.jpg",
    images: [
      {
        src: "./assets/gallery/kandal-sez-01.jpg",
        objectPosition: "center 55%",
        caption: "Expansion and site preparation works across the Royal Group Kandal Special Economic Zone."
      },
      {
        src: "./assets/gallery/kandal-sez-02.jpg",
        objectPosition: "center 55%",
        caption: "Security checkpoint and main access corridor within the Special Economic Zone."
      },
      {
        src: "./assets/gallery/kandal-sez-03.jpg",
        objectPosition: "center 50%",
        caption: "Centralized wastewater treatment plant serving the Special Economic Zone."
      },
      {
        src: "./assets/gallery/kandal-sez-04.jpg",
        objectPosition: "center 45%",
        caption: "Consultation with the representative of Daeum Rues Commune’s Council."
      }
    ]
  },
  {
    id: "gallery-cmdrcp",
    category: "Infrastructure & Rail",
    title: "Central Mekong Delta Region Connectivity Project (CMDRCP)",
    location: "Mekong Delta, Viet Nam",
    year: "2016–2018",
    caption: "EHS site inspection on the cable-stayed bridge deck with ADB specialists.",
    image: "./assets/gallery/cmdrcp-01.jpg",
    objectPosition: "center 8%",
    recommendedPath: "/assets/gallery/cmdrcp-01.jpg",
    images: [
      {
        src: "./assets/gallery/cmdrcp-01.jpg",
        objectPosition: "center 8%",
        caption: "EHS site inspection on the cable-stayed bridge deck with ADB specialists."
      },
      {
        src: "./assets/gallery/cmdrcp-02.jpg",
        objectPosition: "center 55%",
        caption: "EHS site inspection of bridge approach viaduct and river crossing construction works."
      },
      {
        src: "./assets/gallery/cmdrcp-03.jpg",
        objectPosition: "center 55%",
        caption: "Site inspection with the construction contractor verifying work-at-height safety controls."
      },
      {
        src: "./assets/gallery/cmdrcp-04.jpg",
        objectPosition: "center 42%",
        caption: "Management meeting with Cuu Long CIPM and ADB representatives."
      },
      {
        src: "./assets/gallery/cmdrcp-05.jpg",
        objectPosition: "center 45%",
        caption: "E&S training session for construction contractor staff."
      },
      {
        src: "./assets/gallery/cmdrcp-06.jpg",
        objectPosition: "center 45%",
        caption: "EHS coordination meeting with the construction contractor."
      },
      {
        src: "./assets/gallery/cmdrcp-07.jpg",
        objectPosition: "center 48%",
        caption: "Consultation meeting with project-affected households."
      },
      {
        src: "./assets/gallery/cmdrcp-08.jpg",
        objectPosition: "center 42%",
        caption: "Stakeholder engagement and consultation with local community representatives."
      },
      {
        src: "./assets/gallery/cmdrcp-09.jpg",
        objectPosition: "center 48%",
        caption: "Consultation meeting with project-affected households alongside ADB specialists."
      }
    ]
  }
];

/* ============================================================================
   STUDY_ARTICLES — My Studies & Research
   ----------------------------------------------------------------------------
   Each article supports:
     - title, date, readTime, category, status, coverImage, coverHint, summary, tags
     - contentBlocks: array of objects with type:
         { type: "heading", text: "..." }
         { type: "text",    text: "..." }
         { type: "bullets", items: ["...", "..."] }
         { type: "figure",  image: "", hint: "...", caption: "..." }
   Replace `coverImage: ""` or figure `image: ""` with a path inside
   /assets/studies/ once your maps, charts, or photos are ready.
   ============================================================================ */
window.STUDY_ARTICLES = [];
