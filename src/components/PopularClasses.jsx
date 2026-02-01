import { motion } from "framer-motion";
import { popFromUp, popFromDown } from "../animations/variants";

const classes = [
  {
    title: "Fitness Mix",
    text: "A balanced blend of strength and endurance training.",
    img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b",
    offset: "-mt-16",
    animation: popFromDown,
  },
  {
    title: "Core Training",
    text: "Focused sessions to build stability and power.",
    img: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1",
    offset: "mt-8",
    animation: popFromUp,
  },
  {
    title: "Cardio Classes",
    text: "High-energy workouts designed to burn calories fast.",
    img: "https://th.bing.com/th/id/OIP.Eh3dnAjqa1k1GPHcW1KvggHaE8?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    offset: "-mt-6",
    animation: popFromDown,
  },
  {
    title: "Personal Training",
    text: "One-on-one coaching tailored to your goals.",
    img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1",
    offset: "mt-14",
    animation: popFromUp,
  },
];

export default function PopularClasses() {
  return (
    <section
      id="popular"
      className="relative py-40 bg-cover bg-center"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1558611848-73f7eb4001a1)",
      }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/80" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* TITLE */}
        <motion.h2
          variants={popFromDown}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl text-white mb-24"
        >
          Popular Classes
        </motion.h2>

        {/* EDITORIAL BLOCKS */}
        <div className="grid md:grid-cols-4 gap-12 items-start">
          {classes.map((c, i) => (
            <motion.div
              key={c.title}
              variants={c.animation}
              custom={i * 0.15}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`text-white ${c.offset}`}
            >
              {/* IMAGE BLOCK */}
              <div className="relative h-44 mb-6 overflow-hidden">
                <img
                  src={c.img}
                  alt={c.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-90"
                />
              </div>

              {/* TEXT */}
              <h4 className="text-xl font-semibold mb-2">{c.title}</h4>
              <p className="text-sm text-gray-300 leading-relaxed mb-4">
                {c.text}
              </p>

              {/* UNDERLINE LINK */}
              <span className="inline-block border-b border-purple-400 text-sm tracking-wide pb-1">
                Learn more
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
