import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, MapPin, Clock, Phone, MessageCircle, ChevronDown, Search, X, Award, Flame, ChefHat, Heart } from "lucide-react";
import { useSubmitLead, useGetLoyaltyStatus, useSubmitContact } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const WHATSAPP_URL = "https://wa.me/919704547536?text=Hi!%20I%20would%20like%20to%20order%20from%20Pancha%20Kattu%20Dosa";

const MENU_CATEGORIES = [
  { id: "all", label: "All Items" },
  { id: "dosas", label: "Dosas" },
  { id: "idli-vada", label: "Idli & Vada" },
  { id: "rice", label: "Rice & Biryani" },
  { id: "curries", label: "Curries & Chutneys" },
  { id: "beverages", label: "Beverages" },
  { id: "sweets", label: "Sweets & Desserts" },
];

const MENU_ITEMS = [
  { id: 1, name: "Plain Dosa", price: 80, category: "dosas", badges: [] },
  { id: 2, name: "Masala Dosa", price: 100, category: "dosas", badges: ["bestseller"] },
  { id: 3, name: "Paneer Dosa", price: 130, category: "dosas", badges: ["chef-special"] },
  { id: 4, name: "Ghee Roast", price: 120, category: "dosas", badges: [] },
  { id: 5, name: "Schezwan Dosa", price: 140, category: "dosas", badges: [] },
  { id: 6, name: "Ragi Dosa", price: 110, category: "dosas", badges: [] },
  { id: 7, name: "Cheese Dosa", price: 150, category: "dosas", badges: [] },
  { id: 8, name: "Mysore Masala", price: 120, category: "dosas", badges: ["chef-special"] },
  { id: 9, name: "Onion Dosa", price: 100, category: "dosas", badges: [] },
  { id: 10, name: "Rava Dosa", price: 120, category: "dosas", badges: [] },
  { id: 11, name: "Plain Idli (2 pcs)", price: 60, category: "idli-vada", badges: [] },
  { id: 12, name: "Vada (2 pcs)", price: 70, category: "idli-vada", badges: [] },
  { id: 13, name: "Idli Vada Combo", price: 120, category: "idli-vada", badges: ["bestseller"] },
  { id: 14, name: "Sambar Idli", price: 80, category: "idli-vada", badges: [] },
  { id: 15, name: "Medu Vada", price: 70, category: "idli-vada", badges: [] },
  { id: 16, name: "Rava Idli", price: 90, category: "idli-vada", badges: [] },
  { id: 17, name: "Lemon Rice", price: 120, category: "rice", badges: [] },
  { id: 18, name: "Curd Rice", price: 100, category: "rice", badges: [] },
  { id: 19, name: "Tamarind Rice", price: 130, category: "rice", badges: [] },
  { id: 20, name: "Veg Biryani", price: 180, category: "rice", badges: ["chef-special"] },
  { id: 21, name: "Pongal", price: 100, category: "rice", badges: [] },
  { id: 22, name: "Bisi Bele Bath", price: 150, category: "rice", badges: [] },
  { id: 23, name: "Sambar", price: 40, category: "curries", badges: [] },
  { id: 24, name: "Coconut Chutney", price: 20, category: "curries", badges: [] },
  { id: 25, name: "Tomato Chutney", price: 20, category: "curries", badges: [] },
  { id: 26, name: "Peanut Chutney", price: 25, category: "curries", badges: [] },
  { id: 27, name: "Dal Tadka", price: 120, category: "curries", badges: [] },
  { id: 28, name: "Mixed Veg Curry", price: 140, category: "curries", badges: [] },
  { id: 29, name: "Filter Coffee", price: 30, category: "beverages", badges: ["bestseller"] },
  { id: 30, name: "Masala Chai", price: 25, category: "beverages", badges: [] },
  { id: 31, name: "Fresh Lime Soda", price: 60, category: "beverages", badges: [] },
  { id: 32, name: "Lassi", price: 80, category: "beverages", badges: [] },
  { id: 33, name: "Buttermilk", price: 40, category: "beverages", badges: [] },
  { id: 34, name: "Mango Lassi", price: 90, category: "beverages", badges: [] },
  { id: 35, name: "Kesari Bath", price: 80, category: "sweets", badges: ["chef-special"] },
  { id: 36, name: "Gulab Jamun (2 pcs)", price: 70, category: "sweets", badges: [] },
  { id: 37, name: "Payasam", price: 90, category: "sweets", badges: [] },
  { id: 38, name: "Mysore Pak", price: 60, category: "sweets", badges: [] },
];

