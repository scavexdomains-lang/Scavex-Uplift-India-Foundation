const resolvedSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://www.scavexfoundation.org")
).replace(/\/$/, "");

export const SITE_META = {
  name: "Scavex Uplift India Foundation",
  shortName: "Scavex Foundation",
  brandAlias: "Uplift India",
  tagline: "Igniting India Infinitely",
  supportingPhrase: "Education. Empowerment. Sustainability. Social Responsibility.",
  url: resolvedSiteUrl,
  address: {
    street: "1/272 B, Vijaya Nagar, Erippalayam",
    locality: "Udumalpet",
    district: "Tirupur",
    region: "Tamil Nadu",
    postalCode: "642126",
    country: "IN",
  },
  officeHours: "Monday to Friday, 08:00 AM – 05:00 PM IST (Closed Saturday & Sunday)",
  founder: {
    name: "P. Senthilbalaji",
    url: "https://www.senthilbalajip.com/",
  },
  ecosystemLinks: {
    scavex: "https://www.scavex.in/",
    josiyar: "https://www.josiyar.in/",
    founder: "https://www.senthilbalajip.com/",
  },
  // Only populate verified contact details if configured via official environment variables
  verifiedEmail: process.env.NEXT_PUBLIC_VERIFIED_EMAIL || "",
  verifiedPhone: process.env.NEXT_PUBLIC_VERIFIED_PHONE || "",
  verifiedAddress:
    process.env.NEXT_PUBLIC_VERIFIED_ADDRESS ||
    "1/272 B, Vijaya Nagar, Erippalayam, Udumalpet, Tirupur, Tamil Nadu 642126",
};

export const MAIN_NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Charity Services", href: "/charity-services" },
  { label: "Funds and Donations", href: "/funds-and-donations" },
  { label: "CSR & FCRA", href: "/csr-and-fcra" },
  { label: "Join With Us", href: "/join-with-us" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact-us" },
] as const;

export const REPRESENTATIVE_IMAGES = {
  heroCommunity: {
    src: "/images/uplift-india-udumalpet-community-workshop.webp",
    alt: "Uplift India by Scavex Foundation community workshop with educators and learners in Udumalpet, Tirupur district",
    caption: "Uplift India community outreach and mentoring workshop — Udumalpet, Tamil Nadu",
    width: 1600,
    height: 900,
  },
  educationSkills: {
    src: "/images/uplift-india-udumalpet-enterprise-mentoring-skills.webp",
    alt: "Uplift India local enterprise mentoring and vocational skill training session for Udumalpet and Tirupur youth",
    caption: "Uplift India enterprise mentoring and skill literacy session — Udumalpet",
    width: 1200,
    height: 900,
  },
  environmentAgriculture: {
    src: "/images/uplift-india-udumalpet-sustainable-agriculture-water.webp",
    alt: "Uplift India sustainable farming, coconut FPO, and water conservation outreach across Udumalpet, Pollachi, and Coimbatore",
    caption: "Uplift India sustainable agriculture and water conservation workshop — Udumalpet & Pollachi belt",
    width: 1600,
    height: 900,
  },
  womenWelfare: {
    src: "/images/uplift-india-udumalpet-women-shg-entrepreneurship.webp",
    alt: "Uplift India women SHG entrepreneurship mentoring and scheme checklist guidance session in Udumalpet",
    caption: "Uplift India women micro-enterprise and SHG workshop — Udumalpet & Tirupur",
    width: 1200,
    height: 900,
  },
  cricketDevelopment: {
    src: "/images/uplift-india-udumalpet-youth-cricket-coaching.webp",
    alt: "Uplift India grassroots youth cricket coaching and rural sports workshop in Udumalpet and Coimbatore",
    caption: "Uplift India youth cricket coaching and community sports workshop — Udumalpet",
    width: 1200,
    height: 900,
  },
  culturalHeritage: {
    src: "/images/uplift-india-tamil-nadu-cultural-heritage.webp",
    alt: "Uplift India Tamil Nadu cultural heritage preservation and local history walk initiative",
    caption: "Uplift India cultural heritage preservation initiative — Tamil Nadu",
    width: 1200,
    height: 900,
  },
  scienceInnovation: {
    src: "/images/uplift-india-udumalpet-science-space-literacy.webp",
    alt: "Uplift India student science, AI literacy, and space awareness workshop in Udumalpet and Coimbatore",
    caption: "Uplift India student science, AI, and space literacy workshop — Udumalpet",
    width: 1200,
    height: 900,
  },
  healthcareWellbeing: {
    src: "/images/uplift-india-udumalpet-health-yoga-camp.webp",
    alt: "Uplift India preventive healthcare screening and community yoga workshop in Udumalpet",
    caption: "Uplift India community yoga and preventive health workshop — Udumalpet",
    width: 1200,
    height: 900,
  },
  humanitarianSupport: {
    src: "/images/uplift-india-udumalpet-welfare-outreach-drive.webp",
    alt: "Uplift India community welfare drive and state and central scheme paperwork guidance desk in Udumalpet",
    caption: "Uplift India welfare outreach and scheme checklist desk — Udumalpet 642126",
    width: 1200,
    height: 900,
  },
  aboutVision: {
    src: "/images/uplift-india-scavex-foundation-udumalpet-campus.webp",
    alt: "Scavex Uplift India Foundation private community outreach unit serving Udumalpet, Tirupur, and Coimbatore",
    caption: "Scavex Foundation (Uplift India) private community outreach mission — Udumalpet, Tamil Nadu",
    width: 1600,
    height: 900,
  },
} as const;

export interface CoreObjective {
  number: string;
  id: string;
  title: string;
  summary: string;
  image: (typeof REPRESENTATIVE_IMAGES)[keyof typeof REPRESENTATIVE_IMAGES];
  anchor: string;
  theme: "emerald" | "forest" | "ivory" | "sage" | "gold" | "charcoal" | "white";
}

