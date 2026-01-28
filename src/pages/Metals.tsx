import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// Image imports
import bannerImg from "@/assets/metalsbanner.png";
import forgedProductImg from "@/assets/pro3.png";
import statsImg from "@/assets/pro6.png";

const topMetals = [
  {
    name: "Stainless Steel",
    grade: "304 / 316 / 430",
    desc: "High corrosion resistance, excellent strength-to-weight ratio, widely used in food processing, medical equipment, and industrial machinery.",
    uses: "Food Industry, Medical, Architecture, Chemical Plants"
  },
  {
    name: "Carbon Steel",
    grade: "A36 / 1045 / EN8",
    desc: "Known for durability and cost-effectiveness. Ideal for heavy structures and mechanical components requiring high strength.",
    uses: "Construction, Automotive Frames, Machinery Parts"
  },
  {
    name: "Aluminum",
    grade: "6061 / 7075",
    desc: "Lightweight, corrosion resistant, excellent thermal and electrical conductivity.",
    uses: "Aerospace, Electronics, Automotive Panels"
  },
  {
    name: "Copper",
    grade: "C11000",
    desc: "Superior electrical and thermal conductivity, antimicrobial properties.",
    uses: "Electrical Wiring, Heat Exchangers, Plumbing"
  },
  {
    name: "Brass",
    grade: "C36000",
    desc: "Excellent machinability and corrosion resistance with aesthetic golden finish.",
    uses: "Valves, Decorative Hardware, Plumbing"
  },
  {
    name: "Titanium",
    grade: "Grade 2 / Grade 5",
    desc: "Extremely strong, lightweight, and resistant to extreme temperatures and corrosion.",
    uses: "Aerospace, Medical Implants, Marine"
  }
];

