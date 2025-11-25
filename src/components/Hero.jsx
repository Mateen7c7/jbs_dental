import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import Button from './Button';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.png"
          alt="Modern Dental Clinic"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-white/30 md:from-white/95 md:via-white/80 md:to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-sky-100 text-sky-600 text-sm font-semibold mb-4">
              Welcome to JBS Dental
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Your Perfect Smile <br />
              <span className="text-sky-500">Starts Here</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              Experience world-class dental care in a comfortable and modern environment. 
              We are dedicated to enhancing your smile and overall health.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" className="gap-2">
                <Calendar size={20} />
                Book Appointment
              </Button>
              <Button variant="outline" className="gap-2">
                Our Services
                <ArrowRight size={20} />
              </Button>
            </div>
          </motion.div>

          {/* Stats or Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 flex items-center gap-8 text-slate-600"
          >
            <div>
              <p className="text-3xl font-bold text-sky-500">15+</p>
              <p className="text-sm">Years Experience</p>
            </div>
            <div className="w-px h-10 bg-slate-200"></div>
            <div>
              <p className="text-3xl font-bold text-sky-500">5k+</p>
              <p className="text-sm">Happy Patients</p>
            </div>
            <div className="w-px h-10 bg-slate-200"></div>
            <div>
              <p className="text-3xl font-bold text-sky-500">4.9</p>
              <p className="text-sm">Google Rating</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
