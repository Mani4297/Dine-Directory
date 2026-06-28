import { useState } from "react";
import { useSntGetLeads, getSntGetLeadsQueryKey } from "@workspace/api-client-react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";

export default function AdminLeads() {
  const [page, setPage] = useState(1);
  const limit = 15;
  const { data, isLoading } = useSntGetLeads(
    { page, limit },
    { query: { queryKey: getSntGetLeadsQueryKey({ page, limit }) } }
  );
  const totalPages = data ? Math.ceil(data.total / limit) : 1;

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-serif font-bold text-secondary">Leads</h1>
          <p className="text-muted-foreground mt-1">{data ? `${data.total} leads collected` : "Loading..."}</p>
        </div>
        <Button variant="outline" className="gap-2 border-primary text-primary text-sm" onClick={() => window.open("/api/snt/leads/export", "_blank")}>
          <Download className="h-4 w-4" /> Export CSV
        </Button>
      </div>
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 border-b">
              <tr>
                {["#", "Phone", "Name", "Email", "Date"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-muted-foreground font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoading && Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b">
                  {[1, 2, 3, 4, 5].map((j) => (
                    <td key={j} className="px-4 py-3"><div className="h-4 bg-muted rounded animate-pulse" /></td>
                  ))}
                </tr>
              ))}
              {data?.leads.map((l) => (
                <tr key={l.id} className="border-b last:border-0 hover:bg-muted/20">
                  <td className="px-4 py-3 text-muted-foreground">{l.id}</td>
                  <td className="px-4 py-3 font-medium">{l.phone}</td>
                  <td className="px-4 py-3 text-muted-foreground">{l.name ?? "—"}</td>
                  <td className="px-4 py-3 text-muted-foreground">{l.email ?? "—"}</td>
                  <td className="px-4 py-3 text-muted-foreground">{new Date(l.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</td>
                </tr>
              ))}
              {data?.leads.length === 0 && (
                <tr><td colSpan={5} className="px-4 py-12 text-center text-muted-foreground">No leads yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t">
            <p className="text-sm text-muted-foreground">Page {page} of {totalPages}</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}><ChevronLeft className="h-4 w-4" /></Button>
              <Button variant="outline" size="sm" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}><ChevronRight className="h-4 w-4" /></Button>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
