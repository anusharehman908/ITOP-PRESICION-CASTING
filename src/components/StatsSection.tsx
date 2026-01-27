
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import backgroundImg from "@/assets/invesmentbanner.jpg"; // <-- Import your background image

/* ===== CARD DATA ===== */
const cards = [
  {
    title: "ITOP Culture",
    desc: "ITOP Precision Casting is a global manufacturing company focused on innovation, precision, and quality excellence.",
    link: "/about",
    icon: <path d="M22 12h-4l-3 9L9 3l-3 9H2" />,
  },
  {
    title: "Work Environment",
    desc: "We provide a safe, inclusive, and growth-driven work environment supported by continuous training and teamwork.",
    link: "/operations/heavyforging",
    icon: (
      <>
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12" />
      </>
    ),
  },
  {
    title: "Production Facilities",
    desc: "Our advanced production facilities operate independently to ensure efficiency, quality, and precision at every stage.",
    link: "/sustainability",
    icon: (
      <>
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </>
    ),
  },
  {
    title: "Ethical Standards",
    desc: "ITOP follows the highest legal and ethical standards, ensuring integrity and transparency in all operations.",
    link: "/public-relations",
    icon: <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7" />,
  },
  {
    title: "Safeguarding",
    desc: " We minimize environmental impact through responsible manufacturing and sustainable practices. .",
    link: "/operations/forged",
    icon: <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />,
  },
  {
    title: "ITOP reduces",
    desc: "ITOP maximizes recycling, uses non-toxic materials, and improves energy efficiency to support sustainable production.",
    link: "/operations/metals",
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  },
];

export default function StatsSection() {
  const navigate = useNavigate();

  return (
    <section className="text-gray-600 body-font relative">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImg})` }}
      ></div>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="container px-5 py-24 mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-20"
        >
          <h1 className="sm:text-6xl text-6xl font-medium title-font mb-2 text-orange-400">
         Sustainability
          </h1>
          <p className="lg:w-1/2 w-full leading-relaxed text-gray-200">
          ITOP Precision Casting is committed to advancing sustainability across its operations. Our efforts are guided by a dedicated Sustainability Council that works with leadership teams to monitor progress, implement responsible practices, and communicate our sustainability initiatives across the organization.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="flex flex-wrap -m-4">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(0,0,0,0.3)" }}
              className="xl:w-1/3 md:w-1/2 p-4 cursor-pointer"
              onClick={() => navigate(card.link)}
            >
              <div className="border border-gray-200 p-6 rounded-lg bg-white/80 backdrop-blur-md transition">
                <div className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-yellow-100 text-orange-500 mb-4">
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                  >
                    {card.icon}
                  </svg>
                </div>
                <h2 className="text-lg text-gray-900 font-medium title-font mb-2">
                  {card.title}
                </h2>
                <p className="leading-relaxed text-base">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Button */}
       
      </div>
    </section>
  );
}
