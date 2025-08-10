import { motion } from "framer-motion";
import { Book } from "lucide-react";

export default function ApiDocumentation() {
  const endpoints = [
    {
      method: "GET",
      path: "/api/hello",
      description: "Returns a greeting message from Railway",
      response: '{ "message": "Hello, Railway!" }',
      access: "Public",
      color: "bg-green-500/20 text-green-300",
    },
    {
      method: "GET",
      path: "/health",
      description: "Health check endpoint for monitoring",
      response: '{ "status": "healthy" }',
      access: "Public",
      color: "bg-blue-500/20 text-blue-300",
    },
  ];

  return (
    <motion.div
      className="mt-12 glass rounded-3xl p-8"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.6 }}
    >
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
        <Book className="mr-3 text-blue-300" size={24} />
        Available Endpoints
      </h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        {endpoints.map((endpoint, index) => (
          <motion.div
            key={index}
            className="bg-black/20 rounded-2xl p-6"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className={`${endpoint.color} px-3 py-1 rounded-lg text-sm font-mono`}>
                {endpoint.method}
              </span>
              <span className="text-white-60 text-sm">{endpoint.access}</span>
            </div>
            <h4 className="text-white font-semibold mb-2">{endpoint.path}</h4>
            <p className="text-white-70 text-sm mb-3">{endpoint.description}</p>
            <div className="text-white-50 text-xs font-mono bg-black/30 rounded p-2">
              Response: {endpoint.response}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
