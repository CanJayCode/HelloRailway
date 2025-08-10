import { motion } from "framer-motion";
import Header from "@/components/glassmorphism/Header";
import Hero from "@/components/glassmorphism/Hero";
import ApiResponseCard from "@/components/glassmorphism/ApiResponseCard";
import StatsCard from "@/components/glassmorphism/StatsCard";
import ActionCard from "@/components/glassmorphism/ActionCard";
import ApiDocumentation from "@/components/glassmorphism/ApiDocumentation";
import Footer from "@/components/glassmorphism/Footer";
import FloatingShapes from "@/components/glassmorphism/FloatingShapes";

export default function Home() {
  const actionCards = [
    {
      icon: "fas fa-play",
      title: "Test API",
      description: "Run a quick test",
      gradient: "gradient-secondary",
    },
    {
      icon: "fas fa-file-alt",
      title: "View Logs",
      description: "Check system logs",
      gradient: "bg-gradient-to-br from-purple-500 to-pink-500",
    },
    {
      icon: "fas fa-heartbeat",
      title: "Health Check",
      description: "System diagnostics",
      gradient: "bg-gradient-to-br from-green-500 to-teal-500",
    },
    {
      icon: "fas fa-rocket",
      title: "Deploy",
      description: "Push to production",
      gradient: "bg-gradient-to-br from-orange-500 to-red-500",
    },
  ];

  return (
    <div className="font-inter min-h-screen gradient-bg relative overflow-x-hidden">
      <FloatingShapes />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Header />
        
        <main className="relative z-10 px-6 py-8">
          <div className="max-w-6xl mx-auto">
            <Hero />
            
            {/* Dashboard Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <div className="lg:col-span-2">
                <ApiResponseCard />
              </div>
              <StatsCard />
            </div>
            
            {/* Action Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {actionCards.map((card, index) => (
                <ActionCard
                  key={index}
                  icon={card.icon}
                  title={card.title}
                  description={card.description}
                  gradient={card.gradient}
                  delay={index * 0.1}
                />
              ))}
            </div>
            
            <ApiDocumentation />
          </div>
        </main>
        
        <Footer />
      </motion.div>
    </div>
  );
}
