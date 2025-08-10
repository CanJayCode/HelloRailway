import { motion } from "framer-motion";
import { Play, FileText, Activity, Rocket } from "lucide-react";

interface ActionCardProps {
  icon: string;
  title: string;
  description: string;
  gradient: string;
  delay?: number;
}

export default function ActionCard({ icon, title, description, gradient, delay = 0 }: ActionCardProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "fas fa-play":
        return <Play className="text-white text-xl" size={20} />;
      case "fas fa-file-alt":
        return <FileText className="text-white text-xl" size={20} />;
      case "fas fa-heartbeat":
        return <Activity className="text-white text-xl" size={20} />;
      case "fas fa-rocket":
        return <Rocket className="text-white text-xl" size={20} />;
      default:
        return <Play className="text-white text-xl" size={20} />;
    }
  };

  return (
    <motion.div
      className="glass rounded-2xl p-6 text-center hover:glass-strong hover:scale-105 transition-all duration-300 cursor-pointer group"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className={`w-16 h-16 ${gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:animate-pulse`}
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.6 }}
      >
        {getIcon(icon)}
      </motion.div>
      <h4 className="text-white font-semibold mb-2">{title}</h4>
      <p className="text-white-60 text-sm">{description}</p>
    </motion.div>
  );
}