export const CORE_OBJECTIVES: CoreObjective[] = [
  {
    number: "01",
    id: "education-knowledge",
    title: "Education and Knowledge Development",
    summary:
      "Promoting academic education, skill development, language learning, cinema and media education, science awareness and knowledge-sharing initiatives.",
    image: REPRESENTATIVE_IMAGES.educationSkills,
    anchor: "/charity-services#education-skill-development",
    theme: "ivory",
  },
  {
    number: "02",
    id: "social-welfare",
    title: "Social Welfare and Community Development",
    summary:
      "Supporting humanitarian activities, community welfare, emergency assistance, women's welfare and social awareness.",
    image: REPRESENTATIVE_IMAGES.humanitarianSupport,
    anchor: "/charity-services#social-welfare-humanitarian",
    theme: "sage",
  },
  {
    number: "03",
    id: "environmental-sustainability",
    title: "Environmental Sustainability",
    summary:
      "Promoting conservation of natural resources, ecological balance, climate awareness and environmental responsibility.",
    image: REPRESENTATIVE_IMAGES.environmentAgriculture,
    anchor: "/charity-services#environmental-sustainability",
    theme: "forest",
  },
  {
    number: "04",
    id: "agricultural-rural",
    title: "Agricultural and Rural Development",
    summary:
      "Encouraging sustainable farming, agricultural development, rural advancement and farmer awareness.",
    image: REPRESENTATIVE_IMAGES.environmentAgriculture,
    anchor: "/charity-services#agriculture-rural-development",
    theme: "white",
  },
  {
    number: "05",
    id: "cultural-spiritual",
    title: "Cultural and Spiritual Heritage",
    summary:
      "Supporting cultural preservation, traditional knowledge, spiritual awareness, temple-related initiatives and spiritual tourism.",
    image: REPRESENTATIVE_IMAGES.culturalHeritage,
    anchor: "/charity-services#cultural-spiritual-heritage",
    theme: "gold",
  },
  {
    number: "06",
    id: "healthcare-wellbeing",
    title: "Healthcare and Public Wellbeing",
    summary:
      "Promoting preventive healthcare awareness, public health education, yoga, physical wellbeing and mental wellbeing.",
    image: REPRESENTATIVE_IMAGES.healthcareWellbeing,
    anchor: "/charity-services#healthcare-public-wellbeing",
    theme: "emerald",
  },
  {
    number: "07",
    id: "sports-cricket",
    title: "Sports and Cricket Development",
    summary:
      "Supporting cricket coaching, sports development, tournaments, talent identification and sporting infrastructure.",
    image: REPRESENTATIVE_IMAGES.cricketDevelopment,
    anchor: "/charity-services#sports-yoga-cricket",
    theme: "charcoal",
  },
];

export const CHARITABLE_FOCUS_AREAS = [
  {
    title: "Education and Skill Development",
    note: "Academic education, language learning, vocational skills, employability, and media education.",
    image: REPRESENTATIVE_IMAGES.educationSkills,
    href: "/charity-services#education-skill-development",
  },
  {
    title: "Women Empowerment",
    note: "Women's welfare, entrepreneurship awareness, self-employment, and community leadership.",
    image: REPRESENTATIVE_IMAGES.womenWelfare,
    href: "/charity-services#women-welfare-entrepreneurship",
  },
  {
    title: "Environmental Protection",
    note: "Natural resource conservation, climate awareness, and ecological balance initiatives.",
    image: REPRESENTATIVE_IMAGES.environmentAgriculture,
    href: "/charity-services#environmental-sustainability",
  },
  {
    title: "Agricultural Development",
    note: "Sustainable farming practices, rural advancement, and farmer awareness programmes.",
    image: REPRESENTATIVE_IMAGES.environmentAgriculture,
    href: "/charity-services#agriculture-rural-development",
  },
  {
    title: "Healthcare Awareness",
    note: "Preventive health education, yoga, mental wellbeing, and public health campaigns.",
    image: REPRESENTATIVE_IMAGES.healthcareWellbeing,
    href: "/charity-services#healthcare-public-wellbeing",
  },
  {
    title: "Community Welfare",
    note: "Humanitarian assistance, emergency relief preparedness, and social support initiatives.",
    image: REPRESENTATIVE_IMAGES.humanitarianSupport,
    href: "/charity-services#social-welfare-humanitarian",
  },
  {
    title: "Sports and Cricket",
    note: "Cricket coaching, tournaments, talent identification, and sports infrastructure objectives.",
    image: REPRESENTATIVE_IMAGES.cricketDevelopment,
    href: "/charity-services#sports-yoga-cricket",
  },
  {
    title: "Cultural Heritage",
    note: "Traditional knowledge systems, spiritual awareness, temple support, and heritage preservation.",
    image: REPRESENTATIVE_IMAGES.culturalHeritage,
    href: "/charity-services#cultural-spiritual-heritage",
  },
] as const;

export interface CharityCategory {
  number: string;
  id: string;
  title: string;
  description: string;
  objectiveNote: string;
  subcategories: string[];
  image: (typeof REPRESENTATIVE_IMAGES)[keyof typeof REPRESENTATIVE_IMAGES];
  donationCategory: string;
  layoutVariant: "editorial-split" | "sage-feature" | "forest-spotlight" | "ivory-grid" | "heritage-panel";
}

