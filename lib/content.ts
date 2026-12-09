import type { ImageName } from "./images";

/* All copy and figures come from amrtasiddhi.com, shortened.
   Prices are the original "starting from (incl. tax)" figures. */

export type ProgramOption = {
  duration: string;
  idr: string;
  usd: string;
  summary: string;
  goodFor: string[];
};

export type Program = {
  slug: string;
  name: string;
  range: string;
  title: [string, string]; // bold part, light part
  intro: string;
  icon: string;
  hero: ImageName;
  heroPos?: string;
  gallery: ImageName[];
  options: ProgramOption[];
  includes: string[];
  note?: string;
};

const standardIncludes = [
  "Complimentary airport transfers",
  "Initial and follow-up Ayurvedic consultation",
  "Daily treatments under physician supervision",
  "Herbal remedies for the whole program",
  "Daily group yoga, meditation and yoga nidra",
  "Meals, drinks and herbal teas",
  "Weekly cooking class, lectures and Q&A",
];

export const programs: Program[] = [
  {
    slug: "panchakarma",
    name: "Panchakarma",
    range: "12 to 28 days",
    title: ["Panchakarma", "programs"],
    intro:
      "A supreme method for disease prevention and restoring health. Deep-seated causes of illness are removed from body and mind.",
    icon: "amrtasiddhi-icons-panchakarma",
    hero: "elakizhi",
    heroPos: "60% 40%",
    gallery: ["amrtasiddhi-asset-058", "spices2", "dscf1567"],
    options: [
      {
        duration: "12 days",
        idr: "IDR 44,324,000",
        usd: "US$ 2,607",
        summary: "A complete Ayurvedic purification that renews body and mind.",
        goodFor: [
          "Rebooting your health",
          "Chronic conditions and long-term recovery",
          "Skin conditions, allergies and asthma",
          "Digestive disorders and gut dysbiosis",
        ],
      },
      {
        duration: "21 days",
        idr: "IDR 73,178,000",
        usd: "US$ 4,304",
        summary: "Combined detox procedures and a full set of rejuvenating treatments.",
        goodFor: [
          "Lifestyle reset and habit change",
          "Autoimmune disease support",
          "Fertility and reproductive support",
          "Anti-ageing and rejuvenation (Rasayana)",
        ],
      },
      {
        duration: "28 days",
        idr: "IDR 100,617,000",
        usd: "US$ 5,918",
        summary: "Our most comprehensive program, releasing decades of imbalances.",
        goodFor: [
          "Personal transformation and emotional renewal",
          "Chronic, long-term health conditions",
          "Immune strength and resilience",
          "Neurological conditions",
        ],
      },
    ],
    includes: [...standardIncludes, "Mandatory nights in a Standard Room"],
    note: "Minimum stay: 9 nights (12 days), 10 nights (21 days), 15 nights (28 days).",
  },
  {
    slug: "detox",
    name: "Detox",
    range: "3 to 10 days",
    title: ["Detox", "programs"],
    intro:
      "Thoughts, emotions and daily habits create imbalances in the body. Our detox programs remove them and restore natural balance.",
    icon: "amrtasiddhi-icons-detox",
    hero: "amrtasiddhi-picture-0235",
    heroPos: "50% 50%",
    gallery: ["amrtasiddhi-picture-0022", "shirodhara2-wide", "abhyanga-wide"],
    options: [
      {
        duration: "3 days",
        idr: "IDR 14,343,000",
        usd: "US$ 843",
        summary: "Stress relief and a health boost through treatments and juice fasting.",
        goodFor: ["Resetting healthy routines", "Energy, focus and clarity", "A cleaner digestive system"],
      },
      {
        duration: "5 days",
        idr: "IDR 21,044,000",
        usd: "US$ 1,237",
        summary: "3 days of gentle juice fasting, then 2 days of nourishing food.",
        goodFor: ["Feeling refreshed and recharged", "Better digestion", "Less stress, more flexibility"],
      },
      {
        duration: "7 days",
        idr: "IDR 29,769,000",
        usd: "US$ 1,751",
        summary: "The right balance between detox and rejuvenation.",
        goodFor: ["Noticeable symptom relief", "Digestive comfort", "More energy and mental clarity"],
      },
      {
        duration: "8 or 10 days",
        idr: "IDR 31,627,000",
        usd: "US$ 1,860",
        summary: "Our mini Panchakarma: 5 days of medicated-ghee detox, then rejuvenation.",
        goodFor: ["Measurable results in 8 days", "Deeper than a juice detox", "Intensive, without a full Panchakarma"],
      },
    ],
    includes: standardIncludes,
    note: "Minimum stay for the 8 and 10 day ghee detox: 6 nights.",
  },
  {
    slug: "rejuvenation",
    name: "Rejuvenation",
    range: "7 or 10 days",
    title: ["Rejuvenation", "programs"],
    intro:
      "Run down and overworked? Recharge with herbal treatments, organic meals, restorative Hatha yoga and guided meditation.",
    icon: "amrtasiddhi-icons-rejuvenation",
    hero: "amrtasiddhi-picture-0191",
    heroPos: "40% 50%",
    gallery: ["amrtasiddhi-picture-0123", "amrtasiddhi-picture-0119", "amrtasiddhi-picture-0009"],
    options: [
      {
        duration: "7 days",
        idr: "IDR 30,566,000",
        usd: "US$ 1,798",
        summary: "Daily treatments, light and tasty dishes, yoga and meditation.",
        goodFor: ["Reducing stress, recharging energy", "Joint pain and stiffness", "Mobility and immunity"],
      },
      {
        duration: "10 days",
        idr: "IDR 43,657,000",
        usd: "US$ 2,568",
        summary: "Herbal oils and poultices restore strength, flexibility and energy.",
        goodFor: ["Burnout and chronic stress", "Chronic fatigue and low energy", "Recovery after chemotherapy or radiation"],
      },
    ],
    includes: standardIncludes,
  },
  {
    slug: "weight-loss",
    name: "Weight loss",
    range: "14 or 21 days",
    title: ["Weight loss", "programs"],
    intro:
      "Lose weight, feel better and improve your overall health with classical Ayurveda, without starving.",
    icon: "amrtasiddhi-icons-weight-loss",
    hero: "amrtasiddhi-picture-0219",
    heroPos: "50% 55%",
    gallery: ["amrtasiddhi-picture-0065", "amrtasiddhi-picture-0135", "amrtasiddhi-picture-0023"],
    options: [
      {
        duration: "14 days",
        idr: "IDR 68,391,000",
        usd: "US$ 4,023",
        summary: "Treatments, herbal pastes and dietary protocols from classical Ayurveda.",
        goodFor: ["Sustainable, natural results", "Weight as your main focus", "Feeling lighter and in control"],
      },
      {
        duration: "21 days",
        idr: "IDR 84,947,000",
        usd: "US$ 4,996",
        summary: "Our Panchakarma approach combined with targeted weight-loss treatments.",
        goodFor: ["Around 5 to 10 kg weight loss (results vary)", "Improved digestion", "Better body shape and fitness"],
      },
    ],
    includes: [...standardIncludes, "Mandatory nights in a Standard Room"],
    note: "Minimum stay: 10 nights (14 days), 14 nights (21 days).",
  },
  {
    slug: "executive",
    name: "Executive",
    range: "7 days",
    title: ["Executive", "programs"],
    intro:
      "Our most personalised program: Ayurvedic medicine with daily one-to-one sessions with our physicians, coaches and trainers.",
    icon: "amrtasiddhi-icons-executive-program",
    hero: "amrtasiddhi-picture-0068",
    heroPos: "50% 50%",
    gallery: ["deluxe-bungalow", "marma-drremil-scaled", "amrtasiddhi-asset-267"],
    options: [
      {
        duration: "7 days, single",
        idr: "IDR 68,004,000",
        usd: "US$ 4,000",
        summary: "Tailored to your dosha, imbalances and goals after an in-depth consultation.",
        goodFor: ["A balanced body and mind", "New skills and tools", "Clarity for new projects"],
      },
      {
        duration: "7 days, couples",
        idr: "IDR 51,827,000",
        usd: "US$ 3,048",
        summary: "Treatments together, couples coaching and shared yoga and meditation.",
        goodFor: ["Better health together", "A stronger connection", "Daily treatments side by side"],
      },
    ],
    includes: [
      "Complimentary airport transfers",
      "Accommodation in a Deluxe Bungalow",
      "Daily treatments and physician meetings",
      "6 one-to-one yoga sessions",
      "6 personal meditation or yoga nidra classes",
      "4 coaching sessions and a private cooking class",
      "All meals, drinks and herbal remedies",
      "A follow-up online consultation",
    ],
  },
];

