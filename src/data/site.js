// All editable site content lives here.
// Image paths point into /public (e.g. "/images/..." -> public/images/...).

// Live site address, used for canonical links, social previews and search markup.
export const siteUrl = "https://qgec.ca";
// 1200x630 social preview card (LinkedIn, iMessage, Slack, etc.).
export const ogImage = { path: "/images/og-card.jpg", width: 1200, height: 630 };

export const conference = {
  name: "Queen’s Global Energy Conference",
  year: "2027",
  date: "January 30, 2027",
  // Machine-readable date for <time>, Open Graph and schema.org Event markup.
  isoDate: "2027-01-30",
  venue: "Ban Righ Hall",
  venueDetail: "Queen’s University, Kingston",
  tagline: "Canada’s premier university energy conference",
  description:
    "Join students, researchers, executives, and policy leaders for a one-day conference focused on the global energy industry.",
  about:
    "Queen’s Global Energy Conference (QGEC) connects emerging talent with decision-makers shaping global energy markets. The conference combines keynote perspectives, technical sessions, and practical networking designed for both learning and sponsorship visibility.",
  heroImage: "/images/hero-image-opt.jpg",
  titleLines: ["Queen’s", "Global Energy", "Conference 2027"],
  highlights: [
    { value: "January 30, 2027", label: "One-day conference" },
    { value: "Ban Righ Hall", label: "Queen’s University, Kingston" },
    { value: "All faculties", label: "Open to students and professionals" }
  ]
};

export const ctaLinks = {
  ticketsUrl: "https://www.engsoc.queensu.ca/product/queens-global-energy-conference-tickets/",
  sponsorInfoUrl: "/sponsorship-package.html",
  sponsorUrl: "mailto:qgec@engsoc.queensu.ca",
  prospectusUrl: "mailto:qgec@engsoc.queensu.ca?subject=Sponsorship%20Package%20Request"
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "sponsors", label: "Sponsors" },
  { id: "team", label: "Team" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" }
];

export const organizingCommittee = {
  coChairs: [
    { name: "Alison Whike", role: "Co-chair", image: "/images/Team/Cochair/Aly-Headshot-opt.jpg" },
    { name: "Matias Marjovsky", role: "Co-chair", image: "/images/Team/Cochair/matias-opt.jpg" }
  ],
  directors: [
    { name: "Avery Phelan", role: "Sponsorships", image: "/images/Team/Directors/Avery-Headshot-opt.jpg" },
    { name: "Gabriel Soler", role: "Finance", image: "/images/Team/Directors/Gabe-Headshot-opt.jpg" },
    { name: "Jamie Greenberg", role: "Speakers", image: "/images/Team/Directors/Jamie-Headshot-opt.jpg" },
    { name: "Markus Pennant", role: "Logistics", image: "/images/Team/Directors/Markus-Headshot-opt.jpg" },
    { name: "Samuel Cianchetti", role: "Marketing", image: "/images/Team/Directors/Samuel-Headshot-opt.jpg" }
  ],
  // Grouped by portfolio, in the same order as the directors above. The first-year rep sits last.
  coordinators: [
    { name: "Ava Fleming", role: "Sponsorships", image: "/images/Team/Coordinators/Ava-Headshot-opt.jpg" },
    { name: "Charlotte Eden", role: "Sponsorships", image: "/images/Team/Coordinators/Charlotte-Headshot-opt.jpg" },
    { name: "Adelene Leung", role: "Finance", image: "/images/Team/Coordinators/Adelene-Headshot-opt.jpg" },
    { name: "Molly O’Connor", role: "Speakers", image: "/images/Team/Coordinators/Molly-Headshot-opt.jpg" },
    { name: "Sahand Harirchi", role: "Speakers", image: "/images/Team/Coordinators/Sahand-Headshot-opt.jpg" },
    { name: "Joshua Hutt", role: "Logistics", image: "/images/Team/Coordinators/Joshua-Headshot-opt.jpg" },
    { name: "Brooke Diplock", role: "Logistics", image: "/images/Team/Coordinators/Brooke-Headshot-opt.jpg" },
    { name: "Keira Linhares", role: "Marketing", image: "/images/Team/Coordinators/Keira-Headshot-opt.jpg" },
    { name: "Gwen Reilly", role: "Marketing", image: "/images/Team/Coordinators/Gwen-Headshot-opt.jpg" },
    { name: "Shaan Hirani", role: "First-year rep", image: "/images/Team/Coordinators/Shaan-Headshot-opt.jpg" }
  ]
};

