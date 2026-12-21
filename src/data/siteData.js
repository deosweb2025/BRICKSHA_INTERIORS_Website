import hero1 from "../assets/generated/hero-1.jpg";
import hero2 from "../assets/generated/hero-2.jpg";
import hero3 from "../assets/generated/hero-3.jpg";
import headerAbout from "../assets/generated/header-about.jpg";
import aboutLuxury from "../assets/generated/about-luxury.jpg";
import headerServices from "../assets/generated/header-services.jpg";
import headerGallery from "../assets/generated/header-gallery.jpg";
import headerContact from "../assets/generated/header-contact.jpg";
import serviceInterior from "../assets/generated/service-interior.jpg";
import serviceLandscape from "../assets/generated/service-landscape.jpg";
import serviceModular from "../assets/generated/service-modular.jpg";
import serviceTerrace from "../assets/generated/service-terrace.jpg";
import founderPortrait from "../assets/images/founder image.jpeg";
import artisanCraftImage from "../assets/images/pic1 (11).jpeg";
import sustainableDesignImage from "../assets/images/pic1 (5).jpeg";
import aboutArtisanImage from "../assets/images/pic1 (6).jpeg";
import aboutSustainableImage from "../assets/images/pic1 (9).jpeg";
import galleryFive from "../assets/images/pic1 (5).jpeg";
import gallerySix from "../assets/images/pic1 (6).jpeg";
import gallerySeven from "../assets/images/pic1 (7).jpeg";
import galleryEight from "../assets/images/pic1 (8).jpeg";
import galleryNine from "../assets/images/pic1 (9).jpeg";
import galleryTen from "../assets/images/pic1 (10).jpeg";
import galleryEleven from "../assets/images/pic1 (11).jpeg";
import galleryTwelve from "../assets/images/pic1 (12).jpeg";
import galleryVideoOne from "../assets/videos/videos1 (1).mp4";
import galleryVideoTwo from "../assets/videos/videos1 (2).mp4";
import galleryVideoThree from "../assets/videos/videos1 (3).mp4";
import galleryVideoFour from "../assets/videos/videos1 (4).mp4";
import galleryVideoFive from "../assets/videos/videos1 (5).mp4";
import galleryVideoSix from "../assets/videos/videos1 (6).mp4";
import galleryVideoSeven from "../assets/videos/videos1 (7).mp4";
import galleryVideoNine from "../assets/videos/videos1 (9).mp4";

const clientPhotoModules = import.meta.glob("../assets/images/pic1 (*).jpeg", {
  eager: true,
  import: "default",
});

const extraClientPhotos = Object.entries(clientPhotoModules)
  .map(([path, url]) => {
    const match = path.match(/pic1 \((\d+)\)\.jpeg$/);
    const num = match ? Number(match[1]) : 0;
    return { num, url };
  })
  .filter((item) => item.num >= 13 && item.num <= 93 && item.num !== 15 && item.num !== 20)
  .sort((a, b) => a.num - b.num);

const getClientPhoto = (num) =>
  extraClientPhotos.find((item) => item.num === num)?.url;

const fallbackTitles = [
  "Bespoke Residential Interior",
  "Warm Timber & Stone Detail",
  "Contemporary Living Sanctuary",
  "Handcrafted Millwork & Joinery",
  "Tailored Interior Architecture",
  "Natural Material Living",
  "Refined Spatial Composition",
  "Custom Woodwork & Lighting",
  "Kolkata Residence Detail",
  "Curated Interior Craft",
];

