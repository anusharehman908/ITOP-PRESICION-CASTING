import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// Image imports
import bannerImg from "@/assets/doorbg.jpg";
import forgedProductImg from "@/assets/pro4.png";
import statsImg from "@/assets/airframimg.png";

const Airframe = () => {
  const navigate = useNavigate();

  return (
    <>
      <Header />

      {/* Banner */}
      <motion.div
        className="relative w-full h-64 sm:h-80 md:h-96"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <img
          src={bannerImg}
          alt="Architectural Hardware Banner"
          className="w-full h-full object-cover rounded-b-lg"
        />
        <div className="absolute inset-0 bg-orange-400 bg-opacity-30 flex items-center justify-center">
          <motion.h1
            className="text-black text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-center px-4 border-b-4 border-orange-500 inline-block pb-2"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Architectural Hardware
          </motion.h1>
        </div>
      </motion.div>

      {/* Product Section */}
      <section className="text-gray-800 body-font overflow-hidden">
        <div className="container mx-auto px-4 sm:px-5 py-12">
          <div className="flex flex-wrap lg:flex-nowrap gap-10 items-center">

            {/* Product Image */}
            <motion.div
              className="lg:w-1/2 w-full flex justify-center items-center"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.img
                alt="Door Hardware Product"
                className="lg:w-4/5 w-full h-64 sm:h-80 md:h-96 object-cover rounded shadow-lg"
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
              <h2 className="text-sm title-font text-gray-500 tracking-widest mb-2">
                Door Hardware /
              </h2>

              <h1 className="text-gray-900 text-2xl sm:text-3xl md:text-4xl font-bold mb-4 border-b-2 border-orange-400 inline-block pb-2">
                Stainless Steel Door Eye Plates, Hooks & Rings
              </h1>

              <div className="flex items-center mb-4">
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
              </div>

              <p className="text-gray-700 leading-relaxed mb-4">
                High-quality stainless steel door eye plates, hooks, and heavy-duty rings designed for secure fixing and strong load support.
              </p>

              <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-700">
                <li>Premium stainless steel construction</li>
                <li>Rust-proof and corrosion resistant</li>
                <li>High load-bearing capacity</li>
                <li>Polished silver finish</li>
                <li>Easy screw-mounted installation</li>
                <li>Long-lasting & low maintenance</li>
              </ul>

              <motion.button
                onClick={() => navigate("/")}
                className="bg-orange-400 hover:bg-orange-500 text-white font-medium px-6 py-3 rounded shadow-lg transition-transform duration-300"
                whileHover={{ scale: 1.05 }}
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
        <div className="container mx-auto px-4 sm:px-5 py-12 flex flex-wrap lg:flex-nowrap gap-10">

          {/* Text Content */}
         <motion.div
  className="lg:w-1/2 sm:w-2/3 w-full sm:pr-10"
  initial={{ y: 50, opacity: 0 }}
  whileInView={{ y: 0, opacity: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  {/* Key Features */}
  <h2 className="text-2xl font-semibold text-gray-900 border-b-2 border-orange-300 inline-block pb-1 mb-3">
    Key Features:
  </h2>
  <p className="leading-relaxed text-gray-700 mb-6">
    - High-strength stainless steel for durability <br />
    - Corrosion, rust, and weather resistant <br />
    - Smooth polished finish for professional look <br />
    - Suitable for heavy-duty industrial & commercial use <br />
    - Easy screw-mounted installation <br />
    - Long-lasting, low maintenance
  </p>

  {/* Applications */}
  <h2 className="text-2xl font-semibold text-gray-900 border-b-2 border-orange-300 inline-block pb-1 mb-3">
    Applications:
  </h2>
  <p className="leading-relaxed text-gray-700 mb-6">
    - Residential & commercial doors and gates <br />
    - Wooden, metal, and composite frames <br />
    - Industrial fixtures and machinery access points <br />
    - Outdoor installations and high-traffic areas
  </p>

  {/* Technical Specifications */}
  <h2 className="text-2xl font-semibold text-gray-900 border-b-2 border-orange-300 inline-block pb-1 mb-3">
    Technical Specifications:
  </h2>
  <p className="leading-relaxed text-gray-700 mb-6">
    - Material: Stainless Steel (304 / 316) <br />
    - Finish: Polished / Brushed Silver <br />
    - Mounting: Screw / Surface Mounted <br />
    - Load: High tensile strength <br />
    - Certified ISO & CE <br />
    - 2 years warranty
  </p>

  {/* Additional Notes */}
 
</motion.div>


          {/* Stats Image */}
        <motion.div
  className="lg:w-1/2 sm:w-1/3 w-full mt-10 sm:mt-12 md:mt-16 h-128 sm:h-112 md:h-128 flex justify-center items-center"
  initial={{ scale: 0.9, opacity: 0 }}
  whileInView={{ scale: 1, opacity: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  <img
    src={statsImg}
    alt="Applications"
    className="w-full h-full object-cover rounded-lg shadow-lg"
  />
</motion.div>


        </div>
      </section>

      <Footer />
    </>
  );
};

export default Airframe;
