import { useSntGetPreorders } from "@workspace/api-client-react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Badge } from "@/components/ui/badge";

export default function AdminPreorders() {
  const { data, isLoading } = useSntGetPreorders();

  const statusStyle: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
    ready: "bg-green-100 text-green-800 border-green-200",
    completed: "bg-blue-100 text-blue-800 border-blue-200",
  };

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-serif font-bold text-secondary">Pre-Orders</h1>
        <p className="text-muted-foreground mt-1">{data ? `${data.length} orders` : "Loading..."}</p>
      </div>

      <div className="space-y-3">
        {isLoading && Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-card border border-border rounded-xl h-24 animate-pulse" />
        ))}
        {data?.map((o) => (
          <div key={o.id} className="bg-card border border-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-semibold">{o.name}</p>
                <Badge className={`${statusStyle[o.status] ?? statusStyle.pending} text-xs capitalize`}>{o.status}</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-1"><span className="font-medium">Items:</span> {o.items}</p>
              <p className="text-xs text-muted-foreground">📞 {o.phone} · 🕐 Pickup {o.pickupTime} · {new Date(o.createdAt).toLocaleDateString("en-IN")}</p>
              {o.notes && <p className="text-xs text-muted-foreground mt-1">📝 {o.notes}</p>}
            </div>
          </div>
        ))}
        {data?.length === 0 && (
          <div className="text-center py-16 text-muted-foreground bg-card border border-dashed border-border rounded-xl">
            No pre-orders yet.
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
