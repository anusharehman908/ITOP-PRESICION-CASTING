import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ChevronRight, Leaf, Recycle, Zap, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

/* ===== Images ===== */
import sustainabilityHero from '@/assets/Sustainability2.jpg';
import heroImage from '@/assets/about2.jpg';

import gallery1 from '@/assets/Sustainability4.jpg';
import gallery2 from '@/assets/sus1.jpg';
import gallery3 from '@/assets/sus2.jpg';
import gallery4 from '@/assets/sus3.jpg';
import gallery5 from '@/assets/sus4.jpg';
import gallery6 from '@/assets/sus5.jpg';

/* ===== Brand Logos ===== */
import brand1 from '@/assets/logos.jfif';
import brand2 from '@/assets/logos2.jfif';
import brand3 from '@/assets/logos3.jfif';
import brand4 from '@/assets/logos4.jfif';
import brand5 from '@/assets/logos5.jfif';
import brand6 from '@/assets/logos6.jfif';

/* ===== Motion Variants ===== */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

/* ===== Data ===== */
const images = [
  { img: gallery1, title: 'Renewable Energy', desc: 'Operating facilities in compliance with laws.' },
  { img: gallery2, title: 'Waste Reduction', desc: 'Environmental practices oversight.' },
  { img: gallery3, title: 'Eco Manufacturing', desc: 'Responsible waste disposal.' },
  { img: gallery4, title: 'Green Facilities', desc: 'Employee waste training.' },
  { img: gallery5, title: 'Water Conservation', desc: 'Transparent community engagement.' },
  { img: gallery6, title: 'Community Support', desc: '100% renewable energy usage.' },
];
const initiatives = [
  { 
    icon: Leaf, 
    title: 'Eco-Friendly Casting', 
    description: 'Implementing advanced, low-impact precision casting techniques to minimize environmental footprint.' 
  },
  { 
    icon: Recycle, 
    title: 'Waste & Material Optimization', 
    description: 'Reducing scrap, recycling materials, and ensuring responsible disposal in all manufacturing processes.' 
  },
  { 
    icon: Zap, 
    title: 'Energy Efficiency', 
    description: 'Optimizing energy usage in production and facility operations for lower emissions and cost savings.' 
  },
  { 
    icon: Users, 
    title: 'Community & Supplier Engagement', 
    description: 'Collaborating with suppliers and local communities to promote sustainable practices and ethical sourcing.' 
  },
];


const brandLogos = [brand1, brand2, brand3, brand4, brand5, brand6];

