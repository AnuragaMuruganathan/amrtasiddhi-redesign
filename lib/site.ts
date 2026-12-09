export const contact = {
  place: "Nyuh Kuning, Ubud, Bali, Indonesia",
  email: "info@amrtasiddhi.com",
  office: "+62 361 95856288",
  officeHref: "tel:+6236195856288",
  whatsapp: "+62 811 385 2288",
  whatsappHref: "https://wa.me/628113852288",
  maps: "https://maps.google.com/?cid=5002805101275249746",
  googleReviews:
    "https://search.google.com/local/writereview?placeid=ChIJo-WawQs90i0RUvwFzruIbUU",
};

export type NavChild = { label: string; href: string; icon: string };

export const programsNav: NavChild[] = [
  { label: "Panchakarma", href: "/programs/panchakarma", icon: "amrtasiddhi-icons-panchakarma" },
  { label: "Detox", href: "/programs/detox", icon: "amrtasiddhi-icons-detox" },
  { label: "Rejuvenation", href: "/programs/rejuvenation", icon: "amrtasiddhi-icons-rejuvenation" },
  { label: "Weight loss", href: "/programs/weight-loss", icon: "amrtasiddhi-icons-weight-loss" },
  { label: "Executive", href: "/programs/executive", icon: "amrtasiddhi-icons-executive-program" },
];

export const servicesNav: NavChild[] = [
  { label: "Ayurvedic consultations", href: "/services/consultations", icon: "amrtasiddhi-icons-consultation" },
  { label: "Ayurvedic treatments", href: "/services/treatments", icon: "amrtasiddhi-icons-treatment" },
  { label: "Theta healing", href: "/services/theta-healing", icon: "amrtasiddhi-icons-theta-healing" },
  { label: "Coaching", href: "/services/coaching", icon: "amrtasiddhi-icons-coachning" },
  { label: "Yoga, taiji & meditation", href: "/services/yoga-taijiquan-meditation", icon: "amrtasiddhi-icons-yoga" },
];

export const mainNav = [
  { label: "Programs", children: programsNav },
  { label: "Services", children: servicesNav },
  { label: "Center", href: "/center" },
  { label: "Team", href: "/team" },
  { label: "Ayurveda", href: "/ayurveda" },
  { label: "FAQ", href: "/faq" },
] as const;