const REVIEWS = [
  { name: "Ravi Shankar K.", rating: 5, date: "2 weeks ago", text: "Absolutely the best masala dosa in all of Hyderabad! The ghee roast is to die for. Been coming here every Sunday for 3 years and the quality never drops.", avatar: "R" },
  { name: "Priya Reddy N.", rating: 5, date: "1 month ago", text: "Filter coffee is divine — exactly how my ammamma used to make it. The idli vada combo with fresh sambar is perfect. This place has a soul.", avatar: "P" },
  { name: "Suresh M.", rating: 4, date: "3 weeks ago", text: "Fantastic value for money. The mysore masala dosa is crispy on the outside, soft inside with the perfect amount of spice. Highly recommended!", avatar: "S" },
  { name: "Ananya V.", rating: 5, date: "1 week ago", text: "Took my whole family here last weekend. Everyone loved it. The paneer dosa is something else entirely — absolutely Chef Special indeed!", avatar: "A" },
  { name: "Venkat Rao P.", rating: 5, date: "2 months ago", text: "Authentic flavors, generous portions, and the staff is so warm and welcoming. The veg biryani on weekends is outstanding. My forever favorite!", avatar: "V" },
  { name: "Deepika S.", rating: 4, date: "5 days ago", text: "Kesari bath is simply phenomenal. I drive all the way from Banjara Hills just for this. Worth every kilometer. The filter coffee pairs perfectly!", avatar: "D" },
];

const HOURS = [
  { day: "Monday", morning: "6:00 AM – 12:00 PM", evening: "5:00 PM – 11:00 PM" },
  { day: "Tuesday", morning: "6:00 AM – 12:00 PM", evening: "5:00 PM – 11:00 PM" },
  { day: "Wednesday", morning: "6:00 AM – 12:00 PM", evening: "5:00 PM – 11:00 PM" },
  { day: "Thursday", morning: "6:00 AM – 12:00 PM", evening: "5:00 PM – 11:00 PM" },
  { day: "Friday", morning: "6:00 AM – 12:00 PM", evening: "5:00 PM – 11:00 PM" },
  { day: "Saturday", morning: "6:00 AM – 12:00 PM", evening: "4:00 PM – 11:00 PM" },
  { day: "Sunday", morning: "6:00 AM – 12:00 PM", evening: "4:00 PM – 11:00 PM" },
];

// IST: UTC+5:30
function getISTStatus() {
  const now = new Date();
  const istOffset = 5.5 * 60;
  const localOffset = now.getTimezoneOffset();
  const istTime = new Date(now.getTime() + (istOffset + localOffset) * 60000);
  const h = istTime.getHours();
  const m = istTime.getMinutes();
  const totalMin = h * 60 + m;
  const day = istTime.getDay(); // 0=Sun,6=Sat
  const isWeekend = day === 0 || day === 6;

  const morning = { open: 6 * 60, close: 12 * 60 };
  const evening = { open: isWeekend ? 16 * 60 : 17 * 60, close: 23 * 60 };

  if (totalMin >= morning.open && totalMin < morning.close) {
    return { open: true, label: "Open Now", sub: `Closes at 12:00 PM` };
  } else if (totalMin >= morning.close && totalMin < evening.open) {
    const openHour = isWeekend ? "4:00 PM" : "5:00 PM";
    return { open: false, label: "Closed", sub: `Reopens at ${openHour}` };
  } else if (totalMin >= evening.open && totalMin < evening.close) {
    return { open: true, label: "Open Now", sub: "Closes at 11:00 PM" };
  } else {
    return { open: false, label: "Closed", sub: "Opens at 6:00 AM" };
  }
}

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "lg" }) {
  const s = size === "lg" ? "h-6 w-6" : "h-4 w-4";
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`${s} ${i <= Math.round(rating) ? "fill-accent text-accent" : "text-muted-foreground"}`} />
      ))}
    </div>
  );
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return progress;
}

