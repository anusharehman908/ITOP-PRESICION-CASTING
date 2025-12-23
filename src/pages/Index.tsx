import { Header } from '@/components/Header';
// import { HeroSlider } from '@/components/HeroSlider';
import { ProductsSection } from '@/components/ProductsSection';
// import { StatsSection } from '@/components/StatsSection';
import { CTASection } from '@/components/CTASection';
import { Footer } from '@/components/Footer';
import HeroSlider from '@/components/HeroSlider';
import StatsSection from '@/components/StatsSection';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
       <Header />
      <main>
      <HeroSlider />
        <ProductsSection />
        <StatsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
