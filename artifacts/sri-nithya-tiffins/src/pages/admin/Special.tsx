import { useState } from "react";
import { useSntGetSpecial, useSntUpdateSpecial, getSntGetSpecialQueryKey, getSntGetSpecialQueryKey as specialKey } from "@workspace/api-client-react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";

export default function AdminSpecial() {
  const qc = useQueryClient();
  const { data } = useSntGetSpecial({ query: { retry: false, queryKey: specialKey() } });
  const update = useSntUpdateSpecial();
  const [form, setForm] = useState({ item: "", description: "", price: "" });
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    update.mutate(
      { data: { item: form.item, description: form.description, price: Number(form.price) } },
      {
        onSuccess: () => {
          setSaved(true);
          qc.invalidateQueries({ queryKey: getSntGetSpecialQueryKey() });
          setTimeout(() => setSaved(false), 3000);
        },
      }
    );
  };

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-serif font-bold text-secondary">Today's Special</h1>
        <p className="text-muted-foreground mt-1">Edit what's special on the menu today. Customers will see it on the homepage.</p>
      </div>

      {data && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-6">
          <p className="text-sm text-muted-foreground mb-1 font-medium">Current Special:</p>
          <h2 className="text-xl font-serif font-bold text-secondary">✨ {data.item}</h2>
          <p className="text-muted-foreground text-sm mt-1">{data.description}</p>
          <p className="text-primary font-bold mt-1">₹{data.price}</p>
          <p className="text-xs text-muted-foreground mt-2">Last updated: {new Date(data.updatedAt).toLocaleString("en-IN")}</p>
        </div>
      )}

      <div className="bg-card border border-border rounded-2xl p-6 max-w-lg">
        <h2 className="font-semibold mb-4">Set New Special</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            placeholder="Item name e.g. Keerai Pesarattu *"
            value={form.item}
            onChange={(e) => setForm({ ...form, item: e.target.value })}
            required
          />
          <Textarea
            placeholder="Short description e.g. Fresh spinach moong dal crepe with ginger chutney"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
            rows={2}
          />
          <Input
            type="number"
            placeholder="Price (₹) *"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            required
            min={1}
          />
          <Button type="submit" className="w-full bg-primary text-white" disabled={update.isPending}>
            {update.isPending ? "Saving..." : "Set Today's Special"}
          </Button>
          {saved && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-green-600 text-center">
              ✅ Today's special updated!
            </motion.p>
          )}
        </form>
      </div>
    </AdminLayout>
  );
}
