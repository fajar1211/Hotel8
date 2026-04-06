import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import hotelPool from "@/assets/hotel-pool.png";
import hotelGym from "@/assets/hotel-gym.jpg";
import hotelMeeting from "@/assets/hotel-meeting.jpg";
import hotelRestaurant from "@/assets/hotel-restaurant.jpg";
import hotelRoom from "@/assets/hotel-room.jpg";
import { Waves, Dumbbell, Users, Utensils, Bed, Car, Wifi, Clock } from "lucide-react";

const facilities = [
  { icon: Waves, title: "Kolam Renang", desc: "Kolam renang besar bergaya infinity dengan pemandangan tropis – spot Instagramable #1 di Yes Hotel.", img: hotelPool },
  { icon: Dumbbell, title: "Pusat Kebugaran", desc: "Dilengkapi peralatan fitness modern untuk menjaga kesehatan Anda selama menginap.", img: hotelGym },
  { icon: Users, title: "Ruang Pertemuan", desc: "Ruang pertemuan berstandar internasional dengan kapasitas hingga 200 orang.", img: hotelMeeting },
  { icon: Utensils, title: "Restoran", desc: "Hidangan lokal Kalimantan Barat hingga internasional, disajikan dalam suasana elegan.", img: hotelRestaurant },
  { icon: Bed, title: "Kamar Nyaman", desc: "AC, TV layar datar, WiFi gratis, kamar mandi pribadi dengan amenities premium.", img: hotelRoom },
];

const services = [
  { icon: Clock, label: "Layanan Kamar 24 Jam" },
  { icon: Car, label: "Parkir Gratis" },
  { icon: Wifi, label: "WiFi Gratis" },
  { icon: Users, label: "Concierge" },
];

const Facilities = () => (
  <main>
    <section className="relative h-[60vh] overflow-hidden">
      <img src={hotelPool} alt="Facilities" className="w-full h-full object-cover animate-ken-burns" />
      <div className="absolute inset-0 bg-charcoal/60" />
      <div className="absolute inset-0 flex items-center justify-center text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          <span className="font-body text-sm tracking-[0.3em] uppercase text-primary block mb-4">Fasilitas</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-cream">Facilities & <span className="gold-text">Amenities</span></h1>
        </motion.div>
      </div>
    </section>

    {/* Services Bar */}
    <section className="bg-charcoal py-8">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-8 px-6">
        {services.map((s) => (
          <div key={s.label} className="flex items-center gap-2 text-cream/60">
            <s.icon size={18} className="text-primary" />
            <span className="font-body text-sm">{s.label}</span>
          </div>
        ))}
      </div>
    </section>

    {/* Facility Cards */}
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-4 block">Fasilitas Unggulan</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
              Fasilitas dan Layanan <span className="gold-text">Unggulan</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="space-y-16">
          {facilities.map((f, i) => (
            <AnimatedSection key={f.title} delay={i * 150}>
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}>
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative overflow-hidden rounded-2xl group">
                    <img src={f.img} alt={f.title} className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" width={1920} height={1080} />
                  </div>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <f.icon className="text-primary mb-4" size={32} />
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">{f.title}</h3>
                  <p className="font-body text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </main>
);

export default Facilities;
