import { motion } from "framer-motion";

export default function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <motion.div
      whileHover={{ scale: 1.07 }}
      className="bg-white/10 backdrop-blur-lg border border-white/10 p-8 rounded-2xl shadow-xl"
    >
      <Icon className="w-12 h-12 text-cyan-400 mb-4" />

      <h3 className="text-2xl font-semibold mb-2">{title}</h3>

      <p className="text-gray-300">{desc}</p>
    </motion.div>
  );
}