// import { Header } from '@/components/Header';
// import { Footer } from '@/components/Footer';
// import { ChevronRight } from 'lucide-react';
// import { Link } from 'react-router-dom';
// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from '@/components/ui/accordion';
// import { motion } from 'framer-motion';
// import bannerImage from '@/assets/hero-manufacturing.jpg'; // import your banner image

// const FAQMotionItem = ({ faq, index }) => {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 30 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.5, delay: index * 0.1 }}
//     >
//       <AccordionItem
//         value={`item-${index}`}
//         className="bg-card rounded-lg shadow-card px-6 border-none overflow-hidden"
//       >
//         <AccordionTrigger className="text-left font-bold text-foreground hover:text-primary py-6 flex justify-between items-center">
//           {faq.question}
//         </AccordionTrigger>
//         <AccordionContent className="text-muted-foreground pb-6">
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: 'auto' }}
//             transition={{ duration: 0.5 }}
//           >
//             {faq.answer}
//           </motion.div>
//         </AccordionContent>
//       </AccordionItem>
//     </motion.div>
//   );
// };

// const FAQs = () => {
//   return (
//     <div className="min-h-screen bg-background">
//       <Header />

//       <main>
//         {/* Hero Banner */}
//         <section className="relative h-96">
//           <img
//             src={bannerImage}
//             alt="FAQ Banner"
//             className="w-full h-full object-cover"
//           />
//           <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center">
//             <motion.h1
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 1 }}
//               className="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center px-4"
//             >
//               Frequently Asked Questions
//             </motion.h1>
//           </div>
//         </section>

//         {/* FAQ List */}
//         <section className="py-16 md:py-24">
//           <div className="container mx-auto px-4">
//             <motion.div
//               initial={{ opacity: 0 }}
//               whileInView={{ opacity: 1 }}
//               viewport={{ once: true }}
//               transition={{ duration: 1 }}
//               className="max-w-3xl mx-auto"
//             >
             
//             </motion.div>
//           </div>
//         </section>

//         {/* Contact CTA */}
//         <section className="py-16 bg-secondary">
//           <div className="container mx-auto px-4 text-center">
//             <motion.h2
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6 }}
//               className="text-2xl font-bold text-foreground mb-4"
//             >
//               Still have questions?
//             </motion.h2>
//             <motion.p
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6, delay: 0.2 }}
//               className="text-muted-foreground mb-6"
//             >
//               Contact us and we'll be happy to help.
//             </motion.p>
//             <motion.div
//               initial={{ opacity: 0 }}
//               whileInView={{ opacity: 1 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6, delay: 0.4 }}
//             >
//               <Link
//                 to="/contact"
//                 className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
//               >
//                 Contact Us
//                 <ChevronRight className="h-4 w-4" />
//               </Link>
//             </motion.div>
//           </div>
//         </section>
//       </main>

//       <Footer />
//     </div>
//   );
// };

// export default FAQs;
































































































"use client";
import { Link } from "react-router-dom";
import AboutImg from "@/assets/faqimg2.png"; // apni image ka path
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

 import { Header } from '@/components/Header';
 import { Footer } from '@/components/Footer';


import FaqBanner from "@/assets/FAQIMG.png";

const faqs = [
  {
    q: "What industries does ITOP Precision Casting serve?",
    a: "We serve automotive, aerospace, oil & gas, industrial machinery, valves & pumps, and heavy engineering industries with high-precision metal castings."
  },
  {
    q: "What materials are used in your precision casting process?",
    a: "We specialize in stainless steel, carbon steel, alloy steel, and other custom metal alloys based on client requirements."
  },
  {
    q: "Do you handle bulk and B2B manufacturing orders?",
    a: "Yes, ITOP Precision Casting is a B2B-focused manufacturer with full capability to handle bulk production, repeat orders, and long-term contracts."
  },
  {
    q: "What quality standards do you follow?",
    a: "Our manufacturing process follows strict quality control procedures, dimensional accuracy checks, and industry-grade inspection standards."
  },
  {
    q: "Can you provide custom casting solutions?",
    a: "Absolutely. We offer fully customized precision casting solutions based on drawings, 3D models, and technical specifications."
  },
  {
    q: "What is the typical production lead time?",
    a: "Lead time depends on order volume and complexity. Standard production timelines are discussed and finalized during order confirmation."
  },
  {
    q: "Do you export internationally?",
    a: "Yes, we support international B2B exports and work with global logistics partners for smooth delivery."
  }
];

