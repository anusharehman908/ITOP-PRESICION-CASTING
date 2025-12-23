import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ChevronRight, Check } from 'lucide-react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { products } from '@/data/siteData';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return <Navigate to="/operations" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative h-[40vh] md:h-[50vh]">
          <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/60" />
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <nav className="flex items-center gap-2 text-primary-foreground/80 text-sm mb-4">
                <Link to="/" className="hover:text-primary">Home</Link>
                <ChevronRight className="h-4 w-4" />
                <Link to="/operations" className="hover:text-primary">Operations</Link>
                <ChevronRight className="h-4 w-4" />
                <span>{product.title}</span>
              </nav>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground">
                {product.title}
              </h1>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Overview</h2>
                <p className="text-lg text-muted-foreground mb-8">{product.description}</p>
                
                <h3 className="text-xl font-bold text-foreground mb-4">Key Capabilities</h3>
                <ul className="space-y-3">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full rounded-lg shadow-card"
                />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-2xl">PCC</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Other Products */}
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-foreground mb-8">Other Operations</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.filter((p) => p.id !== id).slice(0, 4).map((p) => (
                <Link
                  key={p.id}
                  to={`/operations/${p.id}`}
                  className="group bg-card rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-all"
                >
                  <img src={p.image} alt={p.title} className="w-full h-32 object-cover" />
                  <div className="p-4">
                    <h4 className="font-bold text-primary group-hover:underline">{p.title}</h4>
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

export default ProductDetail;
