import React from "react";
import { motion } from "framer-motion";
import {
  SiGooglecloud,
  SiAmazonwebservices,
  SiOracle,
  SiSalesforce,
  SiHubspot,
  SiLinkedin,
} from "react-icons/si"; 
import { TfiMicrosoftAlt } from "react-icons/tfi";
import { FaCloudDownloadAlt } from "react-icons/fa";

// Partner data
const partners = [
  { id: 1, logo: "Google Cloud", icon: <SiGooglecloud /> },
  { id: 2, logo: "Amazon Services", icon: <SiAmazonwebservices /> },
  { id: 3, logo: "Microsoft Azure", icon: <TfiMicrosoftAlt /> },
  { id: 4, logo: "IBM Cloud", icon: <FaCloudDownloadAlt /> },
  { id: 5, logo: "Oracle", icon: <SiOracle /> },
  { id: 6, logo: "Salesforce", icon: <SiSalesforce /> },
  { id: 7, logo: "HubSpot", icon: <SiHubspot /> },
  { id: 8, logo: "LinkedIn", icon: <SiLinkedin /> },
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

// Partner Card Component
const PartnerLogoBox = ({ logo, icon, index }) => (
  <motion.div
    custom={index}
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    whileHover={{
      scale: 1.05,
      boxShadow: "0 8px 25px rgba(99,102,241,0.2)",
    }}
    transition={{ type: "spring", stiffness: 300, damping: 15 }}
    className="bg-white rounded-2xl p-6 flex items-center justify-start transition-all min-h-[90px] cursor-pointer"
  >
    <motion.div
      whileHover={{ rotate: 10, scale: 1.1 }}
      transition={{ duration: 0.4 }}
      className="text-indigo-500 text-3xl mr-3"
    >
      {icon}
    </motion.div>
    <span className="text-lg font-semibold text-gray-800">{logo}</span>
  </motion.div>
);

// Main Component
const PartnersSupporters = () => {
  return (
    <section className="bg-indigo-50 py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto text-center md:text-left">
        {/* Header */}
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-sm font-bold text-indigo-600 uppercase tracking-wider mb-2"
        >
          Our Trusted Partners
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold text-gray-900 mb-12"
        >
          100+ Partners & Supporters Worldwide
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
