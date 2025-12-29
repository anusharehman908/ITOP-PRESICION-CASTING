import { useState } from 'react';
import logo from '@/assets/headerlogo.png'; // import your logo here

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
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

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
  { label: 'Airframe Products', href: '/operations/airframe' },
  { label: 'Steel Solutions', href: '/operations/steel' },
  { label: 'Heavy Forging', href: '/operations/heavyforging' },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOperationsOpen, setIsOperationsOpen] = useState(false); // Mobile operations dropdown state
  const location = useLocation();

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="sticky top-0 z-50 bg-white"
    >
      {/* ================= TOP BAR ================= */}
      <div className="border-b border-orange-500 hidden md:block">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center text-sm text-black">
          {/* LEFT */}
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 hover:text-orange-500 transition">
              <MapPin className="h-4 w-4" />
             Zouping City, Shandong Pro, China.
            </span>
            <a
<<<<<<< HEAD
              href="tel:8618054512559"
=======
              href="tel:+8618054512559"
>>>>>>> 8dd2806 (New work added / feature update)
              className="flex items-center gap-1 hover:text-orange-500 transition"
            >
              <Phone className="h-4 w-4" />
             +8618054512559
            </a>
            <a
              href="mailto:castingandforging@yeah.net"
              className="flex items-center gap-1 hover:text-orange-500 transition"
            >
              <Mail className="h-4 w-4" />
              castingandforging@yeah.net
            </a>
          </div>

          {/* RIGHT */}
          <div className="flex gap-3">
            <Facebook className="h-4 w-4 hover:text-orange-500 cursor-pointer" />
            <Linkedin className="h-4 w-4 hover:text-orange-500 cursor-pointer" />
            <Instagram className="h-4 w-4 hover:text-orange-500 cursor-pointer" />
            <Twitter className="h-4 w-4 hover:text-orange-500 cursor-pointer" />
          </div>
        </div>
      </div>

      {/* ================= MAIN NAV ================= */}
      <div className="shadow-md bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* LOGO */}
            <Link to="/" className="flex items-center gap-3">
              <img src={logo} alt="PCC  Logo" className="h-20 w-auto" />
            </Link>

            {/* DESKTOP NAV */}
            <nav className="hidden lg:flex items-center">
              {navItems.map((item) =>
                item.hasDropdown ? (
                  <div key={item.label} className="relative group">
                    <button
                      type="button"
                      className="relative px-4 py-2 font-medium text-black hover:text-orange-500 transition"
                    >
                      <span className="flex items-center gap-1">
                        {item.label}
                        <ChevronDown className="h-4 w-4" />
                      </span>

                      <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-orange-500 transition-all duration-300 group-hover:w-full" />
                    </button>

                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute left-0 top-full mt-2 w-64 rounded-xl bg-white border border-orange-500 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible"
                    >
                      {operationsItems.map((op) => (
                        <Link
                          key={op.label}
                          to={op.href}
                          className="block px-4 py-3 text-sm text-black hover:bg-orange-500 hover:text-white transition"
                        >
                          {op.label}
                        </Link>
                      ))}
                    </motion.div>
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    to={item.href}
                    className="relative px-4 py-2 font-medium text-black hover:text-orange-500 transition group"
                  >
                    {item.label}
                    <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-orange-500 transition-all duration-300 group-hover:w-full" />
                  </Link>
                )
              )}
            </nav>

            {/* MOBILE BUTTON */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>

          {/* MOBILE NAV */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.nav
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="lg:hidden border-t border-orange-500 bg-white overflow-hidden"
              >
                {navItems.map((item) =>
                  item.hasDropdown ? (
                    <div key={item.label} className="px-4 py-2">
                      <button
                        className="flex justify-between items-center w-full font-medium text-black"
                        onClick={() =>
                          setIsOperationsOpen(!isOperationsOpen)
                        }
                      >
                        {item.label}
                        <ChevronDown
                          className={`transition-transform duration-300 ${
                            isOperationsOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {/* MOBILE DROPDOWN */}
                      <AnimatePresence>
                        {isOperationsOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4 }}
                            className="ml-4 border-l border-orange-500 overflow-hidden"
                          >
                            {operationsItems.map((op) => (
                              <Link
                                key={op.label}
                                to={op.href}
                                className="block px-4 py-2 text-sm hover:text-orange-500"
                                onClick={() => setIsMenuOpen(false)}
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
                      key={item.label}
                      to={item.href}
                      className="block px-4 py-3 font-medium text-black hover:text-orange-500"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
};
