import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ChevronRight, MapPin, Briefcase, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { jobs } from '@/data/siteData';
import { Button } from '@/components/ui/button';
import careersHero from '@/assets/careers-hero.jpg';

const benefits = [
  'Competitive Compensation',
  'Health & Wellness Programs',
  'Retirement Plans',
  'Professional Development',
  'Work-Life Balance',
  'Global Opportunities',
];

const Careers = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative h-[40vh] md:h-[50vh]">
          <img src={careersHero} alt="Careers at ITOP" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/60" />
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <nav className="flex items-center gap-2 text-primary-foreground/80 text-sm mb-4">
                <Link to="/" className="hover:text-primary">Home</Link>
                <ChevronRight className="h-4 w-4" />
                <span>Careers</span>
              </nav>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground">
                Careers
              </h1>
              <p className="text-xl text-primary-foreground/90 mt-4 max-w-2xl">
                Join a team of innovators shaping the future of manufacturing
              </p>
            </div>
          </div>
        </section>

        {/* Why Join */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Why Join ITOP?</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  At ITOP, you'll work on critical components that power aircraft, generate energy, and 
                  drive industrial innovation. We offer challenging careers, competitive benefits, and 
                  opportunities for growth across our global operations.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gradient-orange rounded-lg p-8 text-center">
                <div className="text-5xl font-bold text-primary-foreground mb-2">30,000+</div>
                <div className="text-primary-foreground/90 text-lg mb-4">Employees Worldwide</div>
                <div className="text-5xl font-bold text-primary-foreground mb-2">160+</div>
                <div className="text-primary-foreground/90 text-lg">Global Locations</div>
              </div>
            </div>
          </div>
        </section>

        {/* Job Listings */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-foreground mb-8">Open Positions</h2>
            <div className="space-y-4">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-card p-6 rounded-lg shadow-card hover:shadow-card-hover transition-all group"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase className="h-4 w-4" />
                          {job.department}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {job.type}
                        </span>
                      </div>
                      <p className="text-muted-foreground mt-2">{job.description}</p>
                    </div>
                    <Button className="shrink-0">
                      Apply Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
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

export default Careers;