const extraGalleryItems = extraClientPhotos.map(({ num, url }) => {
  const highlights = {
    13: { title: "Peacock Motif Master Suite", category: "Interiors", location: "Bespoke Bedroom" },
    17: { title: "Brass Inlay Wardrobe & Suite", category: "Modular Kitchens", location: "Custom Millwork" },
    19: { title: "Open Living & Breakfast Counter", category: "Interiors", location: "Kolkata Residence" },
    22: { title: "Bricksha Design Studio Team", category: "Interiors", location: "Kolkata Studio" },
    34: { title: "Brass & Textile Lounge", category: "Interiors", location: "Custom Lounge" },
    35: { title: "Botanical Mural Master Suite", category: "Interiors", location: "Kolkata Residence" },
    48: { title: "Contemporary Office Partition", category: "Interiors", location: "Commercial Studio" },
    59: { title: "Timber & Stone Skylight", category: "Interiors", location: "Architectural Detail" },
    61: { title: "Wooden Deck & Palm Terrace", category: "Terrace Gardens", location: "Outdoor Terrace" },
    63: { title: "Carved Jali & Terracotta Lounge", category: "Interiors", location: "Kolkata Residence" },
    73: { title: "Pergola Courtyard & Greenery", category: "Landscaping", location: "Outdoor Lounge" },
    74: { title: "Jali Partition Living Room", category: "Interiors", location: "Kolkata Residence" },
    85: { title: "Fluted Teak & Brass Suite", category: "Interiors", location: "Master Bedroom" },
    92: { title: "Carved Marble Pooja Mandir", category: "Interiors", location: "Sacred Interior" },
  };
  const meta = highlights[num] || {
    title: fallbackTitles[num % fallbackTitles.length],
    category: "Interiors",
    location: "Kolkata Project",
  };
  return {
    id: `gal-client-${num}`,
    title: meta.title,
    category: meta.category,
    location: meta.location,
    image: url,
    aspect: "portrait",
  };
});


