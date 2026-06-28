import { useState } from "react";
import { useGetFestivalTemplates, useGetGreetings, useScheduleGreeting, getGetGreetingsQueryKey } from "@workspace/api-client-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";

export default function AdminGreetings() {
  const queryClient = useQueryClient();
  const { data: templates } = useGetFestivalTemplates();
  const { data: greetings, isLoading } = useGetGreetings();
  const scheduleGreeting = useScheduleGreeting();

  const [selected, setSelected] = useState<{ id: string; name: string; message: string; emoji: string } | null>(null);
  const [customMessage, setCustomMessage] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSelectTemplate = (t: { id: string; name: string; message: string; emoji: string }) => {
    setSelected(t);
    setCustomMessage(t.message);
    setSuccess(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !customMessage) return;
    scheduleGreeting.mutate(
      {
        data: {
          festival: selected.name,
          message: customMessage,
          scheduledAt: scheduledAt || undefined,
        },
      },
      {
        onSuccess: () => {
          setSuccess(true);
          setSelected(null);
          setCustomMessage("");
          setScheduledAt("");
          queryClient.invalidateQueries({ queryKey: getGetGreetingsQueryKey() });
        },
      }
    );
  };

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      scheduled: "bg-blue-100 text-blue-800 border-blue-200",
      sent: "bg-green-100 text-green-800 border-green-200",
    };
    return styles[status] || styles.pending;
  };

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-secondary">Festival WhatsApp Greetings</h1>
        <p className="text-muted-foreground mt-1">Send festival greetings to all your loyal customers via WhatsApp.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Template Selection */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">1. Select Festival Template</h2>
          <div className="grid grid-cols-2 gap-3">
            {templates?.map((t) => (
              <button
                key={t.id}
                onClick={() => handleSelectTemplate(t)}
                className={`text-left p-3 rounded-xl border transition-all ${
                  selected?.id === t.id
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border bg-card hover:border-primary/40"
                }`}
              >
                <div className="text-2xl mb-1">{t.emoji}</div>
                <div className="text-sm font-medium text-foreground">{t.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Message form */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">2. Customize & Schedule</h2>
          {selected ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-xl border border-border">
                <span className="text-2xl">{selected.emoji}</span>
                <span className="font-medium text-foreground">{selected.name}</span>
              </div>
              <Textarea
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                rows={5}
                placeholder="Customize your message..."
                className="resize-none"
              />
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">Schedule For (optional)</label>
                <Input
                  type="datetime-local"
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-primary text-white"
                disabled={scheduleGreeting.isPending}
              >
                {scheduleGreeting.isPending ? "Scheduling..." : scheduledAt ? "Schedule Greeting" : "Save as Draft"}
              </Button>
              {success && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-green-600 text-center">
                  Greeting scheduled successfully!
                </motion.p>
              )}
            </form>
          ) : (
            <div className="text-center py-12 bg-muted/30 rounded-xl border border-dashed border-border text-muted-foreground">
              Select a festival template to get started
            </div>
          )}
        </div>
      </div>

      {/* Scheduled greetings */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Greeting History</h2>
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          {isLoading && (
            <div className="p-8 text-center text-muted-foreground animate-pulse">Loading...</div>
          )}
          {greetings?.length === 0 && (
            <div className="p-8 text-center text-muted-foreground">No greetings scheduled yet.</div>
          )}
          {greetings && greetings.length > 0 && (
            <div className="divide-y divide-border">
              {greetings.map((g) => (
                <div key={g.id} className="p-4 flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-foreground">{g.festival}</span>
                      <Badge className={`${statusBadge(g.status)} text-xs capitalize`}>{g.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{g.message}</p>
                    {g.scheduledAt && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Scheduled: {new Date(g.scheduledAt).toLocaleString("en-IN")}
                      </p>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground flex-shrink-0">
                    {new Date(g.createdAt).toLocaleDateString("en-IN")}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
