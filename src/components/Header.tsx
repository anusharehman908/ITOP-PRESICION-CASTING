import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ChevronDown,
  Facebook,
  Linkedin,
  Twitter,
  Instagram,
  MapPin,
  Phone,
  Mail,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/headerlogo.png';

/* ===== NAV ITEMS ===== */
const navItems = [
  { label: 'About', href: '/about' },
  { label: 'Operations', href: '/operations', hasDropdown: true },
  { label: 'Sustainability', href: '/sustainability' },
  { label: 'Public Relations', href: '/public-relations' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact', href: '/contact' },
];

const operationsItems = [
  { label: 'Investment Cast Products', href: '/operations/investment-cast' },
  { label: 'Forged Products', href: '/operations/forged' },
  { label: 'Metals Products', href: '/operations/metals' },
  { label: 'Steel Solutions', href: '/operations/steel' },
  { label: 'Heavy Forging', href: '/operations/heavyforging' },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOperationsOpen, setIsOperationsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Scroll logic for glass effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'py-2' : 'py-4'
      }`}
    >
      {/* ================= TOP BAR (Hidden on Scroll for 3D feel) ================= */}
     
      {/* ================= MAIN NAV ================= */}
      <div className="container mx-auto px-4">
        <nav className={`relative transition-all duration-500 rounded-2xl border ${
          scrolled 
          ? 'bg-white/80 backdrop-blur-xl border-orange-500/20 shadow-2xl' 
          : 'bg-white border-transparent shadow-sm'
        }`}>
          <div className="flex items-center justify-between h-16 md:h-20 px-4 md:px-8">
            
            {/* LOGO with Hover Effect */}
            <Link to="/" className="relative group">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                src={logo} 
                alt="ITOP Logo" 
                className="h-12 md:h-16 w-auto object-contain" 
              />
            </Link>

            {/* DESKTOP NAV */}
            <nav className="hidden lg:flex items-center gap-2">
              {navItems.map((item) => (
                <div key={item.label} className="relative group perspective-1000">
                  {item.hasDropdown ? (
                    <div className="relative py-2">
                      <button className="flex items-center gap-1 px-4 py-2 font-semibold text-gray-700 hover:text-orange-600 transition-all rounded-lg hover:bg-orange-50">
                        {item.label}
                        <ChevronDown className="h-4 w-4 group-hover:rotate-180 transition-transform duration-300" />
                      </button>

                      {/* 3D DROPDOWN */}
                      <div className="absolute left-0 top-full pt-4 opacity-0 translate-y-4 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300">
                        <motion.div 
                          style={{ transformStyle: 'preserve-3d' }}
                          whileHover={{ rotateX: 2, rotateY: 2 }}
                          className="w-72 bg-white rounded-2xl border border-orange-100 shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden p-2"
                        >
                          {operationsItems.map((op) => (
                            <Link
                              key={op.label}
                              to={op.href}
                              className="group/item flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-600 hover:bg-orange-500 hover:text-white rounded-xl transition-all"
                            >
                              {op.label}
                              <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all" />
                            </Link>
                          ))}
                        </motion.div>
                      </div>
                    </div>
                  ) : (
                    <Link
                      to={item.href}
                      className="relative px-4 py-2 font-semibold text-gray-700 hover:text-orange-600 transition-all rounded-lg"
                    >
                      {item.label}
                      {location.pathname === item.href && (
                        <motion.span 
                          layoutId="nav-underline"
                          className="absolute bottom-0 left-4 right-4 h-0.5 bg-orange-500 rounded-full" 
                        />
                      )}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* ACTION BUTTON (Desktop) */}
          <div className="hidden lg:block">
         <Link to="/faqs"> 
            <Button className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl px-6 shadow-lg shadow-orange-200 transition-transform active:scale-95">
               Get Quote
             </Button>
            </Link>
         </div>

            {/* MOBILE MENU TOGGLE */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="lg:hidden p-2 rounded-xl bg-orange-50 text-orange-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </motion.button>
          </div>

          {/* MOBILE NAV MENU */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="lg:hidden bg-white border-t border-orange-100 rounded-b-2xl overflow-hidden"
              >
                <div className="p-4 space-y-2">
                  {navItems.map((item) => (
                    <div key={item.label}>
                      {item.hasDropdown ? (
                        <div className="space-y-2">
                          <button
                            onClick={() => setIsOperationsOpen(!isOperationsOpen)}
                            className="flex justify-between items-center w-full p-3 font-bold text-gray-800 bg-gray-50 rounded-xl"
                          >
                            {item.label}
                            <ChevronDown className={`transition-transform ${isOperationsOpen ? 'rotate-180' : ''}`} />
                          </button>
                          <AnimatePresence>
                            {isOperationsOpen && (
                              <motion.div 
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="pl-4 space-y-1"
                              >
                                {operationsItems.map((op) => (
                                  <Link
                                    key={op.label}
                                    to={op.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="block p-3 text-sm font-medium text-gray-600 border-l-2 border-orange-200 hover:border-orange-500 hover:bg-orange-50 transition-all"
                                  >
                                    {op.label}
                                  </Link>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          to={item.href}
                          onClick={() => setIsMenuOpen(false)}
                          className="block p-3 font-bold text-gray-800 hover:bg-orange-50 rounded-xl transition-all"
                        >
                          {item.label}
                        </Link>
                      )}
                    </div>
                  ))}
                  <div className="pt-4 border-t border-gray-100 flex gap-4 justify-center">
                    <Facebook className="h-5 w-5 text-gray-400" />
                    <Linkedin className="h-5 w-5 text-gray-400" />
                    <Instagram className="h-5 w-5 text-gray-400" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </div>
    </motion.header>
  );
};