import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";

interface HealthData {
  status: string;
  timestamp: string;
  uptime: string;
  totalRequests: number;
  avgResponseTime: string;
}

export default function Hero() {
  const { data: health, isLoading } = useQuery<HealthData>({
    queryKey: ['/health'],
    refetchInterval: 30000, // Update every 30 seconds
  });

  const getStatusColor = (status: string) => {
    return status === 'healthy' ? 'bg-green-400' : 'bg-red-400';
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString();
  };

  return (
    <div className="text-center mb-12">
      <motion.h2
        className="text-5xl md:text-6xl font-bold text-white mb-4 animate-float"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        Hello, Railway! 🚄
      </motion.h2>
      
      <motion.p
        className="text-xl text-white-80 mb-8 max-w-2xl mx-auto leading-relaxed"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Your glassmorphism starter app is running smoothly. Beautiful, fast, and ready for deployment.
      </motion.p>
      
      {/* API Status Card */}
      <motion.div
        className="glass-strong rounded-3xl p-6 max-w-md mx-auto mb-8 hover:scale-105 transition-transform duration-300"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div 
            className={`w-3 h-3 ${getStatusColor(health?.status || 'unknown')} rounded-full animate-pulse`} 
          />
          <span className="text-white font-semibold">
            API Status: {isLoading ? 'Checking...' : (health?.status === 'healthy' ? 'Online' : 'Offline')}
          </span>
        </div>
        
        <div className="text-white-60 text-sm">
          Last checked: {isLoading ? (
            <span>Loading...</span>
          ) : (
            <span className="text-green-300">
              {health ? formatTimestamp(health.timestamp) : 'Never'}
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
}
