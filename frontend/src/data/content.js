export const SITE = {
  brand: "TF-HUB",
  legalName: "Techfacility Hub Private Limited",
  tagline: "Transforming Facility Management Into Smart Digital Solutions.",
  website: "www.techfacilityhub.com",
  websiteUrl: "https://www.techfacilityhub.com",
  email: "contact@techfacilityhub.com",
  phoneDisplay: "8142821645",
  phoneUrl: "tel:+918142821645",
  whatsapp: "https://wa.me/918142821645",
  linkedin: "#",
  address: "T-Hub, Hyderabad, Telangana",
  logo:
    "https://customer-assets-m6fa6gv7.emergentagent.net/job_33ba50c1-b04c-48e6-9771-4b8198a88421/artifacts/85a032e4a85fe518_logo%20%283%29_page-0001.jpg%20%281%29.jpeg",
};

export const FOUNDER = {
  name: "Godugu Venkatesh",
  role: "Founder & CEO",
  company: "Techfacility Hub Private Limited",
  // Served from frontend/public — referenced by absolute path, not imported.
  photo: "/founder.jpg",
  phoneDisplay: "+91 81428 21645",
  phoneUrl: "tel:+918142821645",
  email: "goduguvenkatesh@techfacilityhub.com",
  bio: [
    "With 13+ years of experience in Facility Management and Technical Operations, Godugu Venkatesh founded Techfacility Hub with a vision to transform traditional facility management into a smart, digital and AI-powered ecosystem.",
    "Driven by innovation and real-world industry experience, he is committed to eliminating manual processes, improving operational efficiency and building smarter facilities through technology.",
  ],
  visionLabel: "His Vision",
  vision: "Transforming Facility Management Through Smart Digital Innovation.",
  quote: "From Real-World Challenges to Smart Digital Solutions.",
};

const U = (id) =>
  `https://images.unsplash.com/photo-${id}?crop=entropy&cs=srgb&fm=jpg&q=80&w=1600&auto=format`;

export const IMAGES = {
  heroBuilding: U("1560179707-f14e90ef3623"),
  towerGeometric: U("1574848296471-28f79a036f79"),
  techLine: U("1748256086767-8974ee677f77"),
  techChecklist: U("1748255882537-cbe88b145305"),
  hospital: U("1586773860418-d37222d8fce3"),
  hospitalAlt: U("1626315869436-d6781ba69d6e"),
  hotel: U("1742844552193-2fd3425cd26d"),
  office: U("1501324682324-0d8d7c4b9706"),
  officeAlt: U("1623051786552-e46ef84e6c07"),
  factory: U("1589793463357-5fb813435467"),
  factoryAlt: U("1610891015188-5369212db097"),
  campus: U("1576495199011-eb94736d05d6"),
  mall: U("1533481405265-e9ce0c044abb"),
  technician: U("1621905251918-48416bd8575a"),
  technicianTeam: U("1581094488379-6a10d04c0f04"),
  technicianHelmet: U("1595856898575-9d187bd32fd6"),
  cleaning: U("1669101602108-fa5ba89507ee"),
  cctvRoom: U("1708807472445-d33589e6b090"),
  controlRoom: U("1685720543547-cc4873188c75"),
  hvac: U("1698479603408-1a66a6d9e80f"),
  laundry: U("1696546761269-a8f9d2b80512"),
  meter: U("1660330589827-da8ab7dd3c02"),
  warehouse: U("1740914994162-0b2a49280aeb"),
  warehouseWorker: U("1622127739239-1905bbaa21b8"),
  analytics: U("1551288049-bebda4e38f71"),
  financeLaptop: U("1460925895917-afdab827c52f"),
  monitorScreen: U("1526628953301-3e589a6a8b74"),
};

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Platform", to: "/platform" },
  { label: "Industries", to: "/industries" },
  { label: "Modules", to: "/modules" },
  { label: "Mobile App", to: "/mobile-app" },
];

// Modules hidden from the public site. Nothing is deleted — take a number out
// of this list and that module reappears everywhere it used to: the carousel,
// the Modules page, the footer list, and its own detail page. Counts shown on
// the site are derived from the filtered list below, so they stay correct.
const HIDDEN_MODULES = [13, 15, 16, 17, 19, 20];

