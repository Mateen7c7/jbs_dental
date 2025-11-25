import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-sky-500 text-white hover:bg-sky-600 focus:ring-sky-500 shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50",
    secondary: "bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-900 shadow-lg shadow-slate-900/30",
    outline: "border-2 border-sky-500 text-sky-500 hover:bg-sky-50 focus:ring-sky-500",
    white: "bg-white text-slate-900 hover:bg-gray-50 focus:ring-white shadow-lg shadow-black/10"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
