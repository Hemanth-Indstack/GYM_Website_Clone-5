import { motion } from "framer-motion";
import {
  fadeUp,
  fadeDown,
  scaleIn,
  staggerContainer,
} from "../animations/variants";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center overflow-hidden"
    >
      {/* BACKGROUND IMAGE (SUBTLE MOTION) */}
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1554284126-aa88f22d8b74)",
        }}
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/50" />

      {/* CONTENT */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white"
      >
        {/* HEADLINE */}
        <motion.h1
          variants={fadeUp}
          className="text-4xl md:text-6xl font-bold leading-tight"
        >
          Sports and wellness the way you want it – in one membership
        </motion.h1>

        {/* SUBTEXT */}
        <motion.p
          variants={fadeUp}
          className="mt-6 text-lg max-w-3xl mx-auto"
        >
          Workout whenever, wherever and however you like – indoors, outdoors and
          online.
        </motion.p>

        {/* CTA BUTTONS */}
        <motion.div
          variants={fadeDown}
          className="mt-12 flex flex-col md:flex-row justify-center gap-6"
        >
          <motion.a
            variants={scaleIn}
            className="px-8 py-3 rounded-full bg-purple-600 text-white"
          >
            Discover locations
          </motion.a>

          <motion.a
            variants={scaleIn}
            className="px-8 py-3 rounded-full border border-white"
          >
            View memberships
          </motion.a>
        </motion.div>

        {/* CATEGORY BLOCKS */}
        <motion.div
          variants={fadeUp}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {["Yoga", "Fitness", "Pilates", "Dance"].map((item, i) => (
            <motion.div
              key={item}
              variants={scaleIn}
              className="bg-purple-600/80 py-6 rounded-sm tracking-wide"
            >
              <h4 className="text-lg">{item}</h4>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