export const siteData = {
  company: {
    name: "Bricksha Interiors and Landscapers",
    shortName: "Bricksha",
    tagline: "Soulful Space Design Solutions",
    description:
      "A Kolkata-based interior architecture and landscape design practice crafting calm, purposeful, and enduring living and outdoor environments.",
  },

  navigation: [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Gallery", path: "/gallery" },
    { label: "Contact", path: "/contact" },
  ],

  contact: {
    phone: "9903585471",
    phoneDisplay: "+91 99035 85471",
    telHref: "tel:+919903585471",
    whatsappNumber: "919903585471",
    whatsappHref:
      "https://wa.me/919903585471?text=Hello%20Bricksha%20Interiors%20and%20Landscapers%2C%20I%20would%20like%20to%20discuss%20a%20space%20design%20consultation.",
    email: "brickshainteriors@gmail.com",
    emailHref: "mailto:brickshainteriors@gmail.com",
  },

  location: {
    addressLine1: "A/1 Bharati Apartment, Nishikanan",
    addressLine2: "Teghoria, Kolkata (Landmark - Lokenath Mandir)",
    district: "North 24 Parganas",
    state: "West Bengal",
    pincode: "700157",
    fullAddress:
      "A/1 Bharati Apartment, Nishikanan, Teghoria, Kolkata (Landmark - Lokenath Mandir), North 24 Parganas, West Bengal, 700157",
    hours: "12 Noon – 8 PM",
    closedDay: "Monday Closed",
    mapUrl: "https://maps.google.com/maps?q=22.6224386%2C88.4372677&z=17&hl=en",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=22.6224386,88.4372677&z=16&output=embed",
  },

  home: {
    craftPrinciples: [
      {
        number: "01",
        title: "Artisan Integration & Community-Centred Design",
        text: "At BRICKSHA, traditional Bengal craftsmanship becomes part of contemporary interiors. Kantha, appliqué, handloom textiles, weaving and indigenous crafts create meaningful spaces while supporting artisan communities.",
        image: artisanCraftImage,
        imageAlt: "Artisan weaving traditional handcrafted material",
        note: "Local craftsmanship, global design language.",
      },
      {
        number: "02",
        title: "Sustainable & Responsible Design",
        text: "We design with natural, locally sourced and renewable materials such as bamboo, cane, rattan and reclaimed wood. Waste reduction, natural ventilation and adaptive reuse guide every responsible project.",
        image: sustainableDesignImage,
        imageAlt: "Responsible interior design using natural materials",
        note: "A responsibility towards future generations.",
      },
    ],
    heroSlides: [
      {
        id: "slide-interiors",
        image: hero1,
        alt: "Double-height modern residential living room with glass staircase and natural light",
        eyebrow: "Soulful Space Design Solutions",
        heading: "Spaces Shaped With Grace",
        description:
          "Bespoke interiors and living landscapes crafted in Kolkata.",
      },
      {
        id: "slide-landscapes",
        image: hero2,
        alt: "Indian luxury villa tropical courtyard garden with sandstone pathway and warm dusk lighting",
        eyebrow: "Landscape Architecture",
        heading: "Living Gardens, Timeless Calm",
        description:
          "Serene courtyards, natural stone pathways, and tropical greenery.",
      },
      {
        id: "slide-kitchens",
        image: hero3,
        alt: "Contemporary kitchen featuring marble waterfall island and warm timber flooring",
        eyebrow: "Bespoke Interiors",
        heading: "Crafted Surfaces, Lasting Poise",
        description:
          "Natural stone, warm timber, and effortless everyday harmony.",
      },
    ],

    aboutPreview: {
      eyebrow: "Our Practice",
      heading: "Where Interior Craft Meets Living Landscape",
      summary:
        "Rooted in Teghoria, Kolkata, Bricksha Interiors and Landscapers approaches every home, courtyard, and commercial environment as a unified whole — balancing architectural proportion, natural textures, and biophilic calm.",
      principles: [
        {
          title: "Unified Inside & Out",
          text: "Seamless dialogue between interior rooms, balconies, courtyards, and open gardens.",
        },
        {
          title: "Material Honesty",
          text: "Thoughtful pairings of natural stone, warm timber, breathable fabrics, and living greenery.",
        },
        {
          title: "End-to-End Execution",
          text: "From spatial planning and 3D visualization to site supervision and final styling.",
        },
      ],
      image: getClientPhoto(73),
      imageAlt:
        "Timber pergola courtyard with climbing greenery, cane lounge seating, and glass-framed interior living space",
    },

    galleryPreview: [
      {
        id: "gp-1",
        title: "Handwoven Cane Craft",
        category: "Artisan Craft",
        image: gallerySeven,
      },
      {
        id: "gp-2",
        title: "Natural Material Palette",
        category: "Sustainable Design",
        image: galleryNine,
      },
      {
        id: "gp-3",
        title: "Bengal Folk Art & Kantha",
        category: "Artisan Craft",
        image: galleryTen,
      },
      {
        id: "gp-4",
        title: "Jali Partition Living Room",
        category: "Interiors",
        image: getClientPhoto(74) || galleryFive,
      },
      {
        id: "gp-5",
        title: "Fluted Teak & Brass Suite",
        category: "Interiors",
        image: getClientPhoto(85) || gallerySix,
      },
      {
        id: "gp-6",
        title: "Carved Marble Pooja Mandir",
        category: "Interiors",
        image: getClientPhoto(92) || galleryEleven,
      },
    ],

    contactPreview: {
      eyebrow: "Visit Our Studio",
      heading: "Begin Your Space Transformation in Kolkata",
      description:
        "Visit our studio at Nishikanan, Teghoria near Lokenath Mandir, or reach out by phone or WhatsApp to schedule a personal design consultation.",
      image: getClientPhoto(13),
    },
  },

  pageHeaders: {
    about: {
      eyebrow: "About Bricksha",
      title: "Designing Soulful Spaces That Breathe",
      subtitle:
        "Founded on the belief that well-crafted interiors and living landscapes elevate daily life, Bricksha brings architectural clarity and warmth to every project in Kolkata.",
      image: getClientPhoto(37),
      imageAlt: "Sunlit residential suite featuring botanical wall mural, veined marble wardrobe, and warm timber-toned drapery",
    },
    services: {
      eyebrow: "Our Disciplines",
      title: "Comprehensive Interior & Landscape Solutions",
      subtitle:
        "Tailored spatial design, turnkey execution, and botanical landscaping crafted around your lifestyle, architecture, and budget.",
      image: getClientPhoto(35),
      imageAlt: "Sunlit luxury bedroom suite with botanical wall mural, linen drapery, and marble nightstands",
    },
    gallery: {
      eyebrow: "Visual Archive",
      title: "Curated Interiors & Living Landscapes",
      subtitle:
        "Explore a visual study of textures, daylight, architectural joinery, and tranquil outdoor sanctuaries.",
      image: headerGallery,
      imageAlt: "Sculptural modern architectural facade",
    },
    contact: {
      eyebrow: "Get In Touch",
      title: "Let’s Shape Your Space Together",
      subtitle:
        "Connect with our Teghoria, Kolkata studio for residential interiors, modular kitchens, or bespoke landscape architecture.",
      image: headerContact,
      imageAlt: "Sculpted architectural garden entrance",
    },
  },

  about: {
    founder: {
      eyebrow: "Founder & Principal Designer",
      name: "Anurupa Acharya",
      role: "Founder & Principal Designer | Bricksha Interiors and Landscapers",
      highlightBadge: "20 Years · 1,000+ Projects",
      image: founderPortrait,
      imageAlt: "Anurupa Acharya, Founder and Principal Designer of Bricksha Interiors and Landscapers",
      credentials: [
        {
          label: "Qualification",
          value: "Interior Designer, NIFD Salt Lake (2007)",
        },
        {
          label: "Practice",
          value: "Practising Since 2006 · 1,000+ Projects",
        },
        {
          label: "Academic Roles",
          value: "Former Faculty: Bhowanipur Design Academy & NIFD · Guest Faculty: NIFT Kolkata",
        },
      ],
      paragraphs: [
        "A qualified Interior Designer from NIFD, Salt Lake (2007), Anurupa Acharya has been practising since 2006, with over 1,000 projects across her 20-year journey. A former faculty member of Bhowanipur Design Academy and NIFD Salt Lake, and Guest Faculty at NIFT Kolkata, she brings together design expertise, academic insight and a deep understanding of art and spatial dynamics.",
        "A designer and cultural activist, her philosophy centres on creating meaningful design narratives and personalised spaces that reconnect people with nature. Her approach celebrates breathable spaces, uncluttered sophistication, thoughtful detailing and craft-based design — modern luxury that is minimal yet expressive, never merely ornamental.",
      ],
      communityHighlight:
        "Beyond interiors, she curates art exhibitions across Bengal and works closely with artisans and women-led communities, integrating traditional craftsmanship with contemporary design.",
    },
    storyTitle: "A Holistic Studio for Interiors & Outdoor Living",
    storyParagraphs: [
      "At Bricksha Interiors and Landscapers, we believe a truly soulful space does not end at its walls. Whether designing an urban apartment in Kolkata, an independent residence, or a serene courtyard garden, we treat light, airflow, texture, and greenery as essential building blocks.",
      "Operating from our studio at A/1 Bharati Apartment, Nishikanan, Teghoria (near Lokenath Mandir), our team works closely with homeowners, architects, and businesses to translate individual needs into calm, timeless environments.",
    ],
    philosophies: [
      {
        number: "01",
        title: "Artisan Integration & Community-Centred Design",
        paragraphs: [
          "At BRICKSHA, design goes beyond aesthetics. We believe in bringing traditional craftsmanship, indigenous art forms and local artisan communities into contemporary interior and architectural spaces.",
          "Through the integration of Bengal's rich craft heritage, we incorporate Kantha stitch, appliqué work, handloom textiles, Gambhira masks, traditional weaving, handcrafted elements and indigenous art forms into modern design applications.",
          "Our practice creates opportunities for artisans, supports community-based livelihoods and gives traditional skills a contemporary identity. Every project becomes an opportunity to connect culture, craftsmanship and modern living.",
        ],
        philosophy:
          "Bringing local craftsmanship into global design language.",
        image: aboutArtisanImage,
        imageAlt: "Artisan creating traditional handcrafted textile work",
      },
      {
        number: "02",
        title: "Sustainable & Responsible Design",
        paragraphs: [
          "We believe that good design must be responsible towards people, resources and the environment. Our approach focuses on creating spaces that are aesthetically meaningful, environmentally conscious and sustainable in the long run.",
          "We encourage the use of natural, locally sourced, recycled and renewable materials, including bamboo, cane, rattan, reclaimed wood, handloom textiles and other eco-friendly alternatives.",
          "Our design process promotes waste reduction, energy efficiency, natural ventilation, adaptive reuse and a sensitive relationship between built spaces and nature.",
        ],
        philosophy:
          "Sustainability, for us, is not merely a design trend; it is a responsibility towards future generations.",
        image: aboutSustainableImage,
        imageAlt: "Sustainable interior with natural materials and daylight",
      },
    ],
    pillars: [
      {
        number: "01",
        title: "Spatial Storytelling",
        description:
          "Every layout begins with how you live, gather, work, and unwind — optimizing circulation, natural light, and storage without visual clutter.",
      },
      {
        number: "02",
        title: "Biophilic Integration",
        description:
          "As both interior designers and landscapers, we weave indoor plants, balcony greens, and courtyard gardens directly into the architectural plan.",
      },
      {
        number: "03",
        title: "Crafted Execution",
        description:
          "Dedicated supervision of civil work, carpentry, electricals, lighting, stonework, and softscaping ensures what is envisioned is faithfully built.",
      },
    ],
    images: {
      primary: getClientPhoto(63),
      secondary: aboutLuxury,
    },
  },

  services: [
    {
      slug: "residential-commercial-interiors",
      number: "01",
      title: "Residential & Commercial Interiors",
      shortTitle: "Interior Architecture",
      category: "Interiors",
      tagline: "Bespoke living rooms, suites, and studios tailored to your rhythm.",
      summary:
        "Complete interior architecture and styling for apartments, villas, offices, and boutique retail spaces across Kolkata.",
      description:
        "We craft interiors that feel effortless yet deeply intentional. From space planning and false ceiling lighting design to custom furniture, wall paneling, and curated finishes, our residential and commercial interiors balance aesthetic poise with everyday durability.",
      image: getClientPhoto(19) || serviceInterior,
      deliverables: [
        "Concept development & spatial layout planning",
        "3D visualization & material moodboards",
        "Custom woodwork, wall paneling & false ceilings",
        "Architectural lighting & soft furnishings curation",
      ],
      process: [
        "Site Visit & Requirement Discovery",
        "Concept Layout & 3D Design",
        "Material Selection & Execution",
        "Styling & Handover",
      ],
    },
    {
      slug: "architectural-landscaping",
      number: "02",
      title: "Architectural Landscaping & Courtyards",
      shortTitle: "Landscaping",
      category: "Landscaping",
      tagline: "Living gardens, stone pathways, and tranquil water features.",
      summary:
        "Thoughtfully engineered outdoor gardens, villa lawns, courtyard sanctuaries, and hardscape-softscape compositions.",
      description:
        "Our landscaping practice blends natural stone hardscaping, drainage-smart grading, tropical and native planting palettes, and ambient garden lighting to create outdoor spaces suited to West Bengal's climate.",
      image: getClientPhoto(73) || hero2,
      deliverables: [
        "Hardscape & softscape master planning",
        "Natural stone pathways, decks & seating alcoves",
        "Climate-adapted planting & turfing",
        "Water features & architectural garden lighting",
      ],
      process: [
        "Site Soil & Sunlight Assessment",
        "Landscape Master Plan",
        "Hardscape & Irrigation Setup",
        "Planting & Lighting Commissioning",
      ],
    },
    {
      slug: "modular-kitchens-wardrobes",
      number: "03",
      title: "Modular Kitchens & Bespoke Millwork",
      shortTitle: "Modular Kitchens",
      category: "Interiors",
      tagline: "Ergonomic kitchens, sleek wardrobes, and precision joinery.",
      summary:
        "Precision-crafted modular kitchens, walk-in closets, and custom storage cabinetry built with moisture-resistant materials.",
      description:
        "Designed around Indian culinary workflows and modern aesthetics, our modular kitchens pair durable carcasses, soft-close hardware, stone countertops, and thoughtful task lighting with seamless visual lines.",
      image: getClientPhoto(17) || hero3,
      deliverables: [
        "L-shaped, U-shaped, island & parallel kitchen layouts",
        "Moisture-resistant cabinetry & premium hardware",
        "Floor-to-ceiling wardrobes & dressing units",
        "Quartz, granite & marble countertop integration",
      ],
      process: [
        "Ergonomic Measurement & Workflow Study",
        "Finish & Hardware Selection",
        "Precision Fabrication",
        "Clean On-Site Installation",
      ],
    },
    {
      slug: "terrace-balcony-gardens",
      number: "04",
      title: "Terrace & Balcony Garden Makeovers",
      shortTitle: "Terrace Gardens",
      category: "Landscaping",
      tagline: "Turn urban rooftops and balconies into private green retreats.",
      summary:
        "Waterproofed rooftop lounges, vertical green walls, planter boxes, and cozy outdoor seating for urban homes.",
      description:
        "Even compact city balconies and open terraces hold immense potential. We transform underutilized outdoor corners into lush botanical escapes with lightweight planters, weather-resistant decking, pergolas, and low-maintenance greenery.",
      image: serviceTerrace,
      deliverables: [
        "Waterproofing-safe planter & deck systems",
        "Vertical gardens & privacy green screens",
        "Pergolas, outdoor seating & warm sconces",
        "Automated drip irrigation options",
      ],
      process: [
        "Terrace Load & Drainage Check",
        "Planting & Seating Layout",
        "Decking & Planter Installation",
        "Botanical Styling",
      ],
    },
    {
      slug: "bath-spa-sanctuaries",
      number: "05",
      title: "Luxury Bath & Wellness Spaces",
      shortTitle: "Bath & Wellness",
      category: "Interiors",
      tagline: "Spa-inspired bathrooms with glass enclosures and warm lighting.",
      summary:
        "Architectural bathroom renovations featuring fluted vanity joinery, concealed lighting, and refined stone surfaces.",
      description:
        "We elevate everyday routines by designing calm, clutter-free bathrooms with anti-skid stone finishes, architectural glass partitions, backlit niches, and durable fixtures.",
      image: getClientPhoto(13) || serviceModular,
      deliverables: [
        "Wet & dry zone spatial planning",
        "Frameless glass & metal-framed enclosures",
        "Custom vanity & concealed storage",
        "Warm recessed & niche lighting",
      ],
      process: [
        "Plumbing & Waterproofing Audit",
        "Tile & Fixture Curation",
        "Civil & Glass Execution",
        "Final Detailing",
      ],
    },
    {
      slug: "courtyard-biophilic-styling",
      number: "06",
      title: "Courtyard & Biophilic Styling",
      shortTitle: "Biophilic Design",
      category: "Landscaping",
      tagline: "Harmonizing indoor-outdoor thresholds with plants and craft.",
      summary:
        "Courtyard revitalization, indoor botanical curation, and soulful earthy decor for homes and boutiques.",
      description:
        "Drawing on natural terracotta, carved stone, and lush foliage, our biophilic styling bridges architecture and nature—bringing acoustic softness, cleaner air, and visual serenity.",
      image: serviceLandscape,
      deliverables: [
        "Courtyard planting & water element styling",
        "Indoor plant curation for light levels",
        "Terracotta, stone & handcrafted planter pairing",
        "Seasonal refresh & care guidance",
      ],
      process: [
        "Light & Microclimate Mapping",
        "Botanical & Vessel Selection",
        "On-Site Placement & Styling",
        "Care Guide Handover",
      ],
    },
  ],

  gallery: [
    {
      id: "gal-new-5",
      title: "Terracotta Courtyard & Sunlight",
      category: "Landscaping",
      location: "Contemporary Courtyard",
      image: galleryFive,
      aspect: "portrait",
    },
    {
      id: "gal-new-6",
      title: "Warm Timber & Brick Interior",
      category: "Interiors",
      location: "Residential Interior",
      image: gallerySix,
      aspect: "portrait",
    },
    {
      id: "gal-new-7",
      title: "Handcrafted Material Study",
      category: "Interiors",
      location: "Artisan Craft",
      image: gallerySeven,
      aspect: "portrait",
    },
    {
      id: "gal-new-8",
      title: "Earthen Residential Detail",
      category: "Interiors",
      location: "Natural Material Interior",
      image: galleryEight,
      aspect: "portrait",
    },
    {
      id: "gal-new-9",
      title: "Crafted Living Environment",
      category: "Interiors",
      location: "Contemporary Living",
      image: galleryNine,
      aspect: "portrait",
    },
    {
      id: "gal-new-10",
      title: "Natural Texture & Light",
      category: "Interiors",
      location: "Architectural Interior",
      image: galleryTen,
      aspect: "portrait",
    },
    {
      id: "gal-new-11",
      title: "Sustainable Outdoor Living",
      category: "Landscaping",
      location: "Landscape Design",
      image: galleryEleven,
      aspect: "portrait",
    },
    {
      id: "gal-new-12",
      title: "Artisan-Inspired Space",
      category: "Interiors",
      location: "Community Craft Interior",
      image: galleryTwelve,
      aspect: "portrait",
    },
    ...extraGalleryItems,
    {
      id: "gal-1",
      title: "Double-Height Living Sanctuary",
      category: "Interiors",
      location: "Residential Concept",
      image: hero1,
      aspect: "landscape",
    },
    {
      id: "gal-2",
      title: "Estate Lawn & Stone Terrace",
      category: "Landscaping",
      location: "Outdoor Architecture",
      image: hero2,
      aspect: "landscape",
    },
    {
      id: "gal-3",
      title: "Marble Island Culinary Studio",
      category: "Modular Kitchens",
      location: "Kitchen Design",
      image: hero3,
      aspect: "landscape",
    },
    {
      id: "gal-4",
      title: "Terracotta Courtyard & Fountain",
      category: "Landscaping",
      location: "Courtyard Design",
      image: serviceLandscape,
      aspect: "portrait",
    },
    {
      id: "gal-5",
      title: "Monochrome Master Suite",
      category: "Interiors",
      location: "Bedroom Architecture",
      image: getClientPhoto(91),
      aspect: "landscape",
    },
    {
      id: "gal-6",
      title: "Slatted Feature Wall Lounge",
      category: "Interiors",
      location: "Living Space",
      image: serviceInterior,
      aspect: "portrait",
    },
    {
      id: "gal-7",
      title: "Terracotta-Lit Glass Bath",
      category: "Interiors",
      location: "Wellness & Bath",
      image: serviceModular,
      aspect: "portrait",
    },
    {
      id: "gal-8",
      title: "Sunlit Botanical Terrace",
      category: "Terrace Gardens",
      location: "Urban Greenery",
      image: serviceTerrace,
      aspect: "portrait",
    },
    {
      id: "gal-9",
      title: "Teak Louver & Courtyard Threshold",
      category: "Interiors",
      location: "Living & Courtyard",
      image: aboutLuxury,
      aspect: "portrait",
    },
    {
      id: "gal-10",
      title: "Golden Hour Terrace & Lounge",
      category: "Terrace Gardens",
      location: "Rooftop Pergola",
      image: headerGallery,
      aspect: "landscape",
    },
  ],

  galleryVideos: [
    { id: "video-1", title: "Studio Film 01", src: galleryVideoOne },
    { id: "video-2", title: "Studio Film 02", src: galleryVideoTwo },
    { id: "video-3", title: "Studio Film 03", src: galleryVideoThree },
    { id: "video-4", title: "Studio Film 04", src: galleryVideoFour },
    { id: "video-5", title: "Studio Film 05", src: galleryVideoFive },
    { id: "video-6", title: "Studio Film 06", src: galleryVideoSix },
    { id: "video-7", title: "Studio Film 07", src: galleryVideoSeven },
    { id: "video-9", title: "Studio Film 09", src: galleryVideoNine },
    
  ],
};