const Metals = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen selection:bg-orange-500 selection:text-white overflow-x-hidden font-sans">
      <Header />

      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[80vh] flex items-center overflow-hidden bg-black">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.5 }}
          transition={{ duration: 1.5 }}
          src={bannerImg}
          className="absolute inset-0 w-full h-full object-cover"
          alt="Metal Banner"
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
              High-Grade Industrial Solutions
            </span>
            <h1 className="text-5xl md:text-[80px] font-black text-white uppercase tracking-tighter leading-[0.85] mb-8">
              PRECISION <br />
              <span className="text-orange-500 italic font-light tracking-normal">METALS</span>
            </h1>
            <div className="h-2 w-32 bg-orange-500 rounded-full"></div>
          </motion.div>
        </div>
      </section>

      {/* 2. PRODUCT SPECIFICATION */}
      <section className="py-32 bg-white">
        <div className="container px-6 mx-auto">
          <div className="flex flex-wrap lg:flex-nowrap items-center gap-16 lg:gap-24">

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
                  alt="Metal Product"
                />
                <div className="absolute -bottom-10 -right-4 bg-orange-600 text-white px-10 py-8 rounded-[2rem] shadow-2xl transform rotate-3">
                  <p className="text-4xl font-black italic">A+ Grade</p>
                  <p className="text-[10px] uppercase tracking-widest font-bold opacity-80">Certified Quality</p>
                </div>
              </div>
            </motion.div>

            <div className="lg:w-1/2 w-full">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-orange-600 font-black tracking-widest text-sm uppercase mb-4">Precision Components</h2>
                <h1 className="text-5xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter mb-8 leading-none">
                  Advanced Metals <br /> Engineering
                </h1>

                <p className="text-xl text-gray-600 leading-relaxed mb-10 font-medium border-l-4 border-orange-500 pl-6">
                  Our Metals Products are manufactured from high-quality ferrous and non-ferrous alloys using advanced production techniques, ensuring strength, durability, thermal stability, and micron-level dimensional precision for critical industrial applications.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  {[
                    "Premium Ferrous Alloys",
                    "High Tensile Strength",
                    "Corrosion Resistant",
                    "Dimensional Accuracy",
                    "Flexible Batch Scaling",
                    "Custom Engineering",
                    "ISO Certified Processes",
                    "Advanced CNC Machining"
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

      {/* 3. TOP METALS SECTION */}
      <section className="py-32 bg-gray-100">
        <div className="container px-6 mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter text-gray-900">
              Top <span className="text-orange-500">Industrial Metals</span>
            </h2>
            <p className="mt-4 text-gray-600 max-w-3xl mx-auto font-medium">
              We supply a wide range of industrial-grade metals engineered for performance, safety, and longevity in demanding environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {topMetals.map((metal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100"
              >
                <h3 className="text-2xl font-black uppercase text-gray-900 mb-2">{metal.name}</h3>
                <p className="text-orange-600 font-black text-xs uppercase tracking-widest mb-4">Grade: {metal.grade}</p>
                <p className="text-gray-600 font-medium mb-4 leading-relaxed">{metal.desc}</p>
                <div className="border-t pt-4">
                  <p className="text-[10px] uppercase font-black tracking-widest text-gray-500 mb-1">Common Uses</p>
                  <p className="text-sm font-bold text-gray-800">{metal.uses}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TECHNICAL OVERVIEW */}
      <section className="py-32 bg-gray-50">
        <div className="container px-6 mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-gray-900 text-5xl md:text-6xl font-black uppercase tracking-tighter">
              METALS <span className="text-orange-500">OVERVIEW</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

            <motion.div
              className="lg:col-span-7 bg-white p-12 rounded-[3.5rem] shadow-xl border border-gray-100"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-black uppercase mb-8 text-gray-900">Key Features</h3>
              <div className="space-y-6">
                {["Premium steel, aluminum, copper, and alloy materials", "High tensile and yield strength for heavy-duty apps", "Corrosion- and wear-resistant surfaces for longevity", "Precision machining ensures consistent accuracy", "Supports small-batch and large-scale production", "Customizable sizes and shapes for specific requirements"].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <span className="text-orange-500 font-bold">0{i + 1}</span>
                    <p className="text-gray-600 font-bold uppercase text-xs tracking-wide">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>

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
                  <p className="text-lg font-bold uppercase">Engine components & Chassis</p>
                </div>
                <div className="pt-6 border-t border-white/20">
                  <p className="text-[10px] font-black uppercase opacity-60 tracking-[0.3em] mb-2">Aerospace</p>
                  <p className="text-lg font-bold uppercase">Structural & Landing Gear</p>
                </div>
                <div className="pt-6 border-t border-white/20">
                  <p className="text-[10px] font-black uppercase opacity-60 tracking-[0.3em] mb-2">Construction</p>
                  <p className="text-lg font-bold uppercase">Metal Frameworks & Beams</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="lg:col-span-5 relative h-[500px] rounded-[3.5rem] overflow-hidden shadow-2xl group"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <img src={statsImg} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Stats" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all"></div>
              <div className="absolute bottom-10 left-10">
                <p className="text-white text-6xl font-black italic">100%</p>
                <p className="text-orange-500 font-black tracking-widest text-xs uppercase">Quality Control</p>
              </div>
            </motion.div>

            <motion.div
              className="lg:col-span-7 bg-gray-900 p-12 rounded-[3.5rem] text-white shadow-2xl"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-black uppercase mb-8 text-orange-500">High-Performance Specs</h3>
              <div className="space-y-6">
                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-[10px] font-black uppercase text-gray-500 tracking-[0.2em]">Material Grades</span>
                  <span className="text-xs font-black uppercase">Stainless, Carbon, Aluminum</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-[10px] font-black uppercase text-gray-500 tracking-[0.2em]">Production</span>
                  <span className="text-xs font-black uppercase italic">Up to 50,000+ Units/Year</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-[10px] font-black uppercase text-gray-500 tracking-[0.2em]">Surface Finish</span>
                  <span className="text-xs font-black uppercase">Polished, Machined, Coated</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[10px] font-black uppercase text-gray-500 tracking-[0.2em]">Applications</span>
                  <span className="text-xs font-black uppercase">Fittings, Flanges, High-Pressure</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Metals;
