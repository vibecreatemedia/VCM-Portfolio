export type ProjectCategory =
  | "Business Websites"
  | "E-commerce Websites"
  | "Educational Websites"
  | "Service Websites"
  | "Real Estate Websites"
  | "Tours & Travel Websites"
  | "Custom Web Applications"
  | "Other Projects";

export type ProjectItem = {
  slug: string;
  index: string;
  title: string;
  industry: ProjectCategory;
  serviceType: string;
  liveUrl: string;
  image: string;
  imageAlt: string;
  summary: string;
  overview: string;
  features: string[];
  techStack: string[];
  isFeatured: boolean;
};

export type ExpertiseItem = {
  number: string;
  title: string;
  description: string;
  icon: "compass" | "palette" | "cpu" | "trending";
};

export type ServiceItem = {
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon:
    | "globe"
    | "target"
    | "share"
    | "layers"
    | "video"
    | "message"
    | "mapPin"
    | "code";
  capabilities: string[];
  idealFor: string;
};

export type ProcessStep = {
  number: string;
  title: string;
  summary: string;
  detail: string;
};

export type InsightArticle = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  label: string;
  image: string;
  imageAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  keyTakeaways: string[];
};

export type ClientLogoSlot = {
  id: string;
  label: string;
  logoSrc?: string;
  alt?: string;
};

export type SocialItem = {
  label: string;
  href: string;
  icon: "instagram" | "linkedin" | "facebook" | "youtube";
};

export const SITE_CONFIG = {
  name: "Vibe Create Media",
  wordmarkTop: "VIBECREATE",
  wordmarkBottom: "MEDIA",
  tagline:
    "We combine creativity, technology and performance marketing to build stronger digital identities and sustainable growth.",
  email: "contact@vibecreatemedia.com",
  phone: "+91 8010511164",
  phoneHref: "tel:+918010511164",
  address:
    "SK Towers, Second Floor, Opposite Kayamkhane Petrol Pump, Ambajogai Road, Latur – 413512, Maharashtra, India.",
  mapsPinUrl:
    "https://www.google.com/maps/search/?api=1&query=18.40333528266748,76.56232957496002",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3785.7695778390926!2d76.56232957496002!3d18.40333528266748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcf8368a1f1a881%3A0xc7c031f9411718a6!2sVibe%20Create%20Media!5e0!3m2!1sen!2sin!4v1798788339996!5m2!1sen!2sin",
  location: "Latur, Maharashtra, India",
  social: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/vibecreatemedia/",
      icon: "instagram",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/dr-aditya-fattepurkar-6ba927391",
      icon: "linkedin",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/search/top?q=Vibe%20Create%20Media", // Replace with exact Facebook Page URL when available
      icon: "facebook",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@vibecreatemedia",
      icon: "youtube",
    },
  ] as SocialItem[],
};

export const NAV_LINKS = [
  { label: "Home", href: "/", sectionId: "hero" },
  { label: "About Us", href: "/#about", sectionId: "about" },
  { label: "Our Services", href: "/#services", sectionId: "services" },
  { label: "Our Projects", href: "/projects", sectionId: "work" },
  { label: "Contact Us", href: "/contact", sectionId: "contact" },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Business Websites",
  "E-commerce Websites",
  "Educational Websites",
  "Service Websites",
  "Real Estate Websites",
  "Tours & Travel Websites",
  "Custom Web Applications",
  "Other Projects",
];

/**
 * Live VibeCreate Media client portfolio imported from
 * https://vibe-create-media-portfolio.vercel.app
 */
