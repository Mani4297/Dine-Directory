import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, MapPin, Clock, Phone, MessageCircle, X, ChevronDown, QrCode, Printer } from "lucide-react";
import {
  useSntSubmitLead,
  useSntGetSpecial,
  useSntGetLoyaltyStatus,
  getSntGetLoyaltyStatusQueryKey,
  useSntLoyaltyCheckin,
  useSntSubmitPreorder,
  useSntSubmitFeedback,
} from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const WA = "https://wa.me/919876500000?text=Hi!%20I%20would%20like%20to%20order%20from%20Sri%20Nithya%20Tiffins";
const BASE = import.meta.env.BASE_URL;

const MENU = [
  { name: "Idli", price: 40, cat: "Breakfast", desc: "Soft steamed rice cakes, served with sambar & 2 chutneys", veg: true },
  { name: "Dosa", price: 50, cat: "Breakfast", desc: "Crispy golden crepe, served with sambar & chutneys", veg: true },
  { name: "Pesarattu", price: 60, cat: "Specials", desc: "Green moong dal crepe — a Hyderabadi favourite", veg: true },
  { name: "Puri", price: 50, cat: "Breakfast", desc: "Fluffy puffed bread served with potato masala", veg: true },
  { name: "Upma", price: 40, cat: "Breakfast", desc: "Semolina cooked with veggies, served hot", veg: true },
  { name: "Filter Coffee", price: 30, cat: "Beverages", desc: "Traditional decoction brew in stainless steel tumbler", veg: true },
];

const CATS = ["All", ...Array.from(new Set(MENU.map((m) => m.cat)))];

const REVIEWS = [
  { name: "Aravind K.", rating: 4, text: "Best filter coffee in Gachibowli! The idli is super soft. Perfect for a quick breakfast before office.", avatar: "A" },
  { name: "Priyanka M.", rating: 4, text: "Pesarattu is absolutely divine. I come here every weekend. Budget-friendly and delicious.", avatar: "P" },
  { name: "Rohit N.", rating: 3, text: "Good food, reasonable prices. Dosa is crispy and the sambar is flavourful. A bit crowded on weekends.", avatar: "R" },
  { name: "Deepa S.", rating: 5, text: "Hidden gem near my PG! Authentic South Indian breakfast at office canteen prices. Love the puri.", avatar: "D" },
  { name: "Varun T.", rating: 4, text: "Quick service, fresh food. Their loyalty program is a great touch — already on my 7th visit!", avatar: "V" },
];

function StarRow({ rating, size = "sm" }: { rating: number; size?: "sm" | "lg" }) {
  const s = size === "lg" ? "h-5 w-5" : "h-3.5 w-3.5";
  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`${s} ${i <= rating ? "fill-amber-400 text-amber-400" : "text-muted"}`} />
      ))}
    </div>
  );
}

