



import { Button } from '@/components/ui/button';
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

// ==================== CTA Section ====================
export const CTASection = () => {
  const navigate = useNavigate();

  interface Service {
    title: string;
    description: string;
    icon: React.ReactNode;
  }

  const services: Service[] = [
    {
      title: "ITOP Careers",
      description: "Career development and advancement.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-6h6v6M12 3v4m-6 4h12" />
        </svg>
      ),
    },
    {
      title: "Cloud Services",
      description: "Secure cloud solutions that grow with your business.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 014-4h4a4 4 0 014 4h4a4 4 0 010 8H7a4 4 0 01-4-4z" />
        </svg>
      ),
    },
    {
      title: "About ITOP",
      description: "ITOP is a world-class, global manufacturing organization.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: "Operating facilities",
      description: "Operating facilities in compliance with all environmental laws, rules, and regulations.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      ),
    },
    {
      title: "Providing management",
      description: "Providing management oversight of environmental practices at each plant",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l2 7h7l-5.5 4 2 7-5.5-4-5.5 4 2-7-5.5-4h7z" />
        </svg>
      ),
    },
    {
      title: "Training team",
      description: "Training team members in proper waste management proceduresrs.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h18M3 16h18M5 12h14" />
        </svg>
      ),
    },
    {
      title: "Minimizing the creation",
      description: " waste, especially hazardous waste, and disposing of all waste in a safe and responsible manner",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l2 4h-4l2-4zm0 6v8m-4 4h8l-4 4-4-4z" />
        </svg>
      ),
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % services.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* CTA Section */}
      <section className="py-16 md:py-36 bg-gradient-orange relative overflow-hidden top-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-primary-foreground rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-foreground rounded-full translate-x-1/3 translate-y-1/3" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Join Our Team of Innovators
            </h2>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-8">
              Be part of a company that's shaping the future of aerospace, power generation, 
              and industrial manufacturing. Explore exciting career opportunities worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="font-semibold px-8"
                onClick={() => navigate("/faqs")}
              >
                View FAQ 
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="font-semibold px-8 border-primary-foreground text-orange-600 hover:bg-primary-foreground hover:text-primary"
                onClick={() => navigate("/contact")}
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="text-center py-24 bg-white font-sans mt-16">
        <div className="mb-6 font-bold uppercase tracking-wide text-sm text-[#FF8600]">
          Solutions for all your needs
        </div>
        <h2 className="text-4xl md:text-4xl font-extrabold mb-16 text-gray-800">
        Best investment casting <br /> products company​ 
        </h2>

        <div className="flex justify-center items-center gap-6 flex-wrap">
          {services.map((service, index) => (
            <div
              key={index}
              className={`relative p-10 md:p-8 w-80 rounded-full transition-all duration-500 cursor-pointer
                ${index === activeIndex
                  ? "bg-gradient-to-r from-[#FF8600] to-[#FFB347] text-white shadow-2xl scale-105" // orange gradient
                  : "bg-orange-100 text-gray-800" // light orange for inactive cards
                }`}
              onClick={() => setActiveIndex(index)}
            >
              <div
                className={`absolute -top-10 left-1/2 transform -translate-x-1/2 p-4 rounded-full border-2 flex justify-center items-center
                  ${index === activeIndex
                    ? "bg-white border-white text-[#FF8600]"
                    : "bg-white border-[#FF8600] text-[#FF8600]"
                  }`}
              >
                {service.icon}
              </div>
              <h3 className="mt-8 font-bold text-lg md:text-xl">{service.title}</h3>
              <p className="mt-2 text-sm md:text-base">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center gap-3">
          {services.map((_, idx) => (
            <span
              key={idx}
              className={`w-3 h-3 rounded-full cursor-pointer transition-colors duration-300 ${
                idx === activeIndex ? "bg-[#FF8600]" : "bg-gray-300"
              }`}
              onClick={() => setActiveIndex(idx)}
            ></span>
          ))}
        </div>
      </section>
    </>
  );
};