export const PROJECTS: ProjectItem[] = [
  {
    slug: "msbec-events",
    index: "01",
    title: "MSBEC Events",
    industry: "Educational Websites",
    serviceType: "Campus Events & Fest Portal",
    liveUrl: "https://msbec-events.web.vibecreatemedia.in/",
    image: "/images/projects/msbec-events-preview.png",
    imageAlt: "MSBEC Events website preview screenshot",
    summary:
      "Official campus events and fest portal for M.S. Bidve Engineering College, Latur with live schedules, QR entry passes, and automated certificates.",
    overview:
      "Official campus events and fest portal for M.S. Bidve Engineering College, Latur (MSBECL). Students can explore and register for upcoming technical symposiums, hackathons, hands-on workshops, cultural fests, and campus activities with real-time schedules, digital entry passes, and automated certificates.",
    features: [
      "One-click online event registration",
      "Live schedules, venue updates, and instant alerts",
      "Technical symposiums, hackathons, workshops & cultural fests",
      "Tiered event passes (Student, Tech Fest & Team passes)",
      "Digital QR entry passes & automated participation certificates",
    ],
    techStack: ["Laravel", "Vite", "Tailwind CSS", "Font Awesome"],
    isFeatured: true,
  },
  {
    slug: "smart-solution-classes",
    index: "02",
    title: "Smart Solution Classes",
    industry: "Educational Websites",
    serviceType: "Coaching Institute Website",
    liveUrl: "https://smart-solution.web.vibecreatemedia.in/",
    image: "/images/projects/smart-solution-preview.png",
    imageAlt: "Smart Solution Classes website preview screenshot",
    summary:
      "Coaching institute website for board and competitive exam prep (Grades 8–12) featuring CBT mock tests, backup lectures, and WhatsApp alerts.",
    overview:
      "Coaching institute website for Smart Solution Classes offering board and competitive entrance exam preparation for Grades 8–12 (State Board, CBSE & ICSE). Highlights small focused batches, one-on-one doubt solving, recorded backup lectures, online CBT mock tests, fee structure, faculty team, gallery, and testimonials.",
    features: [
      "Board & entrance exam coaching programs (Grades 8–12)",
      "Recorded backup lectures & live class access",
      "CBT-style online mock tests with instant scorecards",
      "Automated SMS & WhatsApp attendance/exam alerts",
      "Fee structure, faculty showcase, gallery & inquiry form",
    ],
    techStack: ["Laravel", "Vite", "Tailwind CSS", "Font Awesome"],
    isFeatured: false,
  },
  {
    slug: "chitrakala-studios",
    index: "03",
    title: "ChitraKala Studios",
    industry: "Service Websites",
    serviceType: "Photography & Film Portfolio",
    liveUrl: "https://chitrakala-studios.web.vibecreatemedia.in/",
    image: "/images/projects/chitrakala-studios-preview.png",
    imageAlt: "ChitraKala Studios website preview screenshot",
    summary:
      "Photography and cinematography portfolio in Latur with filterable galleries, wedding film showcases, and direct booking inquiries.",
    overview:
      "Photography and cinematography portfolio website for ChitraKala Studios in Latur, featuring 12+ years of experience and 100+ weddings captured. Showcases filterable photography categories (portrait, nature, street, landscape), candid wedding and film services, client testimonials, and a service booking inquiry form.",
    features: [
      "Filterable portfolio gallery (Portrait, Nature, Street, Landscape)",
      "Candid wedding photography & cinematic film showcases",
      "Studio portrait, maternity & event service breakdowns",
      "Client testimonials & story highlight section",
      "Direct service booking & contact inquiry form",
    ],
    techStack: ["Laravel", "Vite", "Font Awesome"],
    isFeatured: false,
  },
  {
    slug: "pratha-the-jewellery-studio",
    index: "04",
    title: "Pratha — The Jewellery Studio",
    industry: "E-commerce Websites",
    serviceType: "Luxury Jewellery Storefront",
    liveUrl: "https://pratha-the-jewellery-studio.web.vibecreatemedia.in/",
    image: "/images/projects/pratha-the-jewellery-studio-preview.png",
    imageAlt: "Pratha — The Jewellery Studio website preview screenshot",
    summary:
      "Luxury jewellery storefront featuring handcrafted gold, diamond, bridal, silver, and fashion collections plus custom CAD design services.",
    overview:
      "Luxury jewellery storefront website for Pratha — The Jewellery Studio featuring handcrafted gold, diamond, bridal, silver, and fashion collections. Highlights custom sketch-to-CAD jewellery design, repair and restoration services, ultrasonic cleaning, purity grading, pricing, creative team, gallery, and FAQ.",
    features: [
      "Promotional announcement banner & storefront hero",
      "Gold, silver, diamond, bridal & fashion jewellery collections",
      "Custom sketch/CAD design & jewellery remodelling services",
      "Repair, restoration, cleaning & purity assessment details",
      "Pricing, gallery, client testimonials & FAQ section",
    ],
    techStack: ["Laravel", "Vite", "Tailwind CSS", "Font Awesome"],
    isFeatured: false,
  },
  {
    slug: "green-leaf-organic-store",
    index: "05",
    title: "Green Leaf Organic Store",
    industry: "E-commerce Websites",
    serviceType: "Organic Grocery Storefront",
    liveUrl: "https://green-leaf.web.vibecreatemedia.in/",
    image: "/images/projects/green-leaf-preview.png",
    imageAlt: "Green Leaf Organic Store website preview screenshot",
    summary:
      "Farm-to-home organic grocery storefront showcasing chemical-free vegetables, seasonal fruits, raw honey, grains, and same-day delivery.",
    overview:
      "Farm-to-home organic grocery storefront for Green Leaf offering fresh chemical-free vegetables, naturally ripened seasonal fruits, raw unprocessed honey, unpolished grains, pulses, and nutrient-rich seeds. Features product highlights, same-day delivery messaging, pricing plans, customer reviews, gallery, and FAQ.",
    features: [
      "Organic vegetables, seasonal fruits, honey & grains catalog",
      "Farm-to-home freshness & same-day delivery announcement bar",
      "Product benefits & chemical-free quality guarantees",
      "Pricing plans, team profile, gallery & testimonials",
      "Customer FAQ & direct order/contact section",
    ],
    techStack: ["Laravel", "Vite", "Font Awesome"],
    isFeatured: false,
  },
  {
    slug: "nepolite-industries-llp",
    index: "06",
    title: "Nepolite Industries LLP",
    industry: "Business Websites",
    serviceType: "Bilingual Corporate Website",
    liveUrl: "https://nepolite-website.vercel.app/",
    image: "/images/projects/nepolite-website-preview.png",
    imageAlt: "Nepolite Industries LLP website preview screenshot",
    summary:
      "Bilingual (English & Marathi) corporate website for a Latur-based manufacturer of IS 2185 Part III tested lightweight AAC building blocks.",
    overview:
      "Bilingual (English & Marathi) corporate website for Nepolite Industries LLP, a Latur-based manufacturer of IS 2185 Part III tested lightweight AAC building blocks. Presents standard and jumbo custom-size block specifications, thermal and acoustic benefits, quality standards, applications, and quote enquiry flows.",
    features: [
      "Bilingual English & Marathi language switcher",
      "Detailed AAC block specs (density, IS 2185 strength, sizes)",
      "Jumbo & custom-cut block thickness comparison (75–300 mm)",
      "Applications, thermal/acoustic benefits & quality standards",
      "Dedicated product enquiry & Get a Quote conversion flow",
    ],
    techStack: ["Next.js", "React", "Vercel"],
    isFeatured: true,
  },
  {
    slug: "narisetu",
    index: "07",
    title: "NariSetu",
    industry: "Other Projects",
    serviceType: "Social Impact & NGO Website",
    liveUrl: "https://narisetu.web.vibecreatemedia.in/",
    image: "/images/projects/narisetu-preview.png",
    imageAlt: "NariSetu website preview screenshot",
    summary:
      "Social impact and NGO platform empowering self-employed women workers, artisans, and street vendors with live impact counters and donation flows.",
    overview:
      "Social impact and NGO website for NariSetu empowering self-employed women workers, artisans, and street vendors in the informal sector. Highlights live impact metrics (5,200+ women empowered, ₹1.2 Cr+ micro-credit disbursed), Swavalamban micro-credit, health and legal aid camps, artisan market access, events, and donation CTAs.",
    features: [
      "Impact counters (women empowered, micro-credit, workshops, camps)",
      "Mission, vision & Swavalamban micro-credit fund showcase",
      "Women artisans market bridge & legal rights programs",
      "Upcoming health camps, workshops & events listing",
      "Donation CTAs, testimonials, FAQ & contact form",
    ],
    techStack: ["Laravel", "Vite", "Font Awesome"],
    isFeatured: false,
  },
  {
    slug: "trident-gym",
    index: "08",
    title: "Trident Gym",
    industry: "Service Websites",
    serviceType: "Fitness Center Website",
    liveUrl: "https://trident-gym.web.vibecreatemedia.in/",
    image: "/images/projects/trident-gym-preview.png",
    imageAlt: "Trident Gym website preview screenshot",
    summary:
      "Modern fitness center and personal training website in Latur showcasing programs, transparent pricing, certified trainers, and membership plans.",
    overview:
      "Modern fitness center and personal training website for Trident Gym in Khadgaon, Latur. Showcases strength, cardio, weight-loss transformation, hypertrophy, HIIT/group classes, and mobility programs with transparent pricing ranges, certified trainer profiles, early-bird membership plans, and member reviews.",
    features: [
      "Structured program catalog (Strength, Transformation, HIIT, Yoga)",
      "Transparent monthly & program-based pricing display",
      "Certified trainer profiles & specialization breakdowns",
      "Membership tiers & early-bird launch announcement ticker",
      "Member transformation stories & Join Now inquiry CTA",
    ],
    techStack: ["Laravel", "Vite", "Font Awesome"],
    isFeatured: false,
  },
  {
    slug: "fun-zone-play-group-school",
    index: "09",
    title: "Fun Zone Play Group School",
    industry: "Educational Websites",
    serviceType: "Play Group School Website",
    liveUrl: "https://fun-zone.web.vibecreatemedia.in/",
    image: "/images/projects/fun-zone-preview.png",
    imageAlt: "Fun Zone Play Group School website preview screenshot",
    summary:
      "Early childhood school website in Latur for toddlers aged 1.5–3 years with batch options, fee plans, events, and trial visit booking.",
    overview:
      "Early childhood and play group school website for Fun Zone in Latur designed for toddlers aged 1.5 to 3 years. Covers morning, gentle-start, tiny-tots, and full-day play-and-care batches, caring teacher profiles, school events, transparent fee plans, parent testimonials, photo gallery, FAQ, and trial booking modal.",
    features: [
      "Multiple toddler batch options (1.5–3 yrs & full-day care)",
      "Quick Book Now / school visit modal form",
      "Teacher profiles, fun days & school events section",
      "Transparent fee plans & parent testimonials",
      "Photo gallery & parent FAQ accordion",
    ],
    techStack: ["Laravel", "Vite", "Font Awesome"],
    isFeatured: false,
  },
  {
    slug: "divine-yoga-classes",
    index: "10",
    title: "Divine Yoga Classes",
    industry: "Service Websites",
    serviceType: "Yoga & Wellness Studio",
    liveUrl: "https://divine-yoga-classes.web.vibecreatemedia.in/",
    image: "/images/projects/divine-yoga-classes-preview.png",
    imageAlt: "Divine Yoga Classes website preview screenshot",
    summary:
      "Certified yoga, pranayama, and meditation studio website offering in-studio and live online batches with free trial class booking.",
    overview:
      "Certified yoga, pranayama, and meditation studio website for Divine Yoga Classes in Latur offering in-studio and live online batches. Features Hatha, Power & Vinyasa, and Pranayama program tracks, 21-day wellness challenges, instructor credentials, student testimonials, batch schedule previews, and free trial class booking.",
    features: [
      "Categorized yoga tracks (Hatha, Power Vinyasa, Pranayama)",
      "30-day beginner foundation & 21-day wellness challenge cards",
      "Instructor bio & RYT-500 certification highlights",
      "In-studio & live online free trial class booking CTAs",
      "Student transformation testimonials, FAQ & contact section",
    ],
    techStack: ["Laravel", "Vite", "Font Awesome"],
    isFeatured: false,
  },
  {
    slug: "the-thaat-jewellery",
    index: "11",
    title: "The Thaat Jewellery",
    industry: "E-commerce Websites",
    serviceType: "Jewellery E-commerce Store",
    liveUrl: "https://the-thaat-jewellery.web.vibecreatemedia.in/",
    image: "/images/projects/the-thaat-jewellery-preview.png",
    imageAlt: "The Thaat Jewellery website preview screenshot",
    summary:
      "Fashion jewellery e-commerce storefront featuring filterable anti-tarnish collections, interactive shopping cart drawer, and sale pricing.",
    overview:
      "Fashion and imitation jewellery e-commerce website for The Thaat Jewellery featuring lightweight, skin-friendly, and anti-tarnish collections. Includes category filtering (necklaces & chokers, earrings, bangles & bracelets), sale pricing, interactive shopping cart drawer, gallery, team section, and express delivery highlights.",
    features: [
      "Filterable product catalog (Chokers, Earrings, Bangles)",
      "Built-in shopping cart drawer with live item counter",
      "Product detail views with original & discounted pricing",
      "Gallery, craftsmanship services & brand team showcase",
      "Express delivery, secure checkout & direct message CTAs",
    ],
    techStack: ["Laravel", "Vite", "Tailwind CSS", "Font Awesome"],
    isFeatured: false,
  },
  {
    slug: "shraddha-rasal-portfolio",
    index: "12",
    title: "Shraddha Rasal Portfolio",
    industry: "Other Projects",
    serviceType: "Personal Creative Portfolio",
    liveUrl: "https://shraddha-rasal.web.vibecreatemedia.in/",
    image: "/images/projects/shraddha-rasal-preview.png",
    imageAlt: "Shraddha Rasal Portfolio website preview screenshot",
    summary:
      "Personal portfolio for a freelance graphic designer featuring filterable branding case studies, transparent pricing, and collaboration CTAs.",
    overview:
      "Personal portfolio website for freelance graphic designer and visual artist Shraddha Rasal. Showcases filterable branding and social media case studies (such as Veda Roast and GlowHerb), logo and packaging design services with starting prices, transparent pricing plans, client testimonials, and project inquiry section.",
    features: [
      "Filterable design portfolio (Branding & Social Media)",
      "Case study showcases with visual storytelling summaries",
      "Service cards with clear starting prices (logos, ads, packaging)",
      "Transparent pricing packages & client testimonials",
      "Direct project inquiry & collaboration CTA",
    ],
    techStack: ["Laravel", "Vite", "Font Awesome"],
    isFeatured: false,
  },
  {
    slug: "harsh-real-estate",
    index: "13",
    title: "Harsh Real Estate",
    industry: "Real Estate Websites",
    serviceType: "Property Advisory & Showcase",
    liveUrl: "https://harsh-real-estate.web.vibecreatemedia.in/",
    image: "/images/projects/harsh-real-estate-preview.png",
    imageAlt: "Harsh Real Estate website preview screenshot",
    summary:
      "Real estate advisory and property showcase in Latur covering RERA-approved flats, villas, NA plots, legal verification, and loan support.",
    overview:
      "Real estate advisory and property showcase website for Harsh Real Estate in Latur. Covers RERA-approved 1, 2 & 3 BHK flats, row houses, villas, clear-title NA plots with verified 7/12 extracts, commercial retail/office spaces, rental listings, legal due diligence, home loan and registry assistance, reviews, and FAQ.",
    features: [
      "RERA-approved residential flats, villas & clear-title NA plots",
      "Featured property projects & ready-to-move rental listings",
      "100% legal verification, 7/12 & title clearance highlights",
      "Home loan approval, stamp duty & registration support details",
      "Homebuyer testimonials, FAQ & inquiry contact section",
    ],
    techStack: ["Laravel", "Vite", "Font Awesome"],
    isFeatured: false,
  },
  {
    slug: "come-on-holidays",
    index: "14",
    title: "Come On Holidays",
    industry: "Tours & Travel Websites",
    serviceType: "Interactive Travel Agency Site",
    liveUrl: "https://come-on-holidays.onrender.com/",
    image: "/images/projects/come-on-holidays-preview.png",
    imageAlt: "Come On Holidays website preview screenshot",
    summary:
      "Travel agency website featuring an interactive draggable 3D world map explorer, domestic & international tour packages, and WhatsApp booking.",
    overview:
      "Travel agency website for Come On Holidays in Signal, Latur, backed by 13+ years of experience and a 4.7/5 Google rating. Features an interactive draggable 3D world map showcasing destinations like Paris, Goa, and Dubai alongside India and international tour packages, search, WhatsApp integration, and Plan Your Trip booking.",
    features: [
      "Interactive draggable 3D globe / World Map destination explorer",
      "India & International tour package categories with search",
      "Featured destinations (Paris, Goa, Dubai & more)",
      "Direct WhatsApp chat & Plan Your Trip inquiry CTA",
      "13+ years agency credibility & 4.7/5 Google rating",
    ],
    techStack: ["Vite", "Render"],
    isFeatured: true,
  },
  {
    slug: "ar-digital-studio",
    index: "15",
    title: "AR Digital Studio",
    industry: "Service Websites",
    serviceType: "Wedding Film & Photo Studio",
    liveUrl: "https://ar-digital-studio.web.vibecreatemedia.in/",
    image: "/images/projects/ar-digital-studio-preview.png",
    imageAlt: "AR Digital Studio website preview screenshot",
    summary:
      "Wedding photography and cinematic film studio website in Latur showcasing 4K showreels, categorized work galleries, and packages.",
    overview:
      "Wedding photography and cinematic film studio website for AR Digital Studio in Latur, showcasing 10+ years of experience, 500+ weddings covered, and 1,200+ happy clients. Presents haldi/wedding/pre-wedding/maternity/commercial services, work gallery, 4K film showreels, packages, studio location map, and reviews.",
    features: [
      "Stats bar (10+ years, 500+ weddings, 1,200+ clients, 50K+ delivered)",
      "Categorized work gallery (Wedding, Pre-Wedding, Traditional)",
      "Cinematic films & 4K showreels showcase",
      "Photography & film packages with inquiry CTA",
      "Embedded studio location map & client testimonials",
    ],
    techStack: ["Laravel", "Vite", "Font Awesome"],
    isFeatured: false,
  },
  {
    slug: "latur-dental-clinic",
    index: "16",
    title: "Latur Dental Clinic & Orthodontic Centre",
    industry: "Service Websites",
    serviceType: "Healthcare & Clinic Website",
    liveUrl: "https://latur-dental-clinic-website.vercel.app/",
    image: "/images/projects/latur-dental-clinic-preview.png",
    imageAlt: "Latur Dental Clinic & Orthodontic Centre website preview screenshot",
    summary:
      "Healthcare website for Dr. Siddharth Phadkule's orthodontic clinic covering implants, aligners, smile makeovers, blogs, and appointment booking.",
    overview:
      "Healthcare website for Latur Dental Clinic & Orthodontic Centre led by Dr. Siddharth Phadkule (MDS Orthodontics), featuring 15+ years of excellence, 10,000+ patients treated, and a 4.9★ rating. Highlights braces, clear aligners, implants, smile makeovers, root canals, doctor profiles, dental blogs, FAQ, and appointment booking.",
    features: [
      "Comprehensive treatments (Implants, Clear Aligners, Braces, Smile Makeover)",
      "Specialist doctor profiles & clinic sterilization standards",
      "Dental blogs & orthodontic patient guides section",
      "4.9★ patient reviews, clinic hours & Ganj Golai location details",
      "Streamlined consultation & appointment booking CTA",
    ],
    techStack: ["Next.js", "React", "Vercel"],
    isFeatured: true,
  },
  {
    slug: "agency-pulse",
    index: "17",
    title: "Agency Pulse — Agency Management OS",
    industry: "Custom Web Applications",
    serviceType: "Agency Management OS",
    liveUrl: "https://agency-pulse-seven.vercel.app/",
    image: "/images/projects/agency-pulse-preview.png",
    imageAlt: "Agency Pulse — Agency Management OS preview screenshot",
    summary:
      "All-in-one Agency Management OS combining WhatsApp automation, Meta Studio DMs, GST/UPI QR billing, proposals, and client operations.",
    overview:
      "All-in-one Agency Management OS built for VibeCreate Media LLP. Combines WhatsApp automation (Cloud & QR Mobile), Meta Studio (Reel Comment DMs), GST/UPI dynamic QR billing, proposals, payments, client operations, and role-based super admin access inside a unified command center.",
    features: [
      "WhatsApp automation (Cloud & QR Mobile)",
      "Meta Studio for Instagram Reel Comment DMs",
      "GST / UPI dynamic QR billing & payment tracking",
      "Proposals, client workspace & team operations dashboard",
      "Encrypted role-based authentication & Super Admin mode",
    ],
    techStack: ["Next.js", "React", "Vercel"],
    isFeatured: true,
  },
  {
    slug: "janseva-hospital-paithan",
    index: "18",
    title: "Janseva Hospital — Paithan",
    industry: "Service Websites",
    serviceType: "Bilingual Healthcare Website",
    liveUrl: "https://janseva-hospital.vercel.app/",
    image: "/images/projects/janseva-hospital-preview.png",
    imageAlt: "Janseva Hospital — Paithan website preview screenshot",
    summary:
      "Bilingual (Marathi & English) Ayurvedic Neuro & Paralysis Centre website with appointment booking, pharmacy info, and interactive map.",
    overview:
      "Bilingual (Marathi & English) healthcare website for Dr. Kanade Sir’s Janseva Hospital — an Ayurvedic Neuro & Paralysis Centre in Paithan, Chhatrapati Sambhajinagar. Provides clinic timings (Mon–Sun), Ayurvedic pharmacy details (Renuka Medical Stores), phone contact, appointment date booking, and interactive hospital map.",
    features: [
      "Bilingual Marathi & English language toggle",
      "Ayurvedic neuro, paralysis & joint-care clinic information",
      "Appointment/admission date reservation CTA",
      "Direct phone numbers, timings & Renuka Medical Stores info",
      "Hospital address & map integration (Powered by Docqor)",
    ],
    techStack: ["Next.js", "React", "Vercel"],
    isFeatured: false,
  },
  {
    slug: "mundada-interio",
    index: "19",
    title: "Mundada Interio",
    industry: "Business Websites",
    serviceType: "Flagship Furniture Mall Website",
    liveUrl: "https://mundada-interio.vercel.app/",
    image: "/images/projects/mundada-interio-preview.png",
    imageAlt: "Mundada Interio website preview screenshot",
    summary:
      "Flagship website for Marathwada’s largest furniture mall in Latur showcasing multi-category collections, manufacturing story, and store locator.",
    overview:
      "Flagship website for Mundada Interio — Marathwada’s biggest furniture mall in Latur, backed by in-house manufacturing since 2018. Showcases a wide catalog across sofas, dining sets, beds, mattresses, wardrobes, office, and outdoor furniture alongside brand partners, founder’s desk, store locator, and contact options.",
    features: [
      "Multi-category furniture catalog (Sofas, Dining, Beds, Office, Decor)",
      "In-house manufacturing story (since 2018) & flagship showroom overview",
      "Brand partners showcase & Founder’s Desk section",
      "Latur showroom store locator & visit directions",
      "Mobile-responsive Next.js showcase & enquiry CTAs",
    ],
    techStack: ["Next.js", "React", "Vercel"],
    isFeatured: true,
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = PROJECTS.filter(
  (p) => p.isFeatured
);

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    number: "01",
    title: "STRATEGY FIRST",
    description:
      "We start with insight and build every project with purpose.",
    icon: "compass",
  },
  {
    number: "02",
    title: "DESIGN THAT CONNECTS",
    description:
      "Beautiful digital experiences designed around your audience.",
    icon: "palette",
  },
  {
    number: "03",
    title: "TECHNOLOGY THAT WORKS",
    description:
      "Scalable websites, smart automation and seamless integrations.",
    icon: "cpu",
  },
  {
    number: "04",
    title: "RESULTS THAT MATTER",
    description:
      "We focus on meaningful business growth and measurable outcomes.",
    icon: "trending",
  },
];