export const CHARITY_CATEGORIES: CharityCategory[] = [
  {
    number: "01",
    id: "education-skill-development",
    title: "Education and Skill Development",
    description:
      "Promoting education in different forms and encouraging skill development, employability, entrepreneurship and livelihood opportunities.",
    objectiveNote:
      "The foundation aims to promote inclusive educational pathways spanning academic foundations, multilingual fluency, cinema and media literacy, traditional herbal knowledge, and career-oriented vocational training.",
    subcategories: [
      "Academic Education",
      "Skill Development",
      "Language Learning",
      "Cinema and Media Education",
      "Vocational Education",
      "Employability Development",
      "Entrepreneurship Education",
      "Livelihood Development",
      "Educational Workshops",
      "Knowledge-Sharing Programmes",
    ],
    image: REPRESENTATIVE_IMAGES.educationSkills,
    donationCategory: "Education and Skill Development",
    layoutVariant: "editorial-split",
  },
  {
    number: "02",
    id: "science-innovation-research",
    title: "Science, Innovation and Research Awareness",
    description:
      "Encouraging interest in scientific knowledge, innovation, life sciences and space research through educational initiatives and awareness programmes.",
    objectiveNote:
      "Our objectives include organising educational seminars, public science exposure programmes, and knowledge-sharing initiatives to cultivate curiosity in life sciences, space research, and applied innovation.",
    subcategories: [
      "Science Awareness",
      "Innovation Awareness",
      "Life Sciences Education",
      "Space Research Awareness",
      "Educational Seminars",
      "Science Exposure Programmes",
      "Knowledge-Sharing Initiatives",
    ],
    image: REPRESENTATIVE_IMAGES.scienceInnovation,
    donationCategory: "Education and Skill Development",
    layoutVariant: "forest-spotlight",
  },
  {
    number: "03",
    id: "environmental-sustainability",
    title: "Environmental Sustainability",
    description:
      "Promoting environmental responsibility, conservation and awareness of sustainable practices.",
    objectiveNote:
      "The foundation seeks to support ecological balance, climate awareness, water and natural resource conservation, and community-level environmental stewardship.",
    subcategories: [
      "Environmental Awareness",
      "Natural Resource Conservation",
      "Climate Awareness",
      "Ecological Balance",
      "Environmental Education",
      "Sustainability Initiatives",
    ],
    image: REPRESENTATIVE_IMAGES.environmentAgriculture,
    donationCategory: "Environmental Sustainability",
    layoutVariant: "sage-feature",
  },
  {
    number: "04",
    id: "agriculture-rural-development",
    title: "Agriculture and Rural Development",
    description:
      "Supporting agricultural development, rural advancement and knowledge relating to sustainable farming.",
    objectiveNote:
      "The organisation intends to encourage sustainable agricultural practices, farmer awareness programmes, and rural community advancement through educational outreach.",
    subcategories: [
      "Agricultural Development",
      "Rural Advancement",
      "Sustainable Farming",
      "Farmer Awareness",
      "Agricultural Education",
      "Rural Development Awareness",
    ],
    image: REPRESENTATIVE_IMAGES.environmentAgriculture,
    donationCategory: "Agricultural and Rural Development",
    layoutVariant: "ivory-grid",
  },
  {
    number: "05",
    id: "women-welfare-entrepreneurship",
    title: "Women Welfare and Entrepreneurship",
    description:
      "Encouraging women's welfare, self-employment awareness, innovation and entrepreneurship opportunities.",
    objectiveNote:
      "The foundation aims to promote dignity, economic self-reliance, entrepreneurship awareness programmes, and inclusive community participation for women.",
    subcategories: [
      "Women Welfare",
      "Entrepreneurship Awareness Programmes",
      "Self-Employment Awareness",
      "Innovation Awareness",
      "Women Entrepreneurship",
      "Community Participation",
    ],
    image: REPRESENTATIVE_IMAGES.womenWelfare,
    donationCategory: "Women Welfare",
    layoutVariant: "editorial-split",
  },
  {
    number: "06",
    id: "healthcare-public-wellbeing",
    title: "Healthcare and Public Wellbeing",
    description:
      "Promoting awareness and educational initiatives relating to public health, preventive healthcare and personal wellbeing.",
    objectiveNote:
      "Our objectives include encouraging preventive healthcare literacy, yoga, physical and mental wellbeing, alongside responsible public awareness on sex education, AIDS awareness, alcohol de-addiction, anti-smoking, and anti-drug initiatives.",
    subcategories: [
      "Healthcare Awareness",
      "Preventive Healthcare",
      "Public Health Education",
      "Physical Wellbeing",
      "Mental Wellbeing",
      "Yoga Awareness",
      "Sex Education",
      "AIDS Awareness",
      "Alcohol De-addiction Awareness",
      "Anti-Smoking Awareness",
      "Anti-Drug Awareness",
    ],
    image: REPRESENTATIVE_IMAGES.healthcareWellbeing,
    donationCategory: "Healthcare Awareness",
    layoutVariant: "sage-feature",
  },
  {
    number: "07",
    id: "social-welfare-humanitarian",
    title: "Social Welfare and Humanitarian Relief",
    description:
      "Supporting community welfare and humanitarian activities, including assistance during emergencies and natural disasters.",
    objectiveNote:
      "The foundation seeks to stand with communities in need through compassionate social welfare programmes, emergency preparedness, and humanitarian relief support subject to applicable laws.",
    subcategories: [
      "Social Welfare",
      "Community Development",
      "Humanitarian Assistance",
      "Natural Disaster Assistance",
      "Emergency Relief Awareness",
      "Community Support Initiatives",
    ],
    image: REPRESENTATIVE_IMAGES.humanitarianSupport,
    donationCategory: "Social Welfare and Humanitarian Relief",
    layoutVariant: "ivory-grid",
  },
  {
    number: "08",
    id: "cultural-spiritual-heritage",
    title: "Cultural and Spiritual Heritage",
    description:
      "Encouraging knowledge relating to traditional cultural and spiritual systems while supporting the preservation of heritage.",
    objectiveNote:
      "The organisation intends to encourage respectful study of astrology, spirituality, cultural sciences, and traditional knowledge systems, as well as supporting temple construction, spiritual tours, and heritage preservation subject to applicable laws.",
    subcategories: [
      "Astrology Knowledge Awareness",
      "Spirituality",
      "Cultural Sciences",
      "Traditional Knowledge Systems",
      "Temple Construction Support",
      "Spiritual Tours",
      "Cultural Heritage Preservation",
      "Spiritual Heritage Preservation",
    ],
    image: REPRESENTATIVE_IMAGES.culturalHeritage,
    donationCategory: "Cultural and Spiritual Heritage",
    layoutVariant: "heritage-panel",
  },
  {
    number: "09",
    id: "sports-yoga-cricket",
    title: "Sports, Yoga and Cricket Development",
    description:
      "Promoting sports and cricket development through training, coaching, tournaments, sporting events, talent development and infrastructure-related initiatives.",
    objectiveNote:
      "Our objectives include advancing structured cricket coaching, matches, leagues, talent scouting, yoga integration, and developing supportive facilities for players, coaches, officials, and sports enthusiasts.",
    subcategories: [
      "Sports Education",
      "Yoga",
      "Cricket Coaching",
      "Cricket Training",
      "Cricket Tournaments",
      "Cricket Matches",
      "Cricket Leagues",
      "Cricket Events",
      "Talent Scouting",
      "Cricketing Skills Development",
      "Sports Infrastructure",
      "Facilities for Players",
      "Facilities for Coaches",
      "Facilities for Officials",
      "Facilities for Sports Enthusiasts",
    ],
    image: REPRESENTATIVE_IMAGES.cricketDevelopment,
    donationCategory: "Sports and Cricket Development",
    layoutVariant: "forest-spotlight",
  },
  {
    number: "10",
    id: "cricket-institutional-collaboration",
    title: "Cricket Institutional Collaboration",
    description:
      "The foundation's objectives include developing formal relationships, collaboration and institutional connections with recognised cricket bodies, subject to applicable laws and the necessary approvals.",
    objectiveNote:
      "Important Note: The associations named below represent stated institutional objectives of the foundation rather than existing affiliations, endorsements, or memberships.",
    subcategories: [
      "Tamil Nadu Cricket Association (TNCA) Relationship Development",
      "Board of Control for Cricket in India (BCCI) Relationship Development",
      "International Cricket Council (ICC) Relationship Development",
      "National Cricket Body Collaboration",
      "International Cricket Body Collaboration",
      "Cricket Competition Activities",
    ],
    image: REPRESENTATIVE_IMAGES.cricketDevelopment,
    donationCategory: "Sports and Cricket Development",
    layoutVariant: "ivory-grid",
  },
  {
    number: "11",
    id: "civic-responsibility-political-awareness",
    title: "Civic Responsibility and Political Awareness",
    description:
      "Promoting political awareness, civic responsibility, and civic empowerment among citizens through education, workshops, campaigns, and awareness programs in accordance with applicable laws.",
    objectiveNote:
      "All civic and public-awareness initiatives are conducted strictly as non-partisan educational outreach in accordance with applicable laws.",
    subcategories: [
      "Political Awareness Education",
      "Civic Responsibility Programs",
      "Civic Empowerment Workshops",
      "Citizen Awareness Campaigns",
      "Constitutional & Civic Literacy",
      "Lawful Public Participation",
    ],
    image: REPRESENTATIVE_IMAGES.heroCommunity,
    donationCategory: "General Foundation Support",
    layoutVariant: "sage-feature",
  },
];

