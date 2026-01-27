import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import aboutHero from '@/assets/about hero.png';

// Our Story Images
import story1 from '@/assets/about2.jpg';
import story2 from '@/assets/about3.jpg';
import story3 from '@/assets/about4.jpg';
import story4 from '@/assets/about5.jpg';
import { GiMicroscope, GiFactory, GiCheckedShield, GiCog, GiResize, GiDrill } from "react-icons/gi";
const features = [
  {
    title: "High-Purity Refining",
    desc: "Utilizing premium raw materials refined via vacuum degassing and argon protection casting for superior metal integrity.",
    icon: <GiMicroscope className="w-8 h-8 text-orange-600" />
  },
  {
    title: "ESR Technology",
    desc: "Implementing Electroslag Remelting (ESR) to ensure extreme purity and a dense, uniform internal structure in every component.",
    icon: <GiDrill className="w-8 h-8 text-orange-600" />
  },
  {
    title: "MC5 Cold Roll Steel",
    desc: "Advanced production of MC5 steel with high hardenability and wear resistance, optimized for large-scale rolling mills.",
    icon: <GiFactory className="w-8 h-8 text-orange-600" />
  },
  {
    title: "Material Durability",
    desc: "Enhanced fatigue and accident resistance achieved through numerical simulation and specialized heat treatment processes.",
    icon: <GiCog className="w-8 h-8 text-orange-600" />
  },
  {
    title: "Zero-Defect Forging",
    desc: "Production of custom special-shaped forgings backed by 100% ultrasonic inspection to guarantee zero internal defects.",
    icon: <GiCheckedShield className="w-8 h-8 text-orange-600" />
  },
  {
    title: "Large-Scale Engineering",
    desc: "High-precision manufacturing of shaft and cylindrical components with capacities up to 1500mm in diameter.",
    icon: <GiResize className="w-8 h-8 text-orange-600" />
  }
];
const About = () => {
  const [activeEra, setActiveEra] = useState('mccormick');

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-orange-50 to-white">
      <Header />

      <main>
        {/* ================= HERO ================= */}
        <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
          <img
            src={aboutHero}
            alt="About Hero"
            className="w-full h-full object-cover brightness-75"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <nav className="flex items-center gap-2 text-sm justify-center mb-4 text-white/80">
                <Link to="/" className="hover:text-white font-medium">Home</Link>
                <ChevronRight className="h-4 w-4" />
                <span>About</span>
              </nav>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                About Us
              </h1>
            </div>
          </div>
        </section>

        {/* ================= OUR STORY ================= */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-14 items-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible">
              <h2 className="text-5xl font-bold mb-6">About <span className='text-orange-600'> ITOP Precision Casting</span></h2>
              <p className="text-lg text-gray-700 mb-4">
           ITOP Precision Casting is a market leader in high-precision, complex metal manufacturing, specializing in structural investment castings, airfoil castings, forged components, aerostructures, and critical fasteners for aerospace applications. The company is also recognized as the leading producer of airfoil castings for the industrial gas turbine market, delivering products that meet the highest standards of accuracy, reliability, and performance.
              </p>
              <p className="text-lg text-gray-700">
             In addition to aerospace, ITOP Precision Casting manufactures extruded seamless pipes, fittings, forgings, and clad products for power generation and oil & gas applications. The company also supplies commercial and military airframe aerostructures and provides high-performance metal alloys and materials to the casting and forging industries.
              </p>
              <p className="text-lg text-gray-700">With decades of expertise in precision casting and forging, ITOP continues to set industry benchmarks for quality, durability, and technological innovation, serving clients worldwide across aerospace, energy, industrial, and infrastructure sectors.</p>
            </motion.div>

            {/* Images */}
            <div className="grid grid-cols-2 gap-4">
              {[story1, story2, story3, story4].map((img, i) => (
                <div
                  key={i}
                  className={`rounded-3xl overflow-hidden shadow-xl ${
                    i % 2 === 0 ? 'lg:mt-10' : 'lg:-mt-6'
                  }`}
                >
                  <img src={img} className="h-[220px] w-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= ERA SECTION ================= */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">

            <h2 className="text-4xl font-bold text-center mb-12">
             Precision Castparts Corp.<span className='text-orange-600'> Leadership</span>
            </h2>

            {/* Buttons */}
            <div className="flex justify-center gap-4 mb-12 flex-wrap">
              <button
                onClick={() => setActiveEra('mccormick')}
                className={`px-6 py-3 rounded-full font-semibold transition ${
                  activeEra === 'mccormick'
                    ? 'bg-orange-500 text-white'
                    : 'bg-orange-100 text-orange-700'
                }`}
              >
                Bill McCormick Era
              </button>

              <button
                onClick={() => setActiveEra('donegan')}
                className={`px-6 py-3 rounded-full font-semibold transition ${
                  activeEra === 'donegan'
                    ? 'bg-orange-500 text-white'
                    : 'bg-orange-100 text-orange-700'
                }`}
              >
                Mark Donegan Era
              </button>
            </div>

            {/* Content Table */}
<motion.div
  key={activeEra}
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
  className="max-w-5xl mx-auto bg-orange-50 rounded-3xl shadow-lg p-8"
>
  {activeEra === 'mccormick' && (
    <div className="space-y-6">
      <div>
  <h3 className="text-2xl font-bold text-orange-700 mb-4">
     Operational Excellence & Advanced Materials
  </h3>
  
  <p className="text-gray-700 mb-6">
    Under visionary leadership, we have modernized our production through high-purity smelting, 
    vacuum degassing, and argon protection casting. Our focus on operational excellence 
    is driven by Electroslag Remelting (ESR) technology, ensuring a dense, uniform structure 
    for high-performance applications.
  </p>

  {/* Technical Highlights Section */}
  <div className="grid md:grid-cols-2 gap-8">
    
    {/* Product 1: High-Performance Plastic Mold Steel */}
    <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-500">
      <h4 className="text-xl font-bold text-gray-900 mb-2">High-Performance Plastic Mold Steel</h4>
      <p className="text-sm text-gray-600 mb-4">
        Engineered for precision and durability with pre-hardened 30-42HRC.
      </p>
      <ul className="text-gray-700 text-sm space-y-2">
        <li>• <strong>Process:</strong> Numerical simulation forging with FM method and high compression ratios.</li>
        <li>• <strong>Features:</strong> Excellent polishability, machinability, and high thermal conductivity.</li>
        <li>• <strong>Applications:</strong> Large-scale molds for TV frames, AC units, and automotive instrument panels.</li>
      </ul>
    </div>

    {/* Product 2: Corrosion Resistant Steel (FL1.2083) */}
    <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-500">
      <h4 className="text-xl font-bold text-gray-900 mb-2">Corrosion Resistant Steel (FL1.2083)</h4>
      <p className="text-sm text-gray-600 mb-4">
        Specialized mirror-finish steel with 13.00% - 14.00% Chromium (Cr) content.
      </p>
      <ul className="text-gray-700 text-sm space-y-2">
        <li>• <strong>Process:</strong> Multiple-directional forging to eliminate internal defects and ensure stability.</li>
        <li>• <strong>Features:</strong> Superior mirror polishability and acid/moisture resistance.</li>
        <li>• <strong>Quality:</strong> 100% ultrasonic flaw detection with grain size ASTM E112 Grade ≥ 5.</li>
      </ul>
    </div>

  </div>

  <p className="text-gray-700 mt-6">
    By integrating advanced manufacturing technologies and rigorous quality controls like 
    automatic quenching and high-temp diffusion, we maintain the highest standards 
    for mission-critical components in the electronics and automotive industries.
  </p>
</div>
    </div>
  )}

  {activeEra === 'donegan' && (
    <div className="space-y-6">
      <div>
  <h3 className="text-2xl font-bold text-orange-700 mb-4">
  Global Expansion & Innovation
  </h3>
  
  <p className="text-gray-700 mb-6">
    During this era, we strengthened our global footprint by diversifying into high-performance 
    energy and heavy machinery sectors. Our focus on innovation led to the development of 
    specialized alloys like AISI 4130 and 18CrNiMo7-6, setting new benchmarks in 
    high-precision manufacturing and durability.
  </p>

  {/* Technical Innovation Cards */}
  <div className="grid md:grid-cols-2 gap-8">
    
    {/* Product 1: High-Quality Petroleum Steel */}
    <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-500 shadow-sm">
      <h4 className="text-xl font-bold text-gray-900 mb-2">Petroleum Industry Steel (AISI 4130)</h4>
      <p className="text-sm text-gray-600 mb-3">
        Engineered for extreme environments with 100% ultrasonic inspection.
      </p>
      <ul className="text-gray-700 text-sm space-y-2">
        <li>• <strong>Resilience:</strong> Exceptional impact performance at ultra-low temperatures of -30°C and -60°C.</li>
        <li>• <strong>Application:</strong> Critical components for oil wellheads and petroleum drilling tools.</li>
        <li>• <strong>Quality:</strong> High-purity smelting using vacuum degassing and argon protection casting.</li>
      </ul>
    </div>

    {/* Product 2: High-Performance Gear Steel */}
    <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-500 shadow-sm">
      <h4 className="text-xl font-bold text-gray-900 mb-2">Industrial Gear Steel (18CrNiMo7-6)</h4>
      <p className="text-sm text-gray-600 mb-3">
        High-load alloy steel designed for superior hardenability and toughness.
      </p>
      <ul className="text-gray-700 text-sm space-y-2">
        <li>• <strong>Composition:</strong> Nickel-Chromium-Molybdenum alloy (Ni: 1.40-1.70%) for maximum gear life.</li>
        <li>• <strong>Precision:</strong> Refined structure through numerical simulation and advanced forging.</li>
        <li>• <strong>Usage:</strong> Primary choice for heavy-duty industrial gearboxes and machinery.</li>
      </ul>
    </div>

  </div>

  <p className="text-gray-700 mt-6">
    By investing in state-of-the-art facilities and proprietary heat treatment processes, 
    we have enhanced product reliability. These technical advancements allow us to deliver 
    complex, high-performance forged components that meet the rigorous standards 
    of the global energy and industrial markets.
  </p>
</div>
    </div>
  )}
</motion.div>

          </div>
        </section>

        {/* ================= FEATURES ================= */}
       <section className="py-24 bg-gray-50">
  <div className="container mx-auto px-5">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
        Our Technical <span className="text-orange-600">Capabilities</span>
      </h2>
      <div className="w-24 h-1 bg-orange-600 mx-auto rounded-full"></div>
      <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
        Delivering high-precision forged solutions and advanced alloy steels through 
        state-of-the-art manufacturing processes.
      </p>
    </div>

    <div className="flex flex-wrap -m-4">
      {features.map((feature, i) => (
        <div key={i} className="p-4 md:w-1/2 lg:w-1/3 w-full">
          <div className="h-full bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-orange-200 hover:shadow-xl transition-all duration-300 group">
            <div className="w-14 h-14 inline-flex items-center justify-center rounded-xl bg-orange-50 mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
              {feature.title}
            </h3>
            <p className="leading-relaxed text-gray-600 text-sm md:text-base">
              {feature.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
      </main>

      <Footer />
    </div>
  );
};

export default About;





























































































































