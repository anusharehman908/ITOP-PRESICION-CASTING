import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// Image imports
import bannerImg from "@/assets/invesmentimg.png"; // banner top
import investmentCastImg from "@/assets/prodetails1.png"; // product image
import statsImg from "@/assets/investimg.png"; // stats image

const InvestmentCast = () => {
  const navigate = useNavigate();

  // Framer Motion variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1 } },
  };

  return (
    <>
      <Header />

      {/* Banner Image with Overlay Text */}
      <motion.div
        className="relative w-full h-64 sm:h-80 md:h-96"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <img
          src={bannerImg}
          alt="Banner"
          className="w-full h-full object-cover rounded-b-lg"
        />
        <div className="absolute inset-0 bg-orange-400 bg-opacity-40 flex items-center justify-center">
          <h1 className="text-black text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-center px-4 border-b-4 border-orange-500 inline-block pb-2">
            Investment Casting
          </h1>
        </div>
      </motion.div>

      {/* Product Section */}
      <section className="text-gray-800 body-font overflow-hidden">
        <div className="container px-4 sm:px-5 py-12 mx-auto">
          <motion.div
            className="flex flex-wrap lg:flex-nowrap lg:gap-10 gap-6"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <img
              alt="Investment Cast Product"
              className="lg:w-1/2 w-full h-64 sm:h-80 md:h-96 object-cover object-center rounded"
              src={investmentCastImg}
            />

            <div className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-4 lg:mt-0">
              <h2 className="text-sm title-font text-gray-500 tracking-widest">
                INVESTMENT CAST
              </h2>
              <h1 className="text-gray-900 text-2xl sm:text-3xl md:text-4xl title-font font-bold mb-3 border-b-2 border-orange-400 inline-block pb-2">
                Precision Investment Cast Product
              </h1>

              <div className="flex mb-4">
                <span className="flex items-center">
                  {[1, 2, 3, 4].map((star) => (
                    <svg
                      key={star}
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="w-4 h-4 text-gray-600"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                  <span className="text-gray-600 ml-3">4 Reviews</span>
                </span>
              </div>

              <p className="leading-relaxed text-gray-700">
                Investment Cast Products are manufactured using advanced precision casting techniques to deliver complex shapes, superior surface finish, and high dimensional accuracy. These products are ideal for industries that demand strength, reliability, and tight tolerances. Our investment casting process ensures minimal machining, excellent material utilization, and consistent quality across high-volume production.
              </p>

              <ul className="list-disc pl-5 space-y-2 mt-3 text-gray-700">
                <li>High dimensional accuracy & smooth surface finish</li>
                <li>Suitable for complex and intricate designs</li>
                <li>Wide range of metal alloys supported</li>
                <li>Excellent strength and durability</li>
                <li>Cost-effective for medium to large production runs</li>
                <li>Minimal material wastage</li>
              </ul>

              <motion.button
                onClick={() => navigate("/")}
                className="mt-6 bg-orange-400 hover:bg-orange-500 text-white font-medium px-6 py-3 rounded transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Back to Home
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats & Applications Section */}
      <section className="text-gray-600 body-font">
        <div className="container px-4 sm:px-5 py-12 mx-auto flex flex-wrap">
          <div className="w-full mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-10 text-center border-b-4 border-orange-400 inline-block pb-3">
              <span className="text-orange-400">Applications</span>{" "}
              <span className="text-gray-900">Overview</span>
            </h1>
          </div>

          {/* Applications Text */}
          <motion.div
            className="flex flex-wrap lg:w-1/2 sm:w-2/3 content-start sm:pr-10 gap-6"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="w-full">
              <h2 className="title-font text-2xl sm:text-2xl mb-2 text-gray-900 border-b-2 border-orange-300 inline-block pb-1">
                Aerospace Components by ITOP Precision Casting
              </h2>
              <p className="leading-relaxed text-gray-700">
                ITOP Precision Casting manufactures high-precision components for aerospace applications, including compressor frames, turbine shrouds, airfoils, housings, valves, exhaust cases, aircraft structural parts, and high-temperature engine components.
              </p>

              <h2 className="title-font text-2xl sm:text-2xl mt-6 mb-2 text-gray-900 border-b-2 border-orange-300 inline-block pb-1">
                Power & Energy Solutions by ITOP Precision Casting
              </h2>
              <p className="leading-relaxed text-gray-700">
                ITOP supplies precision-engineered castings, seamless pipes, fittings, forgings, and high-pressure blades and vanes for power generation and oil & gas applications, ensuring strength, reliability, and performance under extreme conditions.
              </p>

              <h2 className="title-font text-2xl sm:text-2xl mt-6 mb-2 text-gray-900 border-b-2 border-orange-300 inline-block pb-1">
                Industrial & Advanced Technology Castings by ITOP
              </h2>
              <p className="leading-relaxed text-gray-700">
                ITOP is a trusted manufacturer of precision castings for industrial and advanced technology sectors, including medical components, motorsport parts, aerospace support systems, impellers, prosthetics, and high-performance rotating components.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap gap-4 mt-6">
                <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2 bg-white shadow rounded-lg text-center">
                  <h2 className="title-font font-medium text-2xl sm:text-3xl text-gray-900">2.7K</h2>
                  <p className="leading-relaxed text-gray-600">Users</p>
                </div>
                <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2 bg-white shadow rounded-lg text-center">
                  <h2 className="title-font font-medium text-2xl sm:text-3xl text-gray-900">1.8K</h2>
                  <p className="leading-relaxed text-gray-600">Subscribers</p>
                </div>
                <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2 bg-white shadow rounded-lg text-center">
                  <h2 className="title-font font-medium text-2xl sm:text-3xl text-gray-900">4</h2>
                  <p className="leading-relaxed text-gray-600">Products</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats Image (Height Short) */}
         <motion.div
  className="lg:w-1/2 sm:w-1/3 w-full rounded-lg overflow-hidden mt-6 sm:mt-0 h-64 sm:h-80 md:h-96"
  variants={fadeInUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
>
  <img
    className="object-cover object-center w-full h-full rounded-lg"
    src={statsImg}
    alt="stats"
  />
</motion.div>

          
                  </div>
                </section>
          <Footer />
              
              </>
            );
          };

export default InvestmentCast;
