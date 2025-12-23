import { Button } from '@/components/ui/button';
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const CTASection = () => {
  const navigate = useNavigate();
  return (
    <section className="py-16 md:py-36 bg-gradient-orange relative overflow-hidden top-20">
      {/* Decorative elements */}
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
        onClick={() => navigate("/careers")} // navigate to careers page
      >
        View Careers
        <ArrowRight className="ml-2 h-5 w-5" />
      </Button>

      {/* Contact Us button */}
      <Button
        size="lg"
        variant="outline"
        className="font-semibold px-8 border-primary-foreground text-orange-600 hover:bg-primary-foreground hover:text-primary"
        onClick={() => navigate("/contact")} // navigate to contact page
      >
        Contact Us
      </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
