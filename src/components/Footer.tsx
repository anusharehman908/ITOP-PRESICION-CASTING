import { useState } from "react";
import { Facebook, Linkedin, Youtube, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../assets/Footerlogo.png";

const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Operations", href: "/public-relations" },
    { label: "Sustainability", href: "/sustainability" },
    { label: "Public Relations", href: "/public-relations" },
  ],
  resources: [
    { label: "FAQs", href: "/faqs" },
    { label: "Heavyforging", href: "/operations/heavyforging" },
    { label: "Contact", href: "/contact" },
    { label: "Steel", href: "/operations/steel" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Terms of Use", href: "#terms" },
    { label: "Cookie Policy", href: "#cookies" },
  ],
};

export const Footer = () => {
  const [email, setEmail] = useState("");

  // Just a dummy function to prevent form submission
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert("This is a UI-only demo. No newsletter submission is performed.");
    setEmail("");
  };

  return (
    <footer className="bg-foreground text-primary-foreground mt-40">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">

          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4 top-20">
              <img
                src={Logo}
                alt="ITOP Logo"
                className="w-30 h-10 rounded-full object-cover border border-primary shadow-sm"
              />
            </Link>

            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              A global, diversified manufacturer of complex metal components and products 
              for aerospace, power generation, and industrial applications.
            </p>

            <div className="flex gap-4 mb-6">
              <a href="#" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary hover:text-primary-foreground transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary hover:text-primary-foreground transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary hover:text-primary-foreground transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>

            {/* Newsletter Form */}
            <div className="bg-primary-foreground/10 rounded-xl p-4 shadow-md">
              <h4 className="font-semibold mb-2 text-sm">Newsletter</h4>
              <p className="text-xs text-primary-foreground/70 mb-3">
                Subscribe to get the latest updates & offers.
              </p>
              <form className="flex" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 rounded-l-lg text-black text-sm"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary/90 text-white px-4 rounded-r-lg text-sm font-semibold"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Quick Links - Company */}
          <div>
            <h4 className="font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-primary-foreground/70 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links - Resources */}
          <div>
            <h4 className="font-bold text-lg mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-primary-foreground/70 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-primary-foreground/70 text-sm">
                  Zouping City, Shandong Pro, China.
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="tel:8618054512559" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">
                  8618054512559
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="mailto:castingandforging@yeah.net" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">
                  castingandforging@yeah.net
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/60 text-sm">
              © {new Date().getFullYear()} ITOP Precision. All rights reserved.
            </p>
            <div className="flex gap-6">
              {footerLinks.legal.map((link) => (
                <a key={link.label} href={link.href} className="text-primary-foreground/60 hover:text-primary text-sm transition-colors">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
