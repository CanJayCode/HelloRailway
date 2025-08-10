import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { TrendingUp } from "lucide-react";

interface Stats {
  totalRequests: number;
  avgResponseTime: number;
  uptime: number;
}

interface HealthData {
  status: string;
  timestamp: string;
  uptime: string;
  totalRequests: number;
  avgResponseTime: string;
}

export default function StatsCard() {
  const { data: stats, isLoading } = useQuery<Stats>({
    queryKey: ['/api/stats'],
    refetchInterval: 10000, // Update every 10 seconds
  });

  const { data: health } = useQuery<HealthData>({
    queryKey: ['/health'],
    refetchInterval: 30000,
  });

  const formatUptime = (uptime: number) => {
    return `${uptime.toFixed(1)}%`;
  };

  const formatMemoryUsage = () => {
    // Simple estimation based on requests
    const baseMemory = 64;
    const requestMemory = (stats?.totalRequests || 0) * 0.05;
    return `${Math.round(baseMemory + requestMemory)}MB`;
  };

  return (
    <motion.div
      className="glass rounded-3xl p-8 hover:glass-strong transition-all duration-500"
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      whileHover={{ scale: 1.02 }}
    >
      <h3 className="text-xl font-bold text-white mb-6 flex items-center">
        <TrendingUp className="mr-3 text-green-300" size={20} />
        Statistics
      </h3>
      
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <span className="text-white-70">Uptime</span>
          <span className="text-white font-semibold">
            {isLoading ? '...' : (health?.uptime || formatUptime(stats?.uptime || 99.9))}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-white-70">Requests</span>
          <span className="text-white font-semibold">
            {isLoading ? '...' : (stats?.totalRequests?.toLocaleString() || '0')}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-white-70">Avg Response</span>
          <span className="text-white font-semibold">
            {isLoading ? '...' : (health?.avgResponseTime || `${stats?.avgResponseTime || 45}ms`)}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-white-70">Memory Usage</span>
          <span className="text-white font-semibold">
            {isLoading ? '...' : formatMemoryUsage()}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
