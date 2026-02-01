import { motion } from "framer-motion";
import { fadeLeft, fadeRight } from "../animations/variants";

export default function GetActive() {
  return (
    <section id="active" className="py-32">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        {/* FLOATING IMAGES */}
        <div className="relative">
          <motion.img
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            src="https://wallpaperaccess.com/full/834258.jpg"
            className="w-64 absolute top-0 left-0 z-10"
          />
          <motion.img
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            src="https://tse2.mm.bing.net/th/id/OIP.UGRX6rWATxzS5Znw5yOcMQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3"
            className="w-80 ml-32 mt-40"
          />
        </div>

        {/* NUMBERED LIST */}
        <div className="space-y-10">
          {[
            "01. On-site classes",
            "02. Solo workout",
            "03. Online training",
          ].map((t) => (
            <div key={t}>
              <h3 className="text-2xl font-semibold">{t}</h3>
              <p className="text-gray-600 mt-2 max-w-md">
                Train on your own terms with professional guidance.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
