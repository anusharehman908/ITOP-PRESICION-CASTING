import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ChevronRight, Calendar, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import testimonial1 from '@/assets/Sustainability2.jpg';
import testimonial2 from '@/assets/Sustainability3.jpg';

import heroImage from '@/assets/about3.jpg';
import gallery1 from '@/assets/products2.png';
import gallery2 from '@/assets/products3.png';
import gallery3 from '@/assets/products4.png';
import gallery4 from '@/assets/products6.jpg';
import gallery5 from '@/assets/products5.png';
import gallery6 from '@/assets/products7.jpg';

/* ================= GALLERY DATA ================= */
const galleryItems = [
  { img: gallery1, subtitle: 'ITOP Quick Facts', title: 'Operating Structure', desc: 'It takes an average of 300,000 ITOP fasteners to assemble a modern aircraft.' },
  { img: gallery2, subtitle: 'ITOP Quick Facts', title: 'Advanced Manufacturing', desc: 'ITOP manufactures the world’s largest diameter investment casting.' },
  { img: gallery3, subtitle: 'ITOP Quick Facts', title: 'Material Innovation', desc: 'More than 75% of nickel alloys developed in-house.' },
  { img: gallery4, subtitle: 'ITOP Quick Facts', title: 'Precision Machining', desc: 'Largest milling machine equals the length of a football field.' },
  { img: gallery5, subtitle: 'ITOP Quick Facts', title: 'Industrial Scale', desc: 'Ed Cooley begins running the investment casting operation.' },
  { img: gallery6, subtitle: 'ITOP Quick Facts', title: 'Strategic Growth', desc: 'Backed by long-term industrial investment leadership.' },
];

/* ================= PRESS RELEASES ================= */
const pressReleases = [
  { id: 1, date: 'March 18, 2024', title: 'ITOP Precision Casting Expands Aerospace Manufacturing Capacity', excerpt: 'Investment strengthens titanium and superalloy production for aerospace.', linkedin: 'https://www.linkedin.com/company/itp-precision-casting/' },
  { id: 2, date: 'January 05, 2024', title: 'ITOP Achieves AS9100 & NADCAP Re-Certification', excerpt: 'Reaffirming commitment to quality, compliance, and operational excellence.', linkedin: 'https://www.linkedin.com/company/itp-precision-casting/' },
  { id: 3, date: 'October 22, 2023', title: 'ITOP Announces Sustainable Manufacturing Initiative', excerpt: 'Transition toward renewable energy and waste reduction across facilities.', linkedin: 'https://www.linkedin.com/company/itp-precision-casting/' },
];

/* ================= MOTION VARIANTS ================= */
const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } };
const slideLeft = { hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.2 } } };