// ── Lead Popup ──────────────────────────────────────────────────────────────
function LeadPopup() {
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState(false);
  const submit = useSntSubmitLead();

  useEffect(() => {
    if (localStorage.getItem("snt_lead")) return;
    const t = setTimeout(() => setOpen(true), 8000);
    const onScroll = () => {
      if (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) >= 0.4) {
        setOpen(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => { clearTimeout(t); window.removeEventListener("scroll", onScroll); };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) return;
    submit.mutate(
      { data: { phone } },
      {
        onSuccess: () => {
          localStorage.setItem("snt_lead", "1");
          setDone(true);
          setTimeout(() => setOpen(false), 2000);
        },
      }
    );
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4"
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
      >
        <motion.div
          initial={{ scale: 0.88, opacity: 0, y: 24 }} animate={{ scale: 1, opacity: 1, y: 0 }}
          className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl"
        >
          <div className="bg-gradient-to-br from-primary to-secondary p-7 text-white relative">
            <button onClick={() => setOpen(false)} className="absolute top-3 right-3 text-white/60 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="text-5xl mb-3">🎉</div>
            <h2 className="text-2xl font-serif font-bold mb-1">Get 10% Off!</h2>
            <p className="text-white/80 text-sm">Enter your phone number and we'll save your exclusive discount for your next visit.</p>
          </div>
          <div className="p-6">
            {done ? (
              <div className="text-center py-4">
                <div className="text-4xl mb-2">🙏</div>
                <p className="font-semibold text-secondary">Saved! Show this at the counter.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <Input
                  type="tel"
                  placeholder="Phone Number (10 digits) *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  maxLength={10}
                  required
                />
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-3 font-semibold" disabled={submit.isPending}>
                  {submit.isPending ? "Saving..." : "Claim My 10% Discount"}
                </Button>
                <p className="text-xs text-muted-foreground text-center">No spam. Just your discount. 🙏</p>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ── Loyalty Checker ──────────────────────────────────────────────────────────
function LoyaltySection() {
  const [phone, setPhone] = useState("");
  const [searched, setSearched] = useState("");
  const [checkinPhone, setCheckinPhone] = useState("");
  const [checkinName, setCheckinName] = useState("");
  const [checkinBirthday, setCheckinBirthday] = useState("");
  const [checkinDone, setCheckinDone] = useState(false);
  const { data, isError } = useSntGetLoyaltyStatus(
    { phone: searched },
    { query: { enabled: !!searched, queryKey: getSntGetLoyaltyStatusQueryKey({ phone: searched }) } }
  );
  const checkin = useSntLoyaltyCheckin();

  const visitsToNext = data ? 10 - (data.visits % 10) : 10;
  const pct = data ? ((data.visits % 10) / 10) * 100 : 0;

  const handleCheckin = (e: React.FormEvent) => {
    e.preventDefault();
    checkin.mutate(
      { data: { phone: checkinPhone, name: checkinName, birthday: checkinBirthday || undefined } },
      { onSuccess: () => setCheckinDone(true) }
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Lookup */}
      <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
        <h3 className="font-serif font-bold text-secondary text-lg mb-4">Check Your Progress</h3>
        <div className="flex gap-2 mb-4">
          <Input placeholder="Enter your phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <Button className="bg-primary text-white" onClick={() => setSearched(phone)}>Check</Button>
        </div>
        {isError && <p className="text-sm text-muted-foreground text-center py-2">Not registered yet. Check in below!</p>}
        {data && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-4 border border-primary/20 mb-3">
              <div className="flex justify-between mb-2">
                <div>
                  <p className="font-bold text-secondary">{data.name}</p>
                  <p className="text-sm text-muted-foreground">{data.phone}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-primary">{data.visits}</p>
                  <p className="text-xs text-muted-foreground">total visits</p>
                </div>
              </div>
              <Progress value={pct} className="h-2 mb-2" />
              <p className="text-xs text-muted-foreground">
                {visitsToNext} more visit{visitsToNext !== 1 ? "s" : ""} for a <strong>FREE meal</strong>! 🎉
              </p>
              {data.birthday && (
                <p className="text-xs text-pink-600 mt-1">🎂 Birthday discount: 15% off on your birthday!</p>
              )}
            </div>
          </motion.div>
        )}
        <div className="mt-4 text-center bg-muted/50 rounded-xl p-3">
          <p className="text-sm font-medium text-secondary">Every 10th meal is FREE!</p>
          <p className="text-xs text-muted-foreground mt-0.5">+ Birthday discount for registered members</p>
        </div>
      </div>

      {/* Register / Check In */}
      <div className="bg-white rounded-2xl p-6 border border-border shadow-sm">
        <h3 className="font-serif font-bold text-secondary text-lg mb-4">Record a Visit</h3>
        {checkinDone ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-2">✅</div>
            <p className="font-semibold text-secondary">Visit recorded! Thank you.</p>
            <Button className="mt-4" variant="outline" onClick={() => { setCheckinDone(false); setCheckinPhone(""); setCheckinName(""); }}>Record Another</Button>
          </div>
        ) : (
          <form onSubmit={handleCheckin} className="space-y-3">
            <Input placeholder="Phone *" value={checkinPhone} onChange={(e) => setCheckinPhone(e.target.value)} required />
            <Input placeholder="Name *" value={checkinName} onChange={(e) => setCheckinName(e.target.value)} required />
            <div>
              <label className="text-xs text-muted-foreground block mb-1">Birthday (for birthday discount)</label>
              <Input type="date" value={checkinBirthday} onChange={(e) => setCheckinBirthday(e.target.value)} />
            </div>
            <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 text-white" disabled={checkin.isPending}>
              {checkin.isPending ? "Recording..." : "Record My Visit"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}

// ── Pre-Order Form ────────────────────────────────────────────────────────────
function PreorderForm() {
  const [form, setForm] = useState({ name: "", phone: "", items: "", pickupTime: "", notes: "" });
  const [done, setDone] = useState(false);
  const submit = useSntSubmitPreorder();

  const SLOTS = ["7:00 AM", "7:30 AM", "8:00 AM", "8:30 AM", "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
    "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submit.mutate(
      { data: { name: form.name, phone: form.phone, items: form.items, pickupTime: form.pickupTime, notes: form.notes || undefined } },
      { onSuccess: () => setDone(true) }
    );
  };

  if (done) {
    return (
      <div className="text-center py-12">
        <div className="text-5xl mb-3">✅</div>
        <h3 className="text-xl font-serif font-bold text-secondary">Order Confirmed!</h3>
        <p className="text-muted-foreground mt-2">We'll have it ready for you. Please arrive 5 mins before your slot.</p>
        <Button className="mt-4" variant="outline" onClick={() => { setDone(false); setForm({ name: "", phone: "", items: "", pickupTime: "", notes: "" }); }}>
          New Order
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input placeholder="Your Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <Input type="tel" placeholder="Phone *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
      </div>
      <Textarea
        placeholder="What would you like? e.g. 2x Idli, 1x Pesarattu, 2x Filter Coffee *"
        value={form.items}
        onChange={(e) => setForm({ ...form, items: e.target.value })}
        required
        rows={3}
      />
      <select
        className="w-full border border-border rounded-lg px-3 py-2.5 text-sm bg-white"
        value={form.pickupTime}
        onChange={(e) => setForm({ ...form, pickupTime: e.target.value })}
        required
      >
        <option value="">Select Pickup Time *</option>
        {SLOTS.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
      <Textarea
        placeholder="Any special requests? (optional)"
        value={form.notes}
        onChange={(e) => setForm({ ...form, notes: e.target.value })}
        rows={2}
      />
      <Button type="submit" className="w-full bg-primary text-white font-semibold py-3 text-base" disabled={submit.isPending}>
        {submit.isPending ? "Placing Order..." : "Place Pre-Order 🛵"}
      </Button>
      <p className="text-xs text-muted-foreground text-center">Pay at the counter. No advance payment needed.</p>
    </form>
  );
}

// ── Feedback Form ─────────────────────────────────────────────────────────────
function FeedbackForm() {
  const [form, setForm] = useState({ name: "", phone: "", rating: 5, message: "" });
  const [done, setDone] = useState(false);
  const submit = useSntSubmitFeedback();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submit.mutate(
      { data: { name: form.name, phone: form.phone || undefined, rating: form.rating, message: form.message } },
      { onSuccess: () => setDone(true) }
    );
  };

  return done ? (
    <div className="text-center py-8">
      <div className="text-4xl mb-2">🙏</div>
      <p className="font-semibold text-secondary">Thank you for your feedback!</p>
    </div>
  ) : (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input placeholder="Your Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <Input type="tel" placeholder="Phone (optional)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      </div>
      <div>
        <p className="text-sm font-medium mb-2">Your Rating</p>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((r) => (
            <button key={r} type="button" onClick={() => setForm({ ...form, rating: r })}
              className={`text-2xl transition-transform hover:scale-110 ${r <= form.rating ? "opacity-100" : "opacity-30"}`}>⭐</button>
          ))}
        </div>
      </div>
      <Textarea
        placeholder="Tell us about your experience *"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        required
        rows={4}
      />
      <Button type="submit" className="w-full bg-secondary text-white font-semibold" disabled={submit.isPending}>
        {submit.isPending ? "Submitting..." : "Submit Feedback"}
      </Button>
    </form>
  );
}

// ── QR Code Section ───────────────────────────────────────────────────────────
function QrMenuSection() {
  const menuUrl = `${window.location.origin}${BASE}#menu`;
  // Simple QR visual placeholder using a border box with the URL
  return (
    <div className="flex flex-col items-center text-center">
      <div className="border-4 border-primary/30 rounded-2xl p-4 inline-block mb-4 bg-white shadow">
        <div className="w-36 h-36 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl flex flex-col items-center justify-center">
          <QrCode className="h-16 w-16 text-secondary mb-1" />
          <p className="text-xs text-secondary font-bold">SCAN ME</p>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-3 max-w-xs">Scan to view our full menu on your phone. Share with friends!</p>
      <div className="flex gap-2">
        <Button
          variant="outline"
          className="gap-2 text-sm border-primary text-primary"
          onClick={() => window.print()}
        >
          <Printer className="h-4 w-4" /> Print Menu
        </Button>
        <Button
          className="gap-2 text-sm bg-primary text-white"
          onClick={() => {
            const text = MENU.map((m) => `${m.name} - ₹${m.price}`).join("\n");
            navigator.clipboard?.writeText(text);
          }}
        >
          Copy Menu
        </Button>
      </div>
    </div>
  );
}

// ── MAIN HOME ─────────────────────────────────────────────────────────────────
export default function Home() {
  const [menuCat, setMenuCat] = useState("All");
  const [reviewIdx, setReviewIdx] = useState(0);
  const { data: special } = useSntGetSpecial();

  useEffect(() => {
    const t = setInterval(() => setReviewIdx((i) => (i + 1) % REVIEWS.length), 4500);
    return () => clearInterval(t);
  }, []);

  const filtered = menuCat === "All" ? MENU : MENU.filter((m) => m.cat === menuCat);

  function getStatus() {
    const now = new Date();
    const istOffset = 5.5 * 60;
    const localOffset = now.getTimezoneOffset();
    const ist = new Date(now.getTime() + (istOffset + localOffset) * 60000);
    const h = ist.getHours();
    const m = ist.getMinutes();
    const t = h * 60 + m;
    if (t >= 7 * 60 && t < 11 * 60) return { open: true, label: "Open", sub: "Closes at 11:00 AM" };
    if (t >= 16 * 60 && t < 21 * 60) return { open: true, label: "Open", sub: "Closes at 9:00 PM" };
    if (t >= 11 * 60 && t < 16 * 60) return { open: false, label: "Closed", sub: "Reopens at 4:00 PM" };
    return { open: false, label: "Closed", sub: "Opens at 7:00 AM" };
  }

  const status = getStatus();

  const gallery = [
    { bg: "from-amber-500 to-orange-700", emoji: "🥞", label: "Soft Idli" },
    { bg: "from-orange-600 to-red-700", emoji: "🫓", label: "Crispy Dosa" },
    { bg: "from-yellow-600 to-amber-800", emoji: "🥘", label: "Pesarattu" },
    { bg: "from-red-600 to-orange-800", emoji: "🍞", label: "Puri Masala" },
    { bg: "from-amber-700 to-yellow-600", emoji: "🍲", label: "Upma" },
    { bg: "from-orange-700 to-amber-900", emoji: "☕", label: "Filter Coffee" },
  ];

  return (
    <>
      <LeadPopup />

      {/* Floating WhatsApp */}
      <a href={WA} target="_blank" rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-2xl hover:scale-110 transition-all"
        aria-label="Order on WhatsApp">
        <MessageCircle className="h-7 w-7 fill-white" />
      </a>

      {/* HERO */}
      <section style={{ background: "linear-gradient(135deg, #78350f 0%, #92400e 30%, #b45309 60%, #d97706 100%)" }}
        className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {["☕", "🫓", "🥘", "🍞"].map((e, i) => (
            <motion.span key={i} className="absolute text-7xl"
              style={{ left: `${(i * 28) % 90}%`, top: `${(i * 23) % 85}%` }}
              animate={{ rotate: 360 }} transition={{ duration: 12, repeat: Infinity, delay: i * 2 }}>
              {e}
            </motion.span>
          ))}
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto pt-24">
          <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Badge className="bg-white/20 text-white border-white/30 mb-5 px-4 py-1 text-sm backdrop-blur-sm">
              South Indian Breakfast · Gachibowli, Hyderabad
            </Badge>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl font-serif font-black mb-3 leading-tight">
            Sri Nithya Tiffins
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            className="text-xl md:text-2xl text-white/85 font-light mb-8">
            Fresh, Authentic & Affordable South Indian Breakfast
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
            className="flex items-center justify-center gap-2 mb-4">
            <StarRow rating={4} size="lg" />
            <span className="text-white/90 text-lg font-bold">3.8</span>
            <span className="text-white/60 text-sm">(Google Reviews)</span>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 text-white/80 mb-10 text-sm">
            <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" />Gachibowli, Near Banjara Battery</span>
            <span className="hidden sm:block">·</span>
            <span className={`flex items-center gap-1.5 font-medium ${status.open ? "text-green-300" : "text-red-300"}`}>
              <Clock className="h-4 w-4" />{status.label} · {status.sub}
            </span>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#menu">
              <Button size="lg" className="bg-white text-secondary hover:bg-white/90 font-bold px-8 rounded-full text-base shadow-lg">
                View Menu
              </Button>
            </a>
            <a href="#preorder">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold px-8 rounded-full text-base shadow-lg">
                Pre-Order Pickup
              </Button>
            </a>
          </motion.div>
        </div>
        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
          animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ChevronDown className="h-8 w-8" />
        </motion.div>
      </section>

      {/* TODAY'S SPECIAL */}
      {special && (
        <section className="py-8 bg-amber-50 border-y border-amber-200">
          <div className="container mx-auto px-4 text-center">
            <Badge className="bg-primary/10 text-primary mb-2">Today's Special</Badge>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-secondary">
              ✨ {special.item}
            </h2>
            <p className="text-muted-foreground mt-1 max-w-md mx-auto">{special.description}</p>
            <p className="text-2xl font-bold text-primary mt-2 font-serif">₹{special.price}</p>
          </div>
        </section>
      )}

      {/* MENU */}
      <section id="menu" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <Badge className="bg-primary/10 text-primary mb-3">Our Menu</Badge>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-2">Simple. Fresh. Delicious.</h2>
            <p className="text-muted-foreground">Made fresh every morning, served with love</p>
          </motion.div>

          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {CATS.map((c) => (
              <button key={c} onClick={() => setMenuCat(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${menuCat === c ? "bg-primary text-white shadow" : "bg-card border border-border text-muted-foreground hover:text-foreground"}`}>
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <AnimatePresence mode="popLayout">
              {filtered.map((item, i) => (
                <motion.div key={item.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: i * 0.04 }}
                  className="bg-card border border-border rounded-2xl p-5 hover:shadow-md hover:border-primary/30 transition-all group">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-bold text-foreground text-base group-hover:text-primary transition-colors">{item.name}</h4>
                    <span className="text-xl font-bold text-primary font-serif shrink-0 ml-2">₹{item.price}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{item.desc}</p>
                  <a href={`${WA}&text=Hi!%20I%20want%20to%20order%20${encodeURIComponent(item.name)}%20from%20Sri%20Nithya%20Tiffins`}
                    target="_blank" rel="noopener noreferrer"
                    className="text-xs text-green-600 font-medium hover:text-green-700">
                    Order via WhatsApp →
                  </a>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* QR Menu */}
          <div className="mt-12 border border-dashed border-primary/30 rounded-2xl p-8 max-w-md mx-auto bg-white text-center">
            <Badge className="bg-primary/10 text-primary mb-4">📱 Scan & Share</Badge>
            <QrMenuSection />
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <Badge className="bg-primary/10 text-primary mb-3">Gallery</Badge>
            <h2 className="text-4xl font-serif font-bold text-secondary">Fresh Every Morning</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map((g, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className={`aspect-square bg-gradient-to-br ${g.bg} rounded-2xl flex flex-col items-center justify-center shadow-md hover:scale-105 transition-transform cursor-pointer`}>
                <span className="text-6xl mb-2">{g.emoji}</span>
                <span className="text-white/85 text-sm font-medium">{g.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <Badge className="bg-primary/10 text-primary mb-3">Reviews</Badge>
            <h2 className="text-4xl font-serif font-bold text-secondary mb-2">What Our Customers Say</h2>
            <div className="flex items-center justify-center gap-2">
              <StarRow rating={4} size="lg" />
              <span className="text-3xl font-bold text-secondary font-serif">3.8</span>
              <span className="text-muted-foreground text-sm">/ 5 on Google</span>
            </div>
          </motion.div>
          <div className="max-w-2xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div key={reviewIdx}
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                className="bg-card border border-border rounded-2xl p-7 shadow-sm">
                <StarRow rating={REVIEWS[reviewIdx].rating} />
                <p className="text-foreground/80 leading-relaxed mt-4 mb-5 italic text-base">"{REVIEWS[reviewIdx].text}"</p>
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                    {REVIEWS[reviewIdx].avatar}
                  </div>
                  <p className="font-semibold text-sm">{REVIEWS[reviewIdx].name}</p>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="flex justify-center gap-2 mt-4">
              {REVIEWS.map((_, i) => (
                <button key={i} onClick={() => setReviewIdx(i)}
                  className={`h-2 rounded-full transition-all ${i === reviewIdx ? "w-8 bg-primary" : "w-2 bg-border"}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LOYALTY */}
      <section id="loyalty" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <Badge className="bg-primary/10 text-primary mb-3">Loyalty Program</Badge>
            <h2 className="text-4xl font-serif font-bold text-secondary mb-2">Every 10th Meal is FREE 🎉</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">Visit us, earn visits, unlock your free meal. Register your birthday for an extra 15% discount!</p>
          </motion.div>
          <LoyaltySection />
        </div>
      </section>

      {/* HOURS */}
      <section id="hours" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Badge className="bg-primary/10 text-primary mb-3">Opening Hours</Badge>
              <h2 className="text-4xl font-serif font-bold text-secondary mb-6">We're Open</h2>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 font-medium text-sm ${status.open ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                <div className={`h-2 w-2 rounded-full ${status.open ? "bg-green-500 animate-pulse" : "bg-red-500"}`} />
                {status.label} — {status.sub}
              </div>
              <div className="space-y-3">
                {[
                  { session: "Morning", time: "7:00 AM – 11:00 AM" },
                  { session: "Evening", time: "4:00 PM – 9:00 PM" },
                ].map((s) => (
                  <div key={s.session} className="bg-card border border-border rounded-xl p-4 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span className="font-medium">{s.session}</span>
                    </div>
                    <span className="text-muted-foreground text-sm">{s.time}</span>
                  </div>
                ))}
                <p className="text-sm text-muted-foreground px-1">Open all days including weekends & holidays.</p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Badge className="bg-primary/10 text-primary mb-3">Location</Badge>
              <h2 className="text-4xl font-serif font-bold text-secondary mb-6">Find Us</h2>
              <div className="bg-card border border-border rounded-2xl overflow-hidden mb-4">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.9!2d78.345!3d17.446!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSri%20Nithya%20Tiffins%2C%20Gachibowli!5e0!3m2!1sen!2sin!4v1"
                  width="100%" height="220" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium">6/1, Plot 17, Near Banjara Battery</p>
                    <p className="text-muted-foreground">Gachibowli, Hyderabad 500032</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-primary shrink-0" />
                  <a href="tel:+919876500000" className="hover:text-primary">+91 98765 00000</a>
                </div>
              </div>
              <div className="flex gap-3 mt-4">
                <a href="https://maps.app.goo.gl/" target="_blank" rel="noopener noreferrer">
                  <Button className="bg-primary text-white text-sm">Get Directions</Button>
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="border-green-500 text-green-600 text-sm gap-1.5">
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PRE-ORDER */}
      <section id="preorder" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <Badge className="bg-primary/10 text-primary mb-3">Skip the Queue</Badge>
            <h2 className="text-4xl font-serif font-bold text-secondary mb-2">Pre-Order for Pickup</h2>
            <p className="text-muted-foreground">Order ahead, arrive on time, and pick up your fresh breakfast — no wait!</p>
          </motion.div>
          <div className="bg-white border border-border rounded-2xl p-6 shadow-sm">
            <PreorderForm />
          </div>
        </div>
      </section>

      {/* FEEDBACK */}
      <section id="contact" className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-xl">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <Badge className="bg-primary/10 text-primary mb-3">Feedback</Badge>
            <h2 className="text-4xl font-serif font-bold text-secondary mb-2">Share Your Experience</h2>
            <p className="text-muted-foreground">We read every review. Help us get better!</p>
          </motion.div>
          <div className="bg-white border border-border rounded-2xl p-6 shadow-sm">
            <FeedbackForm />
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+919876500000" className="flex items-center gap-3 p-4 bg-white border border-border rounded-xl hover:border-primary/40 transition-colors">
              <div className="h-10 w-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-sm">Call Us</p>
                <p className="text-muted-foreground text-xs">+91 98765 00000</p>
              </div>
            </a>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 bg-white border border-border rounded-xl hover:border-green-400 transition-colors">
              <div className="h-10 w-10 bg-green-100 rounded-xl flex items-center justify-center">
                <MessageCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="font-medium text-sm">WhatsApp</p>
                <p className="text-muted-foreground text-xs">Order instantly</p>
              </div>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
