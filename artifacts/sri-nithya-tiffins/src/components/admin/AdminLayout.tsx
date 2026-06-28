import React from "react";
import { Link, useLocation } from "wouter";
import { LayoutDashboard, Users, Award, MessageSquare, ShoppingBag, Sparkles, ExternalLink } from "lucide-react";

interface Props { children: React.ReactNode }

const NAV = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Leads", href: "/admin/leads", icon: Users },
  { label: "Loyalty", href: "/admin/loyalty", icon: Award },
  { label: "Pre-Orders", href: "/admin/preorders", icon: ShoppingBag },
  { label: "Today's Special", href: "/admin/special", icon: Sparkles },
  { label: "Greetings", href: "/admin/greetings", icon: MessageSquare },
];

export default function AdminLayout({ children }: Props) {
  const [location] = useLocation();
  return (
    <div className="min-h-screen flex bg-muted/20">
      <aside className="hidden md:flex flex-col w-60 bg-white border-r shrink-0">
        <div className="p-5 border-b">
          <p className="font-serif font-bold text-secondary text-lg">SNT Admin</p>
          <p className="text-xs text-muted-foreground">Sri Nithya Tiffins</p>
        </div>
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {NAV.map(({ label, href, icon: Icon }) => (
            <Link key={href} href={href}>
              <div className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-colors ${location === href ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"}`}>
                <Icon className="h-4 w-4" />
                {label}
              </div>
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t">
          <Link href="/">
            <div className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-primary cursor-pointer">
              <ExternalLink className="h-4 w-4" /> Back to Site
            </div>
          </Link>
        </div>
      </aside>
      <main className="flex-1 min-h-screen">
        <div className="p-4 md:p-8 max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
