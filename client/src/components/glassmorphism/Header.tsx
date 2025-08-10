import { motion } from "framer-motion";
import { Rocket, Menu } from "lucide-react";

export default function Header() {
  return (
    <motion.header
      className="relative z-10 p-6"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <nav className="glass rounded-2xl p-4 max-w-6xl mx-auto">
        <div className="flex items-center justify-between">
          <motion.div
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-10 h-10 gradient-secondary rounded-xl flex items-center justify-center animate-glow">
              <Rocket className="text-white text-lg" size={20} />
            </div>
            <h1 className="text-white font-bold text-xl">Railway Starter</h1>
          </motion.div>
          
          <div className="hidden md:flex items-center space-x-6">
            <motion.a
              href="#"
              className="text-white-80 hover:text-white transition-colors duration-300"
              whileHover={{ y: -2 }}
            >
              Dashboard
            </motion.a>
            <motion.a
              href="#"
              className="text-white-80 hover:text-white transition-colors duration-300"
              whileHover={{ y: -2 }}
            >
              API Docs
            </motion.a>
            <motion.a
              href="#"
              className="text-white-80 hover:text-white transition-colors duration-300"
              whileHover={{ y: -2 }}
            >
              Settings
            </motion.a>
          </div>
          
          <button className="md:hidden text-white">
            <Menu size={24} />
          </button>
        </div>
      </nav>
    </motion.header>
  );
}