// Current and past sponsors, shown together as one logo wall (current sponsors first).
// List each organization once. Leave `logo` empty to show the name as text until a
// logo file is added to public/images/Sponsors. Logos are sized automatically; add
// `scale` (e.g. 1.2 or 0.9) to nudge one that looks too small or too big.
export const sponsors = [
  { name: "Hemisphere Energy", logo: "/images/Sponsors/hemisphere.png", scale: 1.12 },
  { name: "CSA Group", logo: "/images/Sponsors/csa-group.svg" },
  { name: "Orennia", logo: "/images/Sponsors/orennia.png" },
  { name: "CEEA", logo: "/images/Sponsors/ceea.svg", scale: 1.28 },
  { name: "BBA Consultants", logo: "/images/Sponsors/bba.svg" },
  { name: "Hatch", logo: "/images/Sponsors/hatch.png" },
  { name: "Atura Power", logo: "" },
  { name: "RBC Capital Markets", logo: "/images/Sponsors/rbccm.png" },
  { name: "Cannat", logo: "/images/Sponsors/cannat.png" },
  { name: "DDIC", logo: "/images/Sponsors/DDIC.webp" },
  { name: "GWLG", logo: "/images/Sponsors/GWLG.png" },
  { name: "OWA", logo: "/images/Sponsors/OWA.png" },
  { name: "TTA", logo: "/images/Sponsors/TTA.png" },
  { name: "YCR", logo: "/images/Sponsors/YCR.webp" },
  { name: "Bennett Jones", logo: "/images/Sponsors/bennettjones.png" },
  { name: "McDaniel", logo: "/images/Sponsors/mcdaniel.webp" },
  { name: "Smith", logo: "/images/Sponsors/smith.png" },
  { name: "WaterPower", logo: "/images/Sponsors/waterpower.png" }
];

export const faq = [
  {
    question: "When does registration open?",
    answer: "Registration is open now. Get your tickets using the “Get tickets” button at the top of this page."
  },
  {
    question: "Are students from all faculties welcome?",
    answer:
      "Yes. QGEC is open to students and professionals with interests in energy, policy, finance, technology, and sustainability."
  },
  {
    question: "How can organizations become sponsors?",
    answer: "Email us at qgec@engsoc.queensu.ca. Our team will share prospectus tiers and partnership options."
  }
];

export const contact = {
  email: "qgec@engsoc.queensu.ca",
  social: [
    { label: "LinkedIn", url: "https://www.linkedin.com/company/qgec/" },
    { label: "Instagram", url: "https://www.instagram.com/queens_qgec/" }
  ]
};

/*
 * Content for sections that were commented out of the original site
 * (themes, speakers, agenda, venue). Not rendered yet — kept so it is
 * easy to bring those sections back as components later.
 */
export const unusedContent = {
  themes: [
    { title: "Energy Markets", description: "Trade flows, market volatility, and long-term demand outlooks." },
    { title: "Policy and Regulation", description: "Frameworks accelerating resilient and affordable energy systems." },
    { title: "Infrastructure and Grid", description: "Grid modernization, storage, and transmission priorities." },
    { title: "Climate and Transition", description: "Decarbonization strategy and realistic implementation pathways." },
    { title: "Technology and Innovation", description: "New technologies from advanced materials to clean fuels." },
    { title: "Careers in Energy", description: "Mentorship, recruiting, and pathways into energy leadership." }
  ],
  agenda: [
    { time: "09:00", title: "Registration and Coffee", speaker: "QGEC Organizing Committee", location: "Main Lobby" },
    { time: "10:00", title: "Opening Keynote", speaker: "TBD", location: "Main Hall" },
    { time: "11:15", title: "Panel: Global Energy Security", speaker: "TBD", location: "Main Hall" },
    { time: "12:30", title: "Networking Lunch", speaker: "-", location: "Atrium" },
    { time: "13:45", title: "Fireside: Investment in Energy", speaker: "TBD", location: "Main Hall" },
    { time: "15:00", title: "Student Innovation Showcase", speaker: "TBD", location: "Breakout Rooms" },
    { time: "16:15", title: "Closing Remarks", speaker: "TBD", location: "Main Hall" },
    { time: "17:00", title: "Reception", speaker: "-", location: "Atrium" }
  ],
  venue: {
    name: "Ban Righ Hall",
    address: "",
    notes: "Travel details, accommodation blocks, and parking guidance will be published here.",
    image: "/images/goodes-hall.jpg"
  }
};
