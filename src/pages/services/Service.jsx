import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PartnersSupporters from "../../components/ui/ServiceComponents";
import WhyChooseSection from "../../components/ui/WhyChoose";
import TestimonialSection from "../../components/ui/TestimonialSection";

const ServiceIcon = () => (
  <div className="p-3 rounded-full bg-[#5D56F1] text-white shadow-md">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="23"
      viewBox="0 0 22 23"
      fill="currentColor"
      className="h-5 w-5"
    >
      <path d="M18.188 6.96511L2.88596 22.2671L0.37207 19.7532L15.6723 4.45122H2.18726V0.895508H21.7437V20.4519H18.188V6.96511Z" />
    </svg>
  </div>
);

// --- Service Card ---
const ServiceCard = ({ title, description, imgSrc, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: delay / 1000 }}
    viewport={{ once: true }}
    whileHover={{
      scale: 1.05,
      boxShadow: "0px 15px 25px rgba(93, 86, 241, 0.25)",
    }}
    className="p-6 bg-white rounded-xl border border-gray-100 cursor-pointer overflow-hidden"
  >
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-xl font-bold text-gray-900 hover:text-indigo-600 transition">
        {title}
      </h3>
      <ServiceIcon />
    </div>
    <div className="w-full h-px bg-gray-200 mb-4"></div>
    <p className="text-gray-600 mb-4 text-sm">{description}</p>
    <motion.img
      src={imgSrc}
      alt={title}
      className="w-full h-52 object-cover rounded-lg"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.4 }}
    />
  </motion.div>
);

// --- Stats Counter ---
const StatCard = ({
  value,
  label,
  duration,
  styleClass,
  isCurrency = false,
  isHash = false,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value, 10);
    const step = end / (duration / 16);
    if (count === end) return;

    const counter = setInterval(() => {
      start += step;
      if (start > end) {
        start = end;
        clearInterval(counter);
      }
      setCount(Math.ceil(start));
    }, 16);
    return () => clearInterval(counter);
  }, [value, duration, count]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className={`p-8 rounded-xl text-center shadow-lg ${styleClass}`}
    >
      <div className="text-6xl font-extrabold text-indigo-600 mb-2">
        {count}
        {label.includes("Global Clients") && (
          <span className="text-3xl font-normal">+</span>
        )}
        {isCurrency && (
          <span className="align-top text-3xl font-normal">$</span>
        )}
        {isHash && <span className="align-top text-3xl font-normal">#</span>}
      </div>
      <h3 className="text-xl font-semibold text-gray-700">
        {label.replace("+ Million $", "").trim()}
      </h3>
    </motion.div>
  );
};

// --- Data ---
const serviceItems = [
  {
    title: "Web Development",
    description:
      "Build responsive and modern websites using cutting-edge technologies.",
    imgSrc:
      "https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/service-img-1.jpg",
    delay: 100,
  },
  {
    title: "Digital Marketing",
    description:
      "Boost your brand visibility and reach your audience effectively.",
    imgSrc:
      "https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/service-img-2.jpg",
    delay: 200,
  },
  {
    title: "Game Development",
    description:
      "Bring your creative ideas to life with immersive game experiences.",
    imgSrc:
      "https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/service-img-3.jpg",
    delay: 300,
  },
  {
    title: "Mobile App Development",
    description:
      "Develop robust mobile apps that work seamlessly on all devices.",
    imgSrc:
      "https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/service-img-4.jpg",
    delay: 400,
  },
  {
    title: "Networking Services",
    description:
      "Reliable and secure networking infrastructure for your business.",
    imgSrc:
      "https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/service-img-5.jpg",
    delay: 500,
  },
  {
    title: "Graphics Design",
    description:
      "Create visually stunning designs to strengthen your brand identity.",
    imgSrc:
      "https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/service-img-6.jpg",
    delay: 600,
  },
];

// --- Main Component ---
const Services = () => {
  return (
    <div className="font-sans text-gray-800 bg-gray-50 min-h-screen overflow-hidden">
      {/* ===== Header ===== */}
     <header className="relative overflow-hidden py-20 lg:py-32 bg-white">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              x: [0, 50, 0],
              y: [0, -30, 0],
            }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="absolute w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-40 top-0 left-0"
          ></motion.div>
          <motion.div
            animate={{
              x: [0, -60, 0],
              y: [0, 40, 0],
            }}
            transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
            className="absolute w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 top-10 right-0"
          ></motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-4">
            Services
          </h1>
          <nav aria-label="breadcrumb" className="text-sm font-medium">
            <ol className="flex justify-center space-x-2">
              <li>
                <a
                  href="/"
                  className="text-blue-600 hover:text-blue-800 transition"
                >
                  Home
                </a>
              </li>
              <li className="text-gray-400">/</li>
              <li className="text-gray-700 font-semibold">Services</li>
            </ol>
          </nav>
        </motion.div>
      </header>

      {/* ===== Services Grid ===== */}
      <section className="py-2 bg-white relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.15 },
            },
          }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {serviceItems.map((item) => (
            <ServiceCard key={item.title} {...item} />
          ))}
        </motion.div>
      </section>

      {/* ===== Other Sections ===== */}
      <motion.section
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <PartnersSupporters />
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <WhyChooseSection />
      </motion.section>

      <motion.section
        className="py-20 lg:py-28 bg-white"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <TestimonialSection />
      </motion.section>
    </div>
  );
};

export default Services;
