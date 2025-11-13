import React from "react";
import { motion } from "framer-motion";
import { FaUsers, FaClock, FaCode, FaBolt } from "react-icons/fa";

const steps = [
  {
    id: 1,
   icon: <FaUsers className="text-3xl text-indigo-100" />,
    title: "Discovery",
    description:
      "We start by understanding your business, goals, and requirements through detailed consultations.",
  },
  {
    id: 2,
    icon: <FaClock className="text-3xl text-white" />,
    title: "Planning",
    description:
      "Our team creates a comprehensive project plan with timelines, milestones, and deliverables.",
  },
  {
    id: 3,
    icon: <FaCode className="text-3xl text-white" />,
    title: "Development",
    description:
      "We build your solution using agile methodologies with regular updates and feedback loops.",
  },
  {
    id: 4,
    icon: <FaBolt className="text-3xl text-white" />,
    title: "Launch",
    description:
      "After thorough testing, we deploy your solution and provide ongoing support and maintenance.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

const ProcessSection = () => {
  return (
    <section className="py-20 bg-white text-center">
      <div className="max-w-6xl mx-auto px-6  p-16">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-indigo-500 text-lg text-extrabold "
        >
          How we bring your vision to life
        </motion.p>
         <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl sm:text-5xl font-bold text-gray-900 mb-12"
        >
        Your Vision, Our Steps
        </motion.h2>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              custom={index}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative text-center"
            >
              {/* Step Number */}
              <div className="absolute -top-4 right-[43%] md:right-[38%] bg-white border border-indigo-400 w-10 h-10 rounded-full flex items-center justify-center text-indigo-500 font-semibold">
                0{step.id}
              </div>

              {/* Icon Circle */}
              <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-r from-indigo-700 to-blue-500 flex items-center justify-center mb-6 shadow-lg">
                {step.icon}
              </div>

              {/* Text */}
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-500 leading-relaxed text-[15px]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
