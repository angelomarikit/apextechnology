// Realistic demo/fallback data for the admin dashboard.
// Used whenever Supabase is not configured or a table has no rows yet.

export const demoAdminMetrics = {
  mrr: 486400,
  arr: 5836800,
  mrrGrowth: 8.4,
  activeCustomers: 132,
  activeSubscriptions: 168,
  churnRate: 2.1,
  newLeadsThisMonth: 41,
  leadConversionRate: 24,
  avgProjectCompletionDays: 18,
  openTickets: 9,
};

export const demoRevenueTrend = [
  { month: "Mar", mrr: 372000 },
  { month: "Apr", mrr: 398500 },
  { month: "May", mrr: 421900 },
  { month: "Jun", mrr: 447300 },
  { month: "Jul", mrr: 463800 },
  { month: "Aug", mrr: 486400 },
];

export const demoLeadsTrend = [
  { month: "Mar", leads: 28, conversions: 6 },
  { month: "Apr", leads: 33, conversions: 8 },
  { month: "May", leads: 30, conversions: 7 },
  { month: "Jun", leads: 37, conversions: 9 },
  { month: "Jul", leads: 39, conversions: 10 },
  { month: "Aug", leads: 41, conversions: 10 },
];

export type DemoActivity = {
  id: string;
  actor: string;
  action: string;
  target: string;
  at: string;
};

export const demoActivityFeed: DemoActivity[] = [
  { id: "a1", actor: "Andrea Cruz", action: "requested approval on", target: "Corporate Website Redesign", at: "2026-08-01T10:05:00" },
  { id: "a2", actor: "System", action: "issued invoice INV-2026-0901 for", target: "Manila Home Furnishings", at: "2026-09-01T08:00:00" },
  { id: "a3", actor: "Jana Reyes", action: "completed task on", target: "Ecommerce Storefront Launch", at: "2026-07-30T15:40:00" },
  { id: "a4", actor: "New lead", action: "submitted an inquiry for", target: "SEO", at: "2026-08-03T09:10:00" },
  { id: "a5", actor: "Ramon Dela Cruz", action: "updated milestone on", target: "Q3 SEO Improvement Sprint", at: "2026-08-02T13:00:00" },
];

export type DemoLead = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  serviceInterest: string;
  budgetRange: string;
  status: string;
  createdAt: string;
};

export const demoLeads: DemoLead[] = [
  { id: "lead1", fullName: "Carlo Mendoza", email: "carlo@mendozagroup.ph", phone: "+63 917 555 0142", businessName: "Mendoza Group", serviceInterest: "Website Development", budgetRange: "₱3,000 - ₱5,000 / mo", status: "new", createdAt: "2026-08-03" },
  { id: "lead2", fullName: "Bea Fernandez", email: "bea@urbanleaf.ph", phone: "+63 917 555 0198", businessName: "Urban Leaf Café", serviceInterest: "Social Media Management", budgetRange: "₱1,000 - ₱3,000 / mo", status: "contacted", createdAt: "2026-08-01" },
  { id: "lead3", fullName: "Paolo Ignacio", email: "paolo@ignaciolaw.ph", phone: "+63 917 555 0177", businessName: "Ignacio & Associates", serviceInterest: "SEO", budgetRange: "₱3,000 - ₱5,000 / mo", status: "qualified", createdAt: "2026-07-28" },
  { id: "lead4", fullName: "Trisha Ong", email: "trisha@wearloom.ph", phone: "+63 917 555 0163", businessName: "Loom Apparel", serviceInterest: "Ecommerce", budgetRange: "₱5,000+ / mo", status: "qualified", createdAt: "2026-07-24" },
  { id: "lead5", fullName: "Noel Rivera", email: "noel@riverabuilders.ph", phone: "+63 917 555 0121", businessName: "Rivera Builders", serviceInterest: "Website Development", budgetRange: "₱1,000 - ₱3,000 / mo", status: "unqualified", createdAt: "2026-07-19" },
  { id: "lead6", fullName: "Grace Lim", email: "grace@limdental.ph", phone: "+63 917 555 0155", businessName: "Lim Dental Clinic", serviceInterest: "Branding", budgetRange: "₱3,000 - ₱5,000 / mo", status: "new", createdAt: "2026-08-04" },
];

