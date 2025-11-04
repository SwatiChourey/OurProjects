import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";

const testimonials = [
  {
    id: 1,
    rating: 5,
    text: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since.",
    avatar: "https://via.placeholder.com/150/FFD1DC/FFFFFF?text=AB",
    name: "Arita Banson",
    company: "Delta Innovation",
  },
  {
    id: 2,
    rating: 5,
    text: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since.",
    avatar: "https://via.placeholder.com/150/ADD8E6/FFFFFF?text=JD",
    name: "John Doe",
    company: "Acme Solutions",
  },
  {
    id: 3,
    rating: 5,
    text: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since.",
    avatar: "https://via.placeholder.com/150/FFD1DC/FFFFFF?text=AB",
    name: "Arita Banson",
    company: "Delta Innovation",
  },
  {
    id: 4,
    rating: 5,
    text: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since.",
    avatar: "https://via.placeholder.com/150/FFD1DC/FFFFFF?text=AB",
    name: "Arita Banson",
    company: "Delta Innovation",
  },
  {
    id: 5,
    rating: 5,
    text: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since.",
    avatar: "https://via.placeholder.com/150/FFD1DC/FFFFFF?text=AB",
    name: "Arita Banson",
    company: "Delta Innovation",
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

const TestimonialSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 text-center md:text-left"
        >
          <p className="text-lg font-semibold text-indigo-600 mb-2">
            Client Testimonials
          </p>
          <h2 className="text-5xl font-bold text-gray-900 leading-tight tracking-tight">
            Our customers love us.
          </h2>
        </motion.div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          loop={true}
          className="pb-12"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={testimonial.id}>
              <motion.div
                custom={index}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 250, damping: 15 }}
                className="bg-white p-8 rounded-3xl flex flex-col justify-between h-full shadow-sm hover:shadow-xl transition-all"
              >
                {/* Star Rating */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center mb-4"
                >
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.svg
                      key={i}
                      className="h-5 w-5 text-yellow-400 fill-current"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.1, type: "spring" }}
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </motion.svg>
                  ))}
                </motion.div>

                {/* Testimonial Text */}
                <p className="text-gray-600 mb-6 flex-grow italic leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* User Info */}
                <div className="flex items-center">
                  <motion.img
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="h-12 w-12 rounded-full mr-4 border-2 border-indigo-100"
                    src={testimonial.avatar}
                    alt={testimonial.name}
                  />
                  <div>
                    <p className="text-lg font-bold text-gray-900">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Pagination Dots */}
        <div className="flex justify-center mt-12 space-x-2">
          {testimonials.map((_, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "bg-indigo-600 scale-125"
                  : "bg-gray-300"
              }`}
            ></motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
