// Realistic demo/fallback data for the customer dashboard.
// Used whenever Supabase is not configured or a table has no rows yet,
// so the customer portal never renders blank/empty during demos.

export type DemoSubscription = {
  id: string;
  planName: string;
  service: string;
  status: string;
  billingCycle: "monthly" | "annual";
  monthlyPrice: number;
  startedAt: string;
  renewsAt: string;
  features: string[];
};

export const demoSubscriptions: DemoSubscription[] = [
  {
    id: "sub_1001",
    planName: "Professional Website",
    service: "Website Development",
    status: "active",
    billingCycle: "monthly",
    monthlyPrice: 4999,
    startedAt: "2026-02-01",
    renewsAt: "2026-09-01",
    features: [
      "Up to ten pages",
      "CMS",
      "Blog",
      "Analytics setup",
      "Priority support",
    ],
  },
  {
    id: "sub_1002",
    planName: "SEO",
    service: "SEO",
    status: "active",
    billingCycle: "monthly",
    monthlyPrice: 4499,
    startedAt: "2026-03-15",
    renewsAt: "2026-09-15",
    features: [
      "Website audit",
      "Keyword research",
      "On-page SEO",
      "Monthly reporting",
    ],
  },
  {
    id: "sub_1003",
    planName: "Social Media Management",
    service: "Social Media Management",
    status: "trial",
    billingCycle: "monthly",
    monthlyPrice: 4999,
    startedAt: "2026-07-20",
    renewsAt: "2026-08-20",
    features: ["Content calendar", "Graphic posts", "Scheduling"],
  },
  {
    id: "sub_1004",
    planName: "Landing Page",
    service: "Landing Page",
    status: "cancelled",
    billingCycle: "monthly",
    monthlyPrice: 1999,
    startedAt: "2025-11-01",
    renewsAt: "2026-05-01",
    features: ["One landing page", "Hosting and SSL", "Monthly updates"],
  },
];

export type DemoMilestone = {
  id: string;
  title: string;
  status: string;
  dueDate: string;
};

export type DemoProjectFile = {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedBy: string;
  uploadedAt: string;
};

export type DemoProjectMessage = {
  id: string;
  from: string;
  body: string;
  sentAt: string;
  isTeam: boolean;
};

export type DemoApproval = {
  id: string;
  title: string;
  description: string;
  status: string;
  requestedAt: string;
  dueDate: string;
  projectId: string;
  projectTitle: string;
};

export type DemoProject = {
  id: string;
  title: string;
  service: string;
  description: string;
  status: string;
  priority: string;
  progress: number;
  startDate: string;
  targetDate: string;
  projectManager: string;
  milestones: DemoMilestone[];
  tasks: DemoTask[];
  files: DemoProjectFile[];
  messages: DemoProjectMessage[];
  approvals: DemoApproval[];
};

export type DemoTask = {
  id: string;
  title: string;
  status: string;
  priority: string;
  dueDate: string;
  assignee: string;
  projectId?: string;
  projectTitle?: string;
};

