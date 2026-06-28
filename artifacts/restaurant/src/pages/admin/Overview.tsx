import { useGetAdminStats } from "@workspace/api-client-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Users, Star, MessageSquare, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function AdminOverview() {
  const { data: stats, isLoading } = useGetAdminStats();

  const cards = stats
    ? [
        { label: "Total Leads", value: stats.totalLeads, icon: Users, color: "bg-primary/10 text-primary" },
        { label: "Loyalty Customers", value: stats.totalLoyaltyCustomers, icon: Star, color: "bg-accent/20 text-amber-700" },
        { label: "Contact Inquiries", value: stats.totalContacts, icon: MessageSquare, color: "bg-green-100 text-green-700" },
        {
          label: "Gold Members",
          value: stats.loyaltyByLevel.gold,
          icon: TrendingUp,
          color: "bg-secondary/10 text-secondary",
        },
      ]
    : [];

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-secondary">Dashboard Overview</h1>
        <p className="text-muted-foreground mt-1">Welcome back, Admin. Here's what's happening at Pancha Kattu Dosa.</p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-card border border-border rounded-xl p-6 animate-pulse h-28" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-xl p-6"
              >
                <div className={`h-10 w-10 rounded-lg ${card.color} flex items-center justify-center mb-3`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-3xl font-bold font-serif text-foreground">{card.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{card.label}</div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Loyalty breakdown */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Loyalty Levels</h2>
            <div className="space-y-4">
              {[
                { label: "Bronze Members", value: stats.loyaltyByLevel.bronze, color: "bg-amber-600", max: stats.totalLoyaltyCustomers },
                { label: "Silver Members", value: stats.loyaltyByLevel.silver, color: "bg-slate-400", max: stats.totalLoyaltyCustomers },
                { label: "Gold Members", value: stats.loyaltyByLevel.gold, color: "bg-yellow-500", max: stats.totalLoyaltyCustomers },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-medium">{item.value}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full transition-all`}
                      style={{ width: item.max > 0 ? `${(item.value / item.max) * 100}%` : "0%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Recent Leads</h2>
            <div className="space-y-3">
              {stats.recentLeads.length === 0 && (
                <p className="text-muted-foreground text-sm">No leads yet.</p>
              )}
              {stats.recentLeads.map((lead) => (
                <div key={lead.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <p className="font-medium text-sm text-foreground">{lead.name}</p>
                    <p className="text-xs text-muted-foreground">{lead.phone}</p>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
