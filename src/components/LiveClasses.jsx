import { motion } from "framer-motion";
import { popFromUp, popFromDown } from "../animations/variants";

const cards = [
  {
    title: "Personal Training",
    img: "https://images.stockcake.com/public/e/d/e/ede6a527-4989-445f-a1f4-32c1161dc4a6_large/gym-training-session-stockcake.jpg",
    height: "h-[520px]",
    offset: "-mt-12", // visually UP
    animation: popFromDown,
  },
  {
    title: "Fitness Classes",
    img: "https://images.pexels.com/photos/8436426/pexels-photo-8436426.jpeg?cs=srgb&dl=pexels-yankrukov-8436426.jpg&fm=jpg",
    height: "h-[480px]",
    offset: "mt-12", // visually DOWN
    animation: popFromUp,
  },
  {
    title: "Combine Activities",
    img: "https://wallpaperaccess.com/full/9089887.png",
    height: "h-[560px]",
    offset: "-mt-16",
    animation: popFromDown,
  },
  {
    title: "Boxing Classes",
    img: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed",
    height: "h-[500px]",
    offset: "mt-16",
    animation: popFromUp,
  },
];

export default function LiveClasses() {
  return (
    <section id="classes" className="bg-gray-100 py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          variants={popFromDown}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl font-bold mb-24 text-center"
        >
          Discover our live classes
        </motion.h2>

        <div className="grid md:grid-cols-4 gap-8 items-start">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              variants={c.animation}
              custom={i * 0.15}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`bg-white overflow-hidden ${c.height} ${c.offset}`}
            >
              {/* IMAGE */}
              <div className="relative h-[65%]">
                <img
                  src={c.img}
                  alt={c.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute bottom-0 w-full bg-black/70 text-white py-3 text-center text-sm tracking-wide">
                  {c.title}
                </div>
              </div>

              {/* TEXT */}
              <div className="p-6 text-sm text-gray-600 leading-relaxed">
                Experience guided sessions designed for real progress and balance.
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
