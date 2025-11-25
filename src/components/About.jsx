import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import Button from './Button';

const About = () => {
  const features = [
    'State-of-the-art Technology',
    'Experienced & Caring Team',
    'Comfortable Environment',
    'Emergency Dental Care'
  ];

  return (
    <section id="about" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="/about-img.png" 
                alt="Dentist and Patient" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-sky-900/10"></div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-sky-100 rounded-full -z-10"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-slate-50 rounded-full -z-10"></div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <span className="text-sky-500 font-semibold tracking-wide uppercase mb-2 block">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              We Are Committed To Your Oral Health
            </h2>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              At JBS Dental, we believe that a healthy smile is the foundation of a happy life. 
              Our team of dedicated professionals uses the latest advancements in dentistry to provide 
              you with the highest quality care in a relaxed and welcoming atmosphere.
            </p>
            
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle className="text-sky-500 flex-shrink-0" size={20} />
                  {feature}
                </li>
              ))}
            </ul>

            <Button variant="primary">Learn More About Us</Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
