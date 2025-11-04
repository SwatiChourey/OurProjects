import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import WhyChooseSection from "../components/ui/WhyChoose";
import PartnersSupporters from "../components/ui/ServiceComponents";
import TestimonialSection from "../components/ui/TestimonialSection";
import { MdOutlineArrowOutward } from "react-icons/md";
import { IoIosArrowDroprightCircle } from "react-icons/io";

// PrimaryButton Component with Diamond Icon and Hover Effect
const PrimaryButton = ({ children, href = "#", classes = "" }) => (
  <a
    href={href}
    className={`elementor-button bg-theme-primary text-theme-light px-8 py-4 rounded-full flex items-center justify-center space-x-2 
        hover:bg-indigo-700 transition duration-300 font-medium 
        hover:scale-[1.02] transform transition-transform ease-out ${classes}`}
  >
    <i className="fas fa-gem"></i>
    <span>{children}</span>
  </a>
);

const ServiceCard = ({ title, description, imgSrc, href = "#" }) => (
  <div
    className="bg-white p-8 space-y-6 shadow-xl rounded-2xl transform transition duration-500 hover:shadow-2xl hover:scale-[1.02] cursor-pointer"
    data-aos="fade-up"
    data-aos-duration="800"
  >
    <div className="flex justify-between items-start">
      <h3 className="text-xl font-bold text-theme-dark">
        <a href={href} className="hover:text-theme-primary transition">
          {title}
        </a>
      </h3>
      <a
        href={href}
        className="flex-shrink-0 bg-theme-primary p-2 rounded-full text-white"
      >
        <i className="fas fa-arrow-up-right-from-square text-sm"></i>
      </a>
    </div>
    <div className="border-t border-gray-200 pt-4">
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
    <div className="overflow-hidden rounded-lg">
      <img
        loading="lazy"
        src={imgSrc}
        alt={`${title} Service`}
        className="w-full h-auto transition duration-500 hover:scale-105"
      />
    </div>
  </div>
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

  const whyChooseUs = [
    {
      title: "Innovation",
      description:
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.",
    },
    {
      title: "Quality-Focused",
      description:
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.",
    },
    {
      title: "Value For Money",
      description:
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.",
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
              className="elementor-button bg-white text-theme-primary px-8 py-4 rounded-full flex items-center justify-center space-x-2 hover:bg-gray-100 transition duration-300 font-medium"
            >
              <i className="fas fa-arrow-right"></i>
              <span>View Services</span>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="container py-24 bg-white">
        <div className="container mx-auto px-4">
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
              <p className="text-gray-600">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium , totam rem aperiam, eaque ipsa quae ab illo
                inventore et quasi architecto beatae vitae dicta sunt explicabo.
                Nemo enim ipsam voluptatem quia voluptas sit.
              </p>
              <p className="text-gray-600">
                totam rem aperiam, eaque ipsa quae ab illo inventore et quasi
                architecto beatae vitae dicta sunt explicabo. sed quia
                consequuntur magni dolores eos qui ratione voluptatem sequi
                nesciunt.
              </p>
              <p className="text-gray-600">
                At vero eos et accusamus et iusto odio dignissimos ducimus qui
                blanditiis praesentium voluptatum deleniti cupiditate non
                provident, similique sunt in culpa qui officia deserunt mollitia
                animi, id est laborum et dolorum fuga.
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
      <section className="container py-24 bg-gray-50">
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

      {/* Portfolio Section */}
      <section className="container py-24 bg-white">
        <div className="container mx-auto px-4">
          <div
            className="flex flex-col md:flex-row justify-between items-center mb-16"
            data-aos="fade-down"
          >
            <div>
              <h4 className="text-theme-primary font-medium mb-2">Our Works</h4>
              <h2 className="text-4xl md:text-5xl font-bold text-theme-dark">
                Excellence from concept to completion
              </h2>
            </div>
            <div className="mt-6 md:mt-0">
              <PrimaryButton href="/portfolios">All Portfolio</PrimaryButton>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolioItems.map((item, index) => (
              <article
                key={index}
                className="awaiken-portfolio-grid-item group overflow-hidden rounded-lg shadow-lg"
                data-aos="zoom-in-up"
                data-aos-delay={index * 150}
              >
                <a href="#">
                  <img
                    loading="lazy"
                    src={item.imgSrc}
                    alt={item.title}
                    className="w-full h-auto transition duration-500 transform group-hover:scale-105"
                  />
                </a>
                <div className="p-6 bg-gray-50">
                  <span className="text-sm text-theme-primary font-medium">
                    {item.category}
                  </span>
                  <h4 className="text-2xl font-bold text-theme-dark mt-1 group-hover:text-theme-primary transition">
                    <a href="#">{item.title}</a>
                  </h4>
                  <p className="text-gray-600 mt-2">{item.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className=" py-20 bg-gray-50 ">
        <WhyChooseSection />
      </section>
      <section>
        <PartnersSupporters />
      </section>
      <section>
        <TestimonialSection />
      </section>
    </>
  );
};

export default HomePage;
