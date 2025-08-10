import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Code, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { queryClient } from "@/lib/queryClient";
import { useState } from "react";

interface ApiResponse {
  message: string;
  status: string;
  timestamp: string;
  server: string;
}

export default function ApiResponseCard() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  const { data: apiResponse, isLoading } = useQuery<ApiResponse>({
    queryKey: ['/api/hello'],
    staleTime: 0,
  });

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await queryClient.invalidateQueries({ queryKey: ['/api/hello'] });
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <motion.div
      className="glass rounded-3xl p-8 hover:glass-strong transition-all duration-500 group"
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-white flex items-center">
          <Code className="mr-3 text-blue-300" size={24} />
          API Response
        </h3>
        <Button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="glass rounded-xl px-4 py-2 text-white hover:bg-white/20 transition-colors duration-300 group-hover:scale-105 border-0"
        >
          <RefreshCw 
            className={`mr-2 ${isRefreshing ? 'animate-spin' : ''}`} 
            size={16} 
          />
          {isRefreshing ? 'Loading...' : 'Refresh'}
        </Button>
      </div>
      
      <div className="bg-black/30 rounded-2xl p-6 font-mono relative overflow-hidden">
        <div className="absolute top-4 right-4">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-red-400 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
          </div>
        </div>
        
        <div className="text-green-300 mb-2">GET /api/hello</div>
        <div className="text-white-60 mb-4">
          Response: {isLoading ? 'Loading...' : '200 OK'}
        </div>
        
        <pre className="text-white text-sm overflow-x-auto">
          {isLoading ? (
            <div className="animate-pulse">Loading response...</div>
          ) : (
            JSON.stringify(apiResponse, null, 2)
          )}
        </pre>
      </div>
    </motion.div>
  );
}