const ALL_MODULES = [
  {
    num: 1,
    slug: "user-management",
    name: "User Management",
    status: "available",
    image: IMAGES.warehouseWorker,
    desc: "Create and manage every TF-HUB user with role-based access across your organization.",
    features: ["Role-based user roles", "Bulk user onboarding", "Granular permission control"],
    overview:
      "The User Management module is the control centre for everyone who works inside TF-HUB. Administrators can onboard employees, technicians, supervisors and vendors, assign them to departments and buildings, and define exactly what each person can see and do.",
    capabilities: [
      "Create users with defined roles and reporting lines",
      "Map users to departments, buildings and locations",
      "Role-based access control down to module level",
      "Activate, deactivate and offboard users securely",
      "Track user activity and login history",
    ],
    benefits: [
      "Every person has the right level of access",
      "Faster onboarding of staff across sites",
      "Full accountability through activity trails",
    ],
  },
  {
    num: 2,
    slug: "department-and-locations",
    name: "Department & Locations",
    status: "available",
    image: IMAGES.officeAlt,
    desc: "Structure your entire organization — buildings, floors, zones and departments — in one hierarchy.",
    features: ["Multi-building hierarchy", "Department mapping", "Zone & floor management"],
    overview:
      "Model your physical world inside TF-HUB. Add buildings, blocks, floors and zones, then organize departments and teams against them so every asset, ticket and checklist is tied to a real place.",
    capabilities: [
      "Multi-building, multi-floor location tree",
      "Department creation with assigned heads",
      "Zone and sub-location mapping for assets",
      "Location-wise filtering across all modules",
    ],
    benefits: [
      "True multi-building management from one screen",
      "Tickets and assets always tied to the right place",
      "Clean reporting by building or department",
    ],
  },
  {
    num: 3,
    slug: "asset-management",
    name: "Asset Management",
    status: "available",
    image: IMAGES.warehouse,
    desc: "A digital register of every asset — with QR codes, service history and warranty tracking.",
    features: ["QR-coded asset register", "Service & repair history", "Warranty & AMC tracking"],
    overview:
      "Register every asset — from chillers and generators to medical equipment and kitchen appliances — against a location, attach QR codes, and maintain a complete service and repair history for the life of the asset.",
    capabilities: [
      "Complete asset register with categories and criticality",
      "QR code generation for instant field identification",
      "Full service, breakdown and repair history",
      "Warranty, AMC and vendor linkage per asset",
      "Asset status: active, under repair, decommissioned",
    ],
    benefits: [
      "Better asset visibility across every building",
      "No more lost service records or paper logs",
      "Faster fault reporting with QR scanning",
    ],
  },
  {
    num: 4,
    slug: "laundry-management",
    name: "Laundry Management",
    status: "available",
    image: IMAGES.laundry,
    desc: "Track linen movement, wash cycles and laundry workload end to end.",
    features: ["Linen issue & receive logs", "Wash cycle tracking", "Department-wise linen counts"],
    overview:
      "Purpose-built for hospitals and hotels, the Laundry Management module digitizes the daily movement of linen — issuing clean linen, receiving soiled linen, and tracking wash cycles and losses.",
    capabilities: [
      "Linen issue and receive transactions by department",
      "Wash cycle and load tracking",
      "Damaged and discarded linen logging",
      "Department-wise linen balance reports",
    ],
    benefits: [
      "Clear accountability for linen movement",
      "Reduced linen losses and disputes",
      "Accurate daily laundry reporting",
    ],
  },
  {
    num: 5,
    slug: "housekeeping-management",
    name: "Housekeeping Management",
    status: "available",
    image: IMAGES.cleaning,
    desc: "Schedule, assign and verify housekeeping tasks across every area of your facility.",
    features: ["Area-wise task schedules", "Task assignment & verification", "Checklist-driven cleaning"],
    overview:
      "Replace paper cleaning registers with digital schedules. Define areas and frequencies, assign housekeeping staff, and verify completed work with supervisor checklists and photo proof.",
    capabilities: [
      "Area master with cleaning frequency configuration",
      "Shift-wise task assignment to housekeeping staff",
      "Supervisor verification with digital checklists",
      "Missed and pending task escalation",
    ],
    benefits: [
      "Consistent cleaning standards across shifts",
      "Digital proof of completed work",
      "Instant visibility of pending areas",
    ],
  },
  {
    num: 6,
    slug: "utilities-and-meter-reader-management",
    name: "Utilities & Meter Reader Management",
    status: "available",
    image: IMAGES.meter,
    desc: "Capture daily meter readings digitally and monitor utility consumption trends.",
    features: ["Digital meter readings", "Consumption dashboards", "Meter reader task assignment"],
    overview:
      "Log electricity, water, diesel, gas and other utility readings through the app instead of paper logbooks. Meter readers get assigned schedules, and supervisors get consumption trends at a glance.",
    capabilities: [
      "Meter master mapped to buildings and zones",
      "Scheduled digital meter reading rounds",
      "Photo capture of meter readings",
      "Consumption trends and anomaly highlighting",
    ],
    benefits: [
      "Reliable utility data without paperwork",
      "Early detection of abnormal consumption",
      "Clean records for energy reporting",
    ],
  },
  {
    num: 7,
    slug: "contractor-and-vendor-management",
    name: "Contractor & Vendor Management",
    status: "available",
    image: IMAGES.technician,
    desc: "Manage vendors, service contracts, work orders and vendor performance in one place.",
    features: ["Vendor & contract registry", "Vendor work order tracking", "Service-level monitoring"],
    overview:
      "Keep every vendor and contractor relationship organized — from AMC contracts and insurance documents to assigned work orders and completion status.",
    capabilities: [
      "Vendor master with contacts and specialisations",
      "Contract and AMC document tracking with expiry alerts",
      "Vendor-assigned work orders and approvals",
      "Vendor performance and responsiveness records",
    ],
    benefits: [
      "No missed contract renewals or expiring documents",
      "Clear vendor accountability for every job",
      "Data to evaluate vendor performance",
    ],
  },
  {
    num: 8,
    slug: "checklist-management",
    name: "Checklist Management",
    status: "available",
    image: IMAGES.technicianTeam,
    desc: "Digitize every recurring inspection and SOP into guided digital checklists.",
    features: ["Custom checklist builder", "Scheduled inspection rounds", "Digital sign-off & records"],
    overview:
      "Convert any SOP or inspection routine into a reusable digital checklist — generator rounds, fire safety walks, kitchen checks, AC inspections — and assign them to the right people on the right schedule.",
    capabilities: [
      "Checklist builder with item types and remarks",
      "Schedule checklists by shift, day or frequency",
      "Photo attachments and exception notes",
      "Complete digital audit trail of submissions",
    ],
    benefits: [
      "Inspections actually happen and are provable",
      "Standard SOPs across all buildings",
      "Instant documentation for audits",
    ],
  },
  {
    num: 9,
    slug: "assessment-and-compliance",
    name: "Assessment & Compliance",
    status: "available",
    image: IMAGES.technicianHelmet,
    desc: "Run facility assessments and keep compliance documentation audit-ready.",
    features: ["Facility assessment scoring", "Compliance document vault", "Non-conformance tracking"],
    overview:
      "Assess facilities against your standards, record scores and observations, and maintain a central vault of compliance documents with expiry tracking and corrective-action follow-up.",
    capabilities: [
      "Configurable assessment templates and scoring",
      "Compliance document registry with expiry alerts",
      "Non-conformance and corrective action tracking",
      "Assessment history and trend reports",
    ],
    benefits: [
      "Audit-ready compliance documentation",
      "Nothing expires unnoticed",
      "Clear closure of every non-conformance",
    ],
  },
  {
    num: 10,
    slug: "workflow-management",
    name: "Workflow Management",
    status: "available",
    image: IMAGES.analytics,
    desc: "Route requests, approvals and tasks through structured digital workflows.",
    features: ["Configurable approval flows", "Ticket routing & escalation", "Status tracking end to end"],
    overview:
      "Define how work moves through your organization — who raises, who approves, who executes, who verifies — and let TF-HUB route every request automatically with escalations when it stalls.",
    capabilities: [
      "Multi-level approval configuration",
      "Automatic ticket routing to departments",
      "Escalation on overdue tasks",
      "Full status timeline for every request",
    ],
    benefits: [
      "No task lost between departments",
      "Faster approvals with full visibility",
      "Managers see exactly where work stands",
    ],
  },
  {
    num: 11,
    slug: "financial-management",
    name: "Financial Management",
    status: "available",
    image: IMAGES.financeLaptop,
    desc: "Track facility budgets, expenses, invoices and POs with complete visibility.",
    features: ["Budget vs actual tracking", "Invoice & PO records", "Expense categorization"],
    overview:
      "Bring facility finances into the same system as operations — record budgets, log expenses and invoices against assets, vendors or departments, and monitor utilization in real time.",
    capabilities: [
      "Budget allocation by department or building",
      "Expense, invoice and purchase order logging",
      "Approval-linked spending workflows",
      "Budget utilization and variance reports",
    ],
    benefits: [
      "One view of facility spending",
      "Clean records for finance teams",
      "Better operational cost control",
    ],
  },
  {
    num: 12,
    slug: "security-management",
    name: "Security Management",
    status: "available",
    image: IMAGES.cctvRoom,
    desc: "Digitize security operations — post instructions, incident logs and shift records.",
    features: ["Security post & shift management", "Incident reporting", "Visitor & gate records"],
    overview:
      "Give your security operation the same digital discipline as maintenance — shift instructions, incident capture with photos, and gate movement records, all searchable and timestamped.",
    capabilities: [
      "Post instructions and SOPs by location",
      "Shift handover records",
      "Incident logging with photo evidence",
      "Visitor and material gate pass records",
    ],
    benefits: [
      "Documented, searchable security history",
      "Faster incident escalation and review",
      "Consistent post procedures across sites",
    ],
  },
  {
    num: 13,
    slug: "hr-payroll-and-attendance-management",
    name: "HR, Payroll & Attendance Management",
    status: "available",
    image: IMAGES.technicianTeam,
    desc: "Manage facility staff records, attendance and payroll preparation digitally.",
    features: ["Staff records & documents", "Shift-based attendance", "Payroll preparation support"],
    overview:
      "Keep the entire facility workforce — housekeeping, technicians, security, supervisors — in one HR system with shift rosters, digital attendance and payroll preparation workflows.",
    capabilities: [
      "Employee records with document storage",
      "Shift roster and duty planning",
      "Digital attendance and leave tracking",
      "Payroll preparation and payslip records",
    ],
    benefits: [
      "One workforce record across all sites",
      "Fewer attendance disputes",
      "Payroll inputs ready on time",
    ],
  },
  {
    num: 14,
    slug: "reports-and-analytics",
    name: "Reports & Analytics",
    status: "available",
    image: IMAGES.analytics,
    desc: "Operational dashboards and exportable reports across every TF-HUB module.",
    features: ["Live operational dashboards", "Module-wise report library", "Export & scheduled reports"],
    overview:
      "Every module feeds one analytics layer. See open tickets, asset downtime, housekeeping compliance, utility consumption and workforce metrics — then export exactly the report you need.",
    capabilities: [
      "Real-time operational dashboards",
      "Filterable reports across all modules",
      "Export to Excel / PDF",
      "Trend and performance comparisons",
    ],
    benefits: [
      "Real-time operational visibility for management",
      "Evidence-based improvement decisions",
      "No manual report compilation",
    ],
  },
  { num: 15, slug: null, name: "IoT Integration", status: "planned", desc: "Connect sensors and equipment telemetry into the platform for live monitoring.", features: [] },
  { num: 16, slug: null, name: "AI-Powered Capabilities", status: "planned", desc: "Intelligent insights, anomaly detection and smart recommendations on facility data.", features: [] },
  { num: 17, slug: null, name: "Inventory & Spare Parts", status: "planned", desc: "Stores, spare parts stock and consumption linked to work orders.", features: [] },
  {
    num: 18,
    slug: "visitor-management",
    name: "Visitor Management",
    status: "available",
    image: IMAGES.officeAlt,
    desc: "Digital visitor check-in, badges and host notifications.",
    features: ["Digital visitor check-in", "Visitor badges & passes", "Automatic host notifications"],
    overview:
      "Replace the paper visitor register at every gate and reception. Visitors are captured digitally, issued a badge, and the host is notified the moment their guest arrives — with a searchable record of who entered, when and why.",
    capabilities: [
      "Digital visitor check-in and check-out",
      "Visitor badges and gate passes",
      "Automatic host notification on arrival",
      "Searchable visitor history per site",
    ],
    benefits: [
      "No paper visitor registers at the gate",
      "Faster reception handling at peak hours",
      "Complete audit trail of site entry",
    ],
  },
  { num: 19, slug: null, name: "Energy Monitoring", status: "planned", desc: "Deeper energy analytics and optimization recommendations across buildings.", features: [] },
  { num: 20, slug: null, name: "Space & Desk Booking", status: "planned", desc: "Meeting rooms, desks and shared facility space reservations.", features: [] },
];

