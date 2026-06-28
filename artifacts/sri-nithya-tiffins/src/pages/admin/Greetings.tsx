import { useState } from "react";
import { useSntGetFestivalTemplates, useSntGetGreetings, useSntScheduleGreeting, getSntGetGreetingsQueryKey } from "@workspace/api-client-react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";

export default function AdminGreetings() {
  const qc = useQueryClient();
  const { data: templates } = useSntGetFestivalTemplates();
  const { data: greetings, isLoading } = useSntGetGreetings();
  const schedule = useSntScheduleGreeting();

  const [selected, setSelected] = useState<{ id: string; name: string; message: string; emoji: string } | null>(null);
  const [msg, setMsg] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [done, setDone] = useState(false);

  const statusStyle: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    scheduled: "bg-blue-100 text-blue-800",
    sent: "bg-green-100 text-green-800",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !msg) return;
    schedule.mutate(
      { data: { festival: selected.name, message: msg, scheduledAt: scheduledAt || undefined } },
      {
        onSuccess: () => {
          setDone(true);
          setSelected(null);
          setMsg("");
          setScheduledAt("");
          qc.invalidateQueries({ queryKey: getSntGetGreetingsQueryKey() });
        },
      }
    );
  };

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-serif font-bold text-secondary">Festival Greetings</h1>
        <p className="text-muted-foreground mt-1">Send WhatsApp greetings to your leads on festivals — Diwali, Sankranti, Ugadi & more.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div>
          <h2 className="font-semibold mb-3">1. Pick a Festival</h2>
          <div className="grid grid-cols-2 gap-3">
            {templates?.map((t) => (
              <button key={t.id} onClick={() => { setSelected(t); setMsg(t.message); setDone(false); }}
                className={`text-left p-3 rounded-xl border transition-all ${selected?.id === t.id ? "border-primary bg-primary/5 shadow-sm" : "border-border bg-card hover:border-primary/40"}`}>
                <div className="text-2xl mb-1">{t.emoji}</div>
                <div className="text-sm font-medium">{t.name}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-semibold mb-3">2. Customize & Schedule</h2>
          {selected ? (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-xl border border-border">
                <span className="text-2xl">{selected.emoji}</span>
                <span className="font-medium text-sm">{selected.name}</span>
              </div>
              <Textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={5} className="resize-none" placeholder="Greeting message..." />
              <div>
                <label className="text-xs text-muted-foreground block mb-1">Schedule For (optional)</label>
                <Input type="datetime-local" value={scheduledAt} onChange={(e) => setScheduledAt(e.target.value)} />
              </div>
              <Button type="submit" className="w-full bg-primary text-white" disabled={schedule.isPending}>
                {schedule.isPending ? "Saving..." : scheduledAt ? "Schedule Greeting" : "Save as Draft"}
              </Button>
              {done && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-green-600 text-center">✅ Greeting saved!</motion.p>}
            </form>
          ) : (
            <div className="text-center py-12 bg-muted/30 rounded-xl border border-dashed border-border text-muted-foreground text-sm">
              Select a festival template to get started
            </div>
          )}
        </div>
      </div>

      <div>
        <h2 className="font-semibold mb-3">Greeting History</h2>
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          {isLoading && <div className="p-8 text-center text-muted-foreground">Loading...</div>}
          {greetings?.length === 0 && <div className="p-8 text-center text-muted-foreground">No greetings yet.</div>}
          {greetings?.map((g) => (
            <div key={g.id} className="p-4 border-b border-border last:border-0 flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-sm">{g.festival}</span>
                  <Badge className={`${statusStyle[g.status] ?? ""} text-xs capitalize`}>{g.status}</Badge>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">{g.message}</p>
              </div>
              <span className="text-xs text-muted-foreground shrink-0">{new Date(g.createdAt).toLocaleDateString("en-IN")}</span>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
