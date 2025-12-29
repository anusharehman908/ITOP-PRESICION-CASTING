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
import gallery2 from '@/assets/Sustainability5.jpg';
import gallery3 from '@/assets/Sustainability6.jpg';
import gallery4 from '@/assets/Sustainability7.jpg';
import gallery5 from '@/assets/Sustainability8.jpg';
import gallery6 from '@/assets/Sustainability9.jpg';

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
  { icon: Leaf, title: 'Environmental Stewardship', description: 'Reducing environmental impact.' },
  { icon: Recycle, title: 'Waste Reduction', description: 'Recycling & minimization.' },
  { icon: Zap, title: 'Energy Efficiency', description: 'Efficient technologies.' },
  { icon: Users, title: 'Community Engagement', description: 'Empowering communities.' },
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
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8">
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

        {/* ================= ABOUT ================= */}
        <motion.section
          className="container mx-auto px-5 py-24 flex flex-col md:flex-row items-center gap-10"
          variants={fadeUp}
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex-1 overflow-hidden rounded-lg shadow">
            <motion.img
              src={heroImage}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
            />
          </div>

          <div className="flex-1">
            <h2 className="text-3xl font-extrabold mb-4">Work Environment</h2>
            <p className="text-gray-700 text-lg mb-4 sm-text-2xl">
             Committed to Sustainability and Protecting the Environment
            ITOP is committed to advancing the sustainability of its businesses. These efforts are guided by  a Sustainability Council, a group consisting of operational and functional leadership.  Additionally, the council collaborates with many others throughout the company to guide, measure and communicate ITOP’s progress.
            <br />
            <br />
            Safeguarding the environment by reducing the impact of current and future operations through  innovation and technology.
            ITOP focuses on reducing its impact to the environment because it is the right thing to do and   because it is good business. Conserving natural resources and reusing materials improve overall production and provide a better working environment for team members.
            </p>
            {readMore && (
              <p className="text-gray-700 text-lg mb-4">
               ITOP reduces its impact to the environment in several ways:

                Maximizing the recycling of materials
                Maximizing the use of nontoxic substances
                Minimizing the creation of waste, including hazardous waste, and disposing of all waste in a safe and responsible manner
                Minimizing the impact of facility operations on the quality of air, water, and land Evaluating ways to reduce material usage and conserve energy and water resources
              </p>
            )}
            <button
              onClick={() => setReadMore(!readMore)}
              className="px-6 py-2 border border-orange-500 text-orange-500 rounded-full hover:bg-orange-500 hover:text-white transition"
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
              <motion.div key={index} variants={fadeUp} className="w-1/2 md:w-1/3 p-2">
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