// Renumbered 1..N after filtering, so the badges on the cards stay in an
// unbroken ascending run instead of showing the gaps left by hidden modules.
// `num` above is the stable identity used by HIDDEN_MODULES; this is display only.
export const MODULES = ALL_MODULES
  .filter((m) => !HIDDEN_MODULES.includes(m.num))
  .map((m, i) => ({ ...m, num: i + 1 }));
export const MODULES_AVAILABLE_COUNT = MODULES.filter((m) => m.status === "available").length;
export const MODULES_PLANNED_COUNT = MODULES.filter((m) => m.status === "planned").length;

export const INDUSTRIES = [
  {
    slug: "healthcare-hospitals",
    name: "Healthcare & Hospitals",
    image: IMAGES.hospital,
    tagline: "Keep critical environments running, compliant and audit-ready.",
    intro:
      "Hospitals run on hundreds of critical assets, strict hygiene standards and relentless compliance requirements. TF-HUB digitizes biomedical equipment tracking, preventive maintenance, housekeeping verification and documentation so your teams stay inspection-ready every day.",
    challenges: [
      "Maintaining critical medical equipment uptime and service history",
      "Round-the-clock housekeeping across wards, OTs and ICUs",
      "NABH / JCI style documentation and audit preparation",
      "Coordinating maintenance without disturbing patient care",
      "Tracking engineering assets like chillers, generators and medical gas systems",
    ],
    solutions: [
      "QR-coded asset register with full service history for every equipment",
      "Preventive maintenance schedules with automatic task generation",
      "Digital housekeeping checklists with supervisor verification",
      "Compliance document vault with expiry alerts",
      "Laundry and linen management for wards and OTs",
    ],
    benefits: [
      "Better visibility of critical asset health",
      "Digital documentation ready for inspections",
      "Faster response to facility issues",
      "Consistent hygiene standards across wards",
    ],
    moduleNames: ["Asset Management", "Housekeeping Management", "Checklist Management", "Laundry Management", "Assessment & Compliance"],
  },
  {
    slug: "hotels-resorts",
    name: "Hotels & Resorts",
    image: IMAGES.hotel,
    tagline: "Guest-ready rooms, flawless back-of-house, every single day.",
    intro:
      "In hospitality, facility quality is the guest experience. TF-HUB coordinates housekeeping turnarounds, maintenance of guest-facing assets, kitchen and utility equipment upkeep, and vendor services — silently, in the background, so nothing reaches the guest.",
    challenges: [
      "Fast, verifiable room and public-area turnarounds",
      "Maintaining HVAC, kitchen and leisure equipment",
      "Managing contractors, AMC vendors and service partners",
      "Linen and laundry accountability across departments",
      "Maintaining standards across multiple properties",
    ],
    solutions: [
      "Area-wise housekeeping schedules with supervisor sign-off",
      "Asset and equipment maintenance with QR scanning",
      "Vendor and AMC contract management with expiry alerts",
      "Laundry management with department-wise linen balances",
      "Multi-property dashboards for group visibility",
    ],
    benefits: [
      "Consistent guest-area presentation",
      "Fewer guest-facing equipment failures",
      "Tight control over vendor services",
      "Multi-property oversight from one platform",
    ],
    moduleNames: ["Housekeeping Management", "Asset Management", "Contractor & Vendor Management", "Laundry Management", "Department & Locations"],
  },
  {
    slug: "corporate-offices",
    name: "Corporate Offices",
    image: IMAGES.office,
    tagline: "One command centre for every building your company operates.",
    intro:
      "Corporate campuses combine HVAC, power, security, housekeeping and employee services. TF-HUB gives facility heads a centralized dashboard for all buildings, with structured workflows for every request and complete financial visibility.",
    challenges: [
      "Managing multiple towers and campuses centrally",
      "High volume of employee facility requests",
      "Utility consumption visibility and control",
      "Coordinating housekeeping, security and technical teams",
      "Budget and expense tracking for facility operations",
    ],
    solutions: [
      "Centralized multi-building dashboard",
      "Structured request and approval workflows",
      "Digital utility meter readings and consumption trends",
      "Security and gate management digitization",
      "Financial module for budgets, invoices and POs",
    ],
    benefits: [
      "One view of every building's operations",
      "Faster resolution of employee requests",
      "Reliable utility consumption data",
      "Better operational cost control",
    ],
    moduleNames: ["Workflow Management", "Utilities & Meter Reader Management", "Financial Management", "Security Management", "Reports & Analytics"],
  },
  {
    slug: "manufacturing-industrial",
    name: "Manufacturing & Industrial Facilities",
    image: IMAGES.factory,
    tagline: "Protect uptime with disciplined maintenance and compliance.",
    intro:
      "On the plant floor, every hour of unplanned downtime matters. TF-HUB digitizes machine registers, preventive maintenance rounds, contractor work orders, checklists and safety compliance so engineering teams stay ahead of failures.",
    challenges: [
      "Unplanned breakdowns of critical machinery",
      "Paper-based maintenance and inspection rounds",
      "Contractor and vendor work order tracking",
      "Statutory and safety compliance documentation",
      "Tracking spares, utilities and consumables manually",
    ],
    solutions: [
      "Complete machine register with breakdown history",
      "Preventive maintenance schedules and checklists",
      "Contractor work order management",
      "Digital safety rounds and compliance records",
      "Utilities and meter reading digitization",
    ],
    benefits: [
      "Faster maintenance tracking and closure",
      "Digital documentation for statutory audits",
      "Clear vendor accountability",
      "Reduced manual paperwork on the floor",
    ],
    moduleNames: ["Asset Management", "Workflow Management", "Checklist Management", "Contractor & Vendor Management", "Assessment & Compliance"],
  },
  {
    slug: "educational-institutions",
    name: "Educational Institutions",
    image: IMAGES.campus,
    tagline: "Safe, well-maintained campuses across every building and block.",
    intro:
      "Schools, colleges and universities manage distributed campuses with limited facility teams. TF-HUB maps every block, classroom, lab and hostel, and digitizes maintenance, housekeeping and hostel services with complete accountability.",
    challenges: [
      "Large, distributed campus infrastructure",
      "Classroom, lab and hostel maintenance tracking",
      "Housekeeping across academic and residential areas",
      "Managing contractors for repairs and upgrades",
      "Budget tracking for facility operations",
    ],
    solutions: [
      "Campus-wide location and asset mapping",
      "Ticket-based maintenance request workflows",
      "Digital housekeeping and inspection checklists",
      "Vendor and contract management",
      "Facility expense and budget reports",
    ],
    benefits: [
      "Every campus issue tracked to closure",
      "Better living and learning environments",
      "Transparent facility spending",
    ],
    moduleNames: ["Department & Locations", "Asset Management", "Housekeeping Management", "Contractor & Vendor Management", "Financial Management"],
  },
  {
    slug: "shopping-malls",
    name: "Shopping Malls",
    image: IMAGES.mall,
    tagline: "High-footfall facilities demand always-on operations.",
    intro:
      "Malls run escalators, HVAC, refrigeration, firefighting systems and sanitation at high footfall every day. TF-HUB keeps every system's maintenance, rounds and compliance on schedule — with escalations when anything slips.",
    challenges: [
      "Critical systems: escalators, HVAC, fire safety, refrigeration",
      "Intensive daily cleaning across huge floor plates",
      "Statutory fire and safety compliance rounds",
      "Managing dozens of specialist vendors",
      "High utility consumption management",
    ],
    solutions: [
      "Critical asset preventive maintenance schedules",
      "Zone-wise digital housekeeping management",
      "Fire safety and statutory checklists with records",
      "Centralized vendor work order management",
      "Daily utility meter digitization",
    ],
    benefits: [
      "Fewer public-facing system failures",
      "Inspection-ready statutory documentation",
      "Organized vendor coordination",
    ],
    moduleNames: ["Asset Management", "Housekeeping Management", "Checklist Management", "Assessment & Compliance", "Utilities & Meter Reader Management"],
  },
  {
    slug: "facility-management-companies",
    name: "Facility Management Companies",
    image: IMAGES.controlRoom,
    tagline: "Run all your client sites on one platform, with proof of service.",
    intro:
      "FM companies juggle many client contracts, sites and SLAs. TF-HUB gives you multi-site management, workforce deployment, task-level service records and report-ready evidence of every activity — the operational backbone for every client account.",
    challenges: [
      "Managing operations across many client sites",
      "Deploying and tracking distributed workforces",
      "Proving service delivery to clients",
      "Standardizing processes across accounts",
      "Tracking costs and profitability per site",
    ],
    solutions: [
      "Multi-location architecture across all client sites",
      "Digital checklists and task verification as service proof",
      "Workforce, attendance and payroll management",
      "Standard module set applied across every account",
      "Site-wise operational and financial reports",
    ],
    benefits: [
      "Consistent service quality across clients",
      "Documented proof of every task",
      "Site-level cost and performance visibility",
    ],
    moduleNames: ["User Management", "Department & Locations", "Checklist Management", "Reports & Analytics"],
  },
];

