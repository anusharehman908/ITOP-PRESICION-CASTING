import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// Swiper Library Imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Swiper Styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Components imports
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

// Image imports
import bannerImg from "@/assets/about1.jpg";
import forgedProductImg from "@/assets/forging5.jpeg";
import statsImg from "@/assets/forging7.jpeg";

// Team member images
import member1Img from '@/assets/forging2.jpeg'; 
import member2Img from '@/assets/forging3.jpeg';
import member3Img from '@/assets/forging4.jpeg';
import member4Img from '@/assets/forging5.jpeg';

// Gallery images
import img1 from '@/assets/forging6.jpeg';
import img2 from '@/assets/forging9.jpeg';
import img3 from '@/assets/forging10.jpeg';
import img4 from '@/assets/forging11.jpeg';

const locations = [
  {
    id: 1,
    title: "Industrial Machinery",
    subtitle: "Heavy Press Parts",
    description: "Built to endure the most grueling operational cycles with superior resistance to impact and wear.",
    image: img1 
  },
  {
    id: 2,
    title: "Automotive Solutions",
    subtitle: "High Performance",
    description: "Engineered for weight reduction and extreme durability, ensuring peak performance under mechanical pressure.",
    image: img2
  },
  {
    id: 3,
    title: "Energy & Gas",
    subtitle: "Infrastructure",
    description: "High-pressure pipelines, valves, and critical fittings designed for global energy grids.",
    image: img3
  },
  {
    id: 4,
    title: "Aerospace Systems",
    subtitle: "Precision Metals",
    description: "Complex metal components with ultra-tight tolerances for power generation and aerospace applications.",
    image: img4
  }
];

const teamMembers = [
  {
    role: "Fast Forging Specialist",
    desc: "Utilization of high-speed forging presses to achieve superior grain refinement and structural integrity.",
    img: member1Img 
  },
  {
    role: "Simulation Expert",
    desc: "Every component undergoes auxiliary casting simulation to predict and eliminate internal stress before production.",
    img: member2Img
  },
  {
    role: "Metallurgy Engineer",
    desc: "Expertise in Electro-slag Remelting (ESR) and vacuum argon protection to ensure steel is free from impurities.",
    img: member3Img
  },
  {
    role: "Quality Controller",
    desc: "Hardness controlled via fully automatic online tempering models, ensuring uniform hardness of ≤ 3 HRC.",
    img: member4Img
  }
];

const HeavyForging = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Custom Styling for Swiper Arrows */}
      <style>
        {`
          .swiper-button-next, .swiper-button-prev {
            color: #f97316 !important;
            background: white;
            padding: 25px;
            border-radius: 50%;
            box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
          }
          .swiper-button-next:after, .swiper-button-prev:after {
            font-size: 20px !important;
            font-weight: bold;
          }
          .swiper-pagination-bullet-active {
            background: #f97316 !important;
          }
        `}
      </style>

      <Header />

      {/* 1. Hero Banner Section */}
      <motion.div
        className="relative w-full h-64 sm:h-80 md:h-[450px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <img src={bannerImg} alt="Banner" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-center">
          <motion.h1 
            className="text-white text-3xl sm:text-5xl md:text-6xl font-black px-4 uppercase"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            Heavy Products
          </motion.h1>
        </div>
      </motion.div>

      {/* 2. Product Feature Section */}
      <section className="text-gray-800 body-font py-16">
        <div className="container px-5 mx-auto">
          <div className="flex flex-wrap lg:flex-nowrap lg:gap-10 items-center">
            <motion.div className="lg:w-1/2 w-full flex justify-center" initial={{ x: -50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }}>
              <img alt="Forged Product" className="lg:w-4/5 w-full h-[500px] object-cover rounded-3xl shadow-2xl" src={forgedProductImg} />
            </motion.div>

            <motion.div className="lg:w-1/2 w-full lg:pl-10 mt-10 lg:mt-0" initial={{ x: 50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }}>
              <h2 className="text-sm text-orange-500 font-bold tracking-widest uppercase">Overview</h2>
              <h1 className="text-gray-900 text-4xl font-black mb-6 leading-tight">Precision Heavy Components</h1>
             <p className="leading-relaxed text-gray-700 mb-6 text-lg font-medium">
  ITOP Precision Casting delivers high-integrity forging solutions engineered for mission-critical industrial applications and high-stress environments.
</p>