export type ServiceItem = { name: string; text?: string; price?: string };
export type Service = {
  slug: string;
  name: string;
  title: [string, string];
  intro: string;
  icon: string;
  images: [ImageName, ImageName];
  side: ImageName;
  positions?: [string?, string?];
  items: ServiceItem[];
  facts: string[];
};

export const services: Service[] = [
  {
    slug: "consultations",
    name: "Ayurvedic consultations",
    title: ["Ayurvedic", "consultations"],
    intro:
      "Improve your health lastingly without prescription drugs. Every consultation is tailored to you, at the center or online.",
    icon: "amrtasiddhi-icons-consultation",
    images: ["amrtasiddhi-picture-0092", "pulsdiagnose-bg"],
    side: "spices3",
    positions: ["50% 50%", "40% 50%"],
    items: [
      { name: "Full consultation", text: "Constitution, imbalances, diet, lifestyle, medicines and treatments.", price: "IDR 2,125,000 · 60 min" },
      { name: "Short consultation", text: "A focused session with one of our physicians.", price: "IDR 1,178,451 · 30 min" },
      { name: "Follow-up", text: "Six weeks to three months later, at the center or via Zoom or WhatsApp." },
      { name: "Online consultation", text: "The same assessment and personal advice as an in-person visit." },
    ],
    facts: [
      "Bring recent medical reports and a list of your medicines",
      "No stimulating drinks on the day; no food 3 hours before",
      "Herbs are not included in the consultation fee",
    ],
  },
  {
    slug: "treatments",
    name: "Ayurvedic treatments",
    title: ["Ayurvedic", "treatments"],
    intro:
      "Treatments from the Ashta Vaidya tradition of Kerala, from full-body massage to specific medical therapies. Book within a program or individually.",
    icon: "amrtasiddhi-icons-treatment",
    images: ["pizhychil-wide2-1", "abhyanga-wide"],
    side: "ubtan4-wide2",
    positions: ["50% 50%", "50% 40%"],
    items: [
      { name: "Abhyanga", text: "Rhythmic herbal oil massage for joints and muscles.", price: "IDR 680,000 · 60 min" },
      { name: "Shirodhara", text: "A steady stream across the forehead that calms the nervous system.", price: "IDR 850,000 · 55 min" },
      { name: "Takradhara", text: "Cooling medicated buttermilk poured onto the forehead.", price: "IDR 850,000 · 55 min" },
      { name: "Pizhychil", text: "Warm medicated oil poured continuously over the body.", price: "IDR 1,615,000 · 45 min" },
      { name: "Navarakizhi", text: "Bundles of Navara rice cooked in herbal milk.", price: "IDR 850,000 · 40 min" },
      { name: "Swedana", text: "Herbal steam that opens the body’s channels.", price: "IDR 476,000 · 30 min" },
      { name: "Katibasti", text: "Warm medicinal oil held on the lower back.", price: "IDR 595,000 · 30 min" },
      { name: "Udvartanam", text: "Herbal powder massage that boosts circulation.", price: "IDR 765,000 · 40 min" },
      { name: "Ayurvedic facial", text: "Herbal pack and oils for clean, rejuvenated skin.", price: "IDR 561,000 · 60 min" },
      { name: "Indian head massage", text: "Head, neck, face, shoulders and upper back.", price: "IDR 680,000 · 60 min" },
    ],
    facts: [
      "24 single treatments and 12 combinations",
      "Also: Elakizhi, Nasya, Netrabasti, Marma therapy and more",
      "Prices exclude 10% tax and 8% service",
    ],
  },
  {
    slug: "theta-healing",
    name: "Theta healing",
    title: ["Theta", "healing"],
    intro:
      "A healthy body and a healthy mind are closely linked. Theta healing dissolves old belief patterns and brings a sense of clarity.",
    icon: "amrtasiddhi-icons-theta-healing",
    images: ["dr-sujatha-cut-2-scaled", "atmosphere3"],
    side: "amrtasiddhi-picture-0119",
    positions: ["50% 25%", "50% 50%"],
    items: [
      { name: "Theta healing session", text: "A meditative technique that replaces blocking thoughts with liberating ones, with Dr. Sujatha.", price: "IDR 2,800,000 · 60 min" },
    ],
    facts: [
      "Can be booked on its own; book early",
      "With a program, we suggest 2 sessions a week apart",
      "Prices exclude 10% tax and 8% service",
    ],
  },
  {
    slug: "coaching",
    name: "Coaching",
    title: ["Personal", "coaching"],
    intro:
      "Thought-provoking conversations with our coach that help you reach your potential, professionally and personally.",
    icon: "amrtasiddhi-icons-coachning",
    images: ["profile-frank", "amrtasiddhi-picture-0068"],
    side: "mediaroom3",
    positions: ["50% 30%", "50% 50%"],
    items: [
      { name: "Single sessions", text: "Business and career, relationships, stress, vision and purpose, or self-expression." },
      { name: "Stress management module", text: "2 coaching, 2 theta healing, 1 marma therapy and 1 private meditation session.", price: "IDR 11,883,000 · plus tax" },
      { name: "Relationships module", text: "2 coaching and 2 theta healing sessions.", price: "IDR 6,783,000 · plus tax" },
      { name: "Direction, purpose and vision", text: "5 coaching and 2 theta healing sessions to build your action plan.", price: "IDR 13,583,000 · plus tax" },
    ],
    facts: [
      "Ideal alongside an Ayurvedic program",
      "Also open to walk-in guests",
      "Enquire by email or WhatsApp",
    ],
  },
  {
    slug: "yoga-taijiquan-meditation",
    name: "Yoga, taiji & meditation",
    title: ["Yoga, taiji", "& meditation"],
    intro:
      "Daily Hatha yoga focused on alignment, breath and concentration supports your treatments, for beginners and experienced students alike.",
    icon: "amrtasiddhi-icons-yoga",
    images: ["amrtasiddhi-picture-0123", "dscf1567"],
    side: "amrtasiddhi-asset-216",
    positions: ["50% 50%", "50% 60%"],
    items: [
      { name: "One-to-one yoga", text: "A personal sequence for your constitution.", price: "IDR 1,275,000 · 60 min" },
      { name: "Group class", text: "Hatha at 6:45 am or restorative at 8:00 am, daily.", price: "IDR 170,000 · 60 min" },
      { name: "10 private sessions", price: "IDR 11,900,000" },
      { name: "10 group classes", price: "IDR 1,530,000" },
      { name: "Taijiquan", text: "Chen style foundations, Yilu postures and a Wudang form." },
      { name: "Meditation", text: "Soto Zen tradition, Mon, Wed and Fri, 7:00 to 7:45 pm." },
    ],
    facts: [
      "Group classes and meditation are free for program guests",
      "Prices exclude 10% tax and 8% service",
    ],
  },
];