export const HOW_IT_WORKS = [
  { step: "01", title: "Register Your Organization", desc: "Create your TF-HUB workspace with your company profile, branding and administrator roles." },
  { step: "02", title: "Add Buildings, Locations & Departments", desc: "Structure every building, floor, zone and department so operations map to your real organization." },
  { step: "03", title: "Add Assets & Employees", desc: "Register equipment with QR codes and onboard your workforce with role-based access." },
  { step: "04", title: "Assign Facility Operations", desc: "Set maintenance schedules, housekeeping rounds, checklists and vendor responsibilities." },
  { step: "05", title: "Monitor Through the Dashboard", desc: "Track tasks, tickets, assets and utilities live from one centralized dashboard." },
  { step: "06", title: "Generate Reports & Improve", desc: "Review performance trends, export reports and continuously improve operations." },
];

export const BENEFITS = [
  { title: "Centralized Facility Operations", desc: "Every department, building and workflow managed from one platform." },
  { title: "Better Asset Visibility", desc: "A complete, QR-coded register with service history for every asset." },
  { title: "Faster Maintenance Tracking", desc: "Digital tickets with routing, escalation and status timelines." },
  { title: "Improved Team Coordination", desc: "Managers, technicians and housekeeping working on one system." },
  { title: "Digital Documentation", desc: "Every task, reading and inspection recorded and searchable." },
  { title: "Better Compliance Monitoring", desc: "Compliance registers, expiry alerts and audit-ready records." },
  { title: "Real-Time Operational Visibility", desc: "Live dashboards across maintenance, housekeeping and utilities." },
  { title: "Reduced Manual Paperwork", desc: "Paper registers, logbooks and spreadsheets replaced by digital flows." },
  { title: "Multi-Building Management", desc: "One platform, unlimited buildings, zones and departments." },
  { title: "Better Operational Control", desc: "Clear ownership, verification and escalation on every activity." },
];