/**
 * Trusted By logo slots — NO fake logos are included.
 * Supply your monochrome SVG/PNG client logo paths in `logoSrc` to populate.
 */
export const CLIENT_LOGO_SLOTS: ClientLogoSlot[] = [
  { id: "slot-1", label: "CLIENT LOGO 01" },
  { id: "slot-2", label: "CLIENT LOGO 02" },
  { id: "slot-3", label: "CLIENT LOGO 03" },
  { id: "slot-4", label: "CLIENT LOGO 04" },
  { id: "slot-5", label: "CLIENT LOGO 05" },
  { id: "slot-6", label: "CLIENT LOGO 06" },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "website-design-development",
    number: "01",
    title: "Website Design & Development",
    shortDescription:
      "Bespoke, high-performing websites crafted for brand distinction, speed, and conversion across every device.",
    fullDescription:
      "We architect, design, and engineer modern websites that combine editorial craft with clean performance. Every interface is tailored to your audience, structured for clarity, and built on scalable modern frameworks.",
    icon: "globe",
    capabilities: [
      "Custom UI/UX & Responsive Design",
      "Next.js & Modern Frontend Engineering",
      "Landing Pages & Conversion Flows",
      "Technical SEO & Speed Optimization",
    ],
    idealFor:
      "Brands launching a flagship digital presence or replacing an outdated template site.",
  },
  {
    slug: "performance-marketing",
    number: "02",
    title: "Performance Marketing",
    shortDescription:
      "Insight-led paid acquisition campaigns focused on qualified demand, clear attribution, and sustainable return.",
    fullDescription:
      "We align creative messaging, landing experiences, and targeted paid media across search and social channels—eliminating wasted spend and continuously optimizing toward real business inquiries and sales.",
    icon: "target",
    capabilities: [
      "Meta & Google Paid Campaigns",
      "Funnel Strategy & Landing Alignment",
      "Creative Testing & Iteration",
      "Tracking, Reporting & Optimization",
    ],
    idealFor:
      "Growth-focused businesses ready to turn predictable ad budgets into qualified pipelines.",
  },
  {
    slug: "social-media-management",
    number: "03",
    title: "Social Media Management",
    shortDescription:
      "Cohesive visual storytelling, consistent publishing, and community presence that turns followers into advocates.",
    fullDescription:
      "We shape a distinct social identity through deliberate art direction, content calendars, platform-native formats, and consistent brand voice—keeping your business top of mind with the right audience.",
    icon: "share",
    capabilities: [
      "Content Strategy & Monthly Planning",
      "Art Direction & Feed Curation",
      "Reels, Carousels & Story Design",
      "Community Monitoring & Insights",
    ],
    idealFor:
      "Businesses seeking a refined, consistent social footprint without managing daily production in-house.",
  },
  {
    slug: "branding-creative-design",
    number: "04",
    title: "Branding & Creative Design",
    shortDescription:
      "Distinctive visual identities, typography systems, and brand collateral that command immediate recognition.",
    fullDescription:
      "From foundational logo systems and color architecture to campaign visuals and presentation decks, we build cohesive identities designed to feel intentional across every digital and physical touchpoint.",
    icon: "layers",
    capabilities: [
      "Visual Identity & Logo Systems",
      "Typography & Color Architecture",
      "Brand Guidelines & Asset Kits",
      "Campaign & Sales Collateral Design",
    ],
    idealFor:
      "New ventures establishing their identity or established companies repositioning for a higher tier.",
  },
  {
    slug: "ugc-videos-content-production",
    number: "05",
    title: "UGC Videos & Content Production",
    shortDescription:
      "Scroll-stopping short-form video and authentic creative assets engineered for modern social and ad feeds.",
    fullDescription:
      "We concept, script, direct, and edit crisp visual content tailored to how audiences actually watch and decide today—pairing authentic storytelling with polished creative pacing.",
    icon: "video",
    capabilities: [
      "Creative Concepting & Hook Scripting",
      "Short-Form Reels & Ad Creatives",
      "Product & Brand Video Editing",
      "Multi-Format Social Adaptation",
    ],
    idealFor:
      "Brands looking to energize paid campaigns and organic channels with engaging video creative.",
  },
  {
    slug: "whatsapp-automation",
    number: "06",
    title: "WhatsApp Automation",
    shortDescription:
      "Smart conversational workflows that respond instantly, qualify inquiries, and keep customer follow-ups effortless.",
    fullDescription:
      "Turn incoming inquiries into structured conversations around the clock. We design custom WhatsApp automation flows covering instant greetings, lead qualification, booking reminders, and CRM synchronization.",
    icon: "message",
    capabilities: [
      "Instant Inquiry & Greeting Flows",
      "Automated Lead Qualification",
      "Appointment & Follow-up Reminders",
      "CRM & Notification Integrations",
    ],
    idealFor:
      "Service and commerce teams receiving high message volume who want faster, more reliable response times.",
  },
  {
    slug: "google-business-profile-optimization",
    number: "07",
    title: "Google Business Profile Optimization",
    shortDescription:
      "Elevated local search visibility designed to capture high-intent nearby customers ready to call or visit.",
    fullDescription:
      "We refine every dimension of your Google Business Profile—categories, service structures, visual assets, local content cadence, and reputation workflows—so your business stands out clearly in local discovery.",
    icon: "mapPin",
    capabilities: [
      "Profile Audit & Category Architecture",
      "Service & Visual Asset Optimization",
      "Local Search Posting & Updates",
      "Review Workflow Guidance",
    ],
    idealFor:
      "Clinics, local businesses, real estate offices, and service providers relying on regional search demand.",
  },
  {
    slug: "custom-software-solutions",
    number: "08",
    title: "Custom Software Solutions",
    shortDescription:
      "Tailored internal tools, client portals, and connected web platforms engineered for operational clarity.",
    fullDescription:
      "When generic software creates friction, we design and build focused web applications around your exact workflows—connecting data, teams, and customer touchpoints into one reliable system.",
    icon: "code",
    capabilities: [
      "Custom Portals & Dashboards",
      "Workflow & Process Automation",
      "Third-Party API Integrations",
      "Scalable Web Architecture",
    ],
    idealFor:
      "Growing organizations looking to replace fragmented spreadsheets and manual handoffs with purpose-built tools.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    summary: "Understand the business and goals.",
    detail:
      "Deep alignment on your audience, market positioning, current friction points, and commercial priorities.",
  },
  {
    number: "02",
    title: "Strategize",
    summary: "Develop the right digital approach.",
    detail:
      "Structure the creative direction, channel architecture, technical blueprint, and clear milestones.",
  },
  {
    number: "03",
    title: "Create",
    summary: "Design and develop the experience.",
    detail:
      "Craft bespoke interfaces, content systems, campaigns, and scalable engineering with meticulous polish.",
  },
  {
    number: "04",
    title: "Launch",
    summary: "Deploy and optimize.",
    detail:
      "Ship with thorough QA, responsive testing, analytics readiness, and smooth transition into live traffic.",
  },
  {
    number: "05",
    title: "Grow",
    summary: "Improve performance and scale.",
    detail:
      "Continuously refine messaging, automation, creative assets, and user journeys around real-world feedback.",
  },
];