export const ABOUT_PILLARS = [
  {
    number: "01",
    title: "Education and Knowledge Development",
    summary:
      "Advancing academic education, vocational and skill development, language learning, cinema and media education, traditional herbal knowledge, employability, entrepreneurship, and livelihood opportunities.",
    objectives: [
      "Promote formal and non-formal academic education and lifelong learning.",
      "Facilitate skill development, vocational training, and employability workshops.",
      "Encourage multilingual language learning and cinema and media education.",
      "Foster entrepreneurship awareness and sustainable livelihood pathways.",
    ],
  },
  {
    number: "02",
    title: "Social Welfare, Civic Empowerment and Humanitarian Support",
    summary:
      "Supporting community welfare, civic responsibility and political awareness under applicable laws, emergency preparedness, and humanitarian relief activities during natural disasters and crises.",
    objectives: [
      "Promote political awareness, civic responsibility, and civic empowerment through education, workshops, campaigns, and awareness programs under applicable laws.",
      "Promote community welfare and inclusive social support initiatives.",
      "Prepare and coordinate humanitarian relief activities during emergencies and natural disasters.",
      "Encourage active civic participation and shared community responsibility.",
    ],
  },
  {
    number: "03",
    title: "Environment and Agricultural Sustainability",
    summary:
      "Promoting environmental stewardship, conservation of natural resources, climate awareness, ecological balance, sustainable farming practices, rural advancement, and farmer awareness.",
    objectives: [
      "Advance natural resource conservation, ecological balance, and climate awareness.",
      "Promote sustainable farming methods and agricultural education.",
      "Support rural development awareness and farmer-focused knowledge sharing.",
    ],
  },
  {
    number: "04",
    title: "Women's Welfare and Entrepreneurship Awareness",
    summary:
      "Encouraging women's welfare, entrepreneurship awareness programmes, self-employment readiness, innovation, and stronger community participation.",
    objectives: [
      "Support women's welfare and equitable community participation.",
      "Promote self-employment awareness and women-led entrepreneurship initiatives.",
      "Encourage practical innovation and livelihood resilience.",
    ],
  },
  {
    number: "05",
    title: "Healthcare and Public Wellbeing",
    summary:
      "Promoting preventive healthcare awareness, public health education, yoga, physical and mental wellbeing, and vital public awareness campaigns.",
    objectives: [
      "Advance preventive healthcare and public health literacy.",
      "Encourage yoga, physical fitness, and mental wellbeing.",
      "Promote responsible awareness on sex education, AIDS awareness, alcohol de-addiction, anti-smoking, and anti-drug initiatives.",
    ],
  },
  {
    number: "06",
    title: "Culture, Spirituality and Heritage",
    summary:
      "Supporting cultural preservation, traditional knowledge systems, astrology and cultural sciences awareness, spirituality, temple construction initiatives, and spiritual tourism subject to applicable laws.",
    objectives: [
      "Encourage knowledge sharing around cultural sciences, astrology, spirituality, and traditional knowledge systems.",
      "Support preservation of cultural and spiritual heritage and architectural traditions.",
      "Facilitate lawful temple-related initiatives and spiritual tourism awareness.",
    ],
  },
  {
    number: "07",
    title: "Sports, Cricket and Scientific Awareness",
    summary:
      "Promoting sports education, cricket coaching, tournaments, talent identification, sporting infrastructure, lawful collaboration with recognised cricket bodies, alongside science, life sciences, and space research awareness.",
    objectives: [
      "Develop cricket coaching, training programmes, matches, leagues, and supportive sports facilities for players, coaches, officials, and enthusiasts.",
      "Pursue formal institutional relationships with recognised cricket organisations including TNCA, BCCI, ICC, and other national/international bodies subject to applicable laws and approvals.",
      "Promote curiosity and seminars in science, innovation, life sciences, and space research awareness.",
    ],
  },
] as const;

