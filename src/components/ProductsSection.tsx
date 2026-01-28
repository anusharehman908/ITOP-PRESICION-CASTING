import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// Image imports
import img1 from "@/assets/prodetails1.png";
import img2 from "@/assets/pro2.png";
import img3 from "@/assets/pro3.png";
import img4 from "@/assets/pro4.png";
import img5 from "@/assets/pro5.png";
import img6 from "@/assets/forging1.jpeg";

const products = [
  { id: 1, title: "Investment Cast Products", category: "Casting", desc: "High-precision investment casting solutions with superior surface finish.", img: img1, link: "/operations/investment-cast" },
  { id: 2, title: "Precision Forged Products", category: "Forging", desc: "Extreme strength forged components for high-torque applications.", img: img2, link: "/operations/forged" },
  { id: 3, title: "Precision Metals Products", category: "Metals", desc: "Top-notch metals products engineered for versatile industrial use.", img: img3, link: "/operations/metals" },
  { id: 4, title: "Architectural Hardware", category: "Hardware", desc: "High-quality stainless steel door eye plates and architectural fittings.", img: img4, link: "/operations/airframe" },
  { id: 5, title: "Steel Solutions", category: "Steel", desc: "High-performance steel solutions for structural and mechanical integrity.", img: img5, link: "/operations/steel" },
  { id: 6, title: "Heavy Forging", category: "Forging", desc: "Massive scale heavy-duty forging for the most demanding industrial tasks.", img: img6, link: "/operations/heavyforging" },
];

const categories = ["All", "Casting", "Forging", "Metals", "Hardware", "Steel"];

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProducts = activeTab === "All" 
    ? products 
    : products.filter(p => p.category === activeTab);

  return (
    <section className="bg-white py-24 overflow-hidden">
      <div className="container px-6 mx-auto">
        
        {/* ===== HEADER SECTION ===== */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-orange-600 font-black tracking-widest text-xs uppercase bg-orange-50 px-4 py-1.5 rounded-full">
            Our Manufacturing Range
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 mt-4 mb-6 uppercase tracking-tighter">
            Operation <span className="text-orange-500 italic">ITOP Precision</span>
          </h1>
          <div className="w-24 h-2 bg-orange-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* ===== FILTER TABS ===== */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 rounded-xl font-bold uppercase text-xs tracking-widest transition-all ${
                activeTab === cat 
                ? "bg-gray-900 text-white shadow-lg scale-105" 
                : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ===== PRODUCTS GRID ===== */}
        <motion.div layout className="flex flex-wrap -m-4">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="p-4 w-full md:w-1/2 lg:w-1/3"
              >
                <div className="group h-full bg-white border border-gray-100 rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col">
                  
                  {/* Image Container */}
                  <div className="relative overflow-hidden h-72">
                    <img
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      src={item.img}
                      alt={item.title}
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1 rounded-full shadow-sm text-[10px] font-black uppercase tracking-widest text-orange-600">
                      {item.category}
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="p-8 flex flex-col flex-grow">
                    <h2 className="text-2xl font-black text-gray-900 mb-3 uppercase tracking-tight group-hover:text-orange-600 transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
                      {item.desc}
                    </p>

                    <Link
                      to={item.link}
                      className="mt-auto inline-flex items-center justify-between bg-gray-50 group-hover:bg-orange-500 group-hover:text-white px-6 py-4 rounded-2xl transition-all duration-300"
                    >
                      <span className="font-black uppercase text-xs tracking-widest">Explore Details</span>
                      <svg
                        className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="3"
                      >
                        <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ===== BOTTOM CTA ===== */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mt-20"
        >
          <p className="text-gray-400 font-medium mb-4 italic">Can't find a specific component?</p>
          <Link 
            to="/contact" 
            className="text-gray-900 font-black uppercase tracking-[0.2em] text-sm border-b-2 border-orange-500 pb-2 hover:text-orange-600 transition-all"
          >
            Request Custom Forging
          </Link>
        </motion.div>
      </div>
    </section>
  );
}