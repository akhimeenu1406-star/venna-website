"use client";

import { motion } from "framer-motion";

const dishes = [
  { name: "Benne Masala Dosa", img: "/benne.png" },
  { name: "Garlic Masala Dosa", img: "/garlic.png" },
  { name: "Benne Thatte Idli", img: "/idli.png" },
  { name: "Filter Kaapi", img: "/coffee.png" },
];

const reviews = [
  "Crispy, buttery perfection.",
  "Authentic Bangalore taste.",
  "Simple, comforting, and consistent.",
];

export default function VennaLuxurySite() {
  return (
    <div className="bg-black text-white font-serif overflow-x-hidden">

      {/* HERO */}
      <section className="h-screen flex items-center justify-center relative">
        <motion.div
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1589308078059-be1415eab4c3')] bg-cover bg-center"
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="text-center z-10">
          <h1 className="text-6xl md:text-8xl tracking-wide">VENNA</h1>
          <p className="text-xl mt-4 tracking-widest">
            HERITAGE BANGALORE DOSA CAFE
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="py-28 text-center max-w-3xl mx-auto px-6">
        <h2 className="text-5xl mb-6">The Art of Benne Dosa</h2>
        <p className="text-gray-300 leading-relaxed">
          Crisp edges, soft center, and rich butter — inspired by Bangalore’s timeless tiffin culture.
        </p>
      </section>

      {/* SNEAK PEEK */}
      <section className="py-32 px-6 md:px-20">
        <h2 className="text-4xl text-center mb-20 tracking-wide">
          A Sneak Peek at Our Dishes
        </h2>

        <div className="space-y-24">
          {dishes.map((dish, i) => (
            <div
              key={i}
              className="flex items-center justify-between max-w-5xl mx-auto"
            >
              <motion.h3
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="text-2xl md:text-3xl"
              >
                {dish.name}
              </motion.h3>

              <motion.img
                src={dish.img}
                className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-xl shadow-lg"
                initial={{ scale: 1, opacity: 1 }}
                whileInView={{ scale: [1, 1.05, 1.1], opacity: [1, 1, 0] }}
                transition={{ duration: 5 }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-28 text-center max-w-3xl mx-auto px-6">
        <h2 className="text-4xl mb-12">What People Feel</h2>

        <div className="space-y-6 text-gray-300 italic">
          {reviews.map((review, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.2 }}
            >
              “{review}”
            </motion.p>
          ))}
        </div>
      </section>

      {/* LOCATION */}
      <section className="py-28 px-6 md:px-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h2 className="text-4xl mb-8">Location & Contact</h2>

            <p className="text-gray-300 leading-relaxed mb-6">
              Ground Floor, Cluster Serilingampally 26, Twin Diamond Apartment,
              Diamond Block, Rd Number 13, Alkapur Township, Puppalguda,
              Hyderabad, Telangana 500089
            </p>

            <p className="text-gray-400 mb-2">
              Timings: 7:00 AM – 10:30 PM
            </p>

            <p className="text-gray-400">
              Contact: +91 XXXXX XXXXX
            </p>
          </div>

          <div className="w-full h-[350px] md:h-[400px] rounded-2xl overflow-hidden border border-white/10">
            <iframe
              src="https://www.google.com/maps?q=Puppalguda Hyderabad&output=embed"
              className="w-full h-full"
              loading="lazy"
            />
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-500 text-sm border-t border-white/10">
        © 2026 Venna Heritage Bangalore Dosa Cafe
      </footer>

    </div>
  );
}