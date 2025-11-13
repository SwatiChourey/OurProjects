import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { IoIosArrowDroprightCircle } from "react-icons/io";
import WhyChooseSection from "../../components/ui/WhyChoose";
import PartnersSupporters from "../../components/ui/ExecutivePartners";
import TestimonialSection from "../../components/ui/TestimonialSection";
import CustomerSection from "./TeamSection";
const services = [
  "Web Development",
  "Game Development",
  "App Development",
  "Digital Marketing",
  "SEO Optimization",
  "Graphics Design",
  "Networking Services",
];

const doubledServices = [...services, ...services];

const AboutUs = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, easing: "ease-out-cubic", once: true });
  }, []);

  return (
    <div className="font-sans text-gray-800  min-h-screen">
      <header className="relative overflow-hidden py-20 lg:py-32 bg-white">
        {/* Animated Blue Gradient Blobs Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob top-0 left-0"></div>
          <div className="absolute w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000 top-10 right-0"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-5xl lg:text-7xl font-bold text-gray-900 mb-4"
            data-aos="fade-up"
          >
            About Us
          </h1>
          <nav
            aria-label="breadcrumb"
            className="text-sm font-medium"
            data-aos="fade-up"
            data-aos-delay="200"
          >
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
              <li className="text-gray-700 font-semibold">About Us</li>
            </ol>
          </nav>
        </div>
      </header>
      {/* About Section */}
      <section className="py-2 lg:py-0 bg-white" data-aos="fade-up">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative" data-aos="zoom-in" data-aos-delay="200">
              <img
                src="https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/about-us-img.jpg"
                alt="Office Team"
                className="w-full h-auto object-cover rounded-xl shadow-2xl"
              />
              <img
                src="https://demo.awaikenthemes.com/weebix/wp-content/uploads/2024/04/page-about-2.jpg"
                alt="Decorative abstract art"
                className="hidden md:block absolute -top-4 right-4 md:top-8 md:-right-8 w-32 md:w-48 h-auto object-cover rounded-lg shadow-xl animate-float-slow"
              />
            </div>

            <div data-aos="fade-left" data-aos-delay="300">
              <h4 className="text-indigo-600 font-semibold mb-3 text-lg">
                About Us
              </h4>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Websites that tell your brand's story
              </h2>
              <p className="text-gray-600 mb-4">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium, totam rem aperiam, eaque ipsa quae ab illo
                inventore et quasi architecto beatae vitae dicta sunt explicabo.
              </p>
              <p className="text-gray-600 mb-8">
                Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit
                aut fugit, sed quia consequuntur magni dolores eos qui ratione
                voluptatem sequi nesciunt.
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-6 text-gray-900">
                {[
                  "Ease of Scalability",
                  "Instant Impact",
                  "Expertise and Experience",
                  "Time Zone Aligned",
                  "Full Flexibility",
                  "Proactive Support",
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center text-base font-medium"
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                  >
                    <IoIosArrowDroprightCircle className="text-indigo-600 text-lg mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section data-aos="fade-up" className="py-16">
        <WhyChooseSection />
      </section>
      <section>
        <CustomerSection/>
      </section>
      {/* Moving Services Marquee */}
      <section
        className="bg-theme-primary py-4 overflow-hidden"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <div className="whitespace-nowrap animate-marquee">
          {doubledServices.map((service, index) => (
            <span
              key={index + service}
              className="text-white text-2xl font-bold uppercase mx-8 tracking-wide"
            >
              {service}
            </span>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section data-aos="fade-up" data-aos-delay="300">
        <PartnersSupporters />
      </section>

      {/* Testimonials */}
      <section data-aos="fade-up">
        <TestimonialSection />
      </section>
    </div>
  );
};

export default AboutUs;
