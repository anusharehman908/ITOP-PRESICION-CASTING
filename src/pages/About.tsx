import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import aboutHero from '@/assets/about5.jpg';

// Our Story Images
import story1 from '@/assets/about2.jpg';
import story2 from '@/assets/about3.jpg';
import story3 from '@/assets/about4.jpg';
import story4 from '@/assets/about5.jpg';

const features = [
  " ( 1947) Cox Chipper Chain Small investment casting operation is established with 10 employees.ITOP produces more than 10 million saw chain cutters before.",

  "(1952) Founder Ed Cooley Ed Cooley Ed Cooley begins running the investment casting operation.",

  "(1953)First Location Precision Castparts is formed with Joseph Cox as owner and president; Cooley is GM with 20 employees. The original building is located on SE 13th, Portland, OR",

  "(1955) ITOP at SE Johnson Creek SE Johnson Creek ITOP moves to its Johnson Creek facility (still in operation today) and grows to 40 employees.",

  "(1957) ITOP Purchased Ed Cooley and partners purchase ITOP Cooley becomes ITOP's first CEO and has 90 employees.",

  "(1959) Hand Dipped Shell System Hand-Dipped Shell System ITOP experiences a major breakthrough when it develops a new investment casting technology that allows for larger castings."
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
              <h2 className="text-5xl font-bold mb-6">About <span className='text-orange-600'>ITOP</span></h2>
              <p className="text-lg text-gray-700 mb-4">
            ITOP is the market leader in manufacturing large, complex structural investment castings, airfoil castings, forged components, aerostructures and highly engineered, critical fasteners for aerospace applications.  In addition, the Company is the leading producer of airfoil castings for the industrial gas turbine market.
              </p>
              <p className="text-lg text-gray-700">
             ITOP  also manufactures extruded seamless pipe, fittings, forgings, and clad products for power generation and oil & gas applications; commercial and military airframe aerostructures; and metal alloys and other materials to the casting and forging industries.
              </p>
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

            <h2 className="text-3xl font-bold text-center mb-12">
             Precision Castparts Corp. Leadership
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
                  <h3 className="text-2xl font-bold text-orange-700">
                    Bill McCormick Era (1991–2001)
                  </h3>
                  <p className="text-gray-700">
                   Bill McCormick became Chief Executive Officer of Precision Castparts in 1991 after joining the company in 1985 as President and Chief Operating Officer, following a successful manufacturing career at General Electric. He assumed leadership during a severe downturn in the commercial aerospace industry, when more than 80% of the company’s business was exposed to cyclical aircraft demand. To reduce this risk, the board initiated a strategic review that led to acquisitions in new sectors during the mid-1990s, though many of these businesses ultimately proved misaligned with Precision Castparts’ core strengths in complex, critical metal components.
                  </p>
                  <p className="text-gray-700">
                  Despite these challenges, McCormick laid the foundation for long-term growth by expanding the company’s aerospace airfoil expertise into the industrial gas turbine market, growing market share from near zero in 1995 to over 50% by 2001. His era also included the landmark acquisition of Wyman-Gordon, establishing a powerful second business segment in aerospace forgings. Through a disciplined system of performance metrics applied across all operations, McCormick transformed Precision Castparts into a low-cost, operationally excellent manufacturer—a management approach that remains central to the company’s success today.
                  </p>
                </div>
              )}

              {activeEra === 'donegan' && (
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-orange-700">
                    Mark Donegan Era (2001–2015)
                  </h3>
                  <p className="text-gray-700">
                   Mark Donegan joined Precision Castparts in 1985 as a manufacturing supervisor and rose through the organization to become President and Chief Operating Officer in 2001, and later Chief Executive Officer and Chairman. With deep operational experience across airfoils, structural castings, and forgings, Donegan led major turnarounds, including the successful revitalization of Wyman-Gordon following its acquisition. His leadership was grounded in strict manufacturing discipline, daily performance metrics, cost reduction, and long-term customer relationships.
                  </p>
                  <p className="text-gray-700">
                  Assuming the CEO role during a major aerospace downturn, Donegan used the cycle strategically by securing long-term contracts and market share through competitive pricing, which drove record levels of parts development and unprecedented sales growth as the market recovered. He accelerated profitable expansion through targeted acquisitions such as SPS Technologies, Special Metals, Caledonian, and TIMET—strengthening internal metal supply, expanding into fasteners, energy, oil & gas, and industrial markets, and unlocking significant operational synergies. This acquisition-led strategy continues to shape Precision Castparts’ long-term growth and market leadership.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </section>

        {/* ================= FEATURES ================= */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-5">
            <h2 className="text-5xl font-bold text-center mb-12">
              Our Unique <span className="text-orange-600">Features</span>
            </h2>

            <div className="flex flex-wrap lg:w-4/5 mx-auto">
              {features.map((feature, i) => (
                <div key={i} className="p-2 sm:w-1/2 w-full">
                  <div className="bg-orange-50 p-6 rounded-2xl shadow">
                    {feature}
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