export const DONATION_CATEGORIES = [
  {
    id: "education-skill-development",
    title: "Education and Skill Development",
    description:
      "Supports voluntary charitable objectives across academic learning, vocational training, language education, and employability awareness.",
    image: REPRESENTATIVE_IMAGES.educationSkills,
  },
  {
    id: "environmental-sustainability",
    title: "Environmental Sustainability",
    description:
      "Supports conservation awareness, ecological balance initiatives, and climate responsibility outreach.",
    image: REPRESENTATIVE_IMAGES.environmentAgriculture,
  },
  {
    id: "agricultural-rural-development",
    title: "Agricultural and Rural Development",
    description:
      "Supports sustainable farming education, farmer awareness, and rural community advancement.",
    image: REPRESENTATIVE_IMAGES.environmentAgriculture,
  },
  {
    id: "women-welfare",
    title: "Women Welfare",
    description:
      "Supports women's welfare, entrepreneurship awareness, self-employment readiness, and community participation.",
    image: REPRESENTATIVE_IMAGES.womenWelfare,
  },
  {
    id: "healthcare-awareness",
    title: "Healthcare Awareness",
    description:
      "Supports preventive healthcare education, yoga, mental wellbeing, and public health awareness initiatives.",
    image: REPRESENTATIVE_IMAGES.healthcareWellbeing,
  },
  {
    id: "social-welfare-humanitarian-relief",
    title: "Social Welfare and Humanitarian Relief",
    description:
      "Supports community welfare, emergency preparedness, and humanitarian assistance initiatives.",
    image: REPRESENTATIVE_IMAGES.humanitarianSupport,
  },
  {
    id: "cultural-spiritual-heritage",
    title: "Cultural and Spiritual Heritage",
    description:
      "Supports cultural preservation, traditional knowledge systems, heritage conservation, and spiritual initiatives.",
    image: REPRESENTATIVE_IMAGES.culturalHeritage,
  },
  {
    id: "sports-cricket-development",
    title: "Sports and Cricket Development",
    description:
      "Supports cricket coaching, youth talent identification, sporting events, and sports infrastructure objectives.",
    image: REPRESENTATIVE_IMAGES.cricketDevelopment,
  },
  {
    id: "general-foundation-support",
    title: "General Foundation Support",
    description:
      "Supports the broader non-profit mission and institutional operations of Scavex Uplift India Foundation.",
    image: REPRESENTATIVE_IMAGES.heroCommunity,
  },
] as const;

export const SUGGESTED_DONATION_AMOUNTS = [100, 250, 500, 1000, 2500, 5000, 10000] as const;

export const VOLUNTEER_PATHWAYS = [
  {
    number: "01",
    title: "Volunteers",
    description: "Individuals interested in participating in community and charitable activities.",
    participationType: "Volunteer",
  },
  {
    number: "02",
    title: "Education Supporters",
    description: "Individuals interested in educational awareness, skill development and knowledge-sharing initiatives.",
    participationType: "Volunteer",
  },
  {
    number: "03",
    title: "Environmental Volunteers",
    description: "People interested in environmental conservation, climate awareness and sustainability.",
    participationType: "Volunteer",
  },
  {
    number: "04",
    title: "Sports and Cricket Supporters",
    description: "Individuals interested in supporting cricket development, training, sports awareness and sporting activities.",
    participationType: "Volunteer",
  },
  {
    number: "05",
    title: "Professional Contributors",
    description: "Individuals willing to contribute relevant professional expertise, knowledge and skills.",
    participationType: "Professional Contributor",
  },
  {
    number: "06",
    title: "Institutional and Organisational Collaborators",
    description: "Organisations and institutions interested in lawful collaboration relating to the foundation's objectives.",
    participationType: "Institutional Collaboration",
  },
] as const;

export const VOLUNTEER_INTEREST_AREAS = [
  "Education",
  "Civic Responsibility & Political Awareness",
  "Environment",
  "Agriculture",
  "Women Welfare",
  "Healthcare Awareness",
  "Social Welfare",
  "Cultural Heritage",
  "Spiritual Awareness",
  "Sports",
  "Cricket Development",
  "Science Awareness",
  "Other",
] as const;

export interface CharterActivityModule {
  code: string;
  title: string;
  summary: string;
  activities: string[];
  legalNote?: string;
  serviceHref: string;
  image: (typeof REPRESENTATIVE_IMAGES)[keyof typeof REPRESENTATIVE_IMAGES];
}

export interface CharterClauseGroup {
  clauseNumber: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  modules: CharterActivityModule[];
}

/**
 * Structured representation of all 4 Official Foundation Charter Clauses
 * formatted into scannable graphical modules rather than dumped paragraphs.
 */
