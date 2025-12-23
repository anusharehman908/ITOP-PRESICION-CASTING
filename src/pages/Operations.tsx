import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '@/data/siteData';
import heroImage from '@/assets/hero-manufacturing.jpg';

const Operations = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative h-[40vh] md:h-[50vh]">
          <img src={heroImage} alt="Manufacturing Operations" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/60" />
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <nav className="flex items-center gap-2 text-primary-foreground/80 text-sm mb-4">
                <Link to="/" className="hover:text-primary">Home</Link>
                <ChevronRight className="h-4 w-4" />
                <span>Operations</span>
              </nav>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground">
                Our Operations
              </h1>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <p className="text-lg text-muted-foreground max-w-3xl mb-12">
              PCC operates through multiple business segments, each focused on delivering high-quality 
              metal components for critical applications in aerospace, power generation, and industrial markets.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <Link
                  key={product.id}
                  to={`/operations/${product.id}`}
                  className="group block bg-card rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-primary group-hover:underline flex items-center gap-2">
                      {product.title}
                      <ArrowRight className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-muted-foreground mt-2">{product.shortDescription}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Operations;
