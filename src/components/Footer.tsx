import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => (
  <footer className="bg-charcoal text-cream/80">
    <div className="gold-line" />
    <div className="max-w-7xl mx-auto section-padding">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <h3 className="font-display text-2xl font-bold gold-text mb-4">YES HOTEL</h3>
          <p className="text-sm leading-relaxed text-cream/60 font-body">
            Pontianak's Most Exclusive Urban Sanctuary. Pengalaman menginap yang tak terlupakan.
          </p>
          <div className="flex gap-4 mt-6">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-cream/40 hover:text-primary transition-colors"><Facebook size={18} /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-cream/40 hover:text-primary transition-colors"><Instagram size={18} /></a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-cream/40 hover:text-primary transition-colors"><Youtube size={18} /></a>
          </div>
        </div>
        <div>
          <h4 className="font-display text-lg font-semibold text-cream mb-4">Quick Links</h4>
          <div className="flex flex-col gap-3">
            {[{ to: "/rooms", label: "Rooms & Suites" }, { to: "/facilities", label: "Facilities" }, { to: "/dining", label: "Dining" }, { to: "/discover", label: "Discover Pontianak" }, { to: "/contact", label: "Contact" }].map(l => (
              <Link key={l.to} to={l.to} className="text-sm text-cream/50 hover:text-primary transition-colors font-body">{l.label}</Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display text-lg font-semibold text-cream mb-4">Kontak</h4>
          <div className="flex flex-col gap-3 text-sm text-cream/50 font-body">
            <span className="flex items-center gap-2"><MapPin size={14} /> Jl. Imam Bonjol, Pontianak</span>
            <span className="flex items-center gap-2"><Phone size={14} /> +62 561 123 456</span>
            <span className="flex items-center gap-2"><Mail size={14} /> info@yeshotel.id</span>
          </div>
        </div>
        <div>
          <h4 className="font-display text-lg font-semibold text-cream mb-4">Newsletter</h4>
          <p className="text-sm text-cream/50 font-body mb-4">Dapatkan penawaran eksklusif terbaru.</p>
          <div className="flex">
            <input type="email" placeholder="Email Anda" className="flex-1 bg-cream/10 border border-cream/20 px-4 py-2 text-sm text-cream rounded-l-lg focus:outline-none focus:border-primary font-body" />
            <button className="gold-gradient px-4 py-2 text-sm font-semibold text-charcoal rounded-r-lg hover:opacity-90 transition-opacity font-body">Kirim</button>
          </div>
        </div>
      </div>
      <div className="gold-line mt-12 mb-6" />
      <p className="text-center text-xs text-cream/30 font-body">&copy; 2026 Yes Hotel Pontianak. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