export type DemoAdminCustomer = {
  id: string;
  fullName: string;
  businessName: string;
  email: string;
  status: string;
  activeSubscriptions: number;
  totalSpend: number;
  joinedAt: string;
};

export const demoAdminCustomers: DemoAdminCustomer[] = [
  { id: "cust1", fullName: "Liza Santos", businessName: "Mesa Kitchen", email: "liza@mesakitchen.ph", status: "active", activeSubscriptions: 2, totalSpend: 84960, joinedAt: "2025-09-12" },
  { id: "cust2", fullName: "Marco Villanueva", businessName: "Harbor Goods", email: "marco@harborgoods.ph", status: "active", activeSubscriptions: 3, totalSpend: 128400, joinedAt: "2025-06-03" },
  { id: "cust3", fullName: "Angela Reyes", businessName: "Reyes Dental Care", email: "angela@reyesdental.ph", status: "active", activeSubscriptions: 1, totalSpend: 34992, joinedAt: "2025-11-20" },
  { id: "cust4", fullName: "Ferdie Uy", businessName: "Manila Home Furnishings", email: "ferdie@manilahome.ph", status: "active", activeSubscriptions: 2, totalSpend: 62480, joinedAt: "2026-01-08" },
  { id: "cust5", fullName: "Cathy Domingo", businessName: "Domingo Realty", email: "cathy@domingorealty.ph", status: "past_due", activeSubscriptions: 1, totalSpend: 23994, joinedAt: "2026-02-14" },
  { id: "cust6", fullName: "Ben Alcala", businessName: "Alcala Fitness Studio", email: "ben@alcalafit.ph", status: "suspended", activeSubscriptions: 0, totalSpend: 8991, joinedAt: "2025-08-02" },
];

export type DemoAdminSubscription = {
  id: string;
  customerName: string;
  planName: string;
  status: string;
  billingCycle: string;
  monthlyPrice: number;
  renewsAt: string;
};

export const demoAdminSubscriptions: DemoAdminSubscription[] = [
  { id: "asub1", customerName: "Mesa Kitchen", planName: "Social Media Management", status: "active", billingCycle: "monthly", monthlyPrice: 4999, renewsAt: "2026-08-20" },
  { id: "asub2", customerName: "Harbor Goods", planName: "Ecommerce", status: "active", billingCycle: "monthly", monthlyPrice: 7999, renewsAt: "2026-08-12" },
  { id: "asub3", customerName: "Harbor Goods", planName: "SEO", status: "active", billingCycle: "monthly", monthlyPrice: 4499, renewsAt: "2026-08-12" },
  { id: "asub4", customerName: "Reyes Dental Care", planName: "Business Website", status: "active", billingCycle: "monthly", monthlyPrice: 2999, renewsAt: "2026-08-30" },
  { id: "asub5", customerName: "Manila Home Furnishings", planName: "Professional Website", status: "active", billingCycle: "monthly", monthlyPrice: 4999, renewsAt: "2026-09-01" },
  { id: "asub6", customerName: "Domingo Realty", planName: "SEO", status: "past_due", billingCycle: "monthly", monthlyPrice: 4499, renewsAt: "2026-07-30" },
  { id: "asub7", customerName: "Alcala Fitness Studio", planName: "Landing Page", status: "cancelled", billingCycle: "monthly", monthlyPrice: 1999, renewsAt: "2026-06-10" },
];

export type DemoAdminProject = {
  id: string;
  title: string;
  customerName: string;
  status: string;
  priority: string;
  progress: number;
  projectManager: string;
  targetDate: string;
};

export const demoAdminProjects: DemoAdminProject[] = [
  { id: "aproj1", title: "Corporate Website Redesign", customerName: "Manila Home Furnishings", status: "in_progress", priority: "high", progress: 68, projectManager: "Andrea Cruz", targetDate: "2026-08-25" },
  { id: "aproj2", title: "Ecommerce Storefront Launch", customerName: "Harbor Goods", status: "review", priority: "high", progress: 85, projectManager: "Andrea Cruz", targetDate: "2026-08-10" },
  { id: "aproj3", title: "Q3 SEO Improvement Sprint", customerName: "Domingo Realty", status: "in_progress", priority: "medium", progress: 40, projectManager: "Ramon Dela Cruz", targetDate: "2026-09-30" },
  { id: "aproj4", title: "Brand Refresh & Guidelines", customerName: "Mesa Kitchen", status: "completed", priority: "low", progress: 100, projectManager: "Andrea Cruz", targetDate: "2026-04-15" },
  { id: "aproj5", title: "Dental Clinic Landing Page", customerName: "Reyes Dental Care", status: "delayed", priority: "medium", progress: 55, projectManager: "Ramon Dela Cruz", targetDate: "2026-07-28" },
];

