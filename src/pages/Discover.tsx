import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import tuguKhatulistiwa from "@/assets/tugu-khatulistiwa.jpg";
import hotelExterior from "@/assets/hotel-exterior.jpg";
import { MapPin, Compass, UtensilsCrossed } from "lucide-react";

const attractions = [
  { name: "Tugu Khatulistiwa", desc: "Monumen ikonik yang menandai garis khatulistiwa, hanya beberapa menit dari hotel." },
  { name: "Keraton Kadriyah", desc: "Istana bersejarah Kesultanan Pontianak dengan arsitektur tradisional Melayu yang memukau." },
  { name: "Museum Kalimantan Barat", desc: "Pelajari sejarah dan budaya Kalimantan Barat melalui koleksi artefak yang kaya." },
  { name: "Rumah Radakng", desc: "Rumah adat Dayak terbesar di dunia, simbol kebudayaan Kalimantan Barat." },
  { name: "Jembatan Kapuas", desc: "Jembatan megah yang melintasi Sungai Kapuas, sempurna untuk foto golden hour." },
  { name: "Pasar Tradisional", desc: "Jelajahi pasar tradisional Pontianak untuk merasakan kehidupan lokal yang autentik." },
];

const culinary = [
  { name: "Rumah Makan Kepiting", desc: "Kepiting saus Pontianak yang legendaris, wajib dicoba bagi pecinta seafood." },
  { name: "Mie Tiaw Khas Pontianak", desc: "Mie tiaw goreng dan kuah khas Pontianak yang terkenal hingga mancanegara." },
  { name: "Pisang Geprek", desc: "Camilan khas Pontianak yang unik dan menggugah selera." },
  { name: "Kedai Kopi Tiam", desc: "Kopi tradisional khas Pontianak dengan suasana tempo dulu yang autentik." },
  { name: "Warung Kopi Lokal", desc: "Nikmati kopi robusta Kalimantan dengan suasana santai khas warung kopi." },
];

const Discover = () => (
  <main>
    <section className="relative h-[60vh] overflow-hidden">
      <img src={tuguKhatulistiwa} alt="Pontianak" className="w-full h-full object-cover animate-ken-burns" />
      <div className="absolute inset-0 bg-charcoal/60" />
      <div className="absolute inset-0 flex items-center justify-center text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          <span className="font-body text-sm tracking-[0.3em] uppercase text-primary block mb-4">Jelajahi</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-cream">Discover <span className="gold-text">Pontianak</span></h1>
        </motion.div>
      </div>
    </section>

    {/* Travel Guide */}
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
              Panduan <span className="gold-text">Perjalanan</span>
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed">
              Pontianak, ibu kota Kalimantan Barat, terkenal sebagai Kota Khatulistiwa. Kota ini menawarkan perpaduan unik antara budaya Melayu, Dayak, dan Tionghoa yang tercermin dalam arsitektur, kuliner, dan tradisi masyarakatnya.
            </p>
          </div>
        </AnimatedSection>

        {/* Attractions */}
        <AnimatedSection>
          <div className="flex items-center gap-3 mb-8">
            <Compass className="text-primary" size={28} />
            <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">Atraksi Wisata Terdekat</h3>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {attractions.map((a, i) => (
            <AnimatedSection key={a.name} delay={i * 100}>
              <div className="bg-card border border-border p-8 rounded-2xl hover:gold-glow transition-all duration-500 h-full">
                <MapPin className="text-primary mb-3" size={20} />
                <h4 className="font-display text-lg font-semibold text-foreground mb-2">{a.name}</h4>
                <p className="font-body text-muted-foreground text-sm leading-relaxed">{a.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Culinary */}
        <AnimatedSection>
          <div className="flex items-center gap-3 mb-8">
            <UtensilsCrossed className="text-primary" size={28} />
            <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">Pilihan Kuliner Pontianak</h3>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {culinary.map((c, i) => (
            <AnimatedSection key={c.name} delay={i * 100}>
              <div className="bg-card border border-border p-8 rounded-2xl hover:gold-glow transition-all duration-500 h-full">
                <UtensilsCrossed className="text-primary mb-3" size={20} />
                <h4 className="font-display text-lg font-semibold text-foreground mb-2">{c.name}</h4>
                <p className="font-body text-muted-foreground text-sm leading-relaxed">{c.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="relative py-32 overflow-hidden">
      <img src={hotelExterior} alt="Yes Hotel" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-charcoal/70" />
      <div className="relative z-10 text-center px-6">
        <AnimatedSection>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-cream mb-4">
            Jelajahi Pontianak dari <span className="gold-text">Yes Hotel</span>
          </h2>
          <p className="font-body text-cream/60 max-w-xl mx-auto mb-8">
            Lokasi strategis kami menjadikan Yes Hotel titik awal sempurna untuk menjelajahi keindahan Kota Khatulistiwa.
          </p>
        </AnimatedSection>
      </div>
    </section>
  </main>
);

export default Discover;