const PublicRelations = () => {
  return (
    <motion.div className="min-h-screen bg-background" initial="hidden" animate="visible" variants={stagger}>
      <Header />

      <main>
        {/* ================= HERO ================= */}
        <motion.section className="relative h-[50vh] overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
          <motion.img src={heroImage} className="w-full h-full object-cover" initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 1.5 }} />
          <div className="absolute inset-0 bg-black/70" />
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-6">
              <motion.nav className="flex items-center gap-2 text-white/70 text-sm mb-4" variants={fadeUp}>
                <Link to="/" className="hover:text-orange-400">Home</Link>
                <ChevronRight className="h-4 w-4" />
                <span>Public Relations</span>
              </motion.nav>
              <motion.h1 className="text-4xl md:text-6xl font-extrabold text-white max-w-3xl" variants={fadeUp}>
               ITOP Precision Casting Public Relations
              </motion.h1>
              <motion.p className="text-white/80 mt-6 max-w-2xl text-lg" variants={fadeUp}>
                Official press releases and corporate updates from ITOP Precision Casting.
              </motion.p>
            </div>
          </div>
        </motion.section>

        {/* ================= PRESS RELEASES ================= */}
        <motion.section className="py-20 bg-secondary" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className="container mx-auto px-6">
            <motion.h2 className="text-3xl font-extrabold mb-10" variants={fadeUp}>Press Releases & Announcements</motion.h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pressReleases.map((item) => (
                <motion.article key={item.id} className="bg-card rounded-lg shadow-card hover:shadow-lg transition" variants={fadeUp}>
                  <div className="h-2 bg-orange-500" />
                  <div className="p-6 flex flex-col h-full">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <Calendar className="h-4 w-4" />
                      {item.date}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground mb-6 flex-grow">{item.excerpt}</p>
                    <a href={item.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-orange-500 font-semibold hover:underline">
                      <Linkedin className="h-5 w-5" />
                      View on LinkedIn
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </motion.section>

        {/* ================= IMAGE GALLERY ================= */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="flex flex-wrap -m-6">
              {galleryItems.map((item, index) => (
                <div key={index} className="lg:w-1/3 sm:w-1/2 p-6">
                  <div className="relative group overflow-hidden rounded-lg h-72"> {/* height short ki */}
                    <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
                    <div className="relative bg-white p-8 opacity-0 group-hover:opacity-100 transition">
                      <h2 className="text-sm font-medium text-orange-500 mb-2">{item.subtitle}</h2>
                      <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= TIMELINE ================= */}
        <motion.section className="text-gray-600 body-font" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className="container px-5 py-24 mx-auto">
            <motion.div className="flex flex-col text-center w-full mb-20" variants={fadeUp}>
              <h2 className="text-lg sm:text-xl text-orange-600 mb-2 font-bold">CORPORATE GROWTH TIMELINE</h2>
              <h1 className="sm:text-3xl text-2xl font-bold title-font mb-4 text-gray-900">Precision Castparts Corp. Strategic Acquisitions</h1>
              <p className="lg:w-2/3 mx-auto leading-relaxed text-base">Over the years, ITOP has expanded its global footprint through strategic acquisitions, strengthening its leadership in aerospace, defense, industrial metals, and advanced manufacturing.</p>
            </motion.div>

         <div className="flex flex-wrap">
  {[ 
    { 
      year: 'FL330', 
      title: 'High Strength Hot Work Die Steel', 
      desc: 'High-purity steel refined via vacuum degassing and ESR. Excellent high-temperature strength and thermal fatigue resistance.' 
    },
    { 
      year: 'Process', 
      title: 'Precision Manufacturing', 
      desc: 'Utilizes numerical simulation for forging and heat treatment, ensuring 100% ultrasonic flaw detection and uniform structure.' 
    },
    { 
      year: 'FL1.2714', 
      title: 'High Gloss Hot Work Die Steel', 
      desc: 'Focuses on high polishability and uniform hardness. Ideal for large plastic molds, mold bases, and forging dies.' 
    },
    { 
      year: 'Control', 
      title: 'Advanced Heat Treatment', 
      desc: 'Uses high-temp diffusion and multi-directional forging to improve toughness and chemical uniformity across the material.' 
    },
    { 
      year: 'Standards', 
      title: 'Quality Assurance', 
      desc: 'Meets SEP1921 Class 3 standards. Available in Annealed (≤241HB) and Quenched & Tempered (320-430HB) states.' 
    },
    { 
      year: 'Apps', 
      title: 'Industrial Applications', 
      desc: 'Suitable for automotive hot stamping, precision forging, structural knives, and glass fiber reinforced plastic molds.' 
    },
  ].map((item, index) => (
    <motion.div key={index} className="xl:w-1/4 lg:w-1/2 md:w-full px-8 py-6 border-l-2 border-orange-200" variants={slideLeft}>
      <h3 className="text-sm text-orange-500 font-semibold mb-1">{item.year}</h3>
      <h2 className="text-lg sm:text-xl text-gray-900 mb-2 font-bold">{item.title}</h2>
      <p className="leading-relaxed text-base mb-4">{item.desc}</p>
    </motion.div>
  ))}
</div>

            <Link to="/about">
              <motion.button className="flex mx-auto mt-16 text-white bg-orange-500 border-0 py-2 px-8 focus:outline-none hover:bg-orange-600 rounded text-lg" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                View Full Corporate History
              </motion.button>
            </Link>
          </div>
        </motion.section>

        {/* ================= TESTIMONIAL / CODES OF CONDUCT ================= */}
        <section className="text-gray-600 body-font">
          <div className="container px-5 py-24 mx-auto">
            <h1 className="text-5xl font-bold text-gray-900 mb-12 text-center">Public <span className='text-orange-600'>Relations</span></h1>
            <div className="flex flex-wrap -m-6">
              
              {/* Card 1 */}
              <div className="p-6 md:w-1/2 w-full">
                <div className="h-full bg-gray-100 p-6 rounded-lg"> {/* padding aur height kam ki */}
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="block w-5 h-5 text-gray-400 mb-3" viewBox="0 0 975.036 975.036">
                    <path d="M925.036 57.197h-304c-27.6 0-50 22.4-50 50v304c0 27.601 22.4 50 50 50h145.5c-1.9 79.601-20.4 143.3-55.4 191.2-27.6 37.8-69.399 69.1-125.3 93.8-25.7 11.3-36.8 41.7-24.8 67.101l36 76c11.6 24.399 40.3 35.1 65.1 24.399 66.2-28.6 122.101-64.8 167.7-108.8 55.601-53.7 93.7-114.3 114.3-181.9 20.601-67.6 30.9-159.8 30.9-276.8v-239c0-27.599-22.401-50-50-50zM106.036 913.497c65.4-28.5 121-64.699 166.9-108.6 56.1-53.7 94.4-114.1 115-181.2 20.6-67.1 30.899-159.6 30.899-277.5v-239c0-27.6-22.399-50-50-50h-304c-27.6 0-50 22.4-50 50v304c0 27.601 22.4 50 50 50h145.5c-1.9 79.601-20.4 143.3-55.4 191.2-27.6 37.8-69.4 69.1-125.3 93.8-25.7 11.3-36.8 41.7-24.8 67.101l35.9 75.8c11.601 24.399 40.501 35.2 65.301 24.399z"></path>
                  </svg>
                  <p className="leading-relaxed mb-4 text-base">
                    At ITOP, we are committed to excellence and ethical business practices in every aspect of our work...
                  </p>

                  <a className="inline-flex items-center">
                    <img alt="testimonial" src={testimonial1} className="w-14 h-14 rounded-full flex-shrink-0 object-cover object-center" />
                    <span className="flex-grow flex flex-col pl-4">
                      <span className="title-font font-medium text-gray-900 text-lg">ITOP, we strive</span>
                      <span className="text-gray-500 text-sm">WHY WE HAVE A CODE OF CONDUCT</span>
                    </span>
                  </a>
                </div>
              </div>

              {/* Card 2 */}
              <div className="p-6 md:w-1/2 w-full">
                <div className="h-full bg-gray-100 p-6 rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="block w-5 h-5 text-gray-400 mb-3" viewBox="0 0 975.036 975.036">
                    <path d="M925.036 57.197h-304c-27.6 0-50 22.4-50 50v304c0 27.601 22.4 50 50 50h145.5c-1.9 79.601-20.4 143.3-55.4 191.2-27.6 37.8-69.399 69.1-125.3 93.8-25.7 11.3-36.8 41.7-24.8 67.101l36 76c11.6 24.399 40.3 35.1 65.1 24.399 66.2-28.6 122.101-64.8 167.7-108.8 55.601-53.7 93.7-114.3 114.3-181.9 20.601-67.6 30.9-159.8 30.9-276.8v-239c0-27.599-22.401-50-50-50zM106.036 913.497c65.4-28.5 121-64.699 166.9-108.6 56.1-53.7 94.4-114.1 115-181.2 20.6-67.1 30.899-159.6 30.899-277.5v-239c0-27.6-22.399-50-50-50h-304c-27.6 0-50 22.4-50 50v304c0 27.601 22.4 50 50 50h145.5c-1.9 79.601-20.4 143.3-55.4 191.2-27.6 37.8-69.4 69.1-125.3 93.8-25.7 11.3-36.8 41.7-24.8 67.101l35.9 75.8c11.601 24.399 40.501 35.2 65.301 24.399z"></path>
                  </svg>
                  <p className="leading-relaxed mb-4 text-base">
                    Employee Responsibilities At ITOP, every team member is expected to understand and uphold the standards outlined in our Code of Conduct...
                  </p>

                  <a className="inline-flex items-center">
                    <img alt="testimonial" src={testimonial2} className="w-14 h-14 rounded-full flex-shrink-0 object-cover object-center" />
                    <span className="flex-grow flex flex-col pl-4">
                      <span className="title-font font-medium text-gray-900 text-lg">Employee</span>
                      <span className="text-gray-500 text-sm">WHY WE HAVE A CODE OF CONDUCT</span>
                    </span>
                  </a>
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>
      <Footer />
    </motion.div>
  );
};

export default PublicRelations;