export type DemoAdminTask = {
  id: string;
  title: string;
  projectTitle: string;
  assignee: string;
  status: string;
  priority: string;
  dueDate: string;
};

export const demoAdminTasks: DemoAdminTask[] = [
  { id: "atask1", title: "Implement service pages", projectTitle: "Corporate Website Redesign", assignee: "Miguel Santos", status: "in_progress", priority: "high", dueDate: "2026-08-01" },
  { id: "atask2", title: "Checkout QA", projectTitle: "Ecommerce Storefront Launch", assignee: "Miguel Santos", status: "in_progress", priority: "high", dueDate: "2026-08-05" },
  { id: "atask3", title: "Optimize meta descriptions", projectTitle: "Q3 SEO Improvement Sprint", assignee: "Ramon Dela Cruz", status: "in_progress", priority: "low", dueDate: "2026-08-15" },
  { id: "atask4", title: "Fix mobile nav overlap", projectTitle: "Dental Clinic Landing Page", assignee: "Jana Reyes", status: "pending", priority: "high", dueDate: "2026-08-06" },
  { id: "atask5", title: "Cross-browser QA pass", projectTitle: "Corporate Website Redesign", assignee: "Jana Reyes", status: "pending", priority: "medium", dueDate: "2026-08-18" },
];

export type DemoTeamMember = {
  id: string;
  fullName: string;
  email: string;
  role: string;
  title: string;
  status: string;
  activeProjects: number;
};

export const demoTeam: DemoTeamMember[] = [
  { id: "team1", fullName: "Andrea Cruz", email: "andrea@apextechnology.ph", role: "project_manager", title: "Senior Project Manager", status: "active", activeProjects: 3 },
  { id: "team2", fullName: "Ramon Dela Cruz", email: "ramon@apextechnology.ph", role: "project_manager", title: "SEO & Marketing Lead", status: "active", activeProjects: 2 },
  { id: "team3", fullName: "Miguel Santos", email: "miguel@apextechnology.ph", role: "employee", title: "Full-stack Developer", status: "active", activeProjects: 2 },
  { id: "team4", fullName: "Jana Reyes", email: "jana@apextechnology.ph", role: "employee", title: "Frontend Developer", status: "active", activeProjects: 2 },
  { id: "team5", fullName: "Patricia Lim", email: "patricia@apextechnology.ph", role: "employee", title: "Designer", status: "active", activeProjects: 1 },
  { id: "team6", fullName: "Owen Vasquez", email: "owen@apextechnology.ph", role: "owner", title: "Founder & CEO", status: "active", activeProjects: 0 },
];

export type DemoAdminMessageThread = {
  id: string;
  subject: string;
  customerName: string;
  unread: boolean;
  lastMessageAt: string;
};

export const demoAdminMessages: DemoAdminMessageThread[] = [
  { id: "amsg1", subject: "Corporate Website Redesign — staging review", customerName: "Manila Home Furnishings", unread: true, lastMessageAt: "2026-08-01T10:20:00" },
  { id: "amsg2", subject: "Ecommerce Storefront Launch — sign-off needed", customerName: "Harbor Goods", unread: true, lastMessageAt: "2026-07-30T14:00:00" },
  { id: "amsg3", subject: "Question about SEO plan billing", customerName: "Domingo Realty", unread: false, lastMessageAt: "2026-07-21T09:30:00" },
  { id: "amsg4", subject: "Requesting revision on hero copy", customerName: "Manila Home Furnishings", unread: false, lastMessageAt: "2026-07-28T11:00:00" },
];

export type DemoAdminFile = {
  id: string;
  name: string;
  type: string;
  size: string;
  projectTitle: string;
  customerName: string;
  uploadedBy: string;
  uploadedAt: string;
};