export const CHARTER_CLAUSES: CharterClauseGroup[] = [
  {
    clauseNumber: "01",
    shortLabel: "Civic, Ecology, Rural & Heritage",
    title: "Civic Empowerment, Sustainability, Rural Growth & Heritage",
    subtitle: "Clause 1 — Citizen empowerment, natural conservation, sustainable agriculture, and traditional cultural preservation.",
    modules: [
      {
        code: "1A",
        title: "Political Awareness & Civic Empowerment",
        summary: "Promoting political awareness, civic responsibility, and civic empowerment among citizens.",
        activities: [
          "Civic Education",
          "Citizen Workshops",
          "Awareness Campaigns",
          "Lawful Empowerment Programs",
        ],
        legalNote: "Conducted strictly in accordance with applicable laws.",
        serviceHref: "/charity-services#civic-responsibility-political-awareness",
        image: REPRESENTATIVE_IMAGES.heroCommunity,
      },
      {
        code: "1B",
        title: "Environmental Sustainability & Climate Balance",
        summary: "Working towards environmental sustainability, conservation of natural resources, and ecological balance.",
        activities: [
          "Natural Resource Conservation",
          "Climate Awareness",
          "Ecological Balance",
          "Environmental Stewardship",
        ],
        serviceHref: "/charity-services#environmental-sustainability",
        image: REPRESENTATIVE_IMAGES.environmentAgriculture,
      },
      {
        code: "1C",
        title: "Agriculture & Rural Advancement",
        summary: "Supporting agriculture development, rural advancement, sustainable farming practices, and farmer outreach.",
        activities: [
          "Agriculture Development",
          "Rural Advancement",
          "Sustainable Farming Practices",
          "Farmer Awareness Programs",
        ],
        serviceHref: "/charity-services#agriculture-rural-development",
        image: REPRESENTATIVE_IMAGES.environmentAgriculture,
      },
      {
        code: "1D",
        title: "Cultural Sciences, Temples & Spiritual Heritage",
        summary: "Encouraging traditional knowledge systems alongside preservation of cultural and spiritual heritage.",
        activities: [
          "Astrology & Cultural Sciences",
          "Spirituality & Traditional Knowledge",
          "Temple Construction Support",
          "Spiritual Tours & Heritage Preservation",
        ],
        legalNote: "Subject to applicable laws.",
        serviceHref: "/charity-services#cultural-spiritual-heritage",
        image: REPRESENTATIVE_IMAGES.culturalHeritage,
      },
    ],
  },
  {
    clauseNumber: "02",
    shortLabel: "Education, Science & Preventive Health",
    title: "Education, Scientific Curiosity, Livelihoods & Public Health",
    subtitle: "Clause 2 — Holistic learning, space & life sciences awareness, employability, and preventive healthcare.",
    modules: [
      {
        code: "2A",
        title: "Education in All Forms & Wellbeing",
        summary: "Promoting diverse educational pathways, sports, yoga, traditional herbals knowledge, and holistic wellbeing.",
        activities: [
          "Academic & Skill Education",
          "Language Learning",
          "Cinema & Media Education",
          "Sports, Yoga & Traditional Herbals",
          "Physical & Mental Wellbeing",
        ],
        serviceHref: "/charity-services#education-skill-development",
        image: REPRESENTATIVE_IMAGES.educationSkills,
      },
      {
        code: "2B",
        title: "Science, Innovation & Space Research Awareness",
        summary: "Promoting curiosity in science, life sciences, innovation, and space research awareness.",
        activities: [
          "Science Exposure Programs",
          "Educational Seminars",
          "Life Sciences Awareness",
          "Space Research Initiatives",
        ],
        serviceHref: "/charity-services#science-innovation-research",
        image: REPRESENTATIVE_IMAGES.scienceInnovation,
      },
      {
        code: "2C",
        title: "Employability, Entrepreneurship & Livelihoods",
        summary: "Providing education and skill development programs aimed at enhancing employability and entrepreneurship.",
        activities: [
          "Employability Development",
          "Entrepreneurship Programs",
          "Livelihood Opportunities",
          "Vocational Readiness",
        ],
        serviceHref: "/charity-services#education-skill-development",
        image: REPRESENTATIVE_IMAGES.educationSkills,
      },
      {
        code: "2D",
        title: "Healthcare & Preventive Health Education",
        summary: "Promoting healthcare, personal wellbeing, and preventive healthcare awareness across communities.",
        activities: [
          "Preventive Healthcare Awareness",
          "Public Health Education",
          "Wellbeing Literacy",
        ],
        serviceHref: "/charity-services#healthcare-public-wellbeing",
        image: REPRESENTATIVE_IMAGES.healthcareWellbeing,
      },
    ],
  },
  {
    clauseNumber: "03",
    shortLabel: "Relief, Women EAP & Public Awareness",
    title: "Social Welfare, Women Entrepreneurship & Health Campaigns",
    subtitle: "Clause 3 — Humanitarian relief, Women Entrepreneurship Awareness Programs (EAP), and vital public awareness.",
    modules: [
      {
        code: "3A",
        title: "Social Welfare & Humanitarian Relief",
        summary: "Undertaking community development and humanitarian relief during natural disasters and emergencies.",
        activities: [
          "Social Welfare Initiatives",
          "Community Development",
          "Natural Disaster Assistance",
          "Emergency Relief Activities",
        ],
        serviceHref: "/charity-services#social-welfare-humanitarian",
        image: REPRESENTATIVE_IMAGES.humanitarianSupport,
      },
      {
        code: "3B",
        title: "Women Welfare & Entrepreneurship Awareness (EAP)",
        summary: "Organizing women welfare Entrepreneurship Awareness Programs (EAP) to encourage self-employment and innovation.",
        activities: [
          "Women Welfare Support",
          "Entrepreneurship Awareness (EAP)",
          "Self-Employment Encouragement",
          "Practical Innovation",
        ],
        serviceHref: "/charity-services#women-welfare-entrepreneurship",
        image: REPRESENTATIVE_IMAGES.womenWelfare,
      },
      {
        code: "3C",
        title: "Public Health & Social Awareness Campaigns",
        summary: "Promoting responsible awareness programs for public health, safety, and social wellbeing.",
        activities: [
          "Sex Education Awareness",
          "AIDS Awareness Programs",
          "Alcohol De-addiction",
          "Anti-Smoking & Anti-Drug Drives",
        ],
        serviceHref: "/charity-services#healthcare-public-wellbeing",
        image: REPRESENTATIVE_IMAGES.healthcareWellbeing,
      },
    ],
  },
  {
    clauseNumber: "04",
    shortLabel: "Non-Profit Mandate & Cricket",
    title: "Non-Profit Operations & Cricket Development at All Levels",
    subtitle: "Clause 4 — Pure charitable application of income, cricket infrastructure, competitions, and body collaborations.",
    modules: [
      {
        code: "4A",
        title: "Non-Profit & Charitable Mandate",
        summary: "Carrying out all activities in a non-profit and charitable manner without profit-earning motive.",
        activities: [
          "Zero Profit-Earning Motive",
          "Income Applied Solely to Objects",
          "Transparent Stewardship",
        ],
        serviceHref: "/policies#financial-transparency",
        image: REPRESENTATIVE_IMAGES.aboutVision,
      },
      {
        code: "4B",
        title: "Cricket Coaching, Events & Infrastructure",
        summary: "Promoting and nurturing cricket at all levels through structured training, events, scouting, and facilities.",
        activities: [
          "Coaching & Training Programs",
          "Tournaments, Matches & Leagues",
          "Talent Scouting & Skills",
          "Facilities for Players, Coaches, Officials & Enthusiasts",
        ],
        serviceHref: "/charity-services#sports-yoga-cricket",
        image: REPRESENTATIVE_IMAGES.cricketDevelopment,
      },
      {
        code: "4C",
        title: "Cricket Body Collaborations & Competitions",
        summary: "Objective to affiliate, collaborate, and maintain formal relationships with recognised cricket bodies and conduct competition activities.",
        activities: [
          "TNCA Relationship Objective",
          "BCCI Relationship Objective",
          "ICC Relationship Objective",
          "National/International Bodies & Competitions",
        ],
        legalNote: "Pursued strictly in accordance with applicable laws and necessary approvals; does not imply existing affiliation.",
        serviceHref: "/charity-services#cricket-institutional-collaboration",
        image: REPRESENTATIVE_IMAGES.cricketDevelopment,
      },
    ],
  },
];

