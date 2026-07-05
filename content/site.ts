export const conceptLabel = "Example Workflow";

export const stageStatus =
  "MVP workflows are in development and customer discovery is underway.";

export const site = {
  name: "Dareus One",
  logo: "/logos/dareus-one-logo.svg",
  positioning: "Focused storefront software for small sellers.",
  explanation:
    "Dareus One builds simple tools for selling moments where small businesses lose clarity.",
  description:
    "Dareus One is an early-stage company building MVP workflows for Suku Panda, an ecommerce buying assistant, and Pagarkai, a private stall counter for busy food vendors.",
  nav: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Company", href: "/company" },
    { label: "Contact", href: "/contact" }
  ]
};

export const contact = {
  email: "sv@dareusone.com",
  mailto: "mailto:sv@dareusone.com",
  linkedin: "https://www.linkedin.com/in/harishsv/"
};

export const footerLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "LinkedIn", href: contact.linkedin, external: true }
] as const;

export const products = [
  {
    id: "suku-panda",
    name: "Suku Panda",
    logo: "/logos/suku-panda-logo-clean.svg",
    slogan: "Less Chat. Better Decisions.",
    teaser:
      "Help unsure ecommerce shoppers move from comparison to a clearer choice.",
    short:
      "Suku Panda helps ecommerce stores guide shoppers who compare, hesitate, and leave without choosing.",
    positioning: "An ecommerce buying assistant for unsure shoppers.",
    problem:
      "Shoppers often compare products, ask practical questions, hesitate, and leave before choosing.",
    building:
      "The MVP focuses on helping a shopper clarify what matters, compare verified product information, and move toward one clear recommendation.",
    avoids: [
      "generic chatbot replies",
      "noisy popups",
      "unverified product claims",
      "too many choices"
    ],
    description:
      "Suku Panda helps ecommerce stores guide shoppers who compare, hesitate, and leave without choosing. The MVP focuses on helping a shopper clarify what matters, compare verified product information, and move toward one clear recommendation.",
    principle:
      "The goal is to reduce buying confusion at the moment a shopper needs help deciding.",
    flow: [
      "Notice comparison or hesitation",
      "Ask what matters most",
      "Compare verified product information",
      "Recommend one clear option",
      "Explain why it fits"
    ],
    insight: [
      "Pain point: shoppers compare options but still feel unsure.",
      "MVP direction: help them choose with one clear next step."
    ],
    chips: ["Laptop fit", "Daily comfort", "Capacity", "Budget", "Travel", "Warranty"]
  },
  {
    id: "pagarkai",
    name: "Pagarkai",
    logo: "/logos/pagarkai-logo.svg",
    slogan: "Chaos in, clarity out!",
    teaser:
      "Keep orders, payments, pending items, and session totals clear during a busy stall rush.",
    short:
      "Pagarkai helps busy food vendors manage rush-hour counter chaos.",
    positioning: "A private stall counter for busy food vendors.",
    problem:
      "Food vendors often track orders, payments, pending items, and helpers from memory while customers are waiting.",
    building:
      "The MVP focuses on fast order entry, paid/done marking, cash/UPI status, pending items, and simple end-session summaries.",
    avoids: [
      "full POS complexity",
      "billing and GST workflows",
      "restaurant-style setup",
      "heavy typing"
    ],
    description:
      "Pagarkai helps busy food vendors manage rush-hour counter chaos. The MVP focuses on fast order entry, paid/done marking, cash/UPI status, pending items, and simple end-session summaries.",
    principle: "Every feature must earn its tap.",
    loop:
      "Open stall -> Add order -> Mark done -> Mark paid -> Close stall -> See summary",
    design:
      "The product direction is shaped around real stall rush: big buttons, low typing, fast corrections, private data, and simple session summaries.",
    items: ["Dosa", "Idli", "Tea", "Vada", "Egg roll", "Fried rice"],
    focus: [
      "pending order confusion",
      "cash/UPI marking",
      "paid vs unpaid doubt",
      "session totals",
      "simple corrections"
    ]
  }
] as const;

export const companyFacts = [
  "Founder: S. V. Harish",
  "Company: Dareus One",
  "Location: Chennai, India",
  "Stage: MVP workflows in development",
  "Product lines: Suku Panda and Pagarkai"
];

export const roadmap = [
  {
    stage: "MVP workflow build",
    detail: "Build deployable first versions of the core Suku Panda and Pagarkai workflows."
  },
  {
    stage: "Customer discovery",
    detail: "Speak with ecommerce operators and food vendors to validate repeated pain points."
  },
  {
    stage: "Pilot outreach",
    detail: "Identify small test environments where the products can be used in realistic workflows."
  },
  {
    stage: "Small pilot testing",
    detail: "Run limited tests, capture usage signals, and learn where the workflows need to improve."
  },
  {
    stage: "Product iteration",
    detail: "Use feedback from real tests to simplify the products before broader release."
  }
] as const;

export const founder = {
  name: "S. V. Harish",
  role: "Founder of Dareus One",
  location: "Chennai, India",
  photo: "/founder/sv-harish.jpg",
  linkedin: contact.linkedin,
  education: "Pursuing a BBA from Manipal Academy of Higher Education",
  experience:
    "Harish's work is shaped by hands-on experience in sales, customer conversations, and business operations. In insurance, he generated approximately Rs 60 lakh in life insurance premium, giving him firsthand experience in how trust is built, how objections are handled, and how customers move from interest to purchase.",
  focus:
    "Through Dareus One, his focus is to build practical storefront tools that are simple enough for small businesses to use, but strong enough to support real selling conversations and counter workflows."
};
