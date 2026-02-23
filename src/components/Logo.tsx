import { motion } from "motion/react";

export const Logo = ({ className = "h-12" }: { className?: string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`flex flex-col items-center justify-center ${className}`}
    >
      <div className="flex flex-col items-center leading-none">
        <span className="font-serif italic text-2xl md:text-3xl text-gold tracking-tight">Mandi Grills</span>
        <span className="font-telugu font-bold text-lg md:text-xl text-white mt-1">మండి గ్రిల్స్ & పంచతంత్ర</span>
      </div>
    </motion.div>
  );
};
