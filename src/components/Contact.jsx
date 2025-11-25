import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Button from './Button';

const ContactInfoItem = ({ icon: Icon, title, content, subContent }) => (
  <div className="flex items-start gap-4">
    <div className="w-12 h-12 rounded-full bg-sky-100 text-sky-500 flex items-center justify-center flex-shrink-0">
      <Icon size={24} />
    </div>
    <div>
      <h4 className="font-bold text-slate-900 mb-1">{title}</h4>
      <p className="text-slate-600">{content}</p>
      {subContent && <p className="text-slate-600">{subContent}</p>}
    </div>
  </div>
);

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sky-500 font-semibold tracking-wide uppercase mb-2 block">
              Contact Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Get In Touch With Us
            </h2>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed">
              Have questions or need to schedule an appointment? We are here to help. 
              Reach out to us via phone, email, or visit our clinic.
            </p>

            <div className="flex flex-col gap-8">
              <ContactInfoItem 
                icon={MapPin} 
                title="Our Location" 
                content="123 Dental Street, Suite 100" 
                subContent="Cityville, ST 12345"
              />
              <ContactInfoItem 
                icon={Phone} 
                title="Phone Number" 
                content="+1 (555) 123-4567" 
              />
              <ContactInfoItem 
                icon={Mail} 
                title="Email Address" 
                content="info@jbsdental.com" 
              />
              <ContactInfoItem 
                icon={Clock} 
                title="Opening Hours" 
                content="Mon - Fri: 9:00 AM - 6:00 PM" 
                subContent="Sat: 9:00 AM - 2:00 PM"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-slate-50 p-8 md:p-10 rounded-3xl shadow-lg border border-slate-100"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Book an Appointment</h3>
            <form className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-700">Full Name</label>
                  <input type="text" id="name" className="px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all" placeholder="John Doe" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-sm font-medium text-slate-700">Phone Number</label>
                  <input type="tel" id="phone" className="px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all" placeholder="+1 (555) 000-0000" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-slate-700">Email Address</label>
                <input type="email" id="email" className="px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all" placeholder="john@example.com" />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-700">Message (Optional)</label>
                <textarea id="message" rows="4" className="px-4 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all resize-none" placeholder="Tell us about your dental needs..."></textarea>
              </div>
              <Button variant="primary" className="w-full mt-2">Send Message</Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
