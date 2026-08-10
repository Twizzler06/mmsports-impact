export const CONTACT = {
  address:
    "30 Folarin Street, Oke-Ata Housing Estate, Ita-Oshin, Abeokuta, Ogun State, Nigeria",
  email: "Info@mmsportsfoundation.org",
  whatsapp: "+2348135616056",
  bank: "Zenith Bank",
  accountName: "Morayo Morenike Sports Foundation",
  accountNumber: "1311273055",
};

export const NAV = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Trustees", to: "/trustees" },
  { label: "Events", to: "/events" },
  { label: "Donation", to: "/donation" },
  { label: "Contact Us", to: "/contact" },
] as const;

import aboutAsset from "@/assets/WhatsApp-Image-2025-03-02-at-21.46.45_f6ec8393-2-1024x721.jpg.asset.json";
import appreciationAsset from "@/assets/WhatsApp-Image-2025-06-28-at-20.30.14_f4bd2ea1.jpg.asset.json";
import caaAsset from "@/assets/CAA.jpg.asset.json";
import equipmentAsset from "@/assets/Facilitated-Funded-Athletics-Equipments2-e1767731055301.jpg.asset.json";
import galaAsset from "@/assets/mmsf-01.jpg.asset.json";
import heroMainAsset from "@/assets/mmsf-e1774106684947.jpeg.asset.json";
import ijebuAsset from "@/assets/ijb-e1768000734966-1024x639.jpg.asset.json";
import logoTileAsset from "@/assets/cropped-MMSport-Foundation-logo-11.jpg.asset.json";
import newsAsset from "@/assets/IMG-20251214-WA0000.webp.asset.json";
import teamAsset from "@/assets/WhatsApp-Image-2025-03-02-at-21.46.45_b07d6be2-e1768000931329.jpg.asset.json";
import trackAsset from "@/assets/WhatsApp-Image-2025-03-02-at-21.46.45_556777b9-e1768000835301-1024x633.jpg.asset.json";
import trusteeMaleAsset from "@/assets/men-e1767895494786.jpg.asset.json";
import trusteePlaceholderAsset from "@/assets/img-1.jpg.asset.json";
import warmupAsset from "@/assets/AOC-Athletics-Club-warm-up-session-1.jpg.asset.json";

export const IMAGES = {
  hero: [
    heroMainAsset.url,
    warmupAsset.url,
    ijebuAsset.url,
    trackAsset.url,
  ],
  about: aboutAsset.url,
  equipment: equipmentAsset.url,
  warmup: warmupAsset.url,
  ijebu: ijebuAsset.url,
  team: teamAsset.url,
  gala: galaAsset.url,
  caa: caaAsset.url,
  news: newsAsset.url,
  logoTile: logoTileAsset.url,
  trusteePlaceholder: trusteePlaceholderAsset.url,
  trusteeMale: trusteeMaleAsset.url,
  appreciation: appreciationAsset.url,
};

export const FOCUS = [
  {
    title: "Increased Participation",
    body: "Higher student engagement in athletics programs across and between village schools.",
  },
  {
    title: "Improved Fitness",
    body: "Measurable gains in physical health, agility, and overall fitness levels.",
  },
  {
    title: "Social Growth",
    body: "Enhanced teamwork, discipline, leadership, and confidence among students.",
  },
  {
    title: "Academic-Athletic Balance",
    body: "Students demonstrate success in both their academic and athletic pursuits.",
  },
  {
    title: "Talent Pipeline",
    body: "Discovery of promising young athletes who go on to represent at higher levels.",
  },
  {
    title: "Community Engagement",
    body: "Strengthened ties between schools, families, and local communities through sports.",
  },
];

export const GOALS = [
  {
    title: "Accessibility",
    body: "Ensure that students, regardless of background or ability, has access to the athletics program.",
  },
  {
    title: "Inclusion",
    body: "Create a safe and supportive environment where all students feel welcome and valued.",
  },
  {
    title: "Development",
    body: "Foster the physical, mental, and social development of each participant.",
  },
  {
    title: "Talent Identification",
    body: "Spot and nurture athletic talent from grassroots levels.",
  },
  {
    title: "Opportunity Creation",
    body: "Identify and support pathways for students to progress in sports and academics simultaneously.",
  },
];

export const PROGRAMS = [
  {
    title: "Afterschool Athletics Clubs",
    body: "Establishing Afterschool Athletics Clubs in the safe environment of the school.",
    image: IMAGES.warmup,
  },
  {
    title: "Coach & Staff Mentoring",
    body: "Mentoring and training sports staff in competitive sports development.",
    image: IMAGES.ijebu,
  },
  {
    title: "Equipment & Resources",
    body: "Facilitating sporting equipment and resources for schools with the least provision.",
    image: IMAGES.equipment,
  },
];

