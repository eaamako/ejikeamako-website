export const SITE_URL = "https://ejikeamako.com";
export const PROFILE_IMG = "/images/profile.jpg";
export const EMAIL = "ejikeamako@yahoo.com";
export const EMAIL_TTU = "eaamako42@tntech.edu";

export const navItems = [
  { label: "Research", href: "/research" },
  { label: "Publications", href: "/publications" },
  { label: "Experience", href: "/industry-experience" },
  { label: "Writing", href: "/blog" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export type SocialLink = { label: string; href: string; icon: string };

export const socials: SocialLink[] = [
  { label: "Google Scholar", href: "https://scholar.google.com/citations?hl=en&user=OyN1lUYAAAAJ", icon: "scholar" },
  { label: "ORCID", href: "https://orcid.org/0009-0002-6733-5131", icon: "orcid" },
  { label: "ResearchGate", href: "https://www.researchgate.net/profile/A-Amako", icon: "researchgate" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/eaamako62", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/eaamako", icon: "github" },
  { label: "Instagram", href: "https://www.instagram.com/alex_ejike/", icon: "instagram" },
];

export type Project = {
  id: string;
  title: string;
  short: string;
  body: string;
  finding: string;
  tools: string[];
  image: { src: string; alt: string; width: number; height: number; fit?: "contain" };
};

export const projects: Project[] = [
  {
    id: "co-simulation",
    title: "DSO-Centric Power–Communication Co-Simulation for DER Scheduling and IEEE 1547 Evaluation",
    short: "Power–communication co-simulation",
    body: "Coupled OpenDSS power flow, OMNeT++ packet-level communication, and Typhoon HIL inverter models under a DSO supervisory controller to evaluate DER scheduling and IEEE 1547-2018 smart inverter functions in cyber-physical distribution systems.",
    finding: "Sharing a busy RF mesh network raised command latency from about 175 ms to 248 ms.",
    tools: ["OpenDSS", "OMNeT++/INET", "Typhoon HIL", "DNP3"],
    image: { src: "/images/DER_Support_cover.jpg", alt: "Co-simulation architecture linking power system and communication network simulators", width: 1425, height: 930, fit: "contain" },
  },
  {
    id: "chil",
    title: "Real-Time CHIL Simulation for Grid-Forming/Grid-Following Inverter Control and IEEE 1547 Compliance",
    short: "Real-time inverter testing",
    body: "Built Typhoon HIL real-time models for grid-forming and grid-following inverters, performing closed-loop CHIL testing for Volt-VAR/Volt-Watt control and IEEE 1547-2018 ride-through compliance across islanding and fault scenarios.",
    finding: "Combined Volt-VAr/Volt-Watt control regulated voltage better than either mode alone.",
    tools: ["Typhoon HIL 606", "Modbus TCP/IP", "IEC 61850"],
    image: { src: "/images/research-experience.jpg", alt: "Real-time Typhoon HIL racks in the Smart Grid Lab", width: 1008, height: 1512 },
  },
  {
    id: "bess-scheduling",
    title: "Multi-Community BESS Scheduling, PV Hosting Capacity, and Active Distribution Network Optimization",
    short: "Multi-community battery scheduling",
    body: "Integrated OpenDSS with MILP optimization to schedule BESS across multi-community networks. Validated results against Typhoon HIL hardware measurements.",
    finding: "Cut peak demand by 27.2% on a two-community test system, and raised PV capacity by 11.8% at the most constrained site on a utility feeder.",
    tools: ["OpenDSS", "Python", "MILP", "PSO"],
    image: { src: "/images/project3.jpg", alt: "Distribution feeder map showing community connection points, gateways and the DSO control center", width: 730, height: 577, fit: "contain" },
  },
  {
    id: "fault-detection",
    title: "Deep Learning–Based Fault Detection and Powertrain Diagnostics in Cyber-Physical Energy Systems",
    short: "Deep learning for fault detection",
    body: "Developed LSTM and CNN models to detect and classify faults in Typhoon HIL EV powertrain simulations, enabling real-time predictive diagnostics for cyber-physical energy systems.",
    finding: "Classified EV powertrain faults with over 98% accuracy in simulation.",
    tools: ["PyTorch", "LSTM", "CNN", "Typhoon HIL"],
    image: { src: "/images/project4.jpg", alt: "Diagram of a simple deep learning network on a screen", width: 573, height: 386 },
  },
];

export type Post = {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  summary: string;
  cover: { src: string; alt: string; width: number; height: number };
};

export const posts: Post[] = [
  {
    slug: "der-voltage-support-communication",
    title: "DER Voltage Support Meets Digital Grids",
    date: "July 2026",
    readTime: "7 min read",
    summary:
      "How smart inverter functions and communication performance jointly shape voltage profiles and battery scheduling in multi-community distribution networks.",
    cover: { src: "/images/DER_Support_cover.jpg", alt: "Co-simulation architecture diagram", width: 1425, height: 930 },
  },
  {
    slug: "intelligent-bess-scheduling",
    title: "Smarter Batteries, Smarter Grids",
    date: "May 2026",
    readTime: "8 min read",
    summary:
      "How heuristic optimization and parallel decision-making can reduce peaks, cut losses, and let neighboring communities share energy more intelligently.",
    cover: { src: "/images/Blog_1_cover.jpg", alt: "Two-stage battery scheduling diagram", width: 1427, height: 966 },
  },
];

export const honors = [
  { title: "Best Paper Award, IEEE NIGERCON", detail: "4th IEEE Nigeria International Conference on Disruptive Technologies for Sustainable Development, for “Fault Analysis of South Eastern Nigerian Power System Network.”", href: "https://doi.org/10.1109/NIGERCON54645.2022.9803099" },
  { title: "NSF and CESR travel grants, TPEC 2025–2026", detail: "National Science Foundation travel grant, with CESR support, to present at the Texas Power and Energy Conference in College Station, Texas." },
  { title: "CESR travel grant, NAPS 2023–2024", detail: "To attend and present at the IEEE North American Power Symposium in Asheville, North Carolina (2023) and El Paso, Texas (2024)." },
  { title: "CESR travel grant, IEEE EV Charging Infrastructure 2023", detail: "To attend the Utility and Customer Implementation session in Nashville, on utility–consumer collaboration for reliable, accessible EV charging." },
  { title: "Graduate Research Assistantship, Tennessee Tech", detail: "Fully funded Ph.D. assistantship at the Center for Energy Systems Research, supporting work in power systems, co-simulation, and smart grid technologies." },
  { title: "Dean’s List", detail: "College of Engineering and Engineering Technology, for academic excellence during graduate studies." },
  { title: "University Merit Scholarship, Ahmadu Bello University", detail: "Department of Electrical and Electronic Engineering, for outstanding undergraduate performance." },
] as { title: string; detail: string; href?: string }[];