export const demoProjects: DemoProject[] = [
  {
    id: "proj_2001",
    title: "Corporate Website Redesign",
    service: "Website Development",
    description:
      "Full redesign of the corporate website including new information architecture, updated brand visuals, and a lightweight CMS for the marketing team.",
    status: "in_progress",
    priority: "high",
    progress: 68,
    startDate: "2026-06-01",
    targetDate: "2026-08-25",
    projectManager: "Andrea Cruz",
    milestones: [
      { id: "m1", title: "Discovery & wireframes", status: "completed", dueDate: "2026-06-10" },
      { id: "m2", title: "Visual design", status: "completed", dueDate: "2026-06-24" },
      { id: "m3", title: "Development build", status: "in_progress", dueDate: "2026-08-05" },
      { id: "m4", title: "QA & launch", status: "pending", dueDate: "2026-08-25" },
    ],
    tasks: [
      { id: "t1", title: "Build homepage sections", status: "completed", priority: "high", dueDate: "2026-07-10", assignee: "Miguel Santos" },
      { id: "t2", title: "Implement service pages", status: "in_progress", priority: "high", dueDate: "2026-08-01", assignee: "Miguel Santos" },
      { id: "t3", title: "Set up contact form + email routing", status: "in_progress", priority: "medium", dueDate: "2026-08-03", assignee: "Jana Reyes" },
      { id: "t4", title: "Cross-browser QA pass", status: "pending", priority: "medium", dueDate: "2026-08-18", assignee: "Jana Reyes" },
    ],
    files: [
      { id: "f1", name: "brand-guidelines-v2.pdf", type: "pdf", size: "3.2 MB", uploadedBy: "Andrea Cruz", uploadedAt: "2026-06-05" },
      { id: "f2", name: "homepage-hifi-mockup.fig", type: "figma", size: "18.4 MB", uploadedBy: "Miguel Santos", uploadedAt: "2026-06-22" },
      { id: "f3", name: "sitemap-v3.pdf", type: "pdf", size: "620 KB", uploadedBy: "Andrea Cruz", uploadedAt: "2026-06-11" },
    ],
    messages: [
      { id: "msg1", from: "Andrea Cruz", body: "Homepage development is on track — we'll share a staging link by Friday.", sentAt: "2026-08-01T09:12:00", isTeam: true },
      { id: "msg2", from: "You", body: "Great, looking forward to it. Can we also review the mobile nav once it's up?", sentAt: "2026-08-01T10:03:00", isTeam: false },
      { id: "msg3", from: "Andrea Cruz", body: "Absolutely, we'll include it in the staging review.", sentAt: "2026-08-01T10:20:00", isTeam: true },
    ],
    approvals: [
      { id: "ap1", title: "Homepage visual design", description: "Final homepage design ready for sign-off before development.", status: "approved", requestedAt: "2026-06-20", dueDate: "2026-06-27", projectId: "proj_2001", projectTitle: "Corporate Website Redesign" },
      { id: "ap2", title: "Staging build review", description: "Please review the staging build for the new homepage and service pages.", status: "pending", requestedAt: "2026-08-01", dueDate: "2026-08-08", projectId: "proj_2001", projectTitle: "Corporate Website Redesign" },
    ],
  },
  {
    id: "proj_2002",
    title: "Ecommerce Storefront Launch",
    service: "Ecommerce",
    description:
      "New ecommerce storefront with product catalog, cart, and checkout-readiness for the retail expansion.",
    status: "review",
    priority: "high",
    progress: 85,
    startDate: "2026-04-10",
    targetDate: "2026-08-10",
    projectManager: "Andrea Cruz",
    milestones: [
      { id: "m1", title: "Catalog structure", status: "completed", dueDate: "2026-04-25" },
      { id: "m2", title: "Storefront build", status: "completed", dueDate: "2026-06-30" },
      { id: "m3", title: "Payment integration prep", status: "in_progress", dueDate: "2026-08-01" },
      { id: "m4", title: "Launch", status: "pending", dueDate: "2026-08-10" },
    ],
    tasks: [
      { id: "t1", title: "Import product catalog", status: "completed", priority: "high", dueDate: "2026-05-15", assignee: "Jana Reyes" },
      { id: "t2", title: "Configure shipping rules", status: "completed", priority: "medium", dueDate: "2026-06-20", assignee: "Jana Reyes" },
      { id: "t3", title: "Checkout QA", status: "in_progress", priority: "high", dueDate: "2026-08-05", assignee: "Miguel Santos" },
    ],
    files: [
      { id: "f1", name: "product-catalog-import.xlsx", type: "excel", size: "1.1 MB", uploadedBy: "Jana Reyes", uploadedAt: "2026-05-10" },
      { id: "f2", name: "storefront-review-recording.mp4", type: "video", size: "84 MB", uploadedBy: "Andrea Cruz", uploadedAt: "2026-07-28" },
    ],
    messages: [
      { id: "msg1", from: "Andrea Cruz", body: "Storefront is in final review — pending your sign-off to move to launch prep.", sentAt: "2026-07-30T14:00:00", isTeam: true },
    ],
    approvals: [
      { id: "ap1", title: "Storefront final review", description: "Review the full storefront experience before launch.", status: "pending", requestedAt: "2026-07-29", dueDate: "2026-08-05", projectId: "proj_2002", projectTitle: "Ecommerce Storefront Launch" },
    ],
  },
  {
    id: "proj_2003",
    title: "Q3 SEO Improvement Sprint",
    service: "SEO",
    description:
      "Technical SEO fixes and on-page optimization sprint targeting priority service pages.",
    status: "in_progress",
    priority: "medium",
    progress: 40,
    startDate: "2026-07-01",
    targetDate: "2026-09-30",
    projectManager: "Ramon Dela Cruz",
    milestones: [
      { id: "m1", title: "Technical audit", status: "completed", dueDate: "2026-07-10" },
      { id: "m2", title: "On-page fixes", status: "in_progress", dueDate: "2026-08-20" },
      { id: "m3", title: "Content briefs delivered", status: "pending", dueDate: "2026-09-15" },
    ],
    tasks: [
      { id: "t1", title: "Fix crawl errors", status: "completed", priority: "medium", dueDate: "2026-07-18", assignee: "Ramon Dela Cruz" },
      { id: "t2", title: "Optimize meta descriptions", status: "in_progress", priority: "low", dueDate: "2026-08-15", assignee: "Ramon Dela Cruz" },
    ],
    files: [
      { id: "f1", name: "seo-audit-report-july.pdf", type: "pdf", size: "2.4 MB", uploadedBy: "Ramon Dela Cruz", uploadedAt: "2026-07-11" },
    ],
    messages: [],
    approvals: [],
  },
  {
    id: "proj_2004",
    title: "Brand Refresh & Guidelines",
    service: "Branding",
    description: "Lightweight brand refresh covering logo refinement and a usage guide for the team.",
    status: "completed",
    priority: "low",
    progress: 100,
    startDate: "2026-03-01",
    targetDate: "2026-04-15",
    projectManager: "Andrea Cruz",
    milestones: [
      { id: "m1", title: "Discovery workshop", status: "completed", dueDate: "2026-03-05" },
      { id: "m2", title: "Logo refinement", status: "completed", dueDate: "2026-03-22" },
      { id: "m3", title: "Brand guide delivery", status: "completed", dueDate: "2026-04-15" },
    ],
    tasks: [],
    files: [
      { id: "f1", name: "apex-brand-guide-final.pdf", type: "pdf", size: "5.6 MB", uploadedBy: "Andrea Cruz", uploadedAt: "2026-04-15" },
    ],
    messages: [],
    approvals: [],
  },
];

