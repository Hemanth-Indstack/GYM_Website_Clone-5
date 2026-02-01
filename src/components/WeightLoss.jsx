import { motion } from "framer-motion";
import { flipInX } from "../animations/variants";

export default function WeightLoss() {
  return (
    <section
      id="weight"
      className="py-32 bg-cover bg-center"
      style={{
        backgroundImage:
          "url(https://tse1.explicit.bing.net/th/id/OIP.AEjRZFQ5dIdyP-fR4Z2qTQHaE8?w=1254&h=836&rs=1&pid=ImgDetMain&o=7&rm=3)",
      }}
    >
      <div className="bg-white/90 max-w-5xl mx-auto p-16 text-center">
        <motion.h2
          variants={flipInX}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl font-bold"
        >
          Weight loss guaranteed
        </motion.h2>
        <p className="mt-6 text-gray-700">
          Build healthy habits with structured programs that work.
        </p>
      </div>
    </section>
  );
}
