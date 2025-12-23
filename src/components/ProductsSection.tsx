import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '@/data/siteData';

export const ProductsSection = () => {
  return (
    <section className="py-16 md:py-24 bg-background" id="operations">
      <div className="container mx-auto px-4">
        {/* Intro text */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <h1 className="text-3xl md:text-5xl font-bold text-black mb-4">Investment Cast <span className="text-orange-600">Products</span></h1>
          <p className="text-lg text-foreground leading-relaxed mb-6">
            We are the market leader in manufacturing large, complex structural investment castings, 
            airfoil castings, forged components, aerostructures and highly engineered, critical 
            fasteners for aerospace applications.
          </p>
          <p className="text-lg text-foreground leading-relaxed mb-6">
            In addition, we are the leading producer of airfoil castings for the industrial gas 
            turbine market. We also manufacture extruded seamless pipe, fittings, and forging 
            products for power generation and oil & gas applications.
          </p>
          <p className="text-lg text-foreground leading-relaxed">
            With such critical applications, we insist on quality and dependability – not just in 
            the materials and products we make, but in the people we recruit.
          </p>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, 4).map((product, index) => (
            <Link
              key={product.id}
              to={`/operations/${product.id}`}
              className="group block overflow-hidden rounded-lg shadow-card hover:shadow-card-hover transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
              </div>
              <div className="p-4 bg-card">
                <h3 className="text-lg font-bold text-primary group-hover:underline flex items-center gap-2">
                  {product.title}
                  <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-muted-foreground mt-1">{product.shortDescription}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