export const rooms: { name: string; text: string; image: ImageName; pos?: string }[] = [
  { name: "Deluxe bungalow", text: "21.8 m², double or twin beds, terrace and air conditioning.", image: "dscf1719" },
  { name: "Twin deluxe bungalow", text: "Two bedrooms with a living room and terrace.", image: "twindeluxe-outsidej-b-edited" },
  { name: "Deluxe room", text: "20 m², twin or double bed, terrace or balcony.", image: "deluxeroom-terrace3" },
  { name: "Wooden bungalow (Joglo)", text: "A traditional Javanese house, 36 m², with a hammock terrace.", image: "joglo", pos: "35% 50%" },
  { name: "Superior room", text: "First floor, 23.7 to 27.5 m², with a balcony.", image: "superiorroom-balcony" },
  { name: "Standard room", text: "Ground floor, 18 m², double bed and terrace.", image: "standard5" },
];

export const amenities: { name: string; text: string; image?: ImageName }[] = [
  { name: "Restaurant", text: "Vegetarian meals, fresh juices, medicated ghee and kitchari.", image: "amrtasiddhi-picture-0022" },
  { name: "Ozone pool", text: "A refreshing dip and shaded deck chairs.", image: "amrtasiddhi-asset-026" },
  { name: "Yoga and meditation hall", text: "A top-floor studio overlooking the gardens.", image: "dscf1567" },
  { name: "Treatment rooms", text: "Wooden massage tables, steam cabins and private bathrooms.", image: "mg-7957" },
  { name: "Forum room", text: "Work, lectures or meeting guests from around the world.", image: "mediaroom3" },
  { name: "Free WiFi", text: "In the lobby and forum room, and in rooms on request." },
];

