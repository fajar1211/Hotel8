import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import hotelRestaurant from "@/assets/hotel-restaurant.jpg";
import { Utensils, Coffee, Wine, Clock } from "lucide-react";

const menuHighlights = [
  { title: "Sarapan Pagi", time: "06:00 – 10:00", desc: "Buffet sarapan lengkap dengan pilihan masakan lokal dan internasional.", icon: Coffee },
  { title: "Makan Siang", time: "11:30 – 14:30", desc: "Hidangan spesial Kalimantan Barat dan menu internasional.", icon: Utensils },
  { title: "Makan Malam", time: "18:00 – 22:00", desc: "Fine dining experience dengan suasana romantis dan candlelight.", icon: Wine },
  { title: "Room Service", time: "24 Jam", desc: "Layanan kamar sepanjang hari untuk kenyamanan Anda.", icon: Clock },
];

const specialties = [
  "Hidangan Laut Segar Kalimantan",
  "Nasi Goreng Spesial Yes Hotel",
  "Sate Lilit & Ayam Betutu",
  "Dessert Fusion Tropical",
  "Jus Segar & Smoothie Bowl",
  "Afternoon Tea Set Premium",
];

const Dining = () => (
  <main>
    <section className="relative h-[60vh] overflow-hidden">
      <img src={hotelRestaurant} alt="Dining" className="w-full h-full object-cover animate-ken-burns" />
      <div className="absolute inset-0 bg-charcoal/60" />
      <div className="absolute inset-0 flex items-center justify-center text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          <span className="font-body text-sm tracking-[0.3em] uppercase text-primary block mb-4">Kuliner</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-cream">Dining <span className="gold-text">Experiences</span></h1>
        </motion.div>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
              Restoran <span className="gold-text">Yes Hotel</span>
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed">
              Nikmati perpaduan cita rasa lokal Kalimantan Barat dan internasional yang disajikan dengan penuh cinta oleh chef berpengalaman kami, dalam suasana restoran yang elegan dan nyaman.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {menuHighlights.map((m, i) => (
            <AnimatedSection key={m.title} delay={i * 100}>
              <div className="bg-card border border-border p-8 rounded-2xl text-center hover:gold-glow transition-all duration-500 h-full">
                <m.icon className="text-primary mx-auto mb-4" size={28} />
                <h3 className="font-display text-xl font-semibold text-foreground mb-1">{m.title}</h3>
                <span className="font-body text-xs text-primary tracking-wider">{m.time}</span>
                <p className="font-body text-muted-foreground text-sm mt-4 leading-relaxed">{m.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative overflow-hidden rounded-2xl">
              <img src={hotelRestaurant} alt="Restaurant Interior" className="w-full h-96 object-cover" loading="lazy" width={1920} height={1080} />
            </div>
            <div>
              <span className="font-body text-sm tracking-[0.3em] uppercase text-primary block mb-2">Menu Spesial</span>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">Hidangan Istimewa Kami</h3>
              <div className="space-y-4">
                {specialties.map((s, i) => (
                  <div key={s} className="flex items-center gap-4">
                    <span className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center text-charcoal font-body text-sm font-bold">{i + 1}</span>
                    <span className="font-body text-foreground">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </main>
);

export default Dining;
