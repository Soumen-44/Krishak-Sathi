import { motion } from "framer-motion";

const FeatureCard = ({ icon, title, desc }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="card p-3 shadow-sm text-center h-100"
    >
      <div className="fs-1 text-success">{icon}</div>
      <h5 className="mt-2">{title}</h5>
      <p>{desc}</p>
    </motion.div>
  );
};

export default FeatureCard;