export const team: { name: string; role: string; image: ImageName; pos?: string }[] = [
  { name: "Dr. Sujatha Kekada", role: "Head physician and co-founder", image: "dr-sujatha-cut-2-scaled", pos: "50% 20%" },
  { name: "Frank J. Paepcke", role: "Managing director and coach", image: "profile-frank" },
  { name: "Sally Halstead", role: "General manager", image: "bu-sally-663b536a" },
  { name: "Dr. Remil M. Valappil", role: "Senior Ayurvedic physician", image: "dr-r-29e736f7" },
  { name: "Dr. Sneha S. Vinod", role: "Ayurvedic physician", image: "dr-v-930606ae" },
  { name: "Dr. Komang Sumertawan", role: "Ayurvedic physician", image: "dr-k-64eb0034" },
  { name: "Dr. Pavithra Kumar", role: "Yoga teacher and therapist", image: "pavitra-1-scaled-f20a7d6e" },
  { name: "Ni Luh Putu Endrawati", role: "Operations manager", image: "img-7316-jpg-scaled-55aed3be" },
  { name: "Desak Juniari", role: "Guest relations manager", image: "bu-desak-e884a722" },
  { name: "Ni Nyoman Septiari", role: "Therapist supervisor", image: "dscf7611-jpg-scaled-7ba460ad" },
  { name: "I Putu Hedy Mahandra", role: "Housekeeping supervisor", image: "hedy-hk-supervisor-scaled-362e892f" },
  { name: "I Wayan Meiyasa", role: "Transport coordinator", image: "portrait-driver1-cut-scaled", pos: "50% 25%" },
];