export const demoAdminFiles: DemoAdminFile[] = [
  { id: "af1", name: "brand-guidelines-v2.pdf", type: "pdf", size: "3.2 MB", projectTitle: "Corporate Website Redesign", customerName: "Manila Home Furnishings", uploadedBy: "Andrea Cruz", uploadedAt: "2026-06-05" },
  { id: "af2", name: "homepage-hifi-mockup.fig", type: "figma", size: "18.4 MB", projectTitle: "Corporate Website Redesign", customerName: "Manila Home Furnishings", uploadedBy: "Miguel Santos", uploadedAt: "2026-06-22" },
  { id: "af3", name: "product-catalog-import.xlsx", type: "excel", size: "1.1 MB", projectTitle: "Ecommerce Storefront Launch", customerName: "Harbor Goods", uploadedBy: "Jana Reyes", uploadedAt: "2026-05-10" },
  { id: "af4", name: "seo-audit-report-july.pdf", type: "pdf", size: "2.4 MB", projectTitle: "Q3 SEO Improvement Sprint", customerName: "Domingo Realty", uploadedBy: "Ramon Dela Cruz", uploadedAt: "2026-07-11" },
];

export type DemoAdminApproval = {
  id: string;
  title: string;
  customerName: string;
  projectTitle: string;
  status: string;
  requestedAt: string;
  dueDate: string;
};

export const demoAdminApprovals: DemoAdminApproval[] = [
  { id: "aap1", title: "Staging build review", customerName: "Manila Home Furnishings", projectTitle: "Corporate Website Redesign", status: "pending", requestedAt: "2026-08-01", dueDate: "2026-08-08" },
  { id: "aap2", title: "Storefront final review", customerName: "Harbor Goods", projectTitle: "Ecommerce Storefront Launch", status: "pending", requestedAt: "2026-07-29", dueDate: "2026-08-05" },
  { id: "aap3", title: "Homepage visual design", customerName: "Manila Home Furnishings", projectTitle: "Corporate Website Redesign", status: "approved", requestedAt: "2026-06-20", dueDate: "2026-06-27" },
];

export type DemoAdminRevision = {
  id: string;
  title: string;
  customerName: string;
  projectTitle: string;
  status: string;
  requestedAt: string;
};

export const demoAdminRevisions: DemoAdminRevision[] = [
  { id: "arev1", title: "Adjust homepage hero copy", customerName: "Manila Home Furnishings", projectTitle: "Corporate Website Redesign", status: "in_progress", requestedAt: "2026-07-28" },
  { id: "arev2", title: "Update product image sizing", customerName: "Harbor Goods", projectTitle: "Ecommerce Storefront Launch", status: "completed", requestedAt: "2026-07-10" },
  { id: "arev3", title: "Add alt text to blog images", customerName: "Domingo Realty", projectTitle: "Q3 SEO Improvement Sprint", status: "pending", requestedAt: "2026-08-02" },
];

export type DemoAdminTicket = {
  id: string;
  ticketNumber: string;
  subject: string;
  customerName: string;
  category: string;
  priority: string;
  status: string;
  assignedTo: string | null;
  createdAt: string;
  updatedAt: string;
};

export const demoAdminTickets: DemoAdminTicket[] = [
  { id: "atick1", ticketNumber: "TCK-1042", subject: "Unable to update product price on storefront", customerName: "Harbor Goods", category: "technical", priority: "high", status: "open", assignedTo: "Miguel Santos", createdAt: "2026-08-01", updatedAt: "2026-08-02" },
  { id: "atick2", ticketNumber: "TCK-1035", subject: "Question about invoice billing cycle", customerName: "Domingo Realty", category: "billing", priority: "low", status: "resolved", assignedTo: "Andrea Cruz", createdAt: "2026-07-20", updatedAt: "2026-07-21" },
  { id: "atick3", ticketNumber: "TCK-1028", subject: "Add a new team member to my account", customerName: "Manila Home Furnishings", category: "general", priority: "medium", status: "closed", assignedTo: "Andrea Cruz", createdAt: "2026-07-05", updatedAt: "2026-07-08" },
  { id: "atick4", ticketNumber: "TCK-1046", subject: "Site loading slowly on mobile", customerName: "Reyes Dental Care", category: "technical", priority: "urgent", status: "open", assignedTo: null, createdAt: "2026-08-03", updatedAt: "2026-08-03" },
];

