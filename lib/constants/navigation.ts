import {
  LayoutDashboard,
  CreditCard,
  MessageSquare,
  Receipt,
  Wallet,
  LifeBuoy,
  Bell,
  Settings,
  Users,
  UserPlus,
  Package,
  Layers,
  Briefcase,
  FileText,
  Image,
  Quote,
  BookOpen,
  ScrollText,
  FolderKanban,
  ListTodo,
  Files,
  CheckCircle2,
  RefreshCw,
  BarChart3,
  ShoppingBag,
  ClipboardList,
  FileSignature,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  icon?: LucideIcon;
  description?: string;
};

export const publicNav: NavItem[] = [
  { title: "Home", href: "/" },
  { title: "Services", href: "/services" },
  { title: "Pricing", href: "/pricing" },
  { title: "Portfolio", href: "/portfolio" },
  { title: "Industries", href: "/industries" },
  {
    title: "Resources",
    href: "/blog",
    description: "Blog, guides, and FAQs",
  },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

/** Customer portal — keep lean for ordering, billing, and support. */
export const customerNav: NavItem[] = [
  { title: "Home", href: "/dashboard", icon: LayoutDashboard },
  { title: "Browse services", href: "/dashboard/services", icon: ShoppingBag },
  { title: "Subscriptions", href: "/dashboard/subscriptions", icon: CreditCard },
  { title: "Billing", href: "/dashboard/invoices", icon: Receipt },
  { title: "Payments", href: "/dashboard/payments", icon: Wallet },
  { title: "Contracts", href: "/dashboard/contracts", icon: FileSignature },
  { title: "Requests", href: "/dashboard/requests", icon: ClipboardList },
  { title: "Messages", href: "/dashboard/messages", icon: MessageSquare },
  { title: "Support", href: "/dashboard/support", icon: LifeBuoy },
  { title: "Notifications", href: "/dashboard/notifications", icon: Bell },
  { title: "Settings", href: "/dashboard/settings", icon: Settings },
];

export const adminNav: NavItem[] = [
  { title: "Overview", href: "/admin", icon: LayoutDashboard },
  { title: "Leads", href: "/admin/leads", icon: UserPlus },
  { title: "Customers", href: "/admin/customers", icon: Users },
  { title: "Subscriptions", href: "/admin/subscriptions", icon: CreditCard },
  { title: "Requests", href: "/admin/requests", icon: ClipboardList },
  { title: "Services", href: "/admin/services", icon: Package },
  { title: "Plans", href: "/admin/plans", icon: Layers },
  { title: "Projects", href: "/admin/projects", icon: FolderKanban },
  { title: "Tasks", href: "/admin/tasks", icon: ListTodo },
  { title: "Team", href: "/admin/team", icon: Briefcase },
  { title: "Messages", href: "/admin/messages", icon: MessageSquare },
  { title: "Files", href: "/admin/files", icon: Files },
  { title: "Approvals", href: "/admin/approvals", icon: CheckCircle2 },
  { title: "Revisions", href: "/admin/revisions", icon: RefreshCw },
  { title: "Tickets", href: "/admin/tickets", icon: LifeBuoy },
  { title: "Invoices", href: "/admin/invoices", icon: Receipt },
  { title: "Payments", href: "/admin/payments", icon: Wallet },
  { title: "Portfolio", href: "/admin/portfolio", icon: Image },
  { title: "Testimonials", href: "/admin/testimonials", icon: Quote },
  { title: "Blog", href: "/admin/blog", icon: BookOpen },
  { title: "Content", href: "/admin/content", icon: FileText },
  { title: "Reports", href: "/admin/reports", icon: BarChart3 },
  { title: "Notifications", href: "/admin/notifications", icon: Bell },
  { title: "Settings", href: "/admin/settings", icon: Settings },
  { title: "Audit Logs", href: "/admin/audit-logs", icon: ScrollText },
];

export const resourceLinks: NavItem[] = [
  { title: "Blog", href: "/blog" },
  { title: "FAQ", href: "/faq" },
];
