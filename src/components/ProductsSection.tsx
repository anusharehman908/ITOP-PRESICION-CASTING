import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import img1 from "@/assets/prodetails1.png";
import img2 from "@/assets/pro2.png";
import img3 from "@/assets/pro3.png";
import img4 from "@/assets/pro4.png"
import img5 from "@/assets/pro5.png";
import img6 from "@/assets/forging1.jpeg";



const products = [
  {
    id: 1,
    title: "Investment Cast Products",
    category: "Investment Cast",
    desc: "High-Precision Investment Casting Solutions",
    img: img1,
    link: "/operations/investment-cast",
  },
  {
    id: 2,
    title: "Precision Forged Products",
    category: "Forged Products",
    desc: "Forged products are manufactured",
    img: img2,
    link: "/operations/forged",
  },
  {
    id: 3,
    title: "Precision Metals Products",
    category: "Metals Products",
    desc: "Top-notch metals products for industrial use.",
    img: img3,
    link: "/operations/metals",
  },
  {
    id: 4,
    title: "Architectural Hardware",
    category: "Door Hardware",
    desc: "This product includes high-quality stainless steel door eye plates,",
    img: img4,
    link: "/operations/airframe",
  },
  {
    id: 5,
    title: "Steel Solutions",
    category: "Steel",
    desc: "Our Steel Solutions offer high-performance,.",
    img: img5,
    link: "/operations/steel",
  },
  {
    id: 6,
    title: "Heavy Forging",
    category: "Heavy Forging",
    desc: "Heavy-duty forging for industrial use.",
    img: img6,
    link: "/operations/heavyforging",
  },
];

export default function ProductsSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="text-gray-600 body-font"
    >
      <div className="container px-5 py-24 mx-auto">

        {/* ===== HEADING ===== */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900">
            Operation <span className="text-orange-500">ITOP Precision Casting </span>
          </h1>

          {/* Orange underline */}
          <div className="w-32 h-1 bg-orange-500 mx-auto mt-4 rounded"></div>
        </div>

        {/* ===== CARDS ===== */}
        <div className="flex flex-wrap -m-4">
          {products.map((item, index) => (
         <motion.div
  key={item.id}
  className="p-4 md:w-1/3"
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: index * 0.15 }}
  whileHover={{ scale: 1.05 }}
>
  <div className="h-full border-2 border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition min-h-[28rem]">
    <img
      className="lg:h-64 md:h-56 w-full object-cover object-center"
      src={item.img}
      alt={item.title}
    />

    <div className="p-6">
      <h2 className="tracking-widest text-xs font-medium text-gray-400 mb-1">
        {item.category}
      </h2>

      <h1 className="text-lg font-semibold text-gray-900 mb-3">
        {item.title}
      </h1>

      <p className="leading-relaxed mb-4">{item.desc}</p>

      <Link
        to={item.link}
        className="text-orange-500 inline-flex items-center font-medium"
      >
        Learn More
        <svg
          className="w-4 h-4 ml-2"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14"></path>
          <path d="M12 5l7 7-7 7"></path>
        </svg>
      </Link>
    </div>
  </div>
</motion.div>

          ))}
        </div>
      </div>
    </motion.section>
  );
}
