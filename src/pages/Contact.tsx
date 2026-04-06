import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import hotelExterior from "@/assets/hotel-exterior.jpg";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  return (
    <main>
      <section className="relative h-[60vh] overflow-hidden">
        <img src={hotelExterior} alt="Contact" className="w-full h-full object-cover animate-ken-burns" />
        <div className="absolute inset-0 bg-charcoal/60" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <span className="font-body text-sm tracking-[0.3em] uppercase text-primary block mb-4">Hubungi Kami</span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-cream">Contact & <span className="gold-text">Location</span></h1>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <AnimatedSection>
                <span className="font-body text-sm tracking-[0.3em] uppercase text-primary block mb-2">Informasi</span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">Hubungi <span className="gold-text">Yes Hotel</span></h2>

                <div className="space-y-6">
                  {[
                    { icon: MapPin, label: "Alamat", value: "Jl. Imam Bonjol No. 999, Pontianak, Kalimantan Barat, Indonesia" },
                    { icon: Phone, label: "Telepon", value: "+62 561 123 456" },
                    { icon: Mail, label: "Email", value: "info@yeshotel.id" },
                    { icon: Clock, label: "Check-in / Check-out", value: "14:00 / 12:00" },
                  ].map((c) => (
                    <div key={c.label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
                        <c.icon size={18} className="text-charcoal" />
                      </div>
                      <div>
                        <p className="font-body text-sm text-muted-foreground">{c.label}</p>
                        <p className="font-body text-foreground font-medium">{c.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <a
                  href="https://wa.me/62561123456"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 gold-gradient px-8 py-3 rounded-full text-charcoal font-body font-semibold text-sm tracking-wider uppercase hover:opacity-90 transition-all gold-glow"
                >
                  <MessageCircle size={16} /> Chat via WhatsApp
                </a>
              </AnimatedSection>
            </div>

            {/* Contact Form */}
            <AnimatedSection delay={200}>
              <div className="bg-card border border-border p-8 md:p-10 rounded-2xl">
                <h3 className="font-display text-2xl font-bold text-foreground mb-6">Kirim Pesan</h3>
                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="font-body text-sm text-muted-foreground block mb-2">Nama Lengkap</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-background border border-border px-4 py-3 rounded-lg font-body text-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-body text-sm text-muted-foreground block mb-2">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-background border border-border px-4 py-3 rounded-lg font-body text-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-body text-sm text-muted-foreground block mb-2">No. Telepon</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-background border border-border px-4 py-3 rounded-lg font-body text-foreground focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-body text-sm text-muted-foreground block mb-2">Pesan</label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-background border border-border px-4 py-3 rounded-lg font-body text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                    />
                  </div>
                  <button type="submit" className="w-full gold-gradient py-3 rounded-lg font-body font-semibold text-charcoal tracking-wider uppercase text-sm hover:opacity-90 transition-all gold-glow">
                    Kirim Pesan
                  </button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="h-[400px] relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.8174454752147!2d109.33999277411785!3d-0.02170699999687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e1d59438dd8e6e7%3A0x3d67b4e2d9e72e0!2sPontianak%2C%20Kota%20Pontianak%2C%20Kalimantan%20Barat!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Yes Hotel Pontianak Location"
        />
      </section>
    </main>
  );
};

export default Contact;
