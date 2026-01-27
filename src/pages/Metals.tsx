import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// Image imports
import bannerImg from "@/assets/metalsbanner.png";
import forgedProductImg from "@/assets/pro3.png";
import statsImg from "@/assets/pro6.png";

const Metals = () => {
  const navigate = useNavigate();

  return (
    <>
      <Header />

      {/* Banner Image with Heading */}
      <motion.div
        className="relative w-full h-64 sm:h-80 md:h-96"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <img
          src={bannerImg}
          alt="Forged Products Banner"
          className="w-full h-full object-cover rounded-b-lg"
        />
        <div className="absolute inset-0 bg-orange-400 bg-opacity-40 flex items-center justify-center">
          <motion.h1
            className="text-black text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-center px-4"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Forged Products
          </motion.h1>
        </div>
      </motion.div>

      {/* Product Section */}
      <section className="text-gray-800 body-font overflow-hidden">
        <div className="container px-4 sm:px-5 py-12 mx-auto">
          <div className="flex flex-wrap lg:flex-nowrap lg:gap-10 gap-6 items-center">
            {/* Main Product Image */}
            <motion.div
              className="lg:w-1/2 w-full flex justify-center items-center"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.img
                alt="Forged Product"
                className="lg:w-4/5 w-full h-64 sm:h-80 md:h-96 object-cover object-center rounded shadow-lg"
                src={forgedProductImg}
                whileHover={{ scale: 1.05, rotate: 1 }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>

            {/* Product Content */}
            <motion.div
              className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-6 lg:mt-0"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-sm title-font text-gray-500 tracking-widest">
                Metals PRODUCTS
              </h2>
              <h1 className="text-gray-900 text-2xl sm:text-3xl md:text-4xl title-font font-bold mb-3">
                Precision Metals Components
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
              Our Metals Products are manufactured from high-quality ferrous and non-ferrous alloys using  advanced production techniques, ensuring strength, durability, and precision. These products are engineered for industrial, automotive, aerospace, and construction applications where reliability and performance are critical.</p>

              <ul className="list-disc pl-5 space-y-2 mt-3 text-gray-700">
                <li>Manufactured from premium steel, aluminum, copper, and alloy materials</li>
                <li>High tensile and yield strength for heavy-duty applications</li>
                <li>Corrosion and wear-resistant surfaces</li>
                <li>Precision machining and consistent dimensional accuracy</li>
                <li>Supports small-batch and large-scale production</li>
                <li>Customizable sizes and shapes to meet specific client requirements</li>
              </ul>

              <motion.button
                onClick={() => navigate("/")}
                className="mt-6 bg-orange-400 hover:bg-orange-500 text-white font-medium px-6 py-3 rounded shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.05, rotate: 1 }}
                whileTap={{ scale: 0.95 }}
              >
                Back to Home
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Applications & Stats */}
      <section className="text-gray-600 body-font">
        <div className="container px-4 sm:px-5 py-12 mx-auto flex flex-wrap">
          <div className="w-full mb-8">
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-10 text-center"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <span className="text-orange-400">Meetals</span>{" "}
              <span className="text-gray-900">Overview</span>
            </motion.h1>
          </div>

          {/* Text Content */}
        <motion.div
  className="flex flex-wrap lg:w-1/2 sm:w-2/3 content-start sm:pr-10 gap-6"
  initial={{ y: 50, opacity: 0 }}
  whileInView={{ y: 0, opacity: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  <div className="w-full">
    {/* Key Features */}
    <h2 className="title-font text-2xl sm:text-2xl mb-2 text-gray-900">
      Key Features of ITOP Precision Castings
    </h2>
    <p className="leading-relaxed text-gray-700">
      • Manufactured from <strong>premium steel, aluminum, copper, and alloy materials</strong>
      <br />
      • High <strong>tensile and yield strength</strong>, suitable for heavy-duty applications
      <br />
      • <strong>Corrosion- and wear-resistant surfaces</strong> for long-lasting performance
      <br />
      • <strong>Precision machining</strong> ensures consistent dimensional accuracy
      <br />
      • Supports both <strong>small-batch and large-scale production</strong>
      <br />
      • <strong>Customizable sizes and shapes</strong> to meet specific client requirements
    </p>

    {/* Applications */}
    <h2 className="title-font text-2xl sm:text-2xl mt-6 mb-2 text-gray-900">
      Applications of ITOP Precision Castings
    </h2>
    <p className="leading-relaxed text-gray-700">
      <strong>Automotive:</strong> Engine components, gears, shafts, chassis parts
      <br />
      <strong>Aerospace:</strong> Structural components, landing gear parts, brackets
      <br />
      <strong>Industrial:</strong> Valves, hydraulic components, heavy machinery parts
      <br />
      <strong>Construction:</strong> Beams, metal frameworks, fasteners
    </p>

    {/* Oil & Gas / High-Performance Components */}
    <h2 className="title-font text-2xl sm:text-2xl mt-6 mb-2 text-gray-900">
      Oil & Gas and High-Performance Components
    </h2>
    <p className="leading-relaxed text-gray-700">
      • <strong>Products:</strong> Fittings, flanges, high-pressure components
      <br />
      • <strong>Material Grades:</strong> Stainless steel, carbon steel, aluminum alloys, copper alloys
      <br />
      • <strong>Production Volume:</strong> Flexible, from small orders up to 50,000+ units per year
      <br />
      • <strong>Surface Finish:</strong> Polished, coated, or machined as per client requirements
      <br />
      • <strong>Strength:</strong> Designed to meet rigorous mechanical and fatigue standards
    </p>
  </div>
</motion.div>


          {/* Stats Image */}
     <motion.div
  className="lg:w-1/2 sm:w-1/3 w-full rounded-lg overflow-hidden flex justify-center items-center 
             h-64 sm:h-80 md:h-96 mt-10 sm:mt-12 md:mt-36"
  initial={{ scale: 0.9, opacity: 0 }}
  whileInView={{ scale: 1, opacity: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  <motion.img
    className="object-cover object-center w-full h-full rounded-lg shadow-lg"
    src={statsImg}
    alt="Forged Products Stats"
    whileHover={{ scale: 1.05 }}
    transition={{ duration: 0.5 }}
  />
</motion.div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Metals;