export const VOLUNTEER_PARTICIPATION_TYPES = [
  "Volunteer",
  "Professional Contributor",
  "Institutional Collaboration",
  "Community Supporter",
] as const;

export const GALLERY_CATEGORIES = [
  "Education and Skill Development",
  "Environmental Awareness",
  "Agriculture and Rural Development",
  "Women Welfare",
  "Social Welfare",
  "Healthcare Awareness",
  "Cultural and Spiritual Heritage",
  "Sports and Cricket",
  "Science and Innovation",
  "Community Development",
] as const;

export const REPRESENTATIVE_GALLERY_ITEMS = [
  {
    id: "rep-1",
    title: "Collaborative Community Learning",
    category: "Community Development",
    caption:
      "Representative thematic photograph illustrating collaborative community education and shared planning. Actual foundation event photographs will be published here as activities occur.",
    mediaUrl: REPRESENTATIVE_IMAGES.heroCommunity.src,
    mediaType: "image" as const,
    isRepresentative: true,
    aspect: "landscape" as const,
  },
  {
    id: "rep-2",
    title: "Vocational Skill & Academic Development",
    category: "Education and Skill Development",
    caption:
      "Representative thematic photograph illustrating classroom learning and vocational skill-building environments.",
    mediaUrl: REPRESENTATIVE_IMAGES.educationSkills.src,
    mediaType: "image" as const,
    isRepresentative: true,
    aspect: "portrait" as const,
  },
  {
    id: "rep-3",
    title: "Ecological Stewardship & Sustainable Farming",
    category: "Environmental Awareness",
    caption:
      "Representative thematic photograph illustrating sustainable agriculture and natural resource conservation.",
    mediaUrl: REPRESENTATIVE_IMAGES.environmentAgriculture.src,
    mediaType: "image" as const,
    isRepresentative: true,
    aspect: "wide" as const,
  },
  {
    id: "rep-4",
    title: "Women Entrepreneurship & Enterprise Awareness",
    category: "Women Welfare",
    caption:
      "Representative thematic photograph illustrating women collaborating in entrepreneurship and skill workshops.",
    mediaUrl: REPRESENTATIVE_IMAGES.womenWelfare.src,
    mediaType: "image" as const,
    isRepresentative: true,
    aspect: "square" as const,
  },
  {
    id: "rep-5",
    title: "Cricket Coaching & Youth Talent Pathways",
    category: "Sports and Cricket",
    caption:
      "Representative thematic photograph illustrating structured cricket training and youth sports coaching.",
    mediaUrl: REPRESENTATIVE_IMAGES.cricketDevelopment.src,
    mediaType: "image" as const,
    isRepresentative: true,
    aspect: "landscape" as const,
  },
  {
    id: "rep-6",
    title: "Classical Architectural & Spiritual Heritage",
    category: "Cultural and Spiritual Heritage",
    caption:
      "Representative thematic photograph illustrating Indian cultural architecture and heritage preservation.",
    mediaUrl: REPRESENTATIVE_IMAGES.culturalHeritage.src,
    mediaType: "image" as const,
    isRepresentative: true,
    aspect: "portrait" as const,
  },
  {
    id: "rep-7",
    title: "Science, Life Sciences & Space Awareness",
    category: "Science and Innovation",
    caption:
      "Representative thematic photograph illustrating science education, astronomy awareness, and student inquiry.",
    mediaUrl: REPRESENTATIVE_IMAGES.scienceInnovation.src,
    mediaType: "image" as const,
    isRepresentative: true,
    aspect: "square" as const,
  },
  {
    id: "rep-8",
    title: "Preventive Health & Community Yoga",
    category: "Healthcare Awareness",
    caption:
      "Representative thematic photograph illustrating community yoga, physical wellness, and preventive health awareness.",
    mediaUrl: REPRESENTATIVE_IMAGES.healthcareWellbeing.src,
    mediaType: "image" as const,
    isRepresentative: true,
    aspect: "landscape" as const,
  },
  {
    id: "rep-9",
    title: "Rural Advancement & Agricultural Outreach",
    category: "Agriculture and Rural Development",
    caption:
      "Representative thematic photograph illustrating green farmland and farmer-centred sustainable growth.",
    mediaUrl: REPRESENTATIVE_IMAGES.environmentAgriculture.src,
    mediaType: "image" as const,
    isRepresentative: true,
    aspect: "square" as const,
  },
  {
    id: "rep-10",
    title: "Humanitarian Preparedness & Relief Coordination",
    category: "Social Welfare",
    caption:
      "Representative thematic photograph illustrating community relief readiness and essential supply coordination.",
    mediaUrl: REPRESENTATIVE_IMAGES.humanitarianSupport.src,
    mediaType: "image" as const,
    isRepresentative: true,
    aspect: "portrait" as const,
  },
];

