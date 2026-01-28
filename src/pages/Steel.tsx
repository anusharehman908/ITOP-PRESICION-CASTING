import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// Image imports
import bannerImg from "@/assets/steelbanner.png";
import forgedProductImg from "@/assets/pro5.png";
import statsImg from "@/assets/steel2.png";

const Steel = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen selection:bg-orange-500 selection:text-white overflow-x-hidden font-sans">
      <Header />

      {/* HERO SECTION */}
      <section className="relative w-full h-[80vh] flex items-center overflow-hidden bg-black">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.5 }}
          transition={{ duration: 1.5 }}
          src={bannerImg}
          className="absolute inset-0 w-full h-full object-cover"
          alt="Steel Banner"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>

        <div className="container relative z-10 px-6 mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-4xl"
          >
            <span className="inline-block px-4 py-1 mb-6 text-xs font-black tracking-[0.3em] text-orange-500 uppercase border border-orange-500/30 rounded-full bg-orange-500/10">
              Industrial Strength Solutions
            </span>
            <h1 className="text-5xl md:text-[80px] font-black text-white uppercase tracking-tighter leading-[0.85] mb-8">
              PRECISION <br />
              <span className="text-orange-500 italic font-light tracking-normal">STEEL</span>
            </h1>
            <div className="h-2 w-32 bg-orange-500 rounded-full"></div>
          </motion.div>
        </div>
      </section>

      {/* PRODUCT SPECIFICATION SECTION */}
      <section className="py-32 bg-white">
        <div className="container px-6 mx-auto">
          <div className="flex flex-wrap lg:flex-nowrap items-center gap-16 lg:gap-24">

            {/* Image Card */}
            <motion.div
              className="lg:w-1/2 w-full"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative group p-10 bg-gray-50 rounded-[4rem] border border-gray-100 shadow-2xl">
                <motion.img
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  src={forgedProductImg}
                  className="w-full h-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.1)]"
                  alt="Steel Product"
                />
                <div className="absolute -bottom-10 -right-4 bg-orange-600 text-white px-10 py-8 rounded-[2rem] shadow-2xl transform rotate-3">
                  <p className="text-4xl font-black italic">A+ Grade</p>
                  <p className="text-[10px] uppercase tracking-widest font-bold opacity-80">Certified Quality</p>
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <div className="lg:w-1/2 w-full">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-orange-600 font-black tracking-widest text-sm uppercase mb-4">Steel Products Overview</h2>
                <h1 className="text-5xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter mb-8 leading-none">
                  Precision Steel <br /> Components
                </h1>

                <p className="text-xl text-gray-600 leading-relaxed mb-10 font-medium border-l-4 border-orange-500 pl-6">
                  ITOP Precision Casting Steel Products are engineered for industrial, automotive, construction, and energy applications, delivering high strength, durability, and reliability using advanced processing and manufacturing techniques.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  {[
                    "High-strength carbon & alloy steels",
                    "Superior wear resistance",
                    "Corrosion & heat resistance",
                    "Precise dimensional tolerances",
                    "Advanced surface treatments",
                    "Small & large batch production",
                    "International standards compliance",
                    "Custom sizes & shapes"
                  ].map((text, i) => (
                    <div key={i} className="flex items-center gap-4 group">
                      <div className="w-2 h-2 rounded-full bg-orange-500 group-hover:scale-150 transition-transform"></div>
                      <span className="text-xs font-black uppercase tracking-[0.1em] text-gray-800">{text}</span>
                    </div>
                  ))}
                </div>

                <motion.button
                  onClick={() => navigate("/")}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gray-900 text-white px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl hover:bg-orange-600 transition-all flex items-center gap-4"
                >
                  Back To Home <span>→</span>
                </motion.button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL OVERVIEW SECTION */}
      <section className="py-32 bg-gray-50">
        <div className="container px-6 mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-gray-900 text-5xl md:text-6xl font-black uppercase tracking-tighter">
              STEEL <span className="text-orange-500">OVERVIEW</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

            {/* Features */}
            <motion.div
              className="lg:col-span-7 bg-white p-12 rounded-[3.5rem] shadow-xl border border-gray-100"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-black uppercase mb-8 text-gray-900">Key Features</h3>
              <div className="space-y-6">
                {[
                  "High-strength carbon and alloy steels",
                  "Wear, corrosion and heat resistance",
                  "Precision machining & tolerances",
                  "Advanced surface treatments",
                  "Small-batch to mass production",
                  "Fully customizable designs"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <span className="text-orange-500 font-bold">0{i + 1}</span>
                    <p className="text-gray-600 font-bold uppercase text-xs tracking-wide">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Applications */}
            <motion.div
              className="lg:col-span-5 bg-orange-600 p-12 rounded-[3.5rem] text-white shadow-2xl"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-black uppercase mb-10">Applications</h3>
              <div className="grid grid-cols-1 gap-8">
                <div>
                  <p className="text-[10px] font-black uppercase opacity-60 tracking-[0.3em] mb-2">Automotive</p>
                  <p className="text-lg font-bold uppercase">Engines, Chassis, Gears</p>
                </div>
                <div className="pt-6 border-t border-white/20">
                  <p className="text-[10px] font-black uppercase opacity-60 tracking-[0.3em] mb-2">Construction</p>
                  <p className="text-lg font-bold uppercase">Beams & Frameworks</p>
                </div>
                <div className="pt-6 border-t border-white/20">
                  <p className="text-[10px] font-black uppercase opacity-60 tracking-[0.3em] mb-2">Energy & Oil/Gas</p>
                  <p className="text-lg font-bold uppercase">Pipelines & Valves</p>
                </div>
              </div>
            </motion.div>

            {/* Stats Image */}
            <motion.div
              className="lg:col-span-5 relative h-[500px] rounded-[3.5rem] overflow-hidden shadow-2xl group"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <img src={statsImg} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Steel Stats" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all"></div>
              <div className="absolute bottom-10 left-10">
                <p className="text-white text-6xl font-black italic">100%</p>
                <p className="text-orange-500 font-black tracking-widest text-xs uppercase">Quality Control</p>
              </div>
            </motion.div>

            {/* Specifications */}
            <motion.div
              className="lg:col-span-7 bg-gray-900 p-12 rounded-[3.5rem] text-white shadow-2xl"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-black uppercase mb-8 text-orange-500">Technical Specifications</h3>
              <div className="space-y-6">
                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-[10px] font-black uppercase text-gray-500 tracking-[0.2em]">Material Grades</span>
                  <span className="text-xs font-black uppercase">Carbon, Alloy, Stainless</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-[10px] font-black uppercase text-gray-500 tracking-[0.2em]">Production Volume</span>
                  <span className="text-xs font-black uppercase italic">Prototype to Mass Production</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-[10px] font-black uppercase text-gray-500 tracking-[0.2em]">Surface Finish</span>
                  <span className="text-xs font-black uppercase">Polished, Coated, Heat-treated</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[10px] font-black uppercase text-gray-500 tracking-[0.2em]">Standards</span>
                  <span className="text-xs font-black uppercase">ASTM, ISO, EN</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* STEEL GRADES SECTION */}
      <section className="py-32 bg-white">
        <div className="container px-6 mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-gray-900">
              Popular <span className="text-orange-500">Steel Grades</span>
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              We manufacture and supply a wide range of international steel grades suitable for heavy‑duty industrial and precision applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[ 
              { name: "A36 Carbon Steel", use: "Structural frames, bridges, buildings" },
              { name: "EN8 / 1040", use: "Shafts, gears, bolts, studs" },
              { name: "EN19 / 4140", use: "High strength automotive parts" },
              { name: "Stainless 304", use: "Food, chemical & corrosion resistant parts" },
              { name: "Stainless 316", use: "Marine & chemical processing" },
              { name: "Tool Steel D2", use: "Cutting tools & dies" }
            ].map((g, i) => (
              <div key={i} className="p-8 rounded-3xl border border-gray-100 shadow-lg hover:shadow-2xl transition-all">
                <h3 className="font-black text-xl text-gray-900 mb-2">{g.name}</h3>
                <p className="text-gray-600 text-sm">Typical Use: {g.use}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MANUFACTURING PROCESS */}
      <section className="py-32 bg-gray-50">
        <div className="container px-6 mx-auto">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-center mb-20">
            Manufacturing <span className="text-orange-500">Process</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {["Raw Material Selection", "Precision Casting", "CNC Machining", "Heat Treatment", "Surface Finishing", "Quality Inspection", "Packaging", "Global Delivery"].map((step, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                <div className="text-orange-500 font-black text-3xl mb-4">{i + 1}</div>
                <h4 className="font-black text-gray-900 mb-2">{step}</h4>
                <p className="text-gray-600 text-sm">Controlled process step ensuring consistent quality and performance.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUALITY ASSURANCE */}
     {/* 4. ULTIMATE QUALITY ASSURANCE SECTION */}
      <section className="py-32 bg-white relative overflow-hidden">
        {/* Subtle Decorative Background Text */}
        <div className="absolute top-0 right-0 text-[15rem] font-black text-gray-50 select-none pointer-events-none -mr-20 -mt-20">
          QC
        </div>

        <div className="container px-6 mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            {/* Left Column: Deep Content */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-orange-500 font-black tracking-[0.4em] text-xs uppercase mb-4 block">
                Zero Defect Policy
              </span>
              <h2 className="text-4xl md:text-6xl font-black uppercase mb-10 leading-[0.9] text-gray-900">
                Quality <br />
                <span className="text-orange-500 italic">Assurance</span>
              </h2>
              
              <p className="text-lg text-gray-600 mb-12 font-medium leading-relaxed max-w-xl">
                Our steel products undergo a multi-stage rigorous validation process. We don't just manufacture; we engineer reliability through international compliance and advanced metallurgical science.
              </p>

              {/* Enhanced Testing List with Sub-text */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="group">
                    <h4 className="flex items-center gap-3 font-black text-sm uppercase text-gray-900 mb-2">
                      <span className="text-orange-500">✔</span> Chemical Analysis
                    </h4>
                    <p className="text-[11px] text-gray-400 uppercase font-bold pl-7">Spectrometer testing for alloy composition</p>
                  </div>
                  <div className="group">
                    <h4 className="flex items-center gap-3 font-black text-sm uppercase text-gray-900 mb-2">
                      <span className="text-orange-500">✔</span> Mechanical Testing
                    </h4>
                    <p className="text-[11px] text-gray-400 uppercase font-bold pl-7">Tensile, Yield & Impact strength verification</p>
                  </div>
                  <div className="group">
                    <h4 className="flex items-center gap-3 font-black text-sm uppercase text-gray-900 mb-2">
                      <span className="text-orange-500">✔</span> NDT Inspection
                    </h4>
                    <p className="text-[11px] text-gray-400 uppercase font-bold pl-7">Ultrasonic & X-Ray internal defect detection</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="group">
                    <h4 className="flex items-center gap-3 font-black text-sm uppercase text-gray-900 mb-2">
                      <span className="text-orange-500">✔</span> Dimensional Metrology
                    </h4>
                    <p className="text-[11px] text-gray-400 uppercase font-bold pl-7">Micron-level accuracy using CMM technology</p>
                  </div>
                  <div className="group">
                    <h4 className="flex items-center gap-3 font-black text-sm uppercase text-gray-900 mb-2">
                      <span className="text-orange-500">✔</span> Surface Integrity
                    </h4>
                    <p className="text-[11px] text-gray-400 uppercase font-bold pl-7">Roughness testing & coating thickness checks</p>
                  </div>
                  <div className="group">
                    <h4 className="flex items-center gap-3 font-black text-sm uppercase text-gray-900 mb-2">
                      <span className="text-orange-500">✔</span> Global Compliance
                    </h4>
                    <p className="text-[11px] text-gray-400 uppercase font-bold pl-7">ISO 9001:2015 & ASTM Standard Adherence</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Visual Stats & Badges */}
            <motion.div 
              className="relative"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {/* Main Dark Card */}
              <div className="bg-gray-900 p-16 rounded-[4rem] shadow-3xl relative overflow-hidden group">
                {/* Animated Glow */}
                <div className="absolute -top-24 -left-24 w-64 h-64 bg-orange-500/20 rounded-full blur-[80px] group-hover:bg-orange-500/30 transition-all duration-700"></div>
                
                <div className="relative z-10 text-center">
                  <motion.p 
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    className="text-8xl md:text-[120px] font-black text-orange-500 leading-none mb-4 tracking-tighter"
                  >
                    99.9%
                  </motion.p>
                  <p className="text-white font-black uppercase tracking-[0.4em] text-sm mb-12">
                    Production Precision
                  </p>
                  
                  {/* Mini Stats Grid */}
                  <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-12">
                    <div>
                      <p className="text-white text-2xl font-black">500+</p>
                      <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mt-1">Tests Daily</p>
                    </div>
                    <div>
                      <p className="text-white text-2xl font-black">0.01%</p>
                      <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mt-1">Rejection Rate</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-10 -right-10 bg-orange-500 p-8 rounded-full shadow-2xl border-8 border-white hidden md:block animate-bounce-slow">
                <p className="text-white font-black text-xs uppercase tracking-tighter text-center leading-none">
                  ISO <br/> <span className="text-xl">Certified</span>
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* INDUSTRIES SERVED */}
      <section className="py-32 bg-white">
        <div className="container px-6 mx-auto">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-center mb-20">
            Industries <span className="text-orange-500">We Serve</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
            {["Automotive", "Construction", "Oil & Gas", "Energy", "Manufacturing", "Marine", "Railway", "Mining", "Agriculture", "Aerospace", "Heavy Machinery", "Infrastructure"].map((ind, i) => (
              <div key={i} className="p-6 rounded-2xl bg-gray-50 border border-gray-100 shadow hover:shadow-xl transition">
                <p className="font-black uppercase text-xs tracking-wider text-gray-800">{ind}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      

      {/* CALL TO ACTION */}
      <section className="py-32 bg-orange-600 text-white text-center">
        <div className="container px-6 mx-auto">
          <h2 className="text-4xl md:text-5xl font-black uppercase mb-6">Need Custom Steel Components?</h2>
          <p className="max-w-2xl mx-auto mb-10 text-orange-100">
            Contact our engineering team today to discuss your project requirements, drawings, or bulk orders.
          </p>
          <button
            onClick={() => navigate("/")}
            className="bg-white text-orange-600 px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl hover:bg-gray-900 hover:text-white transition"
          >
            Get a Quote
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Steel;

// Updated with user's full original details + premium layout

