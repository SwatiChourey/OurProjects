import React from "react";
import { motion } from "framer-motion";

const partners = [
  { id: 1, logo: "Logoipsum", icon: "M12 2C6.48..." },
  { id: 2, logo: "Logoipsum", icon: "M13 1.01L6 2v17l7-1 7 1V2l-7-1..." },
  { id: 3, logo: "Logoipsum", icon: "M13 2H6v18c0 1.1.9 2 2 2h10..." },
  { id: 4, logo: "Logoipsum", icon: "M12 2C6.48..." },
  { id: 5, logo: "Logoipsum", icon: "M20 18c1.1 0 1.99..." },
  { id: 6, logo: "Logoipsum", icon: "M12 2C6.48..." },
  { id: 7, logo: "Logoipsum", icon: "M12 2C6.48..." },
  { id: 8, logo: "Logoipsum", icon: "M12 2C6.48..." },
];

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const PartnerLogoBox = ({ logo, icon, index }) => (
  <motion.div
    custom={index}
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    whileHover={{
      scale: 1.05,
      boxShadow: "0 8px 20px rgba(99,102,241,0.2)",
    }}
    transition={{ type: "spring", stiffness: 300, damping: 15 }}
    className="bg-blue-50 rounded-2xl p-6 flex items-center justify-start transition-all min-h-[90px] cursor-pointer"
  >
    <motion.svg
      whileHover={{ rotate: 10 }}
      transition={{ duration: 0.4 }}
      className="w-8 h-8 mr-3 text-indigo-500"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d={icon} />
    </motion.svg>
    <span className="text-xl font-semibold text-gray-800">{logo}</span>
  </motion.div>
);

const PartnersSupporters = () => {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto text-center md:text-left">
        {/* Header Section */}
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-sm font-bold text-indigo-600 uppercase tracking-wider mb-2"
        >
          Executive Partners
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold text-gray-900 mb-12"
        >
          100+ Partners & Supporters
        </motion.h2>

        {/* Logos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {partners.map((partner, index) => (
            <PartnerLogoBox
              key={partner.id}
              logo={partner.logo}
              icon={partner.icon}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSupporters;
