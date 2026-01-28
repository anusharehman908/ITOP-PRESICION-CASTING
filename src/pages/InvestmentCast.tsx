import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// Image imports
import bannerImg from "@/assets/invesmentimg.png"; 
import investmentCastImg from "@/assets/prodetails1.png"; 
import statsImg from "@/assets/investimg.png"; 

const InvestmentCast = () => {
  const navigate = useNavigate();

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1 } },
  };

  return (
    <div className="bg-white min-h-screen">
      <Header />

      {/* 1. LARGE PREMIUM BANNER (No Solid Color Overlay) */}
      <motion.div
        className="relative w-full h-[60vh] md:h-[75vh] overflow-hidden"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <img
          src={bannerImg}
          alt="Investment Casting Banner"
          className="w-full h-full object-cover"
        />
        {/* Subtle Dark Gradient for text readability instead of solid orange */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60 flex flex-col items-center justify-center">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center"
          >
            <h1 className="text-white text-4xl sm:text-6xl md:text-6xl font-black uppercase tracking-tighter">
              Investment <span className="text-orange-500">Casting</span>
            </h1>
            <div className="h-1.5 w-32 bg-orange-500 mx-auto mt-4"></div>
          </motion.div>
        </div>
      </motion.div>

      {/* 2. PRODUCT DETAIL SECTION */}
      <section className="py-20 overflow-hidden">
        <div className="container px-4 md:px-6 mx-auto">
          <motion.div
            className="flex flex-wrap lg:flex-nowrap items-center gap-12"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="w-full lg:w-1/2">
               <div className="relative p-2 bg-gray-100 rounded-3xl shadow-inner">
                  <img
                    alt="Investment Cast Product"
                    className="w-full h-[400px] md:h-[550px] object-contain rounded-2xl bg-white"
                    src={investmentCastImg}
                  />
               </div>
            </div>

            <div className="w-full lg:w-1/2">
              <span className="text-orange-600 font-black tracking-widest text-xs uppercase">Precision Engineering</span>
              <h2 className="text-gray-900 text-3xl md:text-5xl font-black mt-2 mb-6 uppercase leading-tight">
                Precision Investment <br/> Cast Product
              </h2>

              <div className="flex items-center mb-6">
                <div className="flex text-orange-500 mr-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} fill="currentColor" className="w-5 h-5" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-500 font-bold text-sm uppercase tracking-widest border-l-2 border-gray-300 pl-3">Expert Verified Quality</span>
              </div>

              <p className="leading-relaxed text-gray-700 text-lg mb-8">
                Investment Cast Products are manufactured using advanced precision casting techniques to deliver complex shapes, superior surface finish, and high dimensional accuracy. These products are ideal for industries that demand strength, reliability, and tight tolerances.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                {[
                  "High dimensional accuracy",
                  "Intricate & complex designs",
                  "Wide range of metal alloys",
                  "Superior surface finish",
                  "Excellent durability",
                  "Minimal material wastage"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-800 font-semibold italic">
                    <span className="text-orange-500 text-xl font-bold">✓</span> {item}
                  </div>
                ))}
              </div>

              <motion.button
                onClick={() => navigate("/")}
                className="bg-gray-900 hover:bg-orange-600 text-white font-black uppercase tracking-widest px-10 py-5 rounded-2xl transition-all shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Back to Home
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. APPLICATIONS OVERVIEW SECTION */}
      <section className="py-24 bg-gray-50">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center mb-20">
             <h2 className="text-orange-500 font-black tracking-[0.3em] text-xs uppercase mb-4">Market Verticals</h2>
             <h1 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter">
                Applications <span className="text-orange-500 italic font-light">Overview</span>
             </h1>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap gap-16 items-start">
            {/* Applications Text Column */}
            <motion.div
              className="w-full lg:w-1/2 space-y-10"
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="group">
                <h3 className="text-2xl font-black text-gray-900 uppercase mb-3 group-hover:text-orange-600 transition-colors">
                  Aerospace Components
                </h3>
                <p className="text-gray-600 leading-relaxed border-l-4 border-orange-500 pl-4 italic">
                  ITOP Precision Casting manufactures high-precision components for aerospace applications, including compressor frames, turbine shrouds, airfoils, housings, and exhaust cases.
                </p>
              </div>

              <div className="group">
                <h3 className="text-2xl font-black text-gray-900 uppercase mb-3 group-hover:text-orange-600 transition-colors">
                  Power & Energy Solutions
                </h3>
                <p className="text-gray-600 leading-relaxed border-l-4 border-orange-500 pl-4 italic">
                  ITOP supplies precision-engineered castings, seamless pipes, fittings, and high-pressure blades for power generation and oil & gas applications.
                </p>
              </div>

              <div className="group">
                <h3 className="text-2xl font-black text-gray-900 uppercase mb-3 group-hover:text-orange-600 transition-colors">
                  Industrial & Advanced Tech
                </h3>
                <p className="text-gray-600 leading-relaxed border-l-4 border-orange-500 pl-4 italic">
                  ITOP is a trusted manufacturer for industrial sectors including medical components, motorsport parts, and high-performance rotating components.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-6 pt-6">
                {[
                  { val: "2.7K", lab: "Global Users" },
                  { val: "1.8K", lab: "Deliveries" },
                  { val: "40+", lab: "Alloys" }
                ].map((stat, i) => (
                  <div key={i} className="text-center bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <p className="text-3xl font-black text-orange-500">{stat.val}</p>
                    <p className="text-[10px] uppercase font-bold text-gray-400">{stat.lab}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Application Image Column */}
            <motion.div
              className="w-full lg:w-1/2"
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="relative h-[500px] rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white">
                <img
                  className="object-cover w-full h-full"
                  src={statsImg}
                  alt="Manufacturing Stats"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-orange-500/20 to-transparent"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default InvestmentCast;