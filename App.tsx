import React, { useState, useEffect } from 'react';
import { Menu, X, Instagram, Phone, MapPin, Star, Heart, Calendar, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from './components/Button';
import { SectionHeading } from './components/SectionHeading';
import { ServicePrice, Testimonial, GalleryItem } from './types';

// Constants
const WHATSAPP_NUMBER = "919999999999"; // Replace with real number
const INSTAGRAM_URL = "https://instagram.com";

const services: ServicePrice[] = [
  {
    id: '1',
    title: 'Party Mehendi',
    price: '₹200+',
    features: ['Simple Arabic Designs', 'One Hand (Front)', 'Quick Application', 'Ideal for Guests'],
  },
  {
    id: '2',
    title: 'Bridal Package',
    price: '₹5,100+',
    features: ['Full Arms & Legs', 'Intricate Traditional Art', 'Custom Love Story Figures', 'Includes Groom Name', 'Dark Stain Guarantee'],
    recommended: true,
  },
  {
    id: '3',
    title: 'Engagement',
    price: '₹1,500+',
    features: ['Elbow Length Design', 'Semi-Intricate Pattern', 'Both Hands (Front & Back)', 'Premium Henna Cone'],
  }
];

const testimonials: Testimonial[] = [
  { id: '1', name: 'Priya Sharma', role: 'Bride', content: 'The design was exactly what I wanted! The color came out so dark and beautiful. Highly recommended for every bride.', rating: 5 },
  { id: '2', name: 'Aditi Singh', role: 'Engagement', content: 'Very professional artist. She was on time and very patient with my design requests. Loved the intricacy.', rating: 5 },
  { id: '3', name: 'Neha Gupta', role: 'Party Guest', content: 'Best mehendi artist in Jamshedpur! Quick and neat work. The designs were modern and stylish.', rating: 5 },
];

const galleryImages: GalleryItem[] = [
  { id: '1', category: 'Bridal', imageUrl: 'https://picsum.photos/id/106/600/800', title: 'Royal Bridal Feet' },
  { id: '2', category: 'Bridal', imageUrl: 'https://picsum.photos/id/109/600/800', title: 'Full Hand Intricate' },
  { id: '3', category: 'Arabic', imageUrl: 'https://picsum.photos/id/129/600/800', title: 'Modern Arabic Flow' },
  { id: '4', category: 'Party', imageUrl: 'https://picsum.photos/id/146/600/800', title: 'Minimalist Finger Art' },
  { id: '5', category: 'Arabic', imageUrl: 'https://picsum.photos/id/249/600/800', title: 'Floral Back Hand' },
  { id: '6', category: 'Bridal', imageUrl: 'https://picsum.photos/id/338/600/800', title: 'Dulha Dulhan Figures' },
];

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'All' | 'Bridal' | 'Arabic' | 'Party'>('All');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    type: 'Bridal Mehendi',
    message: ''
  });

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const filteredGallery = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(item => item.category === activeCategory);

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi JSR Mehendi Artist, I would like to book an appointment.%0A%0A*Name*: ${formData.name}%0A*Date*: ${formData.date}%0A*Service*: ${formData.type}%0A*Message*: ${formData.message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  return (
    <div className="font-sans text-brand-dark bg-brand-beige selection:bg-brand-gold selection:text-white">
      
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-md shadow-sm transition-all duration-300">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
            <div className="w-10 h-10 bg-brand-green rounded-full flex items-center justify-center text-brand-gold font-serif font-bold text-xl">J</div>
            <span className="text-2xl font-serif font-bold text-brand-green tracking-wide">JSR Mehendi</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wide text-gray-600">
            {['Home', 'About', 'Gallery', 'Pricing', 'Testimonials'].map((item) => (
              <button 
                key={item} 
                onClick={() => handleScroll(item.toLowerCase())} 
                className="hover:text-brand-gold transition-colors uppercase"
              >
                {item}
              </button>
            ))}
            <Button onClick={() => handleScroll('contact')} variant="primary" className="!px-6 !py-2 !text-xs uppercase">
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-brand-green" onClick={toggleMenu}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-lg py-4 flex flex-col items-center gap-4 animate-in slide-in-from-top-5">
            {['Home', 'About', 'Gallery', 'Pricing', 'Testimonials', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => handleScroll(item.toLowerCase())}
                className="text-gray-600 font-medium hover:text-brand-gold py-2"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/400/1920/1080" 
            alt="Beautiful Mehendi Art" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-green/90 via-brand-green/70 to-brand-green/40 mix-blend-multiply"></div>
        </div>

        <div className="container mx-auto px-4 z-10 text-center text-white">
          <div className="animate-fade-in-up">
            <span className="inline-block px-4 py-1 mb-6 border border-brand-gold/50 rounded-full text-brand-gold text-sm tracking-widest uppercase bg-black/20 backdrop-blur-sm">
              Professional Henna Artist in Jamshedpur
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight">
              Adorn Your Hands with <br />
              <span className="gold-gradient-text">Elegance & Tradition</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Specializing in intricate Bridal, Arabic, and Modern henna designs that tell your unique story. Book the best artist for your special day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button onClick={() => handleScroll('booking')} variant="primary" className="min-w-[200px]">
                Book Appointment
              </Button>
              <Button onClick={() => handleScroll('gallery')} variant="outline" className="min-w-[200px] !text-white !border-white hover:!bg-white hover:!text-brand-green">
                View Designs
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32 bg-brand-beige">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2 relative">
              <div className="absolute inset-0 border-2 border-brand-gold translate-x-4 translate-y-4 rounded-lg"></div>
              <img 
                src="https://picsum.photos/id/331/600/700" 
                alt="Artist Portrait" 
                className="relative rounded-lg shadow-2xl w-full object-cover h-[500px]"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-6 shadow-xl rounded-lg max-w-xs hidden md:block">
                <p className="font-serif text-4xl text-brand-gold font-bold mb-1">5+</p>
                <p className="text-gray-600 text-sm uppercase tracking-wider">Years of Experience</p>
              </div>
            </div>
            <div className="md:w-1/2">
              <h3 className="text-brand-gold font-medium uppercase tracking-widest mb-2">About The Artist</h3>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-green mb-6">Mastering the Art of <br/>Traditional Henna</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Welcome to JSR Mehendi Artist. My passion is to create exquisite, dark-staining, and intricate henna designs that enhance the beauty of every bride and guest. 
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Based in Jamshedpur, I specialize in diverse styles ranging from the dense intricacy of traditional Indian bridal patterns to the flowing elegance of Arabic floral designs. I use only 100% organic, chemical-free henna to ensure a rich, safe, and long-lasting stain.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3">
                  <CheckCircle className="text-brand-gold w-5 h-5" />
                  <span className="text-brand-dark">100% Organic Henna Cones</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="text-brand-gold w-5 h-5" />
                  <span className="text-brand-dark">Customized Bridal Figures</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="text-brand-gold w-5 h-5" />
                  <span className="text-brand-dark">Professional & Punctual Service</span>
                </li>
              </ul>
              <Button onClick={() => window.open(INSTAGRAM_URL, '_blank')} variant="secondary">
                 Follow on Instagram
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading 
            title="Our Masterpieces" 
            subtitle="Explore our portfolio of intricate designs tailored for every occasion."
          />
          
          {/* Filters */}
          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {['All', 'Bridal', 'Arabic', 'Party'].map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category as any)}
                className={`px-6 py-2 rounded-full border transition-all duration-300 ${
                  activeCategory === category 
                    ? 'bg-brand-green text-white border-brand-green' 
                    : 'bg-transparent text-gray-600 border-gray-300 hover:border-brand-gold hover:text-brand-gold'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredGallery.map((item) => (
              <div key={item.id} className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white">
                  <h4 className="text-2xl font-serif font-bold mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{item.title}</h4>
                  <span className="text-brand-gold uppercase tracking-widest text-xs translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{item.category}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline" onClick={() => window.open(INSTAGRAM_URL, '_blank')}>View More on Instagram</Button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-brand-green relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle, #d4af37 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <SectionHeading 
            title="Packages & Pricing" 
            subtitle="Transparent pricing for premium quality work. No hidden charges."
            light={true}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service) => (
              <div 
                key={service.id} 
                className={`relative bg-white rounded-2xl p-8 shadow-2xl transition-transform hover:-translate-y-2 ${service.recommended ? 'border-4 border-brand-gold transform -translate-y-2 md:-translate-y-4' : ''}`}
              >
                {service.recommended && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-gold text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide shadow-md">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-2xl font-serif font-bold text-brand-green mb-2">{service.title}</h3>
                <div className="text-4xl font-bold text-brand-gold mb-6">{service.price}</div>
                <ul className="space-y-4 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-600">
                      <Star className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" fill="#d4af37" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  fullWidth 
                  variant={service.recommended ? 'primary' : 'secondary'}
                  onClick={() => handleScroll('booking')}
                >
                  Book This Package
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section id="booking" className="py-20 bg-brand-beige">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-2/5 bg-brand-green p-10 text-white flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-3xl font-serif font-bold mb-4">Book Your Date</h3>
                <p className="text-gray-300 mb-8 font-light">
                  Dates fill up quickly during wedding season. Reserve your slot today via WhatsApp.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-brand-gold">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">Call Us</p>
                      <p className="font-medium">+91 999 999 9999</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-brand-gold">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider">Location</p>
                      <p className="font-medium">Jamshedpur, Jharkhand</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl -translate-x-10 translate-y-10"></div>
            </div>

            <div className="md:w-3/5 p-10">
              <form onSubmit={handleBookingSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Event Date</label>
                    <input 
                      type="date" 
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mehendi Type</label>
                  <select 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                  >
                    <option>Bridal Mehendi</option>
                    <option>Engagement Mehendi</option>
                    <option>Party/Guest Mehendi</option>
                    <option>Custom Design</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
                  <textarea 
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all"
                    placeholder="Tell us about your requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
                <Button type="submit" fullWidth>
                  Request on WhatsApp
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading title="Love Notes" subtitle="Kind words from our beautiful brides and clients." />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-brand-beige p-8 rounded-xl shadow-md border border-gray-100 flex flex-col items-center text-center hover:shadow-xl transition-shadow">
                <div className="flex text-brand-gold mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={18} fill="#d4af37" />)}
                </div>
                <p className="text-gray-600 italic mb-6 leading-relaxed">"{t.content}"</p>
                <div>
                  <h4 className="font-serif font-bold text-xl text-brand-green">{t.name}</h4>
                  <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Footer */}
      <footer id="contact" className="bg-brand-dark text-white pt-20 pb-10 border-t-4 border-brand-gold">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-brand-gold rounded-full flex items-center justify-center text-brand-dark font-serif font-bold text-xl">J</div>
                <span className="text-2xl font-serif font-bold tracking-wide">JSR Mehendi</span>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm">
                Elevating traditional henna art with modern elegance. Jamshedpur's premier choice for bridal and celebrity mehendi.
              </p>
            </div>

            <div>
              <h4 className="font-serif text-lg font-bold text-brand-gold mb-6">Quick Links</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><button onClick={() => handleScroll('home')} className="hover:text-white transition-colors">Home</button></li>
                <li><button onClick={() => handleScroll('about')} className="hover:text-white transition-colors">About Artist</button></li>
                <li><button onClick={() => handleScroll('gallery')} className="hover:text-white transition-colors">Design Gallery</button></li>
                <li><button onClick={() => handleScroll('pricing')} className="hover:text-white transition-colors">Packages</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg font-bold text-brand-gold mb-6">Contact</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li className="flex items-center gap-3">
                  <Phone size={16} className="text-brand-gold" />
                  <span>+91 999 999 9999</span>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin size={16} className="text-brand-gold" />
                  <span>Sakchi, Jamshedpur, Jharkhand</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock size={16} className="text-brand-gold" />
                  <span>Mon - Sun: 10 AM - 9 PM</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg font-bold text-brand-gold mb-6">Follow Us</h4>
              <p className="text-gray-400 text-sm mb-4">Stay updated with our latest designs and offers.</p>
              <div className="flex gap-4">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-gold hover:text-brand-dark flex items-center justify-center transition-all">
                  <Instagram size={20} />
                </a>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-gold hover:text-brand-dark flex items-center justify-center transition-all">
                  <Phone size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">© {new Date().getFullYear()} JSR Mehendi Artist. All rights reserved.</p>
            <div className="flex items-center gap-1 text-gray-600 text-sm">
              <span>Made with</span>
              <Heart size={12} className="text-red-500 fill-red-500" />
              <span>in India</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;