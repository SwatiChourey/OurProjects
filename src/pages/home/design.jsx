import React from "react";
import {
  HiCube,
  HiPencilAlt,
  HiDesktopComputer,
  HiDeviceMobile,
} from "react-icons/hi";
import { motion } from "framer-motion";

const DesignShowcase = () => {
  const features = [
    {
      title: "Customized Design",
      description: "Every product must make a statement and we're ready",
      icon: <HiCube className="w-6 h-6 text-theme-primary" />,
    },
    {
      title: "Incomparable Design",
      description: "Every product must make a statement and we're ready",
      icon: <HiPencilAlt className="w-6 h-6 text-theme-primary" />,
    },
    {
      title: "Browser Compatibility",
      description: "Every product must make a statement and we're ready",
      icon: <HiDesktopComputer className="w-6 h-6 text-theme-primary" />,
    },
    {
      title: "Responsive Device",
      description: "Every product must make a statement and we're ready",
      icon: <HiDeviceMobile className="w-6 h-6 text-theme-primary" />,
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 relative py-16 lg:py-24 overflow-hidden font-bbh">
      <div className="container mx-auto px-4">
        <div className="lg:flex lg:space-x-12">
          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative lg:w-1/2 mb-12 lg:mb-0"
          >
            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-8 z-10">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  custom={index}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className={`p-6 rounded-2xl shadow-xl relative overflow-hidden transform transition-transform duration-300 hover:scale-[1.03]
                    ${
                      index === 0
                        ? "bg-gradient-to-br from-indigo-100/50 to-indigo-100/50"
                        : index === 1
                        ? "bg-gradient-to-br from-indigo-100/50 to-indigo-100/50"
                        : index === 2
                        ? "bg-gradient-to-br from-indigo-100/70 to-pink-100/70"
                        : "bg-gradient-to-br from-indigo-100/70 to-cyan-100/70"
                    } backdrop-blur-md`}
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-16 h-16 bg-white/70 rounded-full mb-4 flex items-center justify-center border border-white/30 p-2"
                  >
                    {feature.icon}
                  </motion.div>
                  <h3 className="text-2xl font-semibold mb-3 text-gray-900 font-special-gothic">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:w-1/2 p-6 md:p-8 lg:p-8 mt-10"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-theme-primary font-bold mb-2 text-lg font-special-gothic"
            >
              Planning on Developing a Product
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-bbh"
            >
              Popular Features that your Business Needs
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="text-lg text-gray-600 mb-10 leading-relaxed"
            >
              We develop the relationships that underpin the next phase in your
              organisation's growth. We do this by discerning the relationships
              that drive your success.
            </motion.p>

            <motion.button
              whileHover={{
                scale: 1.08,
                boxShadow: "0px 10px 20px rgba(79, 70, 229, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-theme-primary text-white  py-3 px-10 rounded-2xl text-lg transition-all duration-300 font-bbh"
            >
              Start Now
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DesignShowcase;