export const TECH_ITEMS = [
  { name: "Cloud-Based Platform", desc: "Secure cloud hosting with access from anywhere.", status: "available" },
  { name: "Progressive Web App (PWA)", desc: "Installs to the home screen on any Android or iOS phone — no app store download, no update prompts.", status: "available" },
  { name: "API Integration", desc: "REST APIs to connect with your existing business systems.", status: "available" },
  { name: "QR Code Technology", desc: "QR-coded assets and locations for instant field identification.", status: "available" },
  { name: "Role-Based Access Control", desc: "Module and feature-level permissions per role.", status: "available" },
  { name: "Multi-Location Architecture", desc: "Built for organizations spanning many buildings and cities.", status: "available" },
  { name: "Secure Data Management", desc: "Encrypted storage and controlled data access.", status: "available" },
  { name: "IoT Integration", desc: "Sensor and equipment telemetry connectivity.", status: "planned" },
  { name: "AI-Powered Capabilities", desc: "Intelligent insights and recommendations on facility data.", status: "planned" },
];

// Features of the single TF-HUB field app, shared by every role that uses it.
export const FIELD_APP_FEATURES = [
  { name: "Secure Staff Login", desc: "One login per staff member; the app opens on the work assigned to their role." },
  { name: "Assigned Tickets", desc: "See every job assigned to you in one list." },
  { name: "Work Order Management", desc: "Accept, progress and close work orders digitally." },
  { name: "Preventive Maintenance Schedules", desc: "Scheduled rounds and PM tasks on your device." },
  { name: "QR Code Asset Scanning", desc: "Scan an asset's QR code to open its record instantly." },
  { name: "Asset Information", desc: "Full asset details, history and documents on site." },
  { name: "Before & After Work Photos", desc: "Capture photo proof at every job." },
  { name: "Task Status Updates", desc: "Update status live from the field." },
  { name: "Spare Parts Usage", desc: "Record parts consumed against each job." },
  { name: "Digital Checklists", desc: "Complete inspection checklists on mobile." },
  { name: "Job Completion", desc: "One-tap completion with summary and sign-off." },
  { name: "Work History", desc: "Your complete past work record, always available." },
  { name: "Push Notifications", desc: "Instant alerts for new assignments and updates." },
];

