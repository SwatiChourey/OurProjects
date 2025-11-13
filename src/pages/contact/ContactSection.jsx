// ContactUsPage.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

// --- Icon Component ---
const Icon = ({ type, className }) => {
  const icons = {
    "map-pin": (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="27"
        viewBox="0 0 20 27"
        fill="currentColor"
        className={className}
      >
        <path d="M9.99965 0.871094C4.83852 0.871094 0.639648 5.09518 0.639648 10.2873C0.639648 16.7308 9.01593 26.1903 9.37256 26.5898C9.70753 26.9652 10.2924 26.9645 10.6267 26.5898C10.9834 26.1903 19.3596 16.7308 19.3596 10.2873C19.3595 5.09518 15.1607 0.871094 9.99965 0.871094ZM9.99965 15.0248C7.40295 15.0248 5.29045 12.8996 5.29045 10.2873C5.29045 7.67498 7.403 5.54978 9.99965 5.54978C12.5963 5.54978 14.7088 7.67503 14.7088 10.2873C14.7088 12.8996 12.5963 15.0248 9.99965 15.0248Z" />
      </svg>
    ),
    phone: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="26"
        height="27"
        viewBox="0 0 26 27"
        fill="currentColor"
        className={className}
      >
        <path d="M23.9137 17.9371C22.3219 17.9371 20.7589 17.6882 19.2778 17.1987C18.552 16.9511 17.6598 17.1782 17.2169 17.6332L14.2935 19.8401C10.9031 18.0303 8.81472 15.9426 7.02966 12.5777L9.17161 9.73039C9.7281 9.17464 9.92771 8.36282 9.68856 7.6011C9.197 6.11219 8.94729 4.54996 8.94729 2.95746C8.94736 1.80703 8.01143 0.871094 6.86107 0.871094H2.08629C0.93593 0.871094 0 1.80703 0 2.95739C0 16.1436 10.7275 26.8711 23.9137 26.8711C25.0641 26.8711 26 25.9352 26 24.7848V20.0233C25.9999 18.873 25.064 17.9371 23.9137 17.9371Z" />
      </svg>
    ),
    mail: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="26"
        height="27"
        viewBox="0 0 26 27"
        fill="currentColor"
        className={className}
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M18.5993 8.27182L10.0192 14.2289L1.04487 11.2371C0.418445 11.0278 -0.00358132 10.4401 2.29072e-05 9.77981C0.00367456 9.11953 0.430538 8.53541 1.05938 8.33347L24.0037 0.944565C24.5491 0.769238 25.1477 0.913123 25.5529 1.31827C25.9579 1.72341 26.1019 2.322 25.9265 2.86742L18.5376 25.8117C18.3357 26.4406 17.7516 26.8674 17.0913 26.8711C16.431 26.8747 15.8433 26.4526 15.634 25.8262L12.6277 16.8084L18.5993 8.27182Z"
        />
      </svg>
    ),
  };
  return icons[type] || null;
};

// --- ContactInfoCard ---
const ContactInfoCard = ({ iconType, title, content, imageSrc }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.2 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.05 }}
    className="bg-white p-8 rounded-2xl shadow-lg transition duration-300 hover:shadow-2xl"
  >
    <div className="flex items-center space-x-4 mb-4">
      <motion.div
        whileHover={{ rotate: 15 }}
        className="bg-indigo-600 p-4 rounded-full flex-shrink-0"
      >
        <Icon type={iconType} className="text-white w-5 h-5" />
      </motion.div>
      <h3 className="text-2xl font-semibold text-black">{title}</h3>
    </div>

    <div className="w-full h-px bg-gray-200 mb-6"></div>
    <div
      className="text-black text-lg mb-6 leading-relaxed"
      dangerouslySetInnerHTML={{ __html: content }}
    />
    <div className="relative pt-[49.625%] overflow-hidden rounded-lg">
      <img
        src={`https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/${imageSrc}`}
        alt={title}
        className="absolute top-0 left-0 w-full h-full object-cover opacity-70"
        loading="lazy"
      />
    </div>
  </motion.div>
);