export const demoTasks: DemoTask[] = demoProjects.flatMap((project) =>
  project.tasks.map((task) => ({
    ...task,
    projectId: project.id,
    projectTitle: project.title,
  }))
);

export const demoDeadlines = [
  { id: "d1", title: "Staging build review", projectTitle: "Corporate Website Redesign", dueDate: "2026-08-08" },
  { id: "d2", title: "Storefront final review", projectTitle: "Ecommerce Storefront Launch", dueDate: "2026-08-05" },
  { id: "d3", title: "On-page fixes complete", projectTitle: "Q3 SEO Improvement Sprint", dueDate: "2026-08-20" },
];

export type DemoMessageThread = {
  id: string;
  subject: string;
  projectTitle: string | null;
  participants: string[];
  unread: boolean;
  lastMessageAt: string;
  messages: DemoProjectMessage[];
};

export const demoMessageThreads: DemoMessageThread[] = [
  {
    id: "th1",
    subject: "Corporate Website Redesign — staging review",
    projectTitle: "Corporate Website Redesign",
    participants: ["Andrea Cruz", "You"],
    unread: true,
    lastMessageAt: "2026-08-01T10:20:00",
    messages: demoProjects[0].messages,
  },
  {
    id: "th2",
    subject: "Ecommerce Storefront Launch — sign-off needed",
    projectTitle: "Ecommerce Storefront Launch",
    participants: ["Andrea Cruz", "You"],
    unread: true,
    lastMessageAt: "2026-07-30T14:00:00",
    messages: demoProjects[1].messages,
  },
  {
    id: "th3",
    subject: "Your August invoice is ready",
    projectTitle: null,
    participants: ["Billing Team", "You"],
    unread: false,
    lastMessageAt: "2026-08-01T08:00:00",
    messages: [
      { id: "m1", from: "Billing Team", body: "Your invoice for August is now available in your dashboard.", sentAt: "2026-08-01T08:00:00", isTeam: true },
    ],
  },
];

export type DemoFile = {
  id: string;
  name: string;
  type: string;
  size: string;
  projectTitle: string;
  uploadedBy: string;
  uploadedAt: string;
};

export const demoFiles: DemoFile[] = demoProjects.flatMap((project) =>
  project.files.map((file) => ({ ...file, projectTitle: project.title }))
);

export const demoApprovals: DemoApproval[] = demoProjects.flatMap((p) => p.approvals);

export type DemoRevision = {
  id: string;
  title: string;
  description: string;
  status: string;
  projectTitle: string;
  requestedAt: string;
};

export const demoRevisions: DemoRevision[] = [
  {
    id: "rev1",
    title: "Adjust homepage hero copy",
    description: "Requesting shorter, more direct hero copy on the homepage above the fold.",
    status: "in_progress",
    projectTitle: "Corporate Website Redesign",
    requestedAt: "2026-07-28",
  },
  {
    id: "rev2",
    title: "Update product image sizing",
    description: "Product images on category pages should be cropped to a consistent aspect ratio.",
    status: "completed",
    projectTitle: "Ecommerce Storefront Launch",
    requestedAt: "2026-07-10",
  },
  {
    id: "rev3",
    title: "Add alt text to blog images",
    description: "Please add descriptive alt text to blog post images for accessibility and SEO.",
    status: "pending",
    projectTitle: "Q3 SEO Improvement Sprint",
    requestedAt: "2026-08-02",
  },
];

