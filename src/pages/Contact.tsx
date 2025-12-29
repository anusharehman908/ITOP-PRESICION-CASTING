import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ChevronRight, MapPin, Phone, Mail, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import bannerImage from '@/assets/Sustainability2.jpg'; // your banner image

// Firebase imports
import { initializeApp } from "firebase/app";
import { getDatabase, ref, push } from "firebase/database";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyA6kCNxD01TTHtsCFWEXZfGTeqcpWAAJfQ",
  authDomain: "real-time-database-with-authen.firebaseapp.com",
  databaseURL: "https://real-time-database-with-authen-default-rtdb.firebaseio.com",
  projectId: "real-time-database-with-authen",
  storageBucket: "real-time-database-with-authen.appspot.com",
  messagingSenderId: "1009645705361",
  appId: "1:1009645705361:web:b76ce7a57e8ce57d02c730",
  measurementId: "G-5SDBNQCRJZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Save data to Firebase Realtime Database
      const formRef = ref(database, 'contacts');
      await push(formRef, formData);

      toast({
        title: 'Message Sent',
        description: 'Thank you for contacting us. We will respond shortly.',
      });

      // Reset form
      setFormData({ name: '', email: '', company: '', subject: '', message: '' });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to send message. Please try again.',
        variant: 'destructive',
      });
      console.error("Firebase Error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Banner */}
        <section className="relative h-96">
          <img src={bannerImage} alt="Contact Banner" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center px-4">
              Contact Us
            </h1>
            <nav className="flex items-center gap-2 text-white/70 text-sm mt-4">
              <Link to="/" className="hover:text-orange-400">Home</Link>
              <ChevronRight className="h-4 w-4" />
              <span>Contact</span>
            </nav>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Form */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Send us a message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Name *</label>
                      <Input
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Email *</label>
                      <Input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Company</label>
                      <Input
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Company name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Subject *</label>
                      <Input
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="Subject"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Message *</label>
                    <Textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Your message..."
                    />
                  </div>
                  <Button type="submit" size="lg">
                    Send Message
                    <Send className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </div>

              {/* Contact Info */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Get in touch</h2>
                <div className="space-y-6">
                  <div className="bg-card p-6 rounded-lg shadow-card">
                    <h3 className="font-bold text-foreground mb-4">Corporate Headquarters</h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <MapPin className="h-5 w-5 text-primary mt-1" />
                        <div>
                          <p className="text-foreground">  Zouping City, Shandong Pro,</p>
                          <p className="text-muted-foreground"> China.</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Phone className="h-5 w-5 text-primary" />
                        <a href="tel:+8618054512559" className="text-foreground hover:text-primary">+8618054512559</a>
                      </div>
                      <div className="flex items-center gap-4">
                        <Mail className="h-5 w-5 text-primary" />
                        <a href="mailto:castingandforging@yeah.net" className="text-foreground hover:text-primary">castingandforging@yeah.net</a>
                      </div>
                    </div>
                  </div>

                  <div className="bg-secondary p-6 rounded-lg">
                    <h3 className="font-bold text-foreground mb-2">Business Hours</h3>
                    <p className="text-muted-foreground">Monday - Friday: 8:00 AM - 5:00 PM China</p>
                    <p className="text-muted-foreground">Saturday - Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