export default function Faq() {
  const [active, setActive] = useState(null);

  return (
    <>
      {/* ===== NAVBAR ===== */}
    <Header />

      <div className="bg-white text-gray-900">
        {/* ================= BANNER ================= */}
        <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
          <img
            src={FaqBanner}
            alt="ITOP Precision Casting"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/60" />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 text-center max-w-3xl px-6"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Frequently Asked Questions
            </h1>
            <p className="mt-4 text-gray-200">
              Everything you need to know about ITOP Precision Casting & our B2B manufacturing capabilities.
            </p>
          </motion.div>
        </section>

        {/* ================= FAQ SECTION ================= */}
        <section className="max-w-5xl mx-auto py-20 px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {faqs.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
                className="border-b border-gray-200 py-6"
              >
                <button
                  onClick={() => setActive(active === i ? null : i)}
                  className="w-full flex justify-between items-center text-left"
                >
                  <span className="text-lg font-semibold text-gray-900">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`transition-transform duration-300 text-gray-700 ${
                      active === i ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {active === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-gray-600 leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </section>











   <section className="text-gray-700 body-font bg-white">
      <div className="container px-5 py-24 mx-auto flex flex-col">
        <div className="lg:w-4/6 mx-auto">
          
          {/* Image */}
          <div className="rounded-lg h-64 overflow-hidden shadow-md">
            <img
              alt="ITOP Precision Casting"
              className="object-cover object-center h-full w-full"
              src={AboutImg}
            />
          </div>

          <div className="flex flex-col sm:flex-row mt-10">
            
            {/* Left Profile */}
            <div className="sm:w-1/3 text-center sm:pr-8 sm:py-8">
              <div className="w-20 h-20 rounded-full inline-flex items-center justify-center bg-orange-100 text-orange-500">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="w-10 h-10"
                  viewBox="0 0 24 24"
                >
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>

              <div className="flex flex-col items-center text-center justify-center">
                <h2 className="font-semibold title-font mt-4 text-gray-900 text-lg">
                  ITOP Precision Casting
                </h2>

                <div className="w-12 h-1 bg-orange-500 rounded mt-2 mb-4" />

                <p className="text-base text-gray-600">
                  High-quality precision casting solutions for global B2B
                  industries with reliability and engineering excellence.
                </p>
              </div>
            </div>

            {/* Right Content */}
          <div className="sm:w-2/3 sm:pl-8 sm:py-8 sm:border-l border-gray-200 sm:border-t-0 border-t mt-4 pt-4 sm:mt-0 text-center sm:text-left">

  {/* Mobile Short Text */}
  <p className="text-base text-gray-600 leading-relaxed mb-4 sm:hidden">
    ITOP Precision Casting delivers high-quality, customized metal casting
    solutions for global B2B industries with strict quality standards.
  </p>

  {/* Desktop Full Text */}
  <p className="hidden sm:block leading-relaxed text-lg mb-4 text-gray-600 sm:text-xl">
    ITOP Precision Casting delivers customized metal casting solutions for
    automotive, aerospace, oil & gas, valves, pumps, and heavy engineering
    industries with strict quality standards.
    <br /><br />
    ITOP has very strict guidelines regarding its manufacturing facilities.
    Due to classified production and safety regulations, plant tours are not
    available to the general public.
    <br /><br />
    While ITOP actively supports local causes across nearly 30 U.S. states,
    we do not operate a formal corporate giving program or foundation.
  </p>

  {/* Learn More Link */}
  <Link
    to="/about"
    className="text-orange-500 inline-flex items-center font-medium hover:gap-2 transition-all"
  >
    Learn More
    <svg
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      className="w-4 h-4 ml-2"
      viewBox="0 0 24 24"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  </Link>
</div>


          </div>
        </div>
      </div>
    </section>

        
      </div>

      {/* ===== FOOTER ===== */}
      <Footer />
    </>
  );
}