export const ENQUIRY_CATEGORIES = [
  "General Enquiry",
  "Donation Enquiry",
  "Volunteer Enquiry",
  "Charity Services",
  "Institutional Collaboration",
  "Media Enquiry",
  "Other",
] as const;

export const LEGAL_POLICIES = [
  {
    id: "privacy-policy",
    title: "Privacy Policy",
    body: [
      "Scavex Uplift India Foundation collects personal information—such as your name, email address, mobile number, location details, and voluntary enquiry or application disclosures—solely to process donations, issue verified donation receipts, review volunteer participation applications, respond to enquiries, and maintain statutory records.",
      "Donor and applicant records are stored securely with restricted administrative access and are never sold, rented, or publicly displayed. Where a donor selects the anonymous display option, their name is withheld from any optional public acknowledgements, while mandatory accounting and payment gateway verification records remain retained in accordance with applicable Indian laws.",
      "You may submit a request via the Contact Us page to review, update, or request deletion of your personal contact details where permitted by recordkeeping obligations.",
    ],
  },
  {
    id: "terms-and-conditions",
    title: "Terms and Conditions",
    body: [
      "By accessing this website, you agree to use its pages, forms, and payment interfaces strictly for lawful purposes aligned with the charitable objectives of Scavex Uplift India Foundation.",
      "Content published on this site describes the institutional objectives and planned initiatives of the foundation. Representative imagery is clearly identified as thematic and does not constitute a claim of past projects unless explicitly documented.",
      "All stated institutional collaborations—including references to recognised sports bodies such as TNCA, BCCI, or ICC—reflect aspirational organisational objectives subject to applicable laws and formal approvals.",
    ],
  },
  {
    id: "donation-policy",
    title: "Donation Policy",
    body: [
      "All contributions made through the Funds and Donations page are strictly voluntary and non-commercial. Selection of a donation category indicates the donor's area of interest; unless a separate restricted-fund agreement is formally executed in writing, voluntary contributions are applied towards the foundation's wider charitable and non-profit objectives in accordance with applicable laws.",
      "Donations are processed securely via Razorpay after server-side order creation and cryptographic signature verification. An official Donation Receipt (and not a GST tax invoice or commercial sales invoice) is generated solely for transactions verified as paid by the server.",
      "Do not assume 80G tax-deduction eligibility, 12AB status, or FCRA eligibility unless expressly confirmed through official, verified registration disclosures published by the foundation. Foreign contributions are not solicited as FCRA-eligible contributions without valid statutory authorisation.",
    ],
  },
  {
    id: "refund-and-cancellation",
    title: "Refund and Cancellation Policy",
    body: [
      "Voluntary charitable contributions, once verified and settled, are generally non-refundable as they are allocated towards charitable objectives.",
      "Exceptions may be considered solely in cases of demonstrable technical error—such as duplicate debits for a single transaction or an unintended amount caused by a verified payment gateway malfunction—provided a written request with the Donation Reference and Razorpay Payment ID is submitted via Contact Us within 7 calendar days of the transaction.",
      "Approved refunds, where applicable, are processed back to the original payment instrument subject to Razorpay settlement timelines and standard banking processing conditions.",
    ],
  },
  {
    id: "volunteer-disclaimer",
    title: "Volunteer Participation Disclaimer",
    body: [
      "Submitting the Join With Us form registers an expression of interest to volunteer, contribute professionally, or explore lawful institutional collaboration. Submission of an application does not automatically confer membership, approved volunteer status, employment, or office-bearer authority.",
      "All applications undergo administrative review based on alignment with charitable objectives and applicable compliance requirements.",
    ],
  },
  {
    id: "financial-transparency",
    title: "Financial Transparency Statement",
    body: [
      "Scavex Uplift India Foundation is intended to carry out its activities on a non-profit and charitable basis, without a profit-earning motive. Income received is applied towards achieving its stated charitable and organisational objectives in accordance with applicable laws.",
      "We do not publish speculative or fabricated expenditure ratios, beneficiary counts, or financial figures. Verified annual reports or statutory filings will be published through official channels as they become available.",
    ],
  },
  {
    id: "contact-communication",
    title: "Contact and Communication Policy",
    body: [
      "All public enquiries, institutional collaboration proposals, donation assistance requests, and media queries may be submitted via the Contact Us page, which generates a unique tracking reference for administrative follow-up.",
      "Official communications regarding donations, receipts, or participation applications are sent strictly using verified organisational channels.",
    ],
  },
] as const;
