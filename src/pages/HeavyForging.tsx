import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// Image imports
import bannerImg from "@/assets/heavybanner.png";
import forgedProductImg from "@/assets/prodetails6.png";
import statsImg from "@/assets/heavy2.png";

const HeavyForging = () => {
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
            className="text-white text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-center px-4"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
           Heavy Products 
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
           Heavy Products Overview
              </h2>
              <h1 className="text-gray-900 text-2xl sm:text-3xl md:text-4xl title-font font-medium mb-3">
                Precision Heavy Components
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
ITOP Precision Casting Heavy Forging Products are engineered for industrial, automotive, and energy applications, delivering **high strength, maximum durability, and precision**. Using **advanced heavy forging and precision casting techniques**, these components are designed to withstand **extreme pressure, heavy loads, and harsh environments**, ensuring reliable performance in critical applications.
</p>

<ul className="list-disc pl-5 space-y-2 mt-3 text-gray-700">
  <li>Manufactured using high-strength carbon and alloy steels for maximum durability</li>
  <li>Designed to withstand heavy loads, high pressure, and extreme operating conditions</li>
  <li>Excellent wear, corrosion, and fatigue resistance for long-term reliability</li>
  <li>Precision forging and machining for tight dimensional tolerances</li>
  <li>Supports small-batch and large-scale production efficiently</li>
  <li>Customizable shapes and sizes to meet complex engineering and industrial requirements</li>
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
              <span className="text-orange-400">Heavy Forging</span>{" "}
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
           <h2 className="title-font text-2xl sm:text-2xl mb-2 text-gray-900">
  Key Features:
</h2>
<p className="leading-relaxed text-gray-700">
  Manufactured using high-strength carbon and alloy steels for maximum durability
  <br />
  Designed to withstand heavy loads, high pressure, and extreme operating conditions
  <br />
  Excellent wear, corrosion, and fatigue resistance for long-term reliability
  <br />
  Precision forging and machining for tight dimensional tolerances
  <br />
  Supports small-batch and large-scale production efficiently
  <br />
  Customizable shapes and sizes to meet complex industrial requirements
</p>

<h2 className="title-font text-2xl sm:text-3xl mt-6 mb-2 text-gray-900">
  Applications:
</h2>
<p className="leading-relaxed text-gray-700">
  Industrial Components: Press parts, hydraulic components, heavy machinery parts
  <br />
  Automotive Components: Engine blocks, chassis parts, gears, shafts
  <br />
  Energy & Oil/Gas: Pipelines, fittings, high-pressure valves
  <br />
  Construction: Structural steel, beams, reinforced frameworks
  <br />
  Infrastructure: Bridges, heavy-duty fasteners, load-bearing structures
</p>

<h2 className="title-font text-2xl sm:text-3xl mt-6 mb-2 text-gray-900">
  Technical Specifications / Highlights
</h2>
<p className="leading-relaxed text-gray-700">
  Material Grades: Carbon steel, alloy steel, stainless steel
  <br />
  Production Volume: Small-batch prototyping to high-volume orders
  <br />
  Surface Finish: Polished, coated, machined, or heat-treated as needed
  <br />
  Strength: Engineered for high tensile strength, impact resistance, and fatigue durability
  <br />
  Compliance: Meets international standards (ASTM, ISO, EN)
</p>

            </div>
          </motion.div>

          {/* Stats Image */}
          <motion.div
            className="lg:w-1/2 sm:w-1/3 w-full rounded-lg overflow-hidden mt-6 sm:mt-0 flex justify-center items-center"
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

export default HeavyForging;