const Sustainability = () => {
  const [readMore, setReadMore] = useState(false);

  return (
    <motion.div
      className="min-h-screen bg-background"
      initial="hidden"
      animate="visible"
      variants={stagger}
    >
      <Header />

      <main>
        {/* ================= HERO ================= */}
        <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
          <motion.img
            src={sustainabilityHero}
            className="w-full h-full object-cover"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2 }}
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <motion.nav
                className="flex items-center gap-2 text-white/80 text-sm mb-4"
                variants={fadeUp}
              >
                <Link to="/" className="hover:text-orange-400">Home</Link>
                <ChevronRight className="h-4 w-4" />
                <span>Sustainability</span>
              </motion.nav>

              <motion.h1
                className="text-4xl md:text-6xl font-extrabold text-white"
                variants={fadeUp}
              >
                Sustainability
              </motion.h1>
            </div>
          </div>
        </section>

        {/* ================= INITIATIVES ================= */}
        <motion.section
          className="py-20"
          variants={stagger}
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
            {initiatives.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  whileHover={{ y: -8 }}
                  className="bg-white p-8 rounded-lg shadow"
                >
                  <div className="w-16 h-16 bg-orange-100 flex items-center justify-center rounded-full mb-6">
                    <Icon className="text-orange-600 w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <div className="w-14 h-1 bg-orange-500 mt-2 mb-4"></div>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* ================= ABOUT / SUSTAINABILITY ================= */}
        <motion.section
          className="container mx-auto px-5 py-24 flex flex-col md:flex-row items-center gap-10"
          variants={fadeUp}
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Image */}
          <div className="flex-1 overflow-hidden rounded-lg shadow-lg">
            <motion.img
              src={heroImage}
              alt="ITOP Precision Casting Work Environment"
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
            />
          </div>

          {/* Content */}
          <div className="flex-1">
            <h2 className="text-3xl font-extrabold mb-4">
              Work <span className="text-orange-600">Environment</span>
            </h2>

            <h2 className="text-2xl font-extrabold mb-6">
              Commitment to Sustainability
            </h2>

            <p className="text-gray-700 text-lg sm:text-xl mb-4 leading-relaxed">
              At <strong>ITOP Precision Casting</strong>, sustainability is at the heart of our business strategy and long-term vision. We are committed to delivering high-quality industrial and precision casting solutions while minimizing environmental impact.  
              Our sustainability initiatives are guided by the <strong>ITOP Sustainability Council</strong>, a cross-functional leadership team representing operations, production, quality control, and corporate management. This council collaborates across departments to monitor, enhance, and continuously improve our environmental performance.
              <br /><br />
              <strong>Our Sustainability Focus Areas:</strong>
              <br />
              <strong>Energy Efficiency & Emissions Reduction:</strong>  
              We optimize precision casting and manufacturing processes to reduce energy consumption and carbon emissions, contributing to global environmental goals.
            </p>

            {readMore && (
              <div className="text-gray-700 text-lg sm:text-xl mb-4 leading-relaxed space-y-4">
                <p>
                  <strong>Responsible Manufacturing:</strong>  
                  ITOP Precision Casting follows environmentally responsible production practices, ensuring efficient use of raw materials, minimizing waste, and full compliance with environmental regulations.
                </p>
                <p>
                  <strong>Sustainable Supply Chain:</strong>  
                  We collaborate with suppliers and partners who share our commitment to ethical sourcing, environmental protection, and sustainable development.
                </p>
                <p>
                  <strong>Compliance & Continuous Improvement:</strong>  
                  Our operations comply with national and international environmental standards. Regular audits and performance reviews help us track progress and drive continuous improvement.
                </p>
                <p>
                  <strong>Precision Casting Innovation:</strong>  
                  At ITOP Precision Casting, we integrate advanced, eco-friendly casting technologies to produce high-precision components with minimal environmental footprint. Our innovative processes ensure efficiency, durability, and sustainability in every product.
                </p>
              </div>
            )}

            {/* Toggle Button */}
            <button
              onClick={() => setReadMore(!readMore)}
              className="px-6 py-2 mt-2 border border-orange-500 text-orange-500 rounded-full hover:bg-orange-500 hover:text-white transition-colors duration-300"
            >
              {readMore ? 'Read Less' : 'Read More'}
            </button>
          </div>
        </motion.section>

        {/* ================= BRAND LOGO SLIDER ================= */}
        <section className="bg-gray-50 py-20 overflow-hidden">
          <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
            Trusted By Industry Leaders
          </h2>

          <div className="relative w-full overflow-hidden">
            <motion.div
              className="flex items-center"
              animate={{ x: ['0%', '-50%'] }}
              transition={{
                repeat: Infinity,
                duration: 35,
                ease: 'linear',
              }}
            >
              {[...brandLogos, ...brandLogos].map((logo, index) => (
                <div
                  key={index}
                  className="min-w-[240px] md:min-w-[320px] flex justify-center items-center"
                >
                  <img
                    src={logo}
                    alt="Brand Logo"
                    className="h-24 md:h-32 object-contain grayscale hover:grayscale-0 transition duration-300"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ================= GALLERY ================= */}
        <motion.section
          className="container mx-auto px-5 py-24"
          variants={stagger}
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex flex-wrap -m-2">
            {images.map((item, index) => (
              <motion.div key={index} variants={fadeUp} className="w-full md:w-1/3 p-2">
                <img
                  src={item.img}
                  className="w-full h-56 object-cover rounded-lg"
                />
                <h3 className="mt-4 font-bold">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </main>

      <Footer />
    </motion.div>
  );
};

export default Sustainability;