export type DemoAdminInvoice = {
  id: string;
  invoiceNumber: string;
  customerName: string;
  amount: number;
  status: string;
  issuedAt: string;
  dueDate: string;
};

export const demoAdminInvoices: DemoAdminInvoice[] = [
  { id: "ainv1", invoiceNumber: "INV-2026-0801", customerName: "Manila Home Furnishings", amount: 4999, status: "paid", issuedAt: "2026-08-01", dueDate: "2026-08-08" },
  { id: "ainv2", invoiceNumber: "INV-2026-0812", customerName: "Harbor Goods", amount: 10998, status: "paid", issuedAt: "2026-08-12", dueDate: "2026-08-19" },
  { id: "ainv3", invoiceNumber: "INV-2026-0730", customerName: "Domingo Realty", amount: 4499, status: "overdue", issuedAt: "2026-06-30", dueDate: "2026-07-07" },
  { id: "ainv4", invoiceNumber: "INV-2026-0830", customerName: "Reyes Dental Care", amount: 2999, status: "pending", issuedAt: "2026-08-30", dueDate: "2026-09-06" },
];

export type DemoAdminPayment = {
  id: string;
  invoiceNumber: string;
  customerName: string;
  amount: number;
  method: string;
  status: string;
  paidAt: string;
};

export const demoAdminPayments: DemoAdminPayment[] = [
  { id: "apay1", invoiceNumber: "INV-2026-0801", customerName: "Manila Home Furnishings", amount: 4999, method: "Visa •••• 4242", status: "succeeded", paidAt: "2026-08-02" },
  { id: "apay2", invoiceNumber: "INV-2026-0812", customerName: "Harbor Goods", amount: 10998, method: "GCash", status: "succeeded", paidAt: "2026-08-12" },
  { id: "apay3", invoiceNumber: "INV-2026-0715", customerName: "Manila Home Furnishings", amount: 4999, method: "Visa •••• 4242", status: "succeeded", paidAt: "2026-07-16" },
];

export type DemoContentPage = {
  id: string;
  title: string;
  path: string;
  status: string;
  updatedAt: string;
};

export const demoContentPages: DemoContentPage[] = [
  { id: "cp1", title: "Home", path: "/", status: "published", updatedAt: "2026-07-20" },
  { id: "cp2", title: "Services", path: "/services", status: "published", updatedAt: "2026-07-18" },
  { id: "cp3", title: "Pricing", path: "/pricing", status: "published", updatedAt: "2026-07-15" },
  { id: "cp4", title: "About", path: "/about", status: "published", updatedAt: "2026-06-30" },
  { id: "cp5", title: "Industries — Hospitality", path: "/industries/hospitality", status: "draft", updatedAt: "2026-08-01" },
];

export type DemoAuditLog = {
  id: string;
  actor: string;
  action: string;
  target: string;
  at: string;
  ip: string;
};

export const demoAuditLogs: DemoAuditLog[] = [
  { id: "al1", actor: "owen@apextechnology.ph", action: "updated role", target: "Jana Reyes → Employee", at: "2026-08-03T09:12:00", ip: "121.54.10.2" },
  { id: "al2", actor: "andrea@apextechnology.ph", action: "approved deliverable", target: "Homepage visual design", at: "2026-06-27T15:40:00", ip: "121.54.11.9" },
  { id: "al3", actor: "system", action: "issued invoice", target: "INV-2026-0901", at: "2026-09-01T08:00:00", ip: "server" },
  { id: "al4", actor: "ramon@apextechnology.ph", action: "updated subscription status", target: "Domingo Realty → past_due", at: "2026-07-31T10:00:00", ip: "121.54.12.4" },
  { id: "al5", actor: "owen@apextechnology.ph", action: "published blog post", target: "Why Subscription Websites Work for Growing SMEs", at: "2026-06-12T08:00:00", ip: "121.54.10.2" },
];

export function getDemoLeadById(id: string) {
  return demoLeads.find((lead) => lead.id === id);
}

export function getDemoCustomerById(id: string) {
  return demoAdminCustomers.find((customer) => customer.id === id);
}
