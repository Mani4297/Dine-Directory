import { useSntGetAdminStats } from "@workspace/api-client-react";
import AdminLayout from "@/components/admin/AdminLayout";
import { motion } from "framer-motion";
import { Users, ShoppingBag, MessageSquare, Star } from "lucide-react";

export default function AdminOverview() {
  const { data, isLoading } = useSntGetAdminStats();

  const cards = data
    ? [
        { label: "Total Leads", value: data.totalLeads, icon: Users, color: "bg-primary/10 text-primary" },
        { label: "Loyalty Members", value: data.totalLoyaltyCustomers, icon: Star, color: "bg-amber-100 text-amber-700" },
        { label: "Pre-Orders", value: data.totalPreorders, icon: ShoppingBag, color: "bg-green-100 text-green-700" },
        { label: "Feedback Avg", value: `${data.avgRating}⭐`, icon: MessageSquare, color: "bg-secondary/10 text-secondary" },
      ]
    : [];

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-serif font-bold text-secondary">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Sri Nithya Tiffins — Admin Overview</p>
      </div>
      {isLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[1, 2, 3, 4].map((i) => <div key={i} className="bg-card border border-border rounded-xl h-28 animate-pulse" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {cards.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div key={c.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                className="bg-card border border-border rounded-xl p-5">
                <div className={`h-10 w-10 rounded-lg ${c.color} flex items-center justify-center mb-3`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-2xl font-bold font-serif">{c.value}</div>
                <div className="text-sm text-muted-foreground mt-0.5">{c.label}</div>
              </motion.div>
            );
          })}
        </div>
      )}

      {data && data.recentPreorders.length > 0 && (
        <div className="bg-card border border-border rounded-xl p-5">
          <h2 className="font-semibold text-foreground mb-4">Recent Pre-Orders</h2>
          <div className="space-y-3">
            {data.recentPreorders.map((o) => (
              <div key={o.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <p className="font-medium text-sm">{o.name}</p>
                  <p className="text-xs text-muted-foreground">{o.items} · Pickup {o.pickupTime}</p>
                </div>
                <div className="text-right">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${o.status === "pending" ? "bg-yellow-100 text-yellow-800" : "bg-green-100 text-green-800"}`}>
                    {o.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
