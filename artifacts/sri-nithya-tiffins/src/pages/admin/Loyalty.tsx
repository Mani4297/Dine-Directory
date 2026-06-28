import { useSntGetLoyaltyCustomers } from "@workspace/api-client-react";
import AdminLayout from "@/components/admin/AdminLayout";

export default function AdminLoyalty() {
  const { data, isLoading } = useSntGetLoyaltyCustomers();

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-serif font-bold text-secondary">Loyalty Members</h1>
        <p className="text-muted-foreground mt-1">{data ? `${data.length} members` : "Loading..."}</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { visits: 10, reward: "Free Meal", emoji: "🍽️", color: "bg-amber-50 border-amber-200" },
          { visits: 20, reward: "Bonus Free Meal", emoji: "🎉", color: "bg-green-50 border-green-200" },
          { visits: "Birthday", reward: "15% Off", emoji: "🎂", color: "bg-pink-50 border-pink-200" },
        ].map((r) => (
          <div key={String(r.visits)} className={`${r.color} border rounded-xl p-4 text-center`}>
            <div className="text-3xl mb-1">{r.emoji}</div>
            <div className="font-bold">{r.visits}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{r.reward}</div>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 border-b">
              <tr>
                {["Name", "Phone", "Visits", "Next Free Meal", "Birthday", "Joined"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-muted-foreground font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoading && Array.from({ length: 4 }).map((_, i) => (
                <tr key={i} className="border-b">
                  {[1, 2, 3, 4, 5, 6].map((j) => (
                    <td key={j} className="px-4 py-3"><div className="h-4 bg-muted rounded animate-pulse" /></td>
                  ))}
                </tr>
              ))}
              {data?.map((c) => (
                <tr key={c.id} className="border-b last:border-0 hover:bg-muted/20">
                  <td className="px-4 py-3 font-medium">{c.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.phone}</td>
                  <td className="px-4 py-3 font-bold text-primary">{c.visits}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.nextFreeMealAt - c.visits} more visits</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.birthday ?? "—"}</td>
                  <td className="px-4 py-3 text-muted-foreground">{new Date(c.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}</td>
                </tr>
              ))}
              {data?.length === 0 && (
                <tr><td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">No loyalty members yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