export const APP_WORKFLOW = [
  "Manager Creates Ticket",
  "Assigned Staff Is Notified",
  "Work Starts On Site",
  "Status Updated Live",
  "Photo Proof Uploaded",
  "Work Completed",
  "Manager Approves",
];

// TF-HUB ships as a Progressive Web App, not a native store download. These are
// the app-like capabilities that gives field staff on their phone.
export const PWA_FEATURES = [
  { name: "Installs to the home screen", desc: "Add to Home Screen from the browser — own icon, full screen, no browser bars.", icon: "download" },
  { name: "Works with poor signal", desc: "Keeps working in basements, plant rooms and lifts, then syncs when the connection returns.", icon: "wifi-off" },
  { name: "Push notifications", desc: "New tickets and escalations reach the assigned staff member's phone the moment they are raised.", icon: "bell" },
  { name: "Camera & QR scanning", desc: "Scan asset QR codes and capture photo proof directly from the device camera.", icon: "scan" },
  { name: "Always the latest version", desc: "Updates arrive automatically — nobody has to approve a store update or reinstall.", icon: "refresh" },
  { name: "No app store approval", desc: "Roll out to a whole site by sharing a link. Nothing to publish, nothing to download.", icon: "link" },
];

// TF-HUB is ONE app, not a separate app per team. Every field staff member
// installs the same app and signs in; their role decides what they see and the
// work that reaches them. Managers work from the web dashboard, not a phone.
export const APP_ROLES = [
  {
    key: "technician",
    name: "Maintenance & Technical",
    icon: "wrench",
    desc: "Breakdown and preventive jobs, asset scanning, spare parts and photo proof of every repair.",
    points: ["Assigned work orders", "QR asset scanning", "PM rounds and checklists", "Before and after photos"],
  },
  {
    key: "housekeeping",
    name: "Housekeeping",
    icon: "sparkles",
    desc: "Area-wise cleaning schedules completed on the floor and verified by the supervisor.",
    points: ["Daily area schedules", "Photo proof of cleaning", "Checklist completion", "Supervisor verification"],
  },
  {
    key: "laundry",
    name: "Laundry",
    icon: "shirt",
    desc: "Linen requests, collection and delivery tracked against every department and room.",
    points: ["Linen requests", "Collection and delivery", "Soiled and fresh stock counts", "Department-wise records"],
  },
  {
    key: "security",
    name: "Security",
    icon: "shield-check",
    desc: "Shift instructions, incident capture and gate records digitized for every post.",
    points: ["Shift instructions", "Incident reporting", "Gate pass records", "Shift handover logs"],
  },
];