<ul className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-6 mb-8 text-gray-600 border-t border-gray-100 pt-6">
  <li className="flex items-start">
    <span className="text-orange-500 mr-2 font-bold">•</span>
    <span>Certified High-Strength Carbon and Alloy Steel Grades</span>
  </li>
  <li className="flex items-start">
    <span className="text-orange-500 mr-2 font-bold">•</span>
    <span>Enhanced Resistance to Mechanical Fatigue and Abrasive Wear</span>
  </li>
  <li className="flex items-start">
    <span className="text-orange-500 mr-2 font-bold">•</span>
    <span>Electro-Slag Remelting (ESR) for Ultra-Pure Material Quality</span>
  </li>
  <li className="flex items-start">
    <span className="text-orange-500 mr-2 font-bold">•</span>
    <span>Strict Compliance with International Quality Standards (ISO/ASTM)</span>
  </li>
  <li className="flex items-start">
    <span className="text-orange-500 mr-2 font-bold">•</span>
    <span>Precision Dimensional Tolerances for Complex Geometries</span>
  </li>
  <li className="flex items-start">
    <span className="text-orange-500 mr-2 font-bold">•</span>
    <span>Full Traceability and Material Certification for Every Batch</span>
  </li>
  <li className="flex items-start">
    <span className="text-orange-500 mr-2 font-bold">•</span>
    <span>Customized Heat Treatment for Optimized Mechanical Properties</span>
  </li>
  <li className="flex items-start">
    <span className="text-orange-500 mr-2 font-bold">•</span>
    <span>Rapid Prototyping and Scalable Mass Production Capabilities</span>
  </li>
</ul>
              <button onClick={() => navigate("/")} className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-4 rounded-xl shadow-lg transition-transform hover:scale-105 active:scale-95">
                Back to Home
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Projects Showcase (AUTO SLIDER SECTION) */}
      <section className="bg-gray-100 py-24">
        <div className="container px-5 mx-auto">
          <div className="flex flex-col text-center w-full mb-16">
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 uppercase">Engineering Beyond Limits</h1>
            <div className="h-1.5 w-24 bg-orange-500 rounded-full mx-auto"></div>
          </div>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={true}
            pagination={{ clickable: true }}
            autoplay={{ 
                delay: 3000, 
                disableOnInteraction: false 
            }} // Auto slide every 3 seconds
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 }
            }}
            className="pb-16"
          >
            {locations.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden h-full flex flex-col group border border-gray-100 hover:border-orange-500 transition-colors">
                  {/* BADI IMAGE CONTAINER */}
                  <div className="h-82 overflow-hidden">
                    <img 
                      className="h-full w-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
                      src={item.image} 
                      alt={item.title} 
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="tracking-widest text-orange-500 text-xs font-black uppercase mb-2">
                      {item.subtitle}
                    </h3>
                    <h2 className="text-xl text-gray-900 font-bold mb-3 uppercase tracking-tight">
                      {item.title}
                    </h2>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
{/* 4. Forging Expertise (Technical Highlights) */}
<section className="py-24 bg-white">
  <div className="container px-5 mx-auto text-center mb-16">
    <h1 className="text-3xl md:text-4xl font-black text-gray-900 uppercase tracking-tighter">
      Technical Highlights
    </h1>
    <div className="w-24 h-1.5 bg-orange-500 mx-auto mt-4 rounded-full"></div>
    <p className="text-gray-500 mt-4 font-medium">Click on any expertise to explore technical specifications</p>
  </div>
  
  <div className="container px-5 mx-auto flex flex-wrap -m-4">
    {teamMembers.map((member, index) => (
      <div key={index} className="p-4 lg:w-1/2 w-full">
        {/* Added onClick and styling for interactivity */}
        <motion.div 
          whileHover={{ y: -5, scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("/")} // Apna desired route yahan likhein
          className="h-full flex sm:flex-row flex-col items-center bg-white p-8 rounded-[2rem] shadow-lg border border-gray-50 hover:border-orange-500 hover:shadow-orange-100 transition-all cursor-pointer group"
        >
          {/* Bigger Image in Highlight Cards */}
          <div className="flex-shrink-0 overflow-hidden rounded-2xl w-48 h-48 shadow-xl">
            <img 
              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
              src={member.img} 
              alt={member.role} 
            />
          </div>

          <div className="flex-grow sm:pl-10 text-center sm:text-left mt-6 sm:mt-0">
            <h2 className="text-orange-500 font-black uppercase text-sm tracking-[0.15em] mb-3">
              {member.role}
            </h2>
            <p className="text-gray-700 font-semibold leading-relaxed text-lg mb-4">
              {member.desc}
            </p>
            <span className="text-orange-600 font-bold text-sm inline-flex items-center group-hover:translate-x-2 transition-transform">
              LEARN MORE 
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </div>
        </motion.div>
      </div>
    ))}
  </div>
</section>

      <Footer />
    </div>
  );
};

export default HeavyForging;
