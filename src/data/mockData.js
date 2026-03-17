// src/data/mockData.js

export const faqData = [
  {
    question: "Is BanquetFlow suitable for small venues?",
    answer: "Absolutely! We have customized plans that fit single-room venues up to massive multi-hall convention centers."
  },
  {
    question: "Can I connect my Google Calendar?",
    answer: "Yes, our calendar sync integrates seamlessly with Google Calendar, Outlook, and Apple Calendar to prevent double bookings."
  },
  {
    question: "How secure is the financial data?",
    answer: "We use bank-level AES-256 encryption for all financial and customer data. We never store raw credit card numbers."
  },
  {
    question: "Do you offer a free trial?",
    answer: "Yes, you can try our Pro features completely free for 14 days, no credit card required."
  }
];

export const brandsData = [
  { name: "Hilton", id: 1 },
  { name: "Marriott", id: 2 },
  { name: "Hyatt", id: 3 },
  { name: "Four Seasons", id: 4 },
  { name: "Ritz-Carlton", id: 5 },
];
// --- NEW DATA BELOW ---

export const stepsData = [
  { id: 1, num: "01", title: "Set Up Your Venue", desc: "Add your banquet halls, rooms, and default capacities." },
  { id: 2, num: "02", title: "Connect Your Calendar", desc: "Sync with Google Calendar to prevent double bookings." },
  { id: 3, num: "03", title: "Set Your Preferences", desc: "Define custom pricing, catering packages, and tax rates." },
  { id: 4, num: "04", title: "Collaborate & Track", desc: "Invite your staff and start managing events seamlessly." }
];

// src/data/mockData.js

export const featuresData = [
  {
    id: "workflow",
    badge: "Features",
    title: "Event Management for Streamlined Workflows",
    desc: "Maximize efficiency and reduce manual effort with our intelligent event automation features designed specifically for banquet halls and hospitality teams.",
    subFeatures: [
      { id: "task", title: "Automated Tasks", desc: "Automatically assign staff workflows." },
      { id: "routing", title: "Smart Routing", desc: "Route requests directly to catering." },
      { id: "triggers", title: "Conditional Triggers", desc: "Set triggers for payment actions." },
      { id: "integrations", title: "Integration Autos", desc: "Automate calendar and billing." }
    ]
  },
  {
    id: "collaboration",
    badge: "Features",
    title: "Interactive Workspaces for Team Collaboration",
    desc: "Enhance teamwork and productivity with collaborative task workspaces that centralize communication, feedback, and updates across your venue.",
    subFeatures: [
      { id: "dragDrop", title: "Drag-and-Drop", desc: "Easily organize and prioritize tasks." },
      { id: "filters", title: "Task Filters and Views", desc: "Customize task views with filters." },
      { id: "attachments", title: "Inline Attachments", desc: "Provide feedback and documents." },
      { id: "tracker", title: "Board Activity Tracker", desc: "Monitor board activity and updates." }
    ]
  },
  {
    id: "planning",
    badge: "Features",
    title: "Clear Visualization for Financial Planning",
    desc: "Enhance event planning and execution with visual timeline mapping that clarifies relationships and ensures your banquet hall runs efficiently.",
    subFeatures: [
      { id: "timeline", title: "Timeline Visualization", desc: "View events on interactive charts." },
      { id: "dragDrop", title: "Drag-and-Drop", desc: "Easily adjust timelines." },
      { id: "dependency", title: "Dependency Mapping", desc: "Identify task dependencies visually." },
      { id: "critical", title: "Critical Path Analysis", desc: "Analyze critical activity and budget." }
    ]
  }
];

// src/data/mockData.js (add to the bottom)

export const pricingData = [
  {
    id: "basic",
    target: "For Individuals",
    name: "Basic",
    desc: "Perfect for small venues and individuals just starting out with event management.",
    price: "$49",
    features: [
      "Basic Task Management",
      "Team Collaboration",
      "Basic Reporting",
      "Real-Time Activity Feed",
      "Email Support"
    ],
    isPopular: false,
    buttonText: "Get Started"
  },
  {
    id: "pro",
    target: "For Startups",
    name: "Pro",
    desc: "Perfect for growing venues that need advanced features to boost productivity.",
    price: "$99",
    features: [
      "Time Tracking",
      "Advanced Reporting",
      "Priority Levels",
      "Subtasks & Checklists",
      "Productivity Analytics"
    ],
    isPopular: true,
    buttonText: "Get Started"
  },
  {
    id: "enterprise",
    target: "For Big Companies",
    name: "Enterprise",
    desc: "Perfect for large hotel chains and enterprises with complex project management needs.",
    price: "$249",
    features: [
      "Custom Integrations",
      "Customizable Dashboard",
      "Unlimited Projects",
      "Milestone Monitoring",
      "Onboarding Assistance"
    ],
    isPopular: false,
    buttonText: "Get Started"
  }
];

// src/data/mockData.js (add to the bottom)

export const testimonialsData = [
  {
    id: 1,
    name: "Tyra Dhillon",
    role: "Venue Manager",
    text: "BanquetFlow is an absolute game-changer. Managing multiple halls used to be a nightmare of spreadsheets, but now we have everything connected in one place. It saves us hours every week.",
    avatar: "https://i.pravatar.cc/150?u=1",
  },
  {
    id: 2,
    name: "Marvin McKinney",
    role: "Catering Director",
    text: "The best professional event management tool out there! The real-time updates between the floor staff and the kitchen have completely eliminated miscommunications during our large weddings.",
    avatar: "https://i.pravatar.cc/150?u=2",
  },
  {
    id: 3,
    name: "Courtney Henry",
    role: "Event Coordinator",
    text: "I have crossed ways with many tools during my career, but BanquetFlow is by far the most intuitive. The drag-and-drop floor planning feature alone is worth the subscription.",
    avatar: "https://i.pravatar.cc/150?u=3",
  },
  {
    id: 4,
    name: "Marx Hershey",
    role: "Operations Lead",
    text: "Just great. In a busy hospitality group, it solves a very critical problem we had with double-bookings. Now we have total clarity on our calendar and our payments.",
    avatar: "https://i.pravatar.cc/150?u=4",
  },
  {
    id: 5,
    name: "Kathryn Murphy",
    role: "Marketing Coordinator",
    text: "As a long-time user who tried almost every other productivity tool, I can safely say BanquetFlow is the best you can get for the hospitality industry. Period.",
    avatar: "https://i.pravatar.cc/150?u=5",
  },
  {
    id: 6,
    name: "Annette Black",
    role: "President of Sales",
    text: "Best for growing venues. As a director, I have been using this tool for about 2 years and their continuous improvement is mind-blowing. The financial dashboards are incredibly clear.",
    avatar: "https://i.pravatar.cc/150?u=6",
  }
];

// src/data/mockData.js (add to the bottom)

export const footerData = {
  quickLinks: [
    { name: "Home", href: "#" },
    { name: "User Stories", href: "#" },
    { name: "FAQ", href: "#" },
    { name: "Support", href: "#" },
    { name: "Blog", href: "#" }
  ],
  support: [
    { name: "Help Center", href: "#" },
    { name: "Getting Started", href: "#" },
    { name: "Contact Support", href: "#" },
    { name: "Community Forums", href: "#" },
    { name: "Documentation", href: "#" }
  ],
  contact: [
    { icon: "mail", text: "hello@banquetflow.com" },
    { icon: "phone", text: "(414) 687 - 5892" },
    { icon: "map", text: "794 Mcallister St\nSan Francisco, 94102" }
  ]
};