export const MISSION_PILLARS = [
  "Sporting skills",
  "Leadership skills",
  "Empowerment & personal development",
  "Health & Wellbeing",
];

export const TRUSTEES = [
  {
    name: "OluwaTobi Deborah Montgomery",
    role: "Founder & Chair",
    note: "UK Athletics Coach, British Masters Medallist, Official",
    image: IMAGES.trusteePlaceholder,
  },
  {
    name: "Zachariah M Adebowale",
    role: "Secretary",
    note: "",
    image: IMAGES.trusteeMale,
  },
  {
    name: "Aderonke Michelle Adeyinka",
    role: "Trustee 1",
    note: "",
    image: IMAGES.trusteePlaceholder,
  },
  {
    name: "Olanike T Lawal",
    role: "Trustee 2",
    note: "",
    image: IMAGES.trusteePlaceholder,
  },
  {
    name: "Idowu O Dahunsi",
    role: "Trustee 3",
    note: "",
    image: IMAGES.trusteePlaceholder,
  },
];

export const EVENTS = [
  {
    title: "Diner Gala in Providence, Ikeja",
    date: "11 April 2026",
    image: IMAGES.gala,
    href: "https://mmsportsfoundation.org/2026/04/11/diner-gala-in-providence-ikeja/",
    tag: "Fundraising",
  },
  {
    title: "Foundation Pushes School-Based Athletics as Key to Sports Devt",
    date: "21 March 2026",
    image: IMAGES.news,
    href: "https://mmsportsfoundation.org/2026/03/21/foundation-pushes-school-based-athletics-as-key-to-sports-devt/",
    tag: "Press",
  },
  {
    title: "49th Interhouse Sports Fiesta",
    date: "9 January 2026",
    image: IMAGES.logoTile,
    href: "https://mmsportsfoundation.org/2026/01/09/49th-interhouse-sports-fiesta/",
    tag: "Competition",
  },
  {
    title: "MMSF Gala Release Date in Dec",
    date: "23 December 2025",
    image: IMAGES.logoTile,
    href: "https://mmsportsfoundation.org/2025/12/23/mmsf-gala-release-date-in-dec/",
    tag: "Announcement",
  },
  {
    title: "Tobi Abiola Competition Hosted in Ijebu-Ode",
    date: "3 November 2025",
    image: IMAGES.ijebu,
    href: "https://mmsportsfoundation.org/2025/11/03/tobi-abiola-competition-hosted-in-ijebu-ode/",
    tag: "Competition",
  },
  {
    title:
      "Abeokuta Gears for CAA U-20 & U18 Championships — “It's a celebration of Africa's future athletics stars”, Olapade declares",
    date: "16 July 2025",
    image: IMAGES.caa,
    href: "https://mmsportsfoundation.org/2025/07/16/abeokuta-gears-for-caa-u-20-u18-championshipsits-a-celebration-of-africas-future-athletics-stars-olapade-declares-2/",
    tag: "Championship",
  },
  {
    title: "AOC Athletics Club Masterclass",
    date: "15 June 2025",
    image: IMAGES.warmup,
    href: "https://mmsportsfoundation.org/2025/06/15/aoc-athletics-club-masterclass/",
    tag: "Masterclass",
  },
  {
    title: "Letter of Appreciation and Notification of Illustrious Alumnus",
    date: "12 June 2025",
    image: `${wp}/2026/01/WhatsApp-Image-2025-06-28-at-20.30.14_f4bd2ea1.jpg`,
    href: "https://mmsportsfoundation.org/2025/06/12/letter-of-appreciation-and-notification-of-illustrious-alumnus-2/",
    tag: "Recognition",
  },
  {
    title: "Starletts 2024 Ogun State Secondary School Sports Festival",
    date: "19 May 2025",
    image: IMAGES.logoTile,
    href: "https://mmsportsfoundation.org/2025/05/19/starletts-2024-ogun-state-secondary-school-sports-festival/",
    tag: "Festival",
  },
  {
    title: "Series 4 of 4 Winter Throws in Basingstoke, UK",
    date: "5 March 2025",
    image: IMAGES.logoTile,
    href: "https://mmsportsfoundation.org/2025/03/05/series-4-of-4-winter-throws-in-basingstoke-uk/",
    tag: "Competition",
  },
  {
    title: "48th AOC Interhouse Sports Fiesta sponsored by 79-83 Set",
    date: "8 February 2025",
    image: IMAGES.logoTile,
    href: "https://mmsportsfoundation.org/2025/02/08/48th-aoc-interhouse-sports-fiesta-sponsored-by-79-83-set/",
    tag: "Competition",
  },
];
