import { motion } from "framer-motion";
import { fadeUp, imageReveal } from "../animations/variants";

const trainers = [
  "https://images.unsplash.com/photo-1550345332-09e3ac987658",
  "https://images.unsplash.com/photo-1605296867304-46d5465a13f1",
  "https://images.unsplash.com/photo-1548690312-e3b507d8c110",
  "https://media.istockphoto.com/id/1320611790/photo/personal-trainer-cheating-on-his-tired-female-client-to-see-if-she-can-continue-with-training.jpg?s=170667a&w=0&k=20&c=cKdVBVNpWd4tVz8oFopwkpTkaR7gujFn8kzRTLaJ52o=",
];

export default function Trainers() {
  return (
    <section id="trainers" className="py-32 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        {/* TEXT */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-6">Our Trainers</h2>
          <p className="text-gray-600 max-w-md">
            Certified professionals focused on your results and long-term
            wellbeing.
          </p>
        </motion.div>

        {/* IMAGES */}
        <div className="grid grid-cols-2 gap-6">
          {trainers.map((img, i) => (
            <div
              key={img}
              className="h-48 w-full overflow-hidden relative"
            >
              {/* MASKED IMAGE */}
              <motion.img
                src={img}
                alt="Trainer"
                variants={imageReveal}
                custom={i * 0.15}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
