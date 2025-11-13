import React, { useState } from "react";
import { CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion"; // ✅ Animation import

// --- Data Definitions ---
const features = [
  "We offer finance and consulting services for companies & businesses",
  "Get the best consult from your expert advisors and empower leadership dynamically.",
  "We provide customized financial and strategic planning for your growth.",
];

const teamMembers = [
  {
    id: 1,
    imgUrl:
      "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=800&q=80",
    alt: "Team member A",
    name: "Anya Sharma",
    title: "Project Lead",
  },
  {
    id: 2,
    imgUrl:
      "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?auto=format&fit=crop&w=800&q=80",
    alt: "Team member B",
    name: "Rahul Mehra",
    title: "Marketing Strategist",
  },
  {
    id: 3,
    imgUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
    alt: "Team member C",
    name: "Arnika Sorkar",
    title: "Web Designer",
  },
  {
    id: 4,
    imgUrl:
      "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=800&q=80",
    alt: "Team member D",
    name: "Priya Das",
    title: "Financial Analyst",
  },
];

// --- Sub-Components ---
const FeatureItem = ({ text, index }) => (
  <motion.div
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5, delay: index * 0.2 }}
    viewport={{ once: true }}
    className="flex items-start space-x-3 mb-4"
  >
    <CheckCircle className="w-5 h-5 text-theme-primary flex-shrink-0 mt-1" />
    <p className="text-gray-600 text-lg leading-relaxed">{text}</p>
  </motion.div>
);

const TeamImage = ({ member, index, onClick }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6, delay: index * 0.2 }}
    viewport={{ once: true }}
    className="relative overflow-hidden rounded-md shadow-xl transition duration-300 hover:scale-[1.03] transform cursor-pointer group"
    onClick={() => onClick(member)} // 👈 trigger animation on click
  >
    <img
      src={member.imgUrl}
      alt={member.alt}
      className="w-full h-[260px] object-cover rounded-md"
    />

    <div className="absolute inset-0 bg-indigo-500 bg-opacity-0 group-hover:bg-opacity-60 transition duration-300 flex items-end justify-start p-4">
      <div className="transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 text-white">
        <h3 className="text-lg font-bold">{member.name}</h3>
        <p className="text-sm">{member.title}</p>
      </div>
    </div>
  </motion.div>
);

// --- Main Component ---
const CustomerSection = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="min-h-screen flex justify-center items-center py-16 px-4 sm:px-6 lg:px-8 relative"
    >
      <div className="max-w-7xl w-full p-4 lg:p-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* LEFT: Text Section */}
          <motion.div
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <header className="space-y-3">
              <p className="text-sm uppercase tracking-widest text-indigo-600 font-medium">
                Our Best
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
                Dedicated Team
              </h1>
            </header>

            <p className="text-lg text-gray-700 leading-relaxed">
              We develop the relationships that underpin the next phase of your
              organization's growth. Our team of experts provides the best
              consulting and strategic advice to ensure your success.
            </p>

            <div className="space-y-4 pt-4">
              {features.map((text, index) => (
                <FeatureItem key={index} text={text} index={index} />
              ))}
            </div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <button
                onClick={() => console.log("Meet Our Team clicked")}
                className="mt-6 px-10 py-3 text-lg font-semibold rounded-2xl text-white bg-theme-primary hover:bg-indigo-600 transition duration-300 shadow-lg shadow-indigo-400/50"
              >
                Meet Our Team
              </button>
            </motion.div>
          </motion.div>

          {/* RIGHT: Team Images */}
          <div className="grid grid-cols-2 grid-rows-2 gap-4">
            {teamMembers.map((member, index) => (
              <TeamImage
                key={member.id}
                member={member}
                index={index}
                onClick={setSelectedMember}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Click animation - from bottom to top */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            key={selectedMember.id}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 bg-black/70 flex justify-center items-center z-50"
            onClick={() => setSelectedMember(null)}
          >
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl shadow-2xl p-6 max-w-md text-center relative"
            >
              <img
                src={selectedMember.imgUrl}
                alt={selectedMember.alt}
                className="w-full h-64 object-cover rounded-md mb-4"
              />
              <h3 className="text-xl font-bold text-gray-900">
                {selectedMember.name}
              </h3>
              <p className="text-gray-600 mb-4">{selectedMember.title}</p>
              <button
                onClick={() => setSelectedMember(null)}
                className="mt-2 px-6 py-2 bg-theme-primary text-white rounded-2xl hover:bg-indigo-600 transition"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default CustomerSection;
