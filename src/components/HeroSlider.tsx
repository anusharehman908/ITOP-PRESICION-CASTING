'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { useNavigate } from "react-router-dom";


export default function HeroSlider() {
    const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden text-white bg-orange-500">
      <div className="relative max-w-7xl mx-auto px-4 w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="flex flex-col lg:flex-row gap-12 items-center"
        >
          {/* LEFT CONTENT */}
          <div className="flex-1 space-y-6">
            <motion.h1
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-5xl md:text-6xl font-bold leading-tight"
            >
              A Global, Diversified <br />
              Manufacturer of Complex Metal
            </motion.h1>

            <motion.p
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-lg text-white/90 max-w-xl"
            >
              A premier IT company providing expert solutions in web development,
              design, and digital growth for your business.
            </motion.p>

            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex gap-4"
            >
             <Button
               className="bg-white text-orange-600 font-semibold hover:scale-105 transition-transform hover:text-white"
               onClick={() => navigate("/about")} // replace "/services" with your desired route
             >
               Explore Services
             </Button>

            <Button
               className="bg-white text-orange-600 font-semibold hover:scale-105 transition-transform hover:text-white"
               onClick={() => navigate("/faqs")} // replace "/services" with your desired route
             >
               See our FAQ
             </Button>
            </motion.div>
          </div>

          {/* RIGHT FORM */}
          <motion.div
            initial={{ x: 50, opacity: 0, scale: 0.9 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="hidden lg:flex flex-1 relative max-w-lg"
          >
            {/* FORM CARD (TRANSPARENT) */}
            <Card className="relative z-10 bg-white/30 backdrop-blur-xl text-black shadow-2xl border border-white/40 p-8 rounded-3xl">
              <CardHeader className="space-y-2">
                <h2 className="text-2xl font-bold text-orange-600">
                  Contact Us
                </h2>
                <h3 className="text-lg font-medium text-black">
                  Let's Talk About Your Project
                </h3>
                <p className="text-sm text-black/70">
                  Fill out the form and our team will contact you shortly.
                </p>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    placeholder="Your Name*"
                    required
                    className="bg-white/50 backdrop-blur-md border-white/50"
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                  <Input
                    placeholder="Your Contact Number*"
                    required
                    className="bg-white/50 backdrop-blur-md border-white/50"
                    onChange={(e) =>
                      setFormData({ ...formData, contact: e.target.value })
                    }
                  />
                  <Input
                    type="email"
                    placeholder="Your Email*"
                    required
                    className="bg-white/50 backdrop-blur-md border-white/50"
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                  <Textarea
                    placeholder="Your Message"
                    className="bg-white/50 backdrop-blur-md border-white/50"
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                  <Button
                    type="submit"
                    className="w-full py-5 bg-orange-600 text-white font-semibold hover:bg-black hover:scale-105 transition-transform"
                  >
                    Get a Free Quote
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>

      {/* BOTTOM WAVE */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden rotate-180">
        <svg
          className="relative block w-[200%] h-40 animate-[wave_10s_linear_infinite]"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C300,100 900,0 1200,100 L1200,120 L0,120 Z"
            className="fill-white/20"
          />
        </svg>
      </div>

      <style>
        {`
          @keyframes wave {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
        `}
      </style>
    </section>
  );
}
