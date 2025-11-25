import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <img src="/logo.png" alt="JBS Dental Logo" className="h-10 w-auto" />
              <span className="text-2xl font-bold">JBS Dental</span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-6">
              Providing top-quality dental care with a gentle touch. Your smile is our priority.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-500 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-500 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-slate-400 hover:text-sky-500 transition-colors">Home</a></li>
              <li><a href="#about" className="text-slate-400 hover:text-sky-500 transition-colors">About Us</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-sky-500 transition-colors">Services</a></li>
              <li><a href="#testimonials" className="text-slate-400 hover:text-sky-500 transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-sky-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6">Our Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-sky-500 transition-colors">Cosmetic Dentistry</a></li>
              <li><a href="#" className="text-slate-400 hover:text-sky-500 transition-colors">General Dentistry</a></li>
              <li><a href="#" className="text-slate-400 hover:text-sky-500 transition-colors">Orthodontics</a></li>
              <li><a href="#" className="text-slate-400 hover:text-sky-500 transition-colors">Pediatric Dentistry</a></li>
              <li><a href="#" className="text-slate-400 hover:text-sky-500 transition-colors">Dental Implants</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6">Newsletter</h4>
            <p className="text-slate-400 mb-4">Subscribe to our newsletter for the latest updates and dental tips.</p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className="bg-slate-800 text-white px-4 py-3 rounded-xl border border-slate-700 focus:border-sky-500 focus:outline-none transition-colors"
              />
              <button className="bg-sky-500 text-white px-4 py-3 rounded-xl font-medium hover:bg-sky-600 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-center md:text-left">
            &copy; {new Date().getFullYear()} JBS Dental. All rights reserved.
          </p>
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-slate-400 hover:text-sky-500 transition-colors"
          >
            Back to Top <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