// --- ContactForm ---
const ContactForm = () => {
  const [formData, setFormData] = useState({});
  const [status, setStatus] = useState(null);
  const [errors, setErrors] = useState({});

  // Indian phone regex
  const phoneRegex = /^(\+91[\-\s]?)?[0]?(91)?[6-9]\d{9}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    const { name, value } = e.target;

    // For phone: allow only digits, +, space, and limit to 13 characters total (to allow +91)
    if (name === "phone") {
      // prevent typing more than 10 digits (excluding +91 etc.)
      let numericValue = value.replace(/[^\d+]/g, "");
      if (numericValue.startsWith("+91")) {
        if (numericValue.slice(3).replace(/\D/g, "").length > 10) return;
      } else if (numericValue.length > 10) {
        return;
      }

      setFormData({ ...formData, [name]: numericValue });

      // live validation for phone
      if (!numericValue) {
        setErrors((prev) => ({ ...prev, phone: "Phone number is required" }));
      } else if (!phoneRegex.test(numericValue)) {
        setErrors((prev) => ({
          ...prev,
          phone: "Please enter a valid Indian phone number",
        }));
      } else {
        setErrors((prev) => ({ ...prev, phone: "" }));
      }
      return;
    }

    // For email live validation
    if (name === "email") {
      setFormData({ ...formData, [name]: value });
      if (!value) {
        setErrors((prev) => ({ ...prev, email: "Email is required" }));
      } else if (!emailRegex.test(value)) {
        setErrors((prev) => ({
          ...prev,
          email: "Please enter a valid email address",
        }));
      } else {
        setErrors((prev) => ({ ...prev, email: "" }));
      }
      return;
    }

    // Other fields
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.firstname?.trim())
      newErrors.firstname = "First name is required";
    if (!formData.lastname?.trim())
      newErrors.lastname = "Last name is required";
    if (!formData.subject?.trim()) newErrors.subject = "Subject is required";

    if (!formData.phone) {
      newErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Please enter a valid Indian phone number";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      setFormData({});
      setErrors({});
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-gray-50 rounded-2xl p-8 text-black mb-10 shadow-lg"
    >
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
          <div>
            <input
              type="text"
              name="firstname"
              placeholder="First Name"
              required
              className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition"
              value={formData.firstname || ""}
              onChange={handleChange}
            />
            {errors.firstname && (
              <p className="text-red-500 text-sm mb-3">{errors.firstname}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              name="lastname"
              placeholder="Last Name"
              required
              className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition"
              value={formData.lastname || ""}
              onChange={handleChange}
            />
            {errors.lastname && (
              <p className="text-red-500 text-sm mb-3">{errors.lastname}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              name="phone"
              placeholder="Phone"
              required
              className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition"
              value={formData.phone || ""}
              onChange={handleChange}
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mb-3">{errors.phone}</p>
            )}
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition"
              value={formData.email || ""}
              onChange={handleChange}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mb-3">{errors.email}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="w-full mb-4 p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition"
              value={formData.subject || ""}
              onChange={handleChange}
            />
            {errors.subject && (
              <p className="text-red-500 text-sm mb-3">{errors.subject}</p>
            )}
          </div>

          <textarea
            name="message"
            placeholder="Message (optional)"
            rows="6"
            maxLength="2000"
            className="w-full md:col-span-2 mb-6 p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition resize-none"
            value={formData.message || ""}
            onChange={handleChange}
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="bg-indigo-600 text-white font-medium py-3 px-8 rounded-2xl hover:bg-indigo-700 transition duration-300 disabled:opacity-50"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending..." : "Send A Message"}
        </motion.button>
        {status === "sent" && (
          <p className="mt-4 text-green-600 font-medium">
            Message Sent Successfully! 
          </p>
        )}
      </form>
    </motion.div>
  );
};

// --- MapEmbed ---
const MapEmbed = ({ embedUrl }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1 }}
    viewport={{ once: true }}
    className="relative w-full h-96 lg:h-[400px] overflow-hidden mb-10 rounded-2xl"
  >
    <iframe
      loading="lazy"
      src={
        embedUrl ||
        "https://maps.google.com/maps?q=tampa%20Gibsonton&t=m&z=12&output=embed&iwloc=near"
      }
      title="Map Location"
      aria-label="Map Location"
      className="w-full h-full border-0"
      allowFullScreen
    ></iframe>
  </motion.div>
);

// --- Main Page ---
const ContactUsPage = () => (
  <div className="text-black min-h-screen">
    {/* Animated Header */}
    <header className="relative py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-40 top-0 left-0"
          animate={{ x: [0, 50, 0], y: [0, 40, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 top-10 right-0"
          animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-4">
          Contact Us
        </h1>
        <nav aria-label="breadcrumb" className="text-sm font-medium">
          <ol className="flex justify-center space-x-2">
            <li>
              <a
                href="/"
                className="text-indigo-600 hover:text-indigo-800 transition"
              >
                Home
              </a>
            </li>
            <li className="text-gray-400">/</li>
            <li className="text-gray-600 font-bold">Contact Us</li>
          </ol>
        </nav>
      </motion.div>
    </header>

    <main>
      {/* Contact Info Section */}
      <section className="py-2 bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <ContactInfoCard
            iconType="map-pin"
            title="Address"
            content="123, Lorem Ipsum, Street no, City, Country 123456"
            imageSrc="contact-info-1.jpg"
          />
          <ContactInfoCard
            iconType="phone"
            title="Call Now"
            content="(+0) 123 456 789<br />(+0) 123 456 789"
            imageSrc="contact-info-2.jpg"
          />
          <ContactInfoCard
            iconType="mail"
            title="Email Us"
            content="info@domainname.com<br />info@domainname.com"
            imageSrc="contact-info-3.jpg"
          />
        </div>
      </section>

      {/* Contact Form + Social */}
      <section className="py-10 sm:py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <h4 className="text-indigo-600 font-semibold mb-2 text-sm sm:text-base">
              Contact Us
            </h4>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight text-gray-900">
              Get in touch with <br /> us today
            </h2>
            <p className="text-gray-700 text-base sm:text-lg mb-8 max-w-xl mx-auto lg:mx-0">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium.
            </p>
            <h3 className="text-lg sm:text-xl font-bold mb-4 mt-6">
              Follow Us:
            </h3>
            <motion.div
              className="flex justify-center lg:justify-start space-x-4 text-gray-700"
              whileHover={{ scale: 1.05 }}
            >
              {[FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter].map(
                (Icon, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ rotate: 10, scale: 1.2 }}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition"
                  >
                    <Icon className="text-lg" />
                  </motion.div>
                )
              )}
            </motion.div>
          </motion.div>

          <div className="pt-10 lg:mt-0">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="px-4">
        <div className="max-w-7xl mx-auto">
          <MapEmbed />
        </div>
      </section>
    </main>
  </div>
);

export default ContactUsPage;
