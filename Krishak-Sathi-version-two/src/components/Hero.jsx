import { motion } from "framer-motion";

const Hero = () => {
  return (
    <div className="hero text-center">
      <h1 className="brand-title">Krishak-Sathi</h1>

      
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-success"
      >
        AI Powered Agricultural Support
      </motion.h1>

      <p>For Small & Marginal Farmers</p>

      <button className="btn btn-success mt-3">
        Get Started
      </button>
    </div>
  );
};

export default Hero;

