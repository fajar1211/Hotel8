import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, MapPin, Star, Camera, Users, Wifi, Car, Clock } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import CounterAnimation from "@/components/CounterAnimation";
import hotelExterior from "@/assets/hotel-exterior.jpg";
import hotelPool from "@/assets/hotel-pool.png";
import hotelRoom from "@/assets/hotel-room.jpg";
import hotelRestaurant from "@/assets/hotel-restaurant.jpg";

const GoldParticles = () => {
  const [particles] = useState(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 8 + 6,
      delay: Math.random() * 5,
    }))
  );
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: "radial-gradient(circle, hsl(32, 48%, 65%) 0%, transparent 70%)",
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0, 0.8, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

const Home = () => {
  const [heroOffset, setHeroOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => setHeroOffset(window.scrollY * 0.3);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main>
      {/* HERO */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0" style={{ transform: `translateY(${heroOffset}px)` }}>
          <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2 h-full">
            <div className="relative overflow-hidden">
              <img src={hotelExterior} alt="Yes Hotel Exterior" className="w-full h-full object-cover animate-ken-burns" />
            </div>
            <div className="relative overflow-hidden hidden md:block">
              <img src={hotelPool} alt="Yes Hotel Pool" className="w-full h-full object-cover animate-ken-burns" style={{ animationDelay: "10s" }} />
              {/* Water ripple overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-pool-blue/20 to-transparent">
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1/2"
                  style={{ background: "linear-gradient(0deg, hsl(205 100% 82% / 0.15), transparent)" }}
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/30 to-charcoal/70" />
        </div>

        <GoldParticles />

        <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <motion.div
              className="w-20 h-[1px] mx-auto mb-8"
              style={{ background: "linear-gradient(90deg, transparent, hsl(32, 48%, 65%), transparent)" }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-cream leading-tight max-w-5xl">
              Yes Hotel – Where Every Stay Becomes an{" "}
              <span className="gold-text">Unforgettable Story</span>
            </h1>
            <p className="font-body text-cream/70 text-lg md:text-xl mt-6 tracking-widest uppercase">
              Pontianak's Most Exclusive Urban Sanctuary
            </p>
            <motion.div
              className="w-20 h-[1px] mx-auto mt-8"
              style={{ background: "linear-gradient(90deg, transparent, hsl(32, 48%, 65%), transparent)" }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 0.8 }}
            />
          </motion.div>

          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-12 gold-gradient px-8 py-4 rounded-full text-charcoal font-body font-semibold tracking-wider uppercase text-sm hover:opacity-90 transition-all gold-glow"
          >
            Discover More
          </motion.a>

          <motion.div
            className="absolute bottom-8"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="text-cream/50" size={28} />
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-4 block">Tentang Kami</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
                Selamat Datang di <span className="gold-text">Yes Hotel</span>
              </h2>
              <p className="font-body text-muted-foreground leading-relaxed">
                Pengalaman menginap Anda tak akan terlupakan berkat pelayanan istimewa yang disertai berbagai fasilitas pendukung untuk kenyamanan Anda. Resepsionis siap 24 jam untuk melayani check-in, check-out, dan segala kebutuhan Anda selama menginap.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <AnimatedSection delay={200}>
              <div className="relative overflow-hidden rounded-2xl group">
                <img src={hotelExterior} alt="Yes Hotel" className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span className="font-display text-cream text-xl">Arsitektur Modern</span>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={400}>
              <div className="relative overflow-hidden rounded-2xl group">
                <img src={hotelPool} alt="Pool" className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span className="font-display text-cream text-xl">Kolam Renang Eksklusif</span>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-padding bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, hsl(32,48%,65%) 1px, transparent 0)", backgroundSize: "40px 40px" }} />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-4 block">Keunggulan Kami</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-cream">
                Mengapa Memilih <span className="gold-text">Yes Hotel?</span>
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: MapPin, title: "Lokasi Strategis", desc: "Terletak di pusat kota Pontianak, dekat dengan berbagai destinasi wisata dan pusat bisnis." },
              { icon: Star, title: "Fasilitas Modern", desc: "Kolam renang besar, pusat kebugaran, dan ruang pertemuan berstandar internasional." },
              { icon: Camera, title: "Pemandangan Kota", desc: "Nikmati pemandangan kota Pontianak yang memukau dari kamar Anda." },
              { icon: Users, title: "Pelayanan Prima", desc: "Tim profesional kami siap melayani Anda 24 jam penuh dengan sepenuh hati." },
              { icon: Wifi, title: "Fasilitas Event & Bisnis", desc: "Ruang pertemuan lengkap dengan peralatan modern untuk kebutuhan bisnis Anda." },
              { icon: Car, title: "Parkir Gratis", desc: "Area parkir luas dan aman tersedia gratis untuk seluruh tamu hotel." },
            ].map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 100}>
                <div className="glass-dark p-8 rounded-2xl group hover:gold-glow transition-all duration-500">
                  <item.icon className="text-primary mb-4" size={28} />
                  <h3 className="font-display text-xl font-semibold text-cream mb-2">{item.title}</h3>
                  <p className="font-body text-cream/50 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section-padding bg-background">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { end: 5000, suffix: "+", label: "Tamu Bahagia" },
              { end: 120, suffix: "+", label: "Kamar Mewah" },
              { end: 15, suffix: "+", label: "Spot Instagramable" },
              { end: 24, suffix: "/7", label: "Layanan Nonstop" },
            ].map((s) => (
              <AnimatedSection key={s.label}>
                <div>
                  <CounterAnimation end={s.end} suffix={s.suffix} />
                  <p className="font-body text-sm text-muted-foreground mt-2 tracking-wider uppercase">{s.label}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAMMABLE GALLERY */}
      <section className="section-padding bg-card">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-4 block">Follow Us @yeshotelpontianak</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
                Momen <span className="gold-text">Instagramable</span>
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[hotelPool, hotelExterior, hotelRoom, hotelRestaurant, hotelExterior, hotelPool, hotelRestaurant, hotelRoom].map((img, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <div className="relative overflow-hidden rounded-xl aspect-square group cursor-pointer">
                  <img src={img} alt={`Instagram ${i + 1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-all duration-500 flex items-center justify-center">
                    <Camera className="text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-500" size={28} />
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 overflow-hidden">
        <img src={hotelPool} alt="Pool" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-charcoal/70" />
        <div className="relative z-10 text-center px-6">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-cream mb-6">
              Siap Untuk Pengalaman <span className="gold-text">Tak Terlupakan?</span>
            </h2>
            <p className="font-body text-cream/60 max-w-xl mx-auto mb-8">
              Pesan kamar Anda sekarang dan rasakan kemewahan sejati di jantung kota Pontianak.
            </p>
            <a
              href="https://wa.me/62561123456"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block gold-gradient px-10 py-4 rounded-full text-charcoal font-body font-semibold tracking-wider uppercase text-sm hover:opacity-90 transition-all gold-glow"
            >
              Book Your Stay
            </a>
          </AnimatedSection>
        </div>
      </section>

      {/* FLOATING BOOK BUTTON */}
      <a
        href="https://wa.me/62561123456"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 gold-gradient px-6 py-3 rounded-full text-charcoal font-body font-semibold text-sm tracking-wider shadow-xl hover:opacity-90 transition-all gold-glow animate-float flex items-center gap-2"
      >
        <Clock size={16} />
        Book Your Stay
      </a>
    </main>
  );
};

export default Home;
