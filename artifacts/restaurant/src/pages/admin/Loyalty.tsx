import { useGetLoyaltyCustomers } from "@workspace/api-client-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Badge } from "@/components/ui/badge";

export default function AdminLoyalty() {
  const { data: customers, isLoading } = useGetLoyaltyCustomers();

  const levelBadge = (level: string) => {
    const styles: Record<string, string> = {
      gold: "bg-yellow-100 text-yellow-800 border-yellow-200",
      silver: "bg-slate-100 text-slate-700 border-slate-200",
      bronze: "bg-amber-100 text-amber-800 border-amber-200",
    };
    return styles[level] || styles.bronze;
  };

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-secondary">Loyalty Program</h1>
        <p className="text-muted-foreground mt-1">
          {customers ? `${customers.length} registered loyalty members` : "Loading..."}
        </p>
      </div>

      {/* Rewards info */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { visits: 5, reward: "Free Dessert", level: "Bronze", emoji: "🍮", color: "bg-amber-50 border-amber-200" },
          { visits: 10, reward: "10% Discount", level: "Silver", emoji: "🎫", color: "bg-slate-50 border-slate-200" },
          { visits: 20, reward: "Free Meal", level: "Gold", emoji: "🏆", color: "bg-yellow-50 border-yellow-200" },
        ].map((r) => (
          <div key={r.visits} className={`${r.color} border rounded-xl p-4 text-center`}>
            <div className="text-3xl mb-1">{r.emoji}</div>
            <div className="font-bold text-lg">{r.visits} Visits</div>
            <div className="text-sm text-muted-foreground">{r.reward}</div>
            <div className="text-xs font-medium mt-1 text-foreground/60">{r.level} Level</div>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Name</th>
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Phone</th>
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Visits</th>
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Points</th>
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Level</th>
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Coupon</th>
                <th className="text-left px-4 py-3 text-muted-foreground font-medium">Joined</th>
              </tr>
            </thead>
            <tbody>
              {isLoading &&
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-b border-border">
                    {[1, 2, 3, 4, 5, 6, 7].map((j) => (
                      <td key={j} className="px-4 py-3">
                        <div className="h-4 bg-muted rounded animate-pulse" />
                      </td>
                    ))}
                  </tr>
                ))}
              {customers?.map((c) => (
                <tr key={c.id} className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground">{c.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.phone}</td>
                  <td className="px-4 py-3">
                    <span className="font-bold text-primary">{c.visits}</span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{c.points}</td>
                  <td className="px-4 py-3">
                    <Badge className={`${levelBadge(c.rewardLevel)} capitalize text-xs`}>{c.rewardLevel}</Badge>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground font-mono text-xs">{c.couponCode ?? "—"}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {new Date(c.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                </tr>
              ))}
              {customers?.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">
                    No loyalty members yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