// Lead Popup
function LeadPopup() {
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const scrollProgress = useScrollProgress();
  const submitLead = useSubmitLead();

  useEffect(() => {
    if (localStorage.getItem("pkd_lead_submitted")) return;
    const timer = setTimeout(() => setVisible(true), 10000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (scrollProgress >= 50 && !localStorage.getItem("pkd_lead_submitted")) {
      setVisible(true);
    }
  }, [scrollProgress]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    submitLead.mutate(
      { data: { name: form.name, phone: form.phone, email: form.email || undefined } },
      {
        onSuccess: () => {
          localStorage.setItem("pkd_lead_submitted", "1");
          setSubmitted(true);
          setTimeout(() => setVisible(false), 2500);
        },
      }
    );
  };

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4"
        onClick={(e) => e.target === e.currentTarget && setVisible(false)}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
        >
          <div className="bg-gradient-to-br from-primary to-secondary p-8 text-white relative">
            <button onClick={() => setVisible(false)} className="absolute top-4 right-4 text-white/70 hover:text-white">
              <X className="h-5 w-5" />
            </button>
            <div className="text-4xl mb-3">🎉</div>
            <h2 className="text-2xl font-serif font-bold mb-2">Exclusive Offers Await!</h2>
            <p className="text-white/85 text-sm leading-relaxed">
              Get festival discounts, free updates & exclusive deals delivered straight to you.
            </p>
          </div>
          <div className="p-6">
            {submitted ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-4">
                <div className="text-4xl mb-3">🙏</div>
                <h3 className="text-xl font-serif font-bold text-secondary">Thank You!</h3>
                <p className="text-muted-foreground mt-2 text-sm">You're now part of the Pancha Kattu Dosa family.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  placeholder="Your Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <Input
                  placeholder="Phone Number *"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                />
                <Input
                  placeholder="Email (optional)"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 rounded-xl"
                  disabled={submitLead.isPending}
                >
                  {submitLead.isPending ? "Joining..." : "Get My Exclusive Offers"}
                </Button>
                <p className="text-xs text-muted-foreground text-center">No spam. Just love and food. Unsubscribe anytime.</p>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// Loyalty checker
function LoyaltyChecker() {
  const [phone, setPhone] = useState("");
  const [searched, setSearched] = useState("");
  const { data, isLoading, isError } = useGetLoyaltyStatus(
    { phone: searched },
    { query: { enabled: !!searched } }
  );

  const MILESTONES = [
    { visits: 5, reward: "Free Dessert", level: "bronze" },
    { visits: 10, reward: "10% Discount", level: "silver" },
    { visits: 20, reward: "Free Meal", level: "gold" },
  ];

  const nextMilestone = data
    ? MILESTONES.find((m) => m.visits > (data.visits || 0)) || MILESTONES[MILESTONES.length - 1]
    : null;

  const progressPct = data && nextMilestone
    ? Math.min(100, ((data.visits || 0) / nextMilestone.visits) * 100)
    : 0;

  const levelColors: Record<string, string> = {
    bronze: "from-amber-700 to-amber-500",
    silver: "from-slate-500 to-slate-300",
    gold: "from-yellow-600 to-yellow-400",
  };

  return (
    <div className="bg-gradient-to-br from-secondary/5 to-primary/5 rounded-2xl p-6 border border-primary/20">
      <h3 className="text-xl font-serif font-bold text-secondary mb-4 flex items-center gap-2">
        <Award className="h-5 w-5 text-primary" /> Check Your Loyalty Points
      </h3>
      <div className="flex gap-3 mb-6">
        <Input
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="flex-1"
          onKeyDown={(e) => e.key === "Enter" && setSearched(phone)}
        />
        <Button onClick={() => setSearched(phone)} className="bg-primary text-white px-6">
          Check
        </Button>
      </div>

      {isLoading && <div className="text-center text-muted-foreground py-4">Checking...</div>}
      {isError && <div className="text-center text-sm text-muted-foreground py-4">No loyalty account found. Start ordering to earn points!</div>}

      {data && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className={`bg-gradient-to-r ${levelColors[data.rewardLevel]} rounded-xl p-5 text-white mb-4`}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="font-serif text-xl font-bold">{data.name}</p>
                <p className="text-white/70 text-sm capitalize">{data.rewardLevel} Member</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold">{data.visits}</p>
                <p className="text-white/70 text-sm">Visits</p>
              </div>
            </div>
            <div className="flex justify-between text-sm text-white/80">
              <span>{data.points} Points</span>
              {data.couponCode && <span>Coupon: {data.couponCode}</span>}
            </div>
          </div>

          {nextMilestone && (
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">{data.visits} / {nextMilestone.visits} visits</span>
                <span className="text-primary font-medium">{nextMilestone.reward}</span>
              </div>
              <Progress value={progressPct} className="h-2 mb-3" />
              <p className="text-xs text-muted-foreground">
                {nextMilestone.visits - (data.visits || 0)} more visit{nextMilestone.visits - (data.visits || 0) !== 1 ? "s" : ""} to unlock: <strong>{nextMilestone.reward}</strong>
              </p>
            </div>
          )}
        </motion.div>
      )}

      <div className="mt-6 grid grid-cols-3 gap-3 text-center">
        {MILESTONES.map((m) => (
          <div key={m.visits} className="bg-white/60 rounded-xl p-3 border border-border">
            <div className="text-2xl font-bold text-primary">{m.visits}</div>
            <div className="text-xs text-muted-foreground font-medium">Visits</div>
            <div className="text-xs text-secondary mt-1">{m.reward}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [menuSearch, setMenuSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [reviewIdx, setReviewIdx] = useState(0);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [contactForm, setContactForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [contactSent, setContactSent] = useState(false);
  const submitContact = useSubmitContact();
  const status = getISTStatus();

  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

  const filtered = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(menuSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitContact.mutate(
      { data: { name: contactForm.name, phone: contactForm.phone, email: contactForm.email || undefined, message: contactForm.message } },
      { onSuccess: () => setContactSent(true) }
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setReviewIdx((i) => (i + 1) % REVIEWS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  // Gallery images - use a gradient placeholder with food emoji overlays
  const galleryImages = [
    { bg: "from-amber-600 to-orange-800", label: "Crispy Masala Dosa", emoji: "🫓" },
    { bg: "from-yellow-700 to-amber-900", label: "Filter Coffee", emoji: "☕" },
    { bg: "from-orange-600 to-red-800", label: "Idli & Sambar", emoji: "🍽️" },
    { bg: "from-red-700 to-orange-900", label: "Ghee Roast Dosa", emoji: "🔥" },
    { bg: "from-amber-800 to-yellow-700", label: "Kesari Bath", emoji: "🍮" },
    { bg: "from-orange-700 to-amber-800", label: "Restaurant Ambience", emoji: "🏠" },
    { bg: "from-yellow-600 to-orange-700", label: "Veg Biryani", emoji: "🍚" },
    { bg: "from-red-800 to-amber-700", label: "Paneer Dosa Special", emoji: "✨" },
  ];

  return (
    <>
      <LeadPopup />

      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-2xl transition-all hover:scale-110"
        aria-label="Order on WhatsApp"
      >
        <MessageCircle className="h-7 w-7 fill-white" />
      </a>

      {/* HERO */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #7c2d12 0%, #9a3412 30%, #c2410c 60%, #ea580c 100%)" }}
      >
        {/* Animated dosa pattern background */}
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-6xl"
              style={{ left: `${(i * 17) % 100}%`, top: `${(i * 23) % 100}%` }}
              animate={{ rotate: 360, scale: [1, 1.2, 1] }}
              transition={{ duration: 8 + (i % 4), repeat: Infinity, delay: i * 0.5 }}
            >
              {["🫓", "☕", "🍽️", "🔥"][i % 4]}
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto pt-24">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Badge className="bg-accent/20 text-accent border-accent/40 mb-6 text-sm px-4 py-1.5 backdrop-blur-sm">
              South Indian Cuisine · Hyderabad
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl font-serif font-bold mb-4 leading-tight text-white"
          >
            Pancha Kattu Dosa
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-xl md:text-2xl text-white/85 mb-8 font-light"
          >
            Authentic South Indian Flavors Since Day One
          </motion.p>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="flex items-center justify-center gap-2 mb-3">
            <StarRating rating={4.3} size="lg" />
            <span className="text-white/90 text-lg font-semibold">4.3</span>
            <span className="text-white/60">(Google Reviews)</span>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 text-white/80">
            <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> Kavuri Hills, Jubilee Hills, Hyderabad</span>
            <span className="hidden sm:block">·</span>
            <span className={`flex items-center gap-1.5 font-medium ${status.open ? "text-green-300" : "text-red-300"}`}>
              <Clock className="h-4 w-4" />
              {status.label} · {status.sub}
            </span>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#menu">
              <Button size="lg" className="bg-white text-secondary hover:bg-white/90 font-semibold px-8 py-3 rounded-full text-base shadow-lg">
                View Menu
              </Button>
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-full text-base shadow-lg flex items-center gap-2">
                <MessageCircle className="h-5 w-5" /> Order on WhatsApp
              </Button>
            </a>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="h-8 w-8" />
        </motion.div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Badge className="bg-primary/10 text-primary mb-4">Our Story</Badge>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-6 leading-tight">
                Where Every Dosa Tells a Story
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
                Nestled in the heart of Kavuri Hills, Jubilee Hills, Pancha Kattu Dosa was born from a simple belief — that the finest South Indian food doesn't need reinvention. It needs respect for tradition, the finest ingredients, and a tawa that's been seasoned with decades of love.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                From the first golden crisp of a masala dosa to the last sip of aromatic filter coffee, every plate we serve carries the warmth of a Telugu kitchen. We bring you the authentic flavors of Andhra Pradesh and Karnataka, cooked fresh every morning.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: "🫓", title: "Crispy Dosas", desc: "Made on iron tawa with aged batter" },
                  { icon: "☕", title: "Filter Coffee", desc: "Traditional drip brew, pure delight" },
                  { icon: "🌿", title: "100% Vegetarian", desc: "Fresh, no preservatives ever" },
                  { icon: "❤️", title: "Family Recipes", desc: "Grandma-approved, always" },
                ].map((h) => (
                  <div key={h.title} className="bg-card border border-border rounded-xl p-4">
                    <div className="text-2xl mb-2">{h.icon}</div>
                    <h4 className="font-semibold text-secondary mb-1">{h.title}</h4>
                    <p className="text-xs text-muted-foreground">{h.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="bg-gradient-to-br from-primary/5 to-accent/10 rounded-3xl p-8 border border-primary/20">
                <div className="text-center text-8xl mb-6">🍽️</div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  {[
                    { num: "38+", label: "Menu Items" },
                    { num: "4.3★", label: "Google Rating" },
                    { num: "6 AM", label: "Opens Daily" },
                  ].map((s) => (
                    <div key={s.label}>
                      <div className="text-3xl font-bold text-primary font-serif">{s.num}</div>
                      <div className="text-sm text-muted-foreground">{s.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 space-y-3">
                  {["Freshly ground batter every morning", "Cold-pressed coconut oil", "Stone-ground chutneys daily", "Traditionally fermented idli batter"].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm text-foreground/80">
                      <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <Badge className="bg-primary/10 text-primary mb-4">Our Menu</Badge>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-4">
              Taste the Tradition
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Every item crafted with care, served fresh from the tawa.</p>
          </motion.div>

          {/* Search */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search menu items..."
                className="pl-10"
                value={menuSearch}
                onChange={(e) => setMenuSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? "bg-primary text-white shadow-md"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Menu grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.02 }}
                  className="bg-card border border-border rounded-xl p-4 hover:shadow-md hover:border-primary/30 transition-all group"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-foreground text-sm leading-tight group-hover:text-primary transition-colors">
                      {item.name}
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {item.badges.includes("bestseller") && (
                      <Badge className="bg-green-100 text-green-700 border-green-200 text-xs gap-1">
                        <Flame className="h-3 w-3" /> Best Seller
                      </Badge>
                    )}
                    {item.badges.includes("chef-special") && (
                      <Badge className="bg-primary/10 text-primary border-primary/20 text-xs gap-1">
                        <ChefHat className="h-3 w-3" /> Chef Special
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary font-serif">₹{item.price}</span>
                    <a
                      href={`${WHATSAPP_URL}&text=Hi!%20I%20want%20to%20order%20${encodeURIComponent(item.name)}%20from%20Pancha%20Kattu%20Dosa`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-green-600 hover:text-green-700 font-medium"
                    >
                      Order
                    </a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          {filtered.length === 0 && (
            <div className="text-center text-muted-foreground py-12">No items found. Try a different search.</div>
          )}
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <Badge className="bg-primary/10 text-primary mb-4">Gallery</Badge>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-4">A Feast for the Eyes</h2>
            <p className="text-muted-foreground">Every dish is a work of art. Every moment, a memory.</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setLightboxImg(img.label)}
                className={`aspect-square bg-gradient-to-br ${img.bg} rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-transform shadow-md overflow-hidden`}
              >
                <div className="text-6xl mb-2">{img.emoji}</div>
                <div className="text-white/80 text-xs font-medium text-center px-2">{img.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
        {/* Lightbox */}
        <AnimatePresence>
          {lightboxImg && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
              onClick={() => setLightboxImg(null)}
            >
              <div className="text-center text-white">
                <div className="text-8xl mb-4">🍽️</div>
                <p className="text-2xl font-serif">{lightboxImg}</p>
                <p className="text-white/50 text-sm mt-2">Click to close</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <Badge className="bg-primary/10 text-primary mb-4">Customer Reviews</Badge>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-4">What Our Family Says</h2>
            <div className="flex items-center justify-center gap-3 mb-2">
              <StarRating rating={4.3} size="lg" />
              <span className="text-4xl font-bold text-secondary font-serif">4.3</span>
            </div>
            <p className="text-muted-foreground">Based on Google Reviews</p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={reviewIdx}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="bg-card border border-border rounded-2xl p-8 shadow-sm"
              >
                <StarRating rating={REVIEWS[reviewIdx].rating} />
                <p className="text-foreground/80 leading-relaxed mt-4 mb-6 text-lg italic">
                  "{REVIEWS[reviewIdx].text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    {REVIEWS[reviewIdx].avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{REVIEWS[reviewIdx].name}</p>
                    <p className="text-sm text-muted-foreground">{REVIEWS[reviewIdx].date}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-2 mt-6">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setReviewIdx(i)}
                  className={`h-2 rounded-full transition-all ${i === reviewIdx ? "w-8 bg-primary" : "w-2 bg-border"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LOYALTY */}
      <section id="loyalty" className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <Badge className="bg-primary/10 text-primary mb-4">Loyalty Rewards</Badge>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-4">More You Eat, More You Earn</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Every visit brings you closer to exciting rewards. Join thousands of loyal Dosa fans!</p>
          </motion.div>
          <div className="max-w-lg mx-auto">
            <LoyaltyChecker />
          </div>
        </div>
      </section>

      {/* HOURS */}
      <section id="hours" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Badge className="bg-primary/10 text-primary mb-4">Opening Hours</Badge>
              <h2 className="text-4xl font-serif font-bold text-secondary mb-6">When We're Open</h2>

              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 font-medium ${status.open ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                <div className={`h-2 w-2 rounded-full ${status.open ? "bg-green-500 animate-pulse" : "bg-red-500"}`} />
                {status.label} — {status.sub}
              </div>

              <div className="space-y-3">
                {HOURS.map((h) => (
                  <div
                    key={h.day}
                    className={`flex items-center justify-between p-4 rounded-xl border ${
                      h.day === today ? "border-primary bg-primary/5 font-semibold" : "border-border bg-card"
                    }`}
                  >
                    <span className="text-foreground">{h.day}</span>
                    <div className="text-right text-sm text-muted-foreground">
                      <div>{h.morning}</div>
                      <div>{h.evening}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Badge className="bg-primary/10 text-primary mb-4">Find Us</Badge>
              <h2 className="text-4xl font-serif font-bold text-secondary mb-6">Our Location</h2>

              <div className="bg-card border border-border rounded-2xl overflow-hidden mb-6">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.5!2d78.4!3d17.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9184aa8ae6d5%3A0x30311cbaa4a8f41d!2sPancha%20Kattu%20Dosa!5e0!3m2!1sen!2sin!4v1"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Plot no 58, 59, Guttala Begumpet</p>
                    <p className="text-muted-foreground">Kavuri Hills, Jubilee Hills, Hyderabad 500081</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                  <a href="tel:+919704547536" className="hover:text-primary transition-colors">+91 97045 47536</a>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <a href="https://maps.app.goo.gl/whJGAkqwJHoqd5Ar7" target="_blank" rel="noopener noreferrer">
                  <Button className="bg-primary text-white hover:bg-primary/90">Get Directions</Button>
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="border-green-500 text-green-600 hover:bg-green-50 flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </Button>
                </a>
              </div>

              <div className="mt-6 p-4 bg-muted/50 rounded-xl border border-border text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-1">Parking</p>
                <p>Street parking available on both sides of the road. Easy access from the main road.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <Badge className="bg-primary/10 text-primary mb-4">Contact Us</Badge>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-4">Get in Touch</h2>
            <p className="text-muted-foreground">We'd love to hear from you. Drop us a message below!</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="space-y-6">
                <a href="tel:+919704547536" className="flex items-center gap-4 p-5 bg-card border border-border rounded-xl hover:border-primary/40 transition-colors group">
                  <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Call Us</p>
                    <p className="text-muted-foreground">+91 97045 47536</p>
                  </div>
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-5 bg-card border border-border rounded-xl hover:border-green-400 transition-colors group">
                  <div className="h-12 w-12 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-green-200 transition-colors">
                    <MessageCircle className="h-6 w-6 text-green-600 fill-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">WhatsApp Order</p>
                    <p className="text-muted-foreground">Tap to order instantly</p>
                  </div>
                </a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              {contactSent ? (
                <div className="text-center py-12 bg-card border border-border rounded-2xl">
                  <div className="text-5xl mb-4">🙏</div>
                  <h3 className="text-xl font-serif font-bold text-secondary">Message Received!</h3>
                  <p className="text-muted-foreground mt-2">We'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4 bg-card border border-border rounded-2xl p-6">
                  <Input
                    placeholder="Your Name *"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    required
                  />
                  <Input
                    placeholder="Phone Number *"
                    type="tel"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    required
                  />
                  <Input
                    placeholder="Email (optional)"
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  />
                  <Textarea
                    placeholder="Your Message *"
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    required
                    rows={4}
                  />
                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3"
                    disabled={submitContact.isPending}
                  >
                    {submitContact.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
