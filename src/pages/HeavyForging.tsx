import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// Image imports
import bannerImg from "@/assets/forging8.jpeg";
import forgedProductImg from "@/assets/forging1.jpeg";
import statsImg from "@/assets/forging7.jpeg";




// 1. Apni images ko yahan import karein
// Maan lijiye aapki images src/assets folder mein hain
import member1Img from '@/assets/forging2.jpeg'; 
import member2Img from '@/assets/forging3.jpeg';
import member3Img from '@/assets/forging4.jpeg';
import member4Img from '@/assets/forging5.jpeg';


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
              <h1 className="text-gray-900 text-2xl sm:text-3xl md:text-4xl title-font font-bold mb-3">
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
    {/* Core Advantages */}
    <h2 className="title-font text-2xl sm:text-2xl mb-2 text-gray-900">
      Core Advantages of ITOP Precision Forgings
    </h2>
    <p className="leading-relaxed text-gray-700">
      • Produced with <strong>high-strength carbon and alloy steels</strong> to ensure maximum durability
      <br />
      • Engineered to handle <strong>heavy loads, high pressure, and extreme operating environments</strong>
      <br />
      • Exceptional <strong>resistance to wear, corrosion, and fatigue</strong> for long-term reliability
      <br />
      • <strong>Precision forging and machining</strong> providing strict dimensional accuracy
      <br />
      • Efficiently supports both <strong>low-volume prototypes and large-scale production</strong>
      <br />
      • <strong>Customizable geometries and sizes</strong> for complex industrial designs
    </p>

    {/* Industries & Applications */}
    <h2 className="title-font text-2xl sm:text-3xl mt-6 mb-2 text-gray-900">
      Industries & Applications
    </h2>
    <p className="leading-relaxed text-gray-700">
      <strong>Industrial Components:</strong> Press parts, hydraulic assemblies, heavy machinery components
      <br />
      <strong>Automotive Applications:</strong> Engine blocks, chassis assemblies, gears, drive shafts
      <br />
      <strong>Energy & Oil/Gas:</strong> High-pressure pipelines, valves, fittings, and critical infrastructure components
      <br />
      <strong>Construction:</strong> Structural steel frameworks, beams, reinforced constructions
      <br />
      <strong>Infrastructure Projects:</strong> Bridges, high-load fasteners, and other load-bearing structures
    </p>

    {/* Technical Specifications / Highlights */}
    <h2 className="title-font text-2xl sm:text-3xl mt-6 mb-2 text-gray-900">
      Technical Specifications / Highlights
    </h2>
    <p className="leading-relaxed text-gray-700">
      • <strong>Material Selection:</strong> Carbon steel, alloy steel, stainless steel
      <br />
      • <strong>Production Capacity:</strong> From small-batch prototyping to high-volume manufacturing
      <br />
    
    </p>

    {/* Forged Products Overview */}
   

    {/* Newsletter Section */}
    
  </div>
</motion.div>


          {/* Stats Image */}
        <motion.div
  className="lg:w-1/2 sm:w-1/3 w-full rounded-lg overflow-hidden mt-16 sm:mt-20 md:mt-24 flex justify-center items-start" // top se neeche shift
  initial={{ scale: 0.9, opacity: 0 }}
  whileInView={{ scale: 1, opacity: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  <motion.img
    className="object-cover object-center w-full h-96 sm:h-96 md:h-96 rounded-lg shadow-lg" // height bada di
    src={statsImg}
    alt="Forged Products Stats"
    whileHover={{ scale: 1.05 }}
    transition={{ duration: 0.5 }}
  />
</motion.div>


        </div>
      </section>





<section className="text-gray-600 body-font bg-gray-50">
      <div className="container px-5 py-24 mx-auto">
        
        {/* Professional Header Section */}
        <div className="flex flex-col text-center w-full mb-20">
          <h1 className="sm:text-4xl text-3xl font-bold title-font mb-4 text-gray-900 uppercase tracking-widest">
            Our Forging 
          </h1>
          {/* Orange Underline - Yahan underline add ki hai */}
          <div className="w-20 h-1 bg-orange-500 mx-auto rounded-full mb-6"></div>
          
          <p className="lg:w-2/3 mx-auto leading-relaxed text-base text-gray-500">
           Our Heavy Forging division specializes in the production of high-integrity components designed for the world’s most demanding sectors
          </p>
        </div>

        {/* Team Grid */}
        <div className="flex flex-wrap -m-4">
          {teamMembers.map((member, index) => (
            <div key={index} className="p-4 lg:w-1/2 md:w-full">
              {/* Card with subtle shadow and border */}
              <div className="h-full flex sm:flex-row flex-col items-center sm:justify-start justify-center text-center sm:text-left bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                
                <img 
                
                  className="flex-shrink-0 rounded-lg w-48 h-48 object-cover object-center sm:mb-0 mb-4 border-2 border-orange-100" 
                  src={member.img} 
                />
                
                <div className="flex-grow sm:pl-8">
            
                  {/* Role with Orange text touch */}
                  <h1 className="text-orange-500 mb-3 font-medium uppercase text-xs tracking-widest">{member.role}</h1>
                  <p className="mb-4 text-gray-500">{member.desc}</p>
                  
                  {/* Social Icons */}
                  <span className="inline-flex">
                    <a className="text-gray-400 hover:text-orange-500 transition-colors cursor-pointer">
                      <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24">
                        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
                      </svg>
                    </a>
                    <a className="ml-3 text-gray-400 hover:text-orange-500 transition-colors cursor-pointer">
                      <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24">
                        <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
                      </svg>
                    </a>
                    <a className="ml-3 text-gray-400 hover:text-orange-500 transition-colors cursor-pointer">
                      <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24">
                        <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"></path>
                      </svg>
                    </a>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

      <Footer />
    </>
  );
};

export default HeavyForging;
