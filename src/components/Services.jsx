import React from 'react';
import { motion } from 'framer-motion';
import { Smile, Activity, Zap, Shield, User, Heart } from 'lucide-react';

const ServiceCard = ({ icon: Icon, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-slate-100 group"
    >
      <div className="w-14 h-14 rounded-xl bg-sky-50 text-sky-500 flex items-center justify-center mb-6 group-hover:bg-sky-500 group-hover:text-white transition-colors duration-300">
        <Icon size={32} />
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </motion.div>
  );
};

const Services = () => {
  const services = [
    {
      icon: Smile,
      title: 'Cosmetic Dentistry',
      description: 'Transform your smile with veneers, whitening, and smile makeovers tailored to you.'
    },
    {
      icon: Shield,
      title: 'General Dentistry',
      description: 'Routine checkups, cleanings, and preventive care to keep your teeth healthy.'
    },
    {
      icon: Activity,
      title: 'Orthodontics',
      description: 'Straighten your teeth with modern braces and clear aligners for a perfect bite.'
    },
    {
      icon: Zap,
      title: 'Root Canal Therapy',
      description: 'Pain-free root canal treatments to save your natural teeth and relieve pain.'
    },
    {
      icon: User,
      title: 'Pediatric Dentistry',
      description: 'Gentle and fun dental care designed specifically for children of all ages.'
    },
    {
      icon: Heart,
      title: 'Dental Implants',
      description: 'Permanent and natural-looking solutions for replacing missing teeth.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sky-500 font-semibold tracking-wide uppercase"
          >
            Our Services
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4"
          >
            Comprehensive Care for Your Smile
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-lg"
          >
            We offer a wide range of dental treatments using the latest technology to ensure the best results.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
