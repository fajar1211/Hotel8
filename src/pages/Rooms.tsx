import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import hotelRoom from "@/assets/hotel-room.jpg";
import hotelPool from "@/assets/hotel-pool.png";
import { Wifi, Tv, Wind, Bath, Coffee, Users } from "lucide-react";

const rooms = [
  {
    name: "Deluxe Room",
    desc: "Kamar luas dengan pemandangan kota, dilengkapi AC, TV layar datar, WiFi gratis, dan kamar mandi pribadi dengan perlengkapan mandi premium.",
    price: "Mulai IDR 650.000",
    img: hotelRoom,
    features: ["32 m²", "King Bed", "City View"],
  },
  {
    name: "Executive Suite",
    desc: "Suite eksklusif dengan ruang tamu terpisah, balkon pribadi, dan akses langsung ke fasilitas premium hotel.",
    price: "Mulai IDR 1.200.000",
    img: hotelRoom,
    features: ["48 m²", "King Bed", "Pool View"],
  },
  {
    name: "Presidential Suite",
    desc: "Pengalaman kemewahan tertinggi dengan ruang tamu mewah, jacuzzi pribadi, dan layanan butler 24 jam.",
    price: "Mulai IDR 2.500.000",
    img: hotelRoom,
    features: ["85 m²", "King Bed", "Panoramic View"],
  },
];

const amenities = [
  { icon: Wifi, label: "WiFi Gratis" },
  { icon: Tv, label: "TV Layar Datar" },
  { icon: Wind, label: "AC" },
  { icon: Bath, label: "Kamar Mandi Pribadi" },
  { icon: Coffee, label: "Coffee Maker" },
  { icon: Users, label: "Layanan Kamar 24 Jam" },
];

const Rooms = () => (
  <main>
    {/* Hero */}
    <section className="relative h-[60vh] overflow-hidden">
      <img src={hotelRoom} alt="Rooms" className="w-full h-full object-cover animate-ken-burns" />
      <div className="absolute inset-0 bg-charcoal/60" />
      <div className="absolute inset-0 flex items-center justify-center text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          <span className="font-body text-sm tracking-[0.3em] uppercase text-primary block mb-4">Akomodasi</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-cream">Rooms & <span className="gold-text">Suites</span></h1>
        </motion.div>
      </div>
    </section>

    {/* Room Amenities Bar */}
    <section className="bg-charcoal py-8">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-8 px-6">
        {amenities.map((a) => (
          <div key={a.label} className="flex items-center gap-2 text-cream/60">
            <a.icon size={18} className="text-primary" />
            <span className="font-body text-sm">{a.label}</span>
          </div>
        ))}
      </div>
    </section>

    {/* Room Cards */}
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto space-y-20">
        {rooms.map((room, i) => (
          <AnimatedSection key={room.name} delay={i * 200}>
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}>
              <div className={`${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="relative overflow-hidden rounded-2xl group">
                  <img src={room.img} alt={room.name} className="w-full h-96 object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" width={1920} height={1080} />
                  <div className="absolute top-4 right-4 gold-gradient px-4 py-2 rounded-full">
                    <span className="font-body text-xs font-semibold text-charcoal">{room.price}</span>
                  </div>
                </div>
              </div>
              <div className={`${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <span className="font-body text-sm tracking-[0.3em] uppercase text-primary block mb-2">Tipe Kamar</span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">{room.name}</h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">{room.desc}</p>
                <div className="flex flex-wrap gap-3 mb-8">
                  {room.features.map((f) => (
                    <span key={f} className="bg-card border border-border px-4 py-2 rounded-full text-sm font-body text-foreground">{f}</span>
                  ))}
                </div>
                <a
                  href="https://wa.me/62561123456"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block gold-gradient px-8 py-3 rounded-full text-charcoal font-body font-semibold text-sm tracking-wider uppercase hover:opacity-90 transition-all gold-glow"
                >
                  Pesan Sekarang
                </a>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>

    {/* Pool highlight */}
    <section className="relative py-32 overflow-hidden">
      <img src={hotelPool} alt="Pool View" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-charcoal/60" />
      <div className="relative z-10 text-center px-6">
        <AnimatedSection>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-cream mb-4">
            Pemandangan <span className="gold-text">Kolam Renang</span>
          </h2>
          <p className="font-body text-cream/60 max-w-xl mx-auto">
            Nikmati kemewahan berenang di kolam renang besar kami dengan suasana tropis yang memukau.
          </p>
        </AnimatedSection>
      </div>
    </section>
  </main>
);

export default Rooms;
