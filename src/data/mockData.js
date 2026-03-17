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