export const PLATFORM_CAPABILITIES = [
  { name: "Centralized Dashboard", desc: "One live view of operations across every building and department.", icon: "layout-dashboard" },
  { name: "Asset Monitoring", desc: "QR-coded asset register with service history, warranty and status.", icon: "boxes" },
  { name: "Department Management", desc: "Structure departments, teams and responsibilities across locations.", icon: "network" },
  { name: "Maintenance Operations", desc: "Breakdown and preventive maintenance workflows end to end.", icon: "wrench" },
  { name: "Housekeeping Operations", desc: "Schedules, assignments, verification and area standards.", icon: "sparkles" },
  { name: "Utility Monitoring", desc: "Digital meter readings with consumption trends and alerts.", icon: "gauge" },
  { name: "Vendor Management", desc: "Contracts, work orders and vendor performance in one registry.", icon: "handshake" },
  { name: "Digital Checklists", desc: "Any SOP or inspection routine as a scheduled digital checklist.", icon: "clipboard-check" },
  { name: "Compliance Management", desc: "Document vault, expiry alerts and non-conformance tracking.", icon: "shield-check" },
  { name: "Financial Monitoring", desc: "Budgets, expenses, invoices and POs for facility spending.", icon: "wallet" },
  { name: "Reports & Analytics", desc: "Operational dashboards and exportable reports across all modules.", icon: "bar-chart-3" },
];
