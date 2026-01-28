import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// Components imports
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

// Image imports
import bannerImg from "@/assets/forging8.jpeg";
import forgedProductImg from "@/assets/forging1.jpeg";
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

// Data Arrays
const locations = [
  {
    id: 1,
    title: "Industrial ",
    subtitle: "Machinery",
    description: "Our heavy forging solutions for industrial machinery are built to endure the most grueling operational cycles.",
    image: img1 
  },
  {
    id: 2,
    title: "Automotive:",
    subtitle: "ITALY",
    description: "Engineered for modern automotive requirements, our components offer a lightweight profile without compromising",
    image: img2
  },
  {
    id: 3,
    title: "Great Pyramid of Giza",
    subtitle: "EGYPT",
    description: "Fingerstache flexitarian street art 8-bit waistcoat. Distillery hexagon disrupt edison bulbche.",
    image: img3
  },
  {
    id: 4,
    title: "Energy & Gas",
    subtitle: "Infrastructure",
    description: "Infrastructure: Heavy-duty components for power generation and gas distribution systems.",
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
      <Header />

      {/* 1. Hero Banner Section */}
      <motion.div
        className="relative w-full h-64 sm:h-80 md:h-96"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <img
          src={bannerImg}
          alt="Forged Products Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <motion.h1
            className="text-white text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-center px-4 uppercase"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Heavy Products
          </motion.h1>
        </div>
      </motion.div>

      {/* 2. Main Product Feature Section */}
      <section className="text-gray-800 body-font overflow-hidden py-12">
        <div className="container px-5 mx-auto">
          <div className="flex flex-wrap lg:flex-nowrap lg:gap-10 items-center">
            <motion.div
              className="lg:w-1/2 w-full flex justify-center"
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.img
                alt="Forged Product"
                className="lg:w-4/5 w-full h-64 sm:h-80 md:h-96 object-cover rounded-lg shadow-2xl"
                src={forgedProductImg}
                whileHover={{ scale: 1.02 }}
              />
            </motion.div>

            <motion.div
              className="lg:w-1/2 w-full lg:pl-10 mt-6 lg:mt-0"
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-sm title-font text-orange-500 font-bold tracking-widest uppercase">
                Heavy Products Overview
              </h2>
              <h1 className="text-gray-900 text-3xl md:text-4xl title-font font-bold mb-4">
                Precision Heavy Components
              </h1>
              <p className="leading-relaxed text-gray-700 mb-6">
                ITOP Precision Casting Heavy Forging Products are engineered for industrial, automotive, and energy applications. 
                Using advanced techniques, these components withstand extreme pressure and harsh environments.
              </p>
              <ul className="list-disc pl-5 space-y-2 mb-6 text-gray-600">
                <li>Manufactured with high-strength carbon and alloy steels</li>
                <li>Designed for heavy loads and extreme conditions</li>
                <li>Excellent wear and fatigue resistance</li>
                <li>High-Load Capacity: Built to withstand extreme pressure, our products are ideal for infrastructure and energy sectors.</li>
                <li>Target Audience: Aerospace, Power Generation, Oil & Gas, and Automotive Engineers.</li>
                <li>Material Excellence: Every part is forged using premium carbon, alloy, and stainless steels to ensure maximum fatigue resistance.</li>
              </ul>
              <motion.button
                onClick={() => navigate("/")}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3 rounded-md shadow-lg transition-colors"
                whileTap={{ scale: 0.95 }}
              >
                Back to Home
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Core Advantages & Stats Section */}
      <section className="bg-gray-50 py-16">
        <div className="container px-5 mx-auto flex flex-wrap items-center">
          <div className="lg:w-1/2 w-full pr-0 lg:pr-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Core Advantages & Applications</h2>
            <div className="space-y-6 text-gray-700">
              <div>
                <h3 className="font-bold text-orange-500">Industries</h3>
                <p>Industrial components, Automotive, Energy & Oil/Gas, Infrastructure projects.</p>
              </div>
              <div>
                <h3 className="font-bold text-orange-500">Technical Highlights</h3>
                <p>Material selection (Carbon/Alloy/Stainless), production capacity for small-batch and high-volume.</p>
              </div>

               <div>
                <h3 className="font-bold text-orange-500">Technical Highlights</h3>
                <p>Primary Keywords: Heavy Forging Products, Precision Metal Components, Industrial Forging Solutions, High-Strength Steel Forging.</p>
              </div>

               <div>
                <h3 className="font-bold text-orange-500">Technical Highlights</h3>
                <p>Secondary Keywords: Metallurgy Engineering, Grain Refinement, Electro-slag Remelting (ESR), Heavy Duty Industrial Parts..</p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 w-full mt-10 lg:mt-0">
            <img src={statsImg} alt="Stats" className="rounded-lg shadow-lg w-full h-80 object-cover" />
          </div>
        </div>
      </section>

      {/* 4. Forging Expertise (Team/Process) Section */}
      <section className="py-24">
        <div className="container px-5 mx-auto text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 uppercase">Our Forging Expertise</h1>
          <div className="w-20 h-1 bg-orange-500 mx-auto mt-4 rounded"></div>
        </div>
        <div className="container px-5 mx-auto flex flex-wrap -m-4">
          {teamMembers.map((member, index) => (
            <div key={index} className="p-4 lg:w-1/2 w-full">
              <div className="h-full flex sm:flex-row flex-col items-center bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:border-orange-200 transition-all">
                <img className="flex-shrink-0 rounded-lg w-40 h-40 object-cover sm:mb-0 mb-4" src={member.img} alt={member.role} />
                <div className="flex-grow sm:pl-8">
                  <h2 className="text-orange-500 font-bold uppercase text-xs tracking-widest mb-2">{member.role}</h2>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Projects Showcase (Gallery) Section */}
      <section className="bg-gray-100 py-24">
        <div className="container px-5 mx-auto">
          <div className="flex flex-wrap w-full mb-12 items-center">
            <div className="lg:w-1/2 w-full mb-6 lg:mb-0">
              <h1 className="text-3xl font-bold text-gray-900">Heavy Products: Engineering Beyond Limits</h1>
              <div className="h-1 w-20 bg-orange-500 rounded mt-2"></div>
            </div>
            <p className="lg:w-1/2 w-full leading-relaxed text-gray-500">
            Precision Manufacturing: We utilize advanced heavy forging and precision casting techniques to achieve tight dimensional tolerances.
            </p>
          </div>
          <div className="flex flex-wrap -m-4">
            {locations.map((item) => (
              <div key={item.id} className="xl:w-1/4 md:w-1/2 p-4">
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-shadow duration-300">
                  <img className="h-40 rounded w-full object-cover mb-6" src={item.image} alt={item.title} />
                  <h3 className="tracking-widest text-orange-500 text-xs font-bold uppercase">{item.subtitle}</h3>
                  <h2 className="text-lg text-gray-900 font-bold mb-2">{item.title}</h2>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HeavyForging;