export const teamGroups: { name: string; text: string; image: ImageName }[] = [
  { name: "Ayurvedic therapists", text: "One dedicated therapist for every program guest.", image: "therapist-2-scaled-db0e3fa2" },
  { name: "Kitchen team", text: "Fresh, organic meals adapted to each program.", image: "kitchen-team-4-scaled-742c0073" },
  { name: "Herbal team", text: "Prepares the remedies and oils used each day.", image: "med-1-b8d7c3e7" },
  { name: "Office and reservations", text: "Bookings, schedules and preparing your stay.", image: "office-1-474fb01d" },
  { name: "Housekeeping", text: "Rooms and treatment spaces kept spotless.", image: "house-keeping-team-2-scaled-ef0f363a" },
  { name: "Gardeners and security", text: "Tend the organic gardens and keep the center safe.", image: "garden-security-2-scaled-0ab6203e" },
];

export const ayurvedaPoints = [
  { title: "The three doshas", text: "Vata, pitta and kapha: three functional patterns linked to the five great elements." },
  { title: "What health means", text: "Balanced doshas, good digestion, a blissful soul, steady senses and a happy mind." },
  { title: "Balance is health", text: "Any disturbance in the body’s tissues is disease; their equilibrium is health." },
  { title: "Prevention and cure", text: "Ayurveda keeps the healthy healthy and heals those who are sick." },
  { title: "Mind and body together", text: "Emotions work hand in hand with treatments, medicines, diet and routine." },
  { title: "All natural", text: "Natural substances combined for deep effects and long-lasting results." },
];

export const faqs = [
  { q: "How do I book a program?", a: "Send the non-binding enquiry form. Our reservations team replies with an offer, and you confirm with the deposit." },
  { q: "Can I start a program any time?", a: "Yes, any day, subject to availability." },
  { q: "Which programs need a minimum stay?", a: "8 and 10 day ghee detox: 6 nights. Panchakarma: 9, 10 or 15 nights for 12, 21 or 28 days. Weight loss: 10 or 14 nights." },
  { q: "Juice-based or ghee-based?", a: "Juice programs are shorter and gentler, ideal if you’re healthy and short on time. Ghee programs go deeper and suit long-standing issues." },
  { q: "Panchakarma or weight loss?", a: "If losing weight is your main goal, choose weight loss. For detox, prevention or healing, choose Panchakarma." },
  { q: "How far ahead should I book?", a: "With only 18 rooms, we suggest 6 months ahead, especially for a specific room or fixed dates." },
  { q: "How do I pay?", a: "Cash, credit card or PayPal. The deposit is due on sign-up and the balance on your first day." },
  { q: "Can I cancel?", a: "With at least 30 days’ notice you can change dates or program, send someone else, or request a deposit refund." },
  { q: "What is the nearest airport?", a: "Ngurah Rai International in Denpasar, about 75 minutes by car. Transfers are included with programs." },
  { q: "Is there WiFi in the rooms?", a: "No. WiFi is available in the lobby and forum room, and portable devices can be rented." },
];

export const reviews = [
  { name: "Karen Wiese", text: "A deeply healing and nourishing experience. The level of care from the doctors, therapists and all the staff is second to none." },
  { name: "Ray Arthur", text: "I’m completely renewed. I’m a busy emergency nurse, and this 10-day Panchakarma restored my depleted wells." },
  { name: "Pétra Céleste", text: "An absolute oasis of healing. After less than a week, the treatments improved my digestion, my energy and my sleep." },
  { name: "Tim Brady", text: "Just undertook the full 28 day Panchakarma detox and rejuvenation program. Totally superb on every level." },
  { name: "Kristi McBride", text: "The opportunity to have a complete reset of mind and body. The doctors are exceptional and all the staff so caring." },
  { name: "Veronique Tunks", text: "More than 7 kilos lighter in 21 days. I feel refreshed, reset and ready to start a new lifestyle." },
];

/** Keeps a price or duration on one line ("IDR 44,324,000", "60 min"). */
export const nbsp = (text: string) => text.replace(/ (?=[\d$])|(?<=\d) /g, "\u00A0");
