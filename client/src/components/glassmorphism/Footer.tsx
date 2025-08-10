import { motion } from "framer-motion";
import { Github, MessageCircle, ExternalLink } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    {
      icon: <Github size={20} />,
      href: "#",
      label: "GitHub",
    },
    {
      icon: <MessageCircle size={20} />,
      href: "#",
      label: "Discord",
    },
    {
      icon: <ExternalLink size={20} />,
      href: "#",
      label: "Railway",
    },
  ];

  return (
    <motion.footer
      className="relative z-10 p-6 mt-12"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.8 }}
    >
      <div className="glass rounded-2xl p-6 max-w-6xl mx-auto text-center">
        <motion.p
          className="text-white-60 mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          Built with ❤️ using Express.js and deployed on Railway
        </motion.p>
        
        <div className="flex justify-center space-x-6 text-white-40">
          {socialLinks.map((link, index) => (
            <motion.a
              key={index}
              href={link.href}
              aria-label={link.label}
              className="hover:text-white transition-colors duration-300"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
              whileHover={{ scale: 1.2, y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              {link.icon}
            </motion.a>
          ))}
        </div>
      </div>
    </motion.footer>
  );
}
