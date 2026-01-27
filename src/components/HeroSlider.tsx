'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { useNavigate } from "react-router-dom";
import { ArrowRight } from 'lucide-react';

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
    // Yahan aap success toast ya alert add kar sakte hain
  };

  return (
    <section className="relative min-h-screen flex items-start justify-center overflow-hidden text-white bg-orange-500">
      
      {/* pt-32: Mobile spacing (Header space)
          md:pt-48: Desktop spacing (Hero ko niche lane ke liye)
          pb-24: Bottom space taake wave content ko touch na kare
      */}
      <div className="relative max-w-7xl mx-auto px-6 w-full pt-32 md:pt-48 pb-24 z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="flex flex-col lg:flex-row gap-16 items-start"
        >
          {/* LEFT CONTENT: Text and CTA */}
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <motion.h1
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-4xl md:text-6xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight "
            >
              A Global, Diversified <br className="hidden lg:block" /> 
              Manufacturer of <span className="text-black">High-Precision</span> <br />
              Metal Castings
            </motion.h1>

            <motion.p
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium"
            >
              ITOP Precision Casting specializes in complex, high-quality metal castings, 
              delivering precise, durable, and cost-effective solutions for industries worldwide.
            </motion.p>

            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex flex-wrap justify-center lg:justify-start gap-5 pt-4"
            >
              <Button
                className="bg-white text-orange-600 font-bold hover:bg-black hover:text-white transition-all px-10 py-7 text-lg rounded-2xl shadow-xl hover:scale-105 active:scale-95"
                onClick={() => navigate("/about")}
              >
                Explore Services
              </Button>

              <Button
                variant="outline"
                className="bg-transparent border-2 border-white text-white font-bold hover:bg-white hover:text-orange-600 transition-all px-10 py-7 text-lg rounded-2xl shadow-lg"
                onClick={() => navigate("/faqs")}
              >
                See our FAQ
              </Button>
            </motion.div>
          </div>

          {/* RIGHT CONTENT: Form Card */}
          <motion.div
            initial={{ x: 50, opacity: 0, scale: 0.9 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex flex-1 relative w-full max-w-lg mx-auto lg:mx-0"
          >
            <Card className="relative w-full bg-white text-black shadow-[0_25px_60px_rgba(0,0,0,0.2)] p-2 md:p-4 rounded-[2.5rem] border-none overflow-hidden">
              
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-400 via-orange-600 to-black" />

              <CardHeader className="space-y-2 pt-8 pb-4 text-center lg:text-left px-6">
                <div className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-[11px] font-bold w-fit tracking-widest uppercase mx-auto lg:mx-0">
                  Quick Inquiry
                </div>
                <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">
                  Let's Talk <span className="text-orange-600">Project</span>
                </h2>
                <p className="text-gray-500 text-sm font-medium">
                  Expert consultation for your casting needs.
                </p>
              </CardHeader>

              <CardContent className="px-6 pb-8">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      placeholder="Full Name*"
                      required
                      className="bg-gray-50 border-gray-100 focus:border-orange-500 h-12 rounded-xl text-sm transition-all shadow-sm"
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <Input
                      placeholder="Phone Number*"
                      required
                      className="bg-gray-50 border-gray-100 focus:border-orange-500 h-12 rounded-xl text-sm transition-all shadow-sm"
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    />
                  </div>

                  <Input
                    type="email"
                    placeholder="Business Email*"
                    required
                    className="bg-gray-50 border-gray-100 focus:border-orange-500 h-12 rounded-xl text-sm transition-all shadow-sm"
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />

                  <Textarea
                    placeholder="How can we help you?*"
                    required
                    className="bg-gray-50 border-gray-100 focus:border-orange-500 min-h-[100px] rounded-xl text-sm transition-all shadow-sm"
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />

                  <Button
                    type="submit"
                    className="w-full py-7 bg-orange-600 text-white text-lg font-bold rounded-2xl shadow-lg shadow-orange-200 hover:bg-black transition-all duration-300 transform active:scale-95 flex gap-3 items-center justify-center group"
                  >
                    Request a Free Quote
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
                  </Button>
                  
                  <p className="text-center text-[10px] text-gray-400 mt-4 uppercase tracking-widest">
                    🔒 Secure & Confidential Data
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>

      {/* BACKGROUND DECORATION - WAVE */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] rotate-180 opacity-30 pointer-events-none">
        <svg
          className="relative block w-[200%] h-60 animate-[wave_20s_linear_infinite]"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C300,100 900,0 1200,100 L1200,120 L0,120 Z"
            className="fill-white"
          />
        </svg>
      </div>

     <style>{`
        @keyframes wave {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}