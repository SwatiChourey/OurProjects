import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

const Footer = ({ purpleColor }) => {
  const accentColor = purpleColor || "#6259e8";

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact Us", href: "/contact" },
  ];

  const services = [
    { label: "Web Development", href: "/services" },
    { label: "Digital Marketing", href: "/services" },
    { label: "Game Development", href: "/services" },
    { label: "Mobile App Dev", href: "/services" },
  ];

  const socials = [
    { name: "Instagram", icon: FaInstagram, href: "#" },
    { name: "Facebook", icon: FaFacebookF, href: "#" },
    { name: "Twitter", icon: FaTwitter, href: "#" },
    { name: "LinkedIn", icon: FaLinkedinIn, href: "#" },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: true }}
      className="bg-indigo-50 text-gray-700 pt-16"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-12 pb-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="col-span-2 lg:col-span-2 space-y-4"
          >
            <Link to="/" className="inline-block">
              <span className="text-3xl font-black">we</span>
              <span className="text-3xl font-black text-indigo-500">e</span>
              <span className="text-3xl font-black">bix</span>
            </Link>
            <p className="text-sm text-gray-600">
              A forward-thinking digital agency dedicated to innovative design
              and development.
            </p>

            <ul className="space-y-1 text-sm pt-2">
              <li className="flex items-center space-x-2">
                <FaEnvelope className="w-4 h-4 text-gray-400" />
                <a
                  href="mailto:Info@weebix.com"
                  className="hover:text-indigo-600 transition duration-150"
                  style={{ color: accentColor }}
                >
                  Info@weebix.com
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <FaPhoneAlt className="w-4 h-4 text-gray-400" />
                <a
                  href="tel:(+0) 123 456 789"
                  className="hover:text-indigo-600 transition duration-150"
                >
                  (+0) 123 456 789
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Pages</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <motion.li
                  key={link.label}
                  whileHover={{ x: 4, color: accentColor }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <Link
                    to={link.href}
                    className="text-sm transition-all duration-200 block"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Services
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <motion.li
                  key={service.label}
                  whileHover={{ x: 4, color: accentColor }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <Link
                    to={service.href}
                    className="text-sm transition-all duration-200 block"
                  >
                    {service.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Connect
            </h3>
            <div className="flex space-x-3">
              {socials.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    scale: 1.15,
                    rotate: 5,
                    backgroundColor: accentColor,
                  }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="bg-indigo-500 text-white w-10 h-10 flex items-center justify-center rounded-2xl shadow-md"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="border-t border-gray-200 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600"
        >
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <p>
              © {new Date().getFullYear()}{" "}
              <span className="font-semibold text-indigo-600">weebix.</span> All
              rights reserved.
            </p>
            <motion.p
              whileHover={{ scale: 1.05, color: "#6259e8" }}
              transition={{ type: "spring", stiffness: 200 }}
              className="text-gray-500"
            >
              : Developed by{" "}
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-indigo-600 hover:underline hover:text-indigo-700 transition-all"
              >
                Swati Chourey
              </a>
            </motion.p>
          </div>

          <ul className="flex space-x-6 mt-4 md:mt-0">
            <li>
              <Link to="/privacy" className="hover:text-indigo-600">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-indigo-600">
                Terms Of Service
              </Link>
            </li>
            <li>
              <a href="#top" className="hover:text-indigo-600">
                Go To Top
              </a>
            </li>
          </ul>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