export type DemoInvoice = {
  id: string;
  invoiceNumber: string;
  subscriptionPlan: string;
  amount: number;
  status: string;
  issuedAt: string;
  dueDate: string;
  paidAt: string | null;
};

export const demoInvoices: DemoInvoice[] = [
  { id: "inv1", invoiceNumber: "INV-2026-0801", subscriptionPlan: "Professional Website", amount: 4999, status: "paid", issuedAt: "2026-08-01", dueDate: "2026-08-08", paidAt: "2026-08-02" },
  { id: "inv2", invoiceNumber: "INV-2026-0715", subscriptionPlan: "SEO", amount: 4499, status: "paid", issuedAt: "2026-07-15", dueDate: "2026-07-22", paidAt: "2026-07-16" },
  { id: "inv3", invoiceNumber: "INV-2026-0901", subscriptionPlan: "Professional Website", amount: 4999, status: "pending", issuedAt: "2026-09-01", dueDate: "2026-09-08", paidAt: null },
  { id: "inv4", invoiceNumber: "INV-2026-0620", subscriptionPlan: "Social Media Management", amount: 4999, status: "overdue", issuedAt: "2026-06-20", dueDate: "2026-06-27", paidAt: null },
];

export type DemoPayment = {
  id: string;
  invoiceNumber: string;
  amount: number;
  method: string;
  status: string;
  paidAt: string;
};

export const demoPayments: DemoPayment[] = [
  { id: "pay1", invoiceNumber: "INV-2026-0801", amount: 4999, method: "Visa •••• 4242", status: "succeeded", paidAt: "2026-08-02" },
  { id: "pay2", invoiceNumber: "INV-2026-0715", amount: 4499, method: "GCash", status: "succeeded", paidAt: "2026-07-16" },
  { id: "pay3", invoiceNumber: "INV-2026-0530", amount: 4999, method: "Visa •••• 4242", status: "succeeded", paidAt: "2026-05-31" },
];

export type DemoTicket = {
  id: string;
  ticketNumber: string;
  subject: string;
  category: string;
  priority: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  description: string;
  messages: { from: string; body: string; at: string; isTeam: boolean }[];
};

export const demoTickets: DemoTicket[] = [
  {
    id: "tick1",
    ticketNumber: "TCK-1042",
    subject: "Unable to update product price on storefront",
    category: "technical",
    priority: "high",
    status: "open",
    createdAt: "2026-08-01",
    updatedAt: "2026-08-02",
    description: "When I try to edit a product price, the change doesn't save.",
    messages: [
      { from: "You", body: "When I try to edit a product price, the change doesn't save.", at: "2026-08-01T09:00:00", isTeam: false },
      { from: "Support", body: "Thanks for the report — we're looking into it now.", at: "2026-08-02T11:00:00", isTeam: true },
    ],
  },
  {
    id: "tick2",
    ticketNumber: "TCK-1035",
    subject: "Question about invoice billing cycle",
    category: "billing",
    priority: "low",
    status: "resolved",
    createdAt: "2026-07-20",
    updatedAt: "2026-07-21",
    description: "Can you confirm when my next billing date is for the SEO plan?",
    messages: [
      { from: "You", body: "Can you confirm when my next billing date is for the SEO plan?", at: "2026-07-20T10:00:00", isTeam: false },
      { from: "Support", body: "Your SEO plan renews on the 15th of each month.", at: "2026-07-21T09:30:00", isTeam: true },
    ],
  },
  {
    id: "tick3",
    ticketNumber: "TCK-1028",
    subject: "Add a new team member to my account",
    category: "general",
    priority: "medium",
    status: "closed",
    createdAt: "2026-07-05",
    updatedAt: "2026-07-08",
    description: "I'd like to add my marketing manager as a viewer on my account.",
    messages: [
      { from: "You", body: "I'd like to add my marketing manager as a viewer on my account.", at: "2026-07-05T15:00:00", isTeam: false },
      { from: "Support", body: "Done! They should receive an invite email shortly.", at: "2026-07-08T09:00:00", isTeam: true },
    ],
  },
];

export type DemoNotification = {
  id: string;
  title: string;
  body: string;
  link: string;
  isRead: boolean;
  createdAt: string;
};

