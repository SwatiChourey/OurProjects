import React from "react";
import { motion } from "framer-motion";
import LightbulbIcon from "../../assets/icon-1.svg";
import AwardIcon from "../../assets/icon-2.svg";
import DollarIcon from "../../assets/icon-3.svg";
import { FiGlobe, FiArrowUpRight } from "react-icons/fi";

// --- Feature Data ---
const features = [
  {
    id: 1,
    icon: LightbulbIcon,
    title: "Innovation",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.",
  },
  {
    id: 2,
    icon: AwardIcon,
    title: "Quality-Focused",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.",
  },
  {
    id: 3,
    icon: DollarIcon,
    title: "Value For Money",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.",
  },
];

// Animation Variants
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

const WhyChooseSection = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 min-h-screen flex items-start justify-center bg-gradient-to-b from-white to-indigo-50">
      <div className="container mx-auto w-full">
        {/* Header Section */}
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-sm font-bold text-indigo-600 uppercase tracking-wider mb-2"
        >
          Why Choose Us
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold text-gray-900 mb-12"
        >
          Why choose us?
        </motion.h2>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.id}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-12 flex flex-col items-start transition duration-300 hover:shadow-2xl hover:scale-[1.03] transform cursor-pointer"
            >
              <motion.img
                src={feature.icon}
                alt={feature.title}
                initial={{ rotate: -10, opacity: 0 }}
                whileInView={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="w-24 h-24 mb-6"
              />

              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-base">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* --- Hidden on Mobile --- */}
        <motion.section
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="hidden md:block container relative bg-white rounded-3xl p-10 mt-16 overflow-hidden border border-indigo-100"
        >
          {/* Blue Animated Background Lines */}
          <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_#dbeafe_1px,_transparent_1px)] bg-[length:20px_20px] opacity-60 animate-pulse" />

          {/* Globe Icon */}
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="absolute top-8 right-8 text-indigo-500 z-10"
          >
            <FiGlobe className="w-14 h-14 md:w-16 md:h-16" />
          </motion.div>

          {/* Content */}
          <div className="max-w-3xl relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Do you want to explore <br />
              our outstanding work?
            </h2>

            <p className="text-gray-500 text-md mb-10 leading-relaxed">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium, totam rem aperiam, eaque ipsa quae ab illo inventore
              et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim
              ipsam voluptatem quia voluptas sit.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              {[
                { label: "Dribbble", href: "#" },
                { label: "Linkedin", href: "#" },
                { label: "Contact Us", href: "#" },
              ].map((btn, index) => (
                <motion.a
                  key={btn.label}
                  href={btn.href}
                  whileHover={{
                    scale: 1.08,
                    backgroundColor: "#6366F1",
                    color: "#fff",
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="group flex items-center gap-2 bg-indigo-50 text-gray-900 px-6 py-3 rounded-full font-medium transition-all duration-300 hover:shadow-lg"
                >
                  {btn.label}
                  <motion.span
                    whileHover={{ x: 4, y: -4 }}
                    transition={{ duration: 0.3 }}
                  >
                    <FiArrowUpRight className="inline-block" />
                  </motion.span>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.section>
      </div>
    </section>
  );
};

export default WhyChooseSection;
