import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import WhyChooseSection from "../../components/ui/WhyChoose.jsx";
import PartnersSupporters from "../../components/ui/ExecutivePartners.jsx";
import TestimonialSection from "../../components/ui/TestimonialSection.jsx";
import { MdOutlineArrowOutward } from "react-icons/md";
import { IoIosArrowDroprightCircle } from "react-icons/io";
import { motion } from "framer-motion";
import DesignShowcase from "./design.jsx";

// PrimaryButton Component with Diamond Icon and Hover Effect
const PrimaryButton = ({ children, href = "#", classes = "" }) => (
  <a
    href={href}
    className={`elementor-button bg-theme-primary text-theme-light px-8 py-4 rounded-3xl flex items-center justify-center space-x-2 
        hover:bg-indigo-700 transition duration-300 font-medium 
        hover:scale-[1.02] transform transition-transform ease-out ${classes}`}
  >
    <i className="fas fa-gem"></i>
    <span>{children}</span>
  </a>
);

const HomePage = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
      offset: 100,
    });
  }, []);

  const services = [
    {
      title: "Web Development",
      description:
        "totam rem aperiam, eaque ipsa quae ab illo inventore et quasi architecto beatae.",
      imgSrc:
        "https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/service-img-1.jpg",
    },
    {
      title: "Digital Marketing",
      description:
        "totam rem aperiam, eaque ipsa quae ab illo inventore et quasi architecto beatae.",
      imgSrc:
        "https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/service-img-2.jpg",
    },
    {
      title: "Game Development",
      description:
        "totam rem aperiam, eaque ipsa quae ab illo inventore et quasi architecto beatae.",
      imgSrc:
        "https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/service-img-3.jpg",
    },
    {
      title: "Mobile App Development",
      description:
        "totam rem aperiam, eaque ipsa quae ab illo inventore et quasi architecto beatae.",
      imgSrc:
        "https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/service-img-4.jpg",
    },
    {
      title: "Networking Services",
      description:
        "totam rem aperiam, eaque ipsa quae ab illo inventore et quasi architecto beatae.",
      imgSrc:
        "https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/service-img-5.jpg",
    },
    {
      title: "Graphics Design",
      description:
        "totam rem aperiam, eaque ipsa quae ab illo inventore et quasi architecto beatae.",
      imgSrc:
        "https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/service-img-6.jpg",
    },
  ];
  const ServiceIcon = () => (
    <div className="p-3 rounded-2xl bg-[#5D56F1] text-white shadow-md">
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

  const portfolioItems = [
    {
      title: "Infinity Initiative",
      category: "Graphics Design",
      excerpt:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      imgSrc:
        "https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/works-img-4.jpg",
    },
    {
      title: "Terra Nova",
      category: "App Development",
      excerpt:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      imgSrc:
        "https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/works-img-3.jpg",
    },
    {
      title: "Project Alpha",
      category: "App Development",
      excerpt:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      imgSrc:
        "https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/works-img-4.jpg",
    },
    {
      title: "Blue Horizon Initiative",
      category: "Digital Marketing",
      excerpt:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      imgSrc:
        "https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/works-img-3.jpg",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="container relative h-screen flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
        <div className="absolute inset-0 z-0">
          <video
            className="w-full h-full object-cover"
            src="https://demo.awaikenthemes.com/assets/videos/weebix_video.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
        </div>
        <div
          className="container mx-auto px-4 relative z-20 text-white"
          data-aos="fade-up"
        >
          <h4 className="text-lg text-theme-primary font-medium mb-3">
            About Our Company
          </h4>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-normal md:leading-tight">
            Web Design, SEO & Internet Marketing For{" "}
            <span className="text-theme-primary">Your Business</span>
          </h1>
          <p
            className="max-w-3xl mx-auto text-sm sm:text-lg mb-8"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo veritatis et quasi architecto beatae vitae dicta sunt.
          </p>
          <div
            className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <PrimaryButton href="/contact-us">Free Consultation</PrimaryButton>
            <a
              href="/services"
              className="elementor-button bg-white text-theme-primary px-8 py-4 rounded-3xl flex items-center justify-center space-x-2 hover:bg-gray-100 transition duration-300 font-medium"
            >
              <i className="fas fa-arrow-right"></i>
              <span>View Services</span>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative container py-24 bg-white overflow-hidden">
        {/* Animated Background Circles / Dots */}
        <div className="absolute inset-0 pointer-events-none">
          <span className="absolute w-32 h-32 bg-theme-primary/10 rounded-full animate-float-slow top-10 left-10"></span>
          <span className="absolute w-16 h-16 bg-theme-primary/20 rounded-full animate-float-medium bottom-40 right-16"></span>
          <span className="absolute w-20 h-20 bg-indigo-300/30 rounded-full animate-float-fast top-1/3 right-1/3"></span>
          <span className="absolute w-3 h-3 bg-theme-primary/30 rounded-full animate-pulse top-12 right-24"></span>
          <span className="absolute w-2 h-2 bg-theme-primary/40 rounded-full animate-pulse bottom-10 left-1/4"></span>
        </div>

        <div className="relative container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-down">
            <h4 className="text-theme-primary font-medium mb-2">
              About Company
            </h4>
            <h2 className="text-4xl md:text-5xl font-bold text-theme-dark">
              Websites that tell your brand's story
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative" data-aos="fade-right">
              <img
                src="https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/about-us-img.jpg"
                alt="About Us"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              <div className="absolute bottom-[-5%] right-[-5%] w-32 h-32 hidden md:block">
                <img
                  src="https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/about-circle.svg"
                  alt="Decoration"
                  className="w-full h-full animate-spin-slow"
                />
              </div>
            </div>
            <div className="space-y-6" data-aos="fade-left">
              <h1>
                Our Specialized Teams Lead the Product Design and Development.
              </h1>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Laboriosam quasi fuga aliquam optio vero fugiat maxime
                distinctio corrupti, ipsam iure eius quae dignissimos, minus
                nihil soluta officia officiis tenetur quisquam ea animi! Maxime
                nihil voluptatem aut sed earum et voluptatum, non temporibus
                deleniti iure hic quia aliquid ea, necessitatibus tenetur.
              </p>
              <p className="text-gray-600">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium...
              </p>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Consequuntur quam nesciunt voluptates quos atque et ut velit, id
                laborum? Omnis et nisi provident quos fugit mollitia molestias
                laborum harum autem.
              </p>
              <p className="text-gray-600">
                totam rem aperiam, eaque ipsa quae ab illo inventore et quasi
                architecto...
              </p>
              <p className="text-gray-600">
                At vero eos et accusamus et iusto odio dignissimos ducimus...
              </p>

              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                {[
                  "Ease of Scalability",
                  "Instant Impact",
                  "Expertise and Experience",
                  "Time Zone Aligned",
                  "Full Flexibility",
                  "Proactive Support",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center space-x-2"
                    data-aos="fade-up"
                    data-aos-delay={index * 50}
                  >
                    <IoIosArrowDroprightCircle className="text-theme-primary text-lg" />
                    <span className="text-theme-dark">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 md:mt-0">
                <a
                  href="/about-us"
                  className="inline-flex items-center bg-theme-primary text-theme-light px-8 py-4 rounded-3xl font-medium shadow-md 
               hover:bg-indigo-700 transition duration-300 hover:scale-[1.02] transform ease-out space-x-2"
                >
                  <span>Free Consultation</span>
                  <MdOutlineArrowOutward className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="container">
        <div className="container mx-auto px-4">
          <div
            className="flex flex-col md:flex-row justify-between items-center mb-16"
            data-aos="fade-down"
          >
            <div>
              <h4 className="text-theme-primary font-medium mb-2">
                Our Services
              </h4>
              <h2 className="text-4xl md:text-5xl font-bold text-theme-dark">
                What we can offer today
              </h2>
            </div>
            <div className="mt-6 md:mt-0">
              <PrimaryButton href="/services">View All Services</PrimaryButton>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
                data-aos-delay={index * 100}
              >
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Why Choose Us Section */}
      <section>
        <WhyChooseSection />
      </section>
      {/* Portfolio Section */}
      <section className="container">
        <DesignShowcase />
      </section>
      <section>
        <PartnersSupporters />
      </section>
    </>
  );
};

export default HomePage;