export const INSIGHTS: InsightArticle[] = [
  {
    slug: "modern-digital-marketing-beyond-vanity-metrics",
    category: "Digital Marketing",
    title: "Building Marketing Systems That Compound Beyond Vanity Metrics",
    excerpt:
      "Why cohesive messaging, sharper landing experiences, and faster follow-up consistently outperform isolated ad campaigns.",
    readTime: "5 min read",
    label: "Editorial Essay",
    image: "/images/insight-marketing.jpg",
    imageAlt:
      "Minimalist glass prism refracting a warm champagne gold beam of light on dark slate",
    sections: [
      {
        heading: "Attention Is Rented. Experience Is Owned.",
        paragraphs: [
          "Paid distribution can place a brand in front of the right audience overnight, yet media spend alone rarely builds conviction. When prospective customers click through from an ad into a slow, cluttered, or generic page, intent evaporates within seconds.",
          "High-performing growth systems treat creative, landing architecture, and response automation as a single connected journey—never isolated deliverables handed across separate vendors.",
        ],
      },
      {
        heading: "Align Creative Promise With Destination Reality",
        paragraphs: [
          "Every campaign hook sets a specific visual and verbal expectation. When the destination page immediately echoes that tone, removes unnecessary navigation friction, and clarifies the next step, visitor trust rises naturally.",
          "Rather than chasing surface impressions, ambitious teams evaluate the full arc: clarity of message, quality of incoming inquiries, and how smoothly those inquiries convert into conversations.",
        ],
      },
      {
        heading: "Speed to Response Multiplies Every Channel",
        paragraphs: [
          "Even the sharpest campaign loses momentum when follow-up takes hours. Pairing digital campaigns with structured WhatsApp automation and instant routing ensures high-intent prospects receive a thoughtful, immediate acknowledgment while interest is highest.",
        ],
      },
    ],
    keyTakeaways: [
      "Treat paid media, landing experience, and inquiry follow-up as one unified system.",
      "Match the visual tone and promise of every ad to the first screen visitors see.",
      "Prioritize qualified conversation flow over raw clicks or surface impressions.",
    ],
  },
  {
    slug: "website-design-trends-that-elevate-brand-authority",
    category: "Website Design",
    title: "Quiet Confidence: Website Design Principles Defining Modern Brands",
    excerpt:
      "How intentional negative space, typographic discipline, and restrained motion signal premium craft online.",
    readTime: "4 min read",
    label: "Design Perspective",
    image: "/images/insight-design.jpg",
    imageAlt:
      "Frosted dark vellum, anodized black aluminum, and a beveled champagne gold rule in low-key studio light",
    sections: [
      {
        heading: "Restraint Signals Confidence",
        paragraphs: [
          "Modern audiences instantly recognize template-driven excess—competing gradients, floating widgets, and constant visual noise. Luxury and category-leading brands differentiate through editing: fewer elements, stronger alignment, and generous negative space.",
          "When every section earns its place on the canvas, typography and imagery carry unmistakable weight.",
        ],
      },
      {
        heading: "Typography as Primary Architecture",
        paragraphs: [
          "Before visitors read a single paragraph, they feel the hierarchy of a page. Pairing confident display headlines with calm, legible body copy creates an immediate editorial rhythm that feels effortless to scan on desktop and mobile alike.",
          "Subtle contrast shifts—crisp ivory primary text, warm muted silver secondary copy, and sparing accent highlights—guide attention gently without shouting.",
        ],
      },
      {
        heading: "Purposeful Motion Over Decoration",
        paragraphs: [
          "The most memorable interactions feel physical and unhurried: a smooth text reveal on entry, a subtle image scale on hover, or a delicate border lighting up as attention arrives. Restrained choreography elevates perceived quality while preserving fast load performance.",
        ],
      },
    ],
    keyTakeaways: [
      "Use generous spacing and clear hierarchy to make brand value immediately legible.",
      "Reserve accent color and motion for meaningful moments of emphasis.",
      "Design mobile layouts with the same editorial intentionality as widescreen desktop views.",
    ],
  },
  {
    slug: "sustainable-business-growth-through-automation-and-craft",
    category: "Business Growth",
    title: "Scaling Without Chaos: Where Brand Craft Meets Smart Automation",
    excerpt:
      "Connecting strong positioning, digital visibility, and streamlined operational workflows for durable momentum.",
    readTime: "5 min read",
    label: "Growth Strategy",
    image: "/images/insight-growth.jpg",
    imageAlt:
      "Ascending matte black stone monolith blocks inlaid with thin brushed champagne gold tops",
    sections: [
      {
        heading: "Brand Equity Reduces Friction Over Time",
        paragraphs: [
          "Businesses competing purely on price or volume constantly fight rising acquisition costs. A clear, cohesive brand identity earns trust earlier in the conversation—shortening sales cycles and making referrals far easier to generate.",
        ],
      },
      {
        heading: "Systems Protect the Customer Experience",
        paragraphs: [
          "As inquiry volume grows, manual spreadsheets, delayed replies, and disconnected tools introduce silent leaks. Thoughtful automation—from instant inquiry acknowledgment to custom internal dashboards—frees teams to focus on high-value creative and strategic work.",
        ],
      },
      {
        heading: "Build Foundations Built to Compound",
        paragraphs: [
          "Sustainable digital growth rarely comes from a single tactic. It emerges when your website communicates authority, your visibility channels attract the right intent, your creative earns attention, and your technology handles the operational load cleanly.",
        ],
      },
    ],
    keyTakeaways: [
      "Invest simultaneously in outward brand clarity and inward operational smoothness.",
      "Automate repetitive inquiry handling while keeping high-stakes conversations human.",
      "Review the full digital journey quarterly to remove emerging friction early.",
    ],
  },
];
