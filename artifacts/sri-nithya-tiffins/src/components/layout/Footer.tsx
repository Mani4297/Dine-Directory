import { Link } from "wouter";
import { Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-white py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-2xl font-serif font-bold text-accent mb-3">Sri Nithya Tiffins</h3>
          <p className="text-white/75 text-sm leading-relaxed">
            Authentic South Indian breakfast — fresh, affordable, and made with love. Serving Gachibowli's IT community since day one.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-3 text-accent">Find Us</h4>
          <div className="space-y-2 text-sm text-white/75">
            <div className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" /><span>6/1, Plot 17, Near Banjara Battery,<br />Gachibowli, Hyderabad 500032</span></div>
            <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /><span>+91 98765 00000</span></div>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-3 text-accent">Hours</h4>
          <div className="space-y-1 text-sm text-white/75">
            <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /><span>7:00 AM – 11:00 AM</span></div>
            <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /><span>4:00 PM – 9:00 PM</span></div>
            <p className="text-white/50 text-xs mt-1">Mon–Sun, all days</p>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between">
        <p className="text-xs text-white/50">© {new Date().getFullYear()} Sri Nithya Tiffins. All rights reserved.</p>
        <Link href="/admin" className="text-xs text-white/40 hover:text-accent transition-colors mt-2 md:mt-0">Admin</Link>
      </div>
    </footer>
  );
}
