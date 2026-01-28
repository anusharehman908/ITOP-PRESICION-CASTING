import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// Image imports
import bannerImg from "@/assets/forgedbg.png";
import forgedProductImg from "@/assets/pro2.png";
import statsImg from "@/assets/forging9.jpeg";

const ForgedProducts = () => {
  const navigate = useNavigate();

  const fadeInUp = {
    initial: { y: 30, opacity: 0 },
    whileInView: { y: 0, opacity: 1 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  };

  // Detailed Product Categories
  const productCategories = [
    { title: "Drivetrain Components", items: ["Crankshafts", "Connecting Rods", "Camshafts", "Transmission Gears"] },
    { title: "Infrastructure & Energy", items: ["Heavy Duty Flanges", "Wind Turbine Hubs", "Pipeline Valves", "Drilling Bits"] },
    { title: "Aerospace Solutions", items: ["Engine Mounts", "Landing Gear Parts", "Turbine Discs", "Structural Brackets"] },
    { title: "Custom Forging", items: ["Open Die Forging", "Closed Die Forging", "Rolled Rings", "Hammer Forging"] }
  ];

  const forgingSteps = [
    { step: "01", title: "Heating", desc: "Billets are heated to precise temperatures to ensure optimal plasticity." },
    { step: "02", title: "Forging", desc: "Applying massive pressure to align the metal's grain flow for strength." },
    { step: "03", title: "Cooling", desc: "Controlled cooling to prevent internal stresses and micro-cracks." },
    { step: "04", title: "Testing", desc: "Rigorous NDT testing (Ultrasonic, Magnetic) for 100% perfection." }
  ];

  return (
    <div className="bg-white min-h-screen font-sans selection:bg-orange-100 overflow-x-hidden">
      <Header />

      {/* 1. HERO SECTION - Mobile Responsive */}
      <section className="relative w-full h-[60vh] md:h-[500px] flex items-center justify-center">
        <img src={bannerImg} className="absolute inset-0 w-full h-full object-cover" alt="Banner" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/40"></div>
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="text-white text-4xl md:text-7xl font-black uppercase tracking-tighter"
          >
            Industrial <span className="text-orange-500">Forging</span>
          </motion.h1>
          <p className="text-gray-300 mt-4 text-sm md:text-xl max-w-2xl mx-auto font-medium">
            Engineering excellence through high-pressure metal transformation. Delivering components that define durability.
          </p>
        </div>
      </section>

      {/* 2. CORE PRODUCT RANGE GRID */}
      <section className="py-16 md:py-24 px-4 md:px-0">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Image Box */}
            <div className="w-full lg:w-1/2">
              <motion.div {...fadeInUp} className="bg-gray-50 rounded-[2rem] p-4 md:p-12 border border-gray-100 shadow-inner">
                <img src={forgedProductImg} className="w-full h-auto object-contain drop-shadow-2xl" alt="Product" />
              </motion.div>
            </div>

            {/* Content Box */}
            <div className="w-full lg:w-1/2">
              <span className="text-orange-600 font-black tracking-widest text-xs uppercase bg-orange-50 px-3 py-1 rounded-md">Precision Catalogue</span>
              <h2 className="text-3xl md:text-5xl font-black text-gray-900 mt-4 mb-8 uppercase leading-tight">Elite Forged <br/>Components</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {productCategories.map((cat, idx) => (
                  <div key={idx} className="p-6 border border-gray-100 rounded-2xl hover:shadow-lg transition-shadow bg-white">
                    <h4 className="text-orange-500 font-bold mb-3 uppercase text-sm tracking-wider">{cat.title}</h4>
                    <ul className="space-y-2">
                      {cat.items.map((item, i) => (
                        <li key={i} className="text-gray-600 text-sm flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TECHNICAL MANUFACTURING STEPS */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 md:px-0 text-center">
          <h3 className="text-orange-500 font-bold uppercase tracking-[0.3em] text-xs mb-4">The Forging Process</h3>
          <h2 className="text-3xl md:text-5xl font-black mb-16 uppercase italic">Built for the <span className="text-orange-500">Toughest</span> Tasks</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {forgingSteps.map((step, idx) => (
              <motion.div key={idx} {...fadeInUp} transition={{ delay: idx * 0.1 }} className="relative p-8 bg-white/5 rounded-3xl border border-white/10 text-left group hover:bg-white/10 transition-all">
                <span className="text-6xl font-black text-white/10 absolute top-4 right-4 group-hover:text-orange-500/20">{step.step}</span>
                <h4 className="text-xl font-bold mb-4 text-orange-500">{step.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DETAILED SPECS TABLE & GLOBAL DATA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Left Column: Extensive Info */}
            <div className="w-full lg:w-3/5 space-y-12">
              <div>
                <h2 className="text-4xl font-black text-gray-900 uppercase mb-6 leading-none">Material & Technical <br/> <span className="text-orange-500">Standards</span></h2>
                <p className="text-gray-600 text-lg">We maintain a rigorous quality ecosystem where every component is tracked through its heat-code. Our forging ensures zero porosity and exceptional fatigue resistance.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h5 className="font-black text-gray-900 uppercase text-sm border-b-2 border-orange-500 pb-2 inline-block">Material Capabilities</h5>
                  <p className="text-gray-500 text-sm">Carbon Steel (A105), Alloy Steel (4140, 4340), Stainless (304, 316L, Duplex), and Non-Ferrous alloys.</p>
                </div>
                <div className="space-y-4">
                  <h5 className="font-black text-gray-900 uppercase text-sm border-b-2 border-orange-500 pb-2 inline-block">Quality Assurance</h5>
                  <p className="text-gray-500 text-sm">Destructive and Non-Destructive Testing (NDT), Spectrometer Analysis, and Hardness Mapping.</p>
                </div>
              </div>

              {/* Application List */}
              <div className="bg-orange-50 p-8 rounded-3xl border border-orange-100">
                <h4 className="font-black text-gray-900 mb-4 uppercase italic">Global Application Verticals:</h4>
                <div className="grid grid-cols-2 gap-4">
                  {["Marine Engineering", "Heavy Mining", "Defense & Armory", "Nuclear Power", "Space Exploration", "Automotive Racing"].map((item, i) => (
                    <div key={i} className="text-gray-700 text-sm font-bold flex items-center gap-2 italic">
                      ✓ {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Global Stats Image */}
            <div className="w-full lg:w-2/5">
              <motion.div 
                whileInView={{ opacity: 1, x: 0 }} initial={{ opacity: 0, x: 30 }}
                className="relative h-full rounded-[3rem] overflow-hidden shadow-2xl border-[8px] border-white"
              >
                <img src={statsImg} className="w-full h-full object-cover min-h-[400px]" alt="Factory" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-10 left-10 text-white">
               
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION */}
      <section className="pb-24 px-4">
        <div className="container mx-auto bg-gray-900 rounded-[3rem] p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-orange-500/5 pointer-events-none"></div>
          <h2 className="text-white text-3xl md:text-5xl font-black mb-6 uppercase">Ready to Strengthen Your Supply Chain?</h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto">Contact our engineering team for custom drawings, material consultation, and bulk pricing.</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
             <button onClick={() => navigate("/")} className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-2xl font-black transition-all uppercase text-sm tracking-widest shadow-xl">Download Technical PDF</button>
             <button onClick={() => navigate("/contact")} className="bg-white hover:bg-gray-200 text-gray-900 px-10 py-5 rounded-2xl font-black transition-all uppercase text-sm tracking-widest shadow-xl">Contact Sales Team</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ForgedProducts;