export const demoNotifications: DemoNotification[] = [
  { id: "n1", title: "Approval requested", body: "Andrea Cruz requested your approval on the staging build.", link: "/dashboard/approvals", isRead: false, createdAt: "2026-08-01T10:05:00" },
  { id: "n2", title: "Invoice issued", body: "Invoice INV-2026-0901 has been issued for Professional Website.", link: "/dashboard/invoices", isRead: false, createdAt: "2026-09-01T08:00:00" },
  { id: "n3", title: "Ticket updated", body: "Support replied to TCK-1042: Unable to update product price.", link: "/dashboard/support/tick1", isRead: true, createdAt: "2026-08-02T11:00:00" },
  { id: "n4", title: "Project milestone completed", body: "\"Visual design\" milestone completed for Corporate Website Redesign.", link: "/dashboard/projects/proj_2001", isRead: true, createdAt: "2026-06-24T16:00:00" },
];

export const demoReportsSummary = {
  totalSpend: 58940,
  activeServices: 3,
  completedProjects: 1,
  avgResponseTimeHours: 6,
};

export const demoMonthlySpend = [
  { month: "Mar", amount: 8998 },
  { month: "Apr", amount: 8998 },
  { month: "May", amount: 9997 },
  { month: "Jun", amount: 9997 },
  { month: "Jul", amount: 8998 },
  { month: "Aug", amount: 8998 },
];

export type DemoServiceRequest = {
  id: string;
  requestNumber: string;
  title: string;
  description: string;
  requestType: "new_service" | "task" | "change" | "support_related" | "other";
  serviceName: string;
  priority: string;
  status: string;
  createdAt: string;
  paymentStatus?: string;
  amountCentavos?: number | null;
};

export const demoServiceRequests: DemoServiceRequest[] = [
  {
    id: "req_4001",
    requestNumber: "REQ-2026-000014",
    title: "Update homepage hero banner",
    description:
      "Please replace the homepage hero image and headline with the new campaign assets we shared in messages.",
    requestType: "task",
    serviceName: "Website Development",
    priority: "medium",
    status: "in_progress",
    createdAt: "2026-07-28T09:30:00",
    paymentStatus: "not_required",
    amountCentavos: null,
  },
  {
    id: "req_4002",
    requestNumber: "REQ-2026-000021",
    title: "Add Google Business profile posts",
    description:
      "We need two monthly Google Business posts highlighting our promo and new store hours.",
    requestType: "task",
    serviceName: "SEO",
    priority: "low",
    status: "in_review",
    createdAt: "2026-08-01T14:10:00",
    paymentStatus: "paid",
    amountCentavos: 99900,
  },
  {
    id: "req_4003",
    requestNumber: "REQ-2026-000028",
    title: "Interested in ecommerce add-on",
    description:
      "We want to explore adding an online store to our current website subscription. Looking for next steps and pricing.",
    requestType: "new_service",
    serviceName: "Ecommerce",
    priority: "high",
    status: "submitted",
    createdAt: "2026-08-03T11:00:00",
    paymentStatus: "unpaid",
    amountCentavos: 799900,
  },
];

export type DemoContract = {
  id: string;
  title: string;
  planName: string;
  status: string;
  signedAt: string;
  renewsAt: string;
  documentLabel: string;
};

export const demoContracts: DemoContract[] = [
  {
    id: "ctr_5001",
    title: "Professional Website Subscription Agreement",
    planName: "Professional Website",
    status: "active",
    signedAt: "2026-02-01",
    renewsAt: "2026-09-01",
    documentLabel: "Subscription contract",
  },
  {
    id: "ctr_5002",
    title: "SEO Monthly Retainer Agreement",
    planName: "SEO",
    status: "active",
    signedAt: "2026-03-15",
    renewsAt: "2026-09-15",
    documentLabel: "Service agreement",
  },
];

export function getDemoProjectById(id: string) {
  return demoProjects.find((project) => project.id === id);
}

export function getDemoServiceRequestById(id: string) {
  return demoServiceRequests.find((request) => request.id === id);
}

export function getDemoSubscriptionById(id: string) {
  return demoSubscriptions.find((subscription) => subscription.id === id);
}

export function getDemoTicketById(id: string) {
  return demoTickets.find((ticket) => ticket.id === id);
}

export const demoOverviewStats = {
  activeSubscriptions: demoSubscriptions.filter((s) => s.status === "active").length,
  activeProjects: demoProjects.filter((p) => p.status !== "completed").length,
  openTickets: demoTickets.filter((t) => t.status === "open").length,
  pendingApprovals: demoApprovals.filter((a) => a.status === "pending").length,
};
