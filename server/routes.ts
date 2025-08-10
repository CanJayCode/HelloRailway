import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Middleware to log API requests
  app.use('/api', async (req, res, next) => {
    const start = Date.now();
    
    res.on('finish', async () => {
      const duration = Date.now() - start;
      await storage.createApiLog({
        endpoint: req.path,
        method: req.method,
        responseTime: duration.toString(),
        statusCode: res.statusCode.toString(),
      });
    });
    
    next();
  });

  // Hello Railway endpoint
  app.get("/api/hello", async (req, res) => {
    try {
      res.json({
        message: "Hello, Railway!",
        status: "success",
        timestamp: new Date().toISOString(),
        server: "railway-starter-app"
      });
    } catch (error) {
      res.status(500).json({ 
        message: "Internal server error",
        status: "error" 
      });
    }
  });

  // Health check endpoint
  app.get("/health", async (req, res) => {
    try {
      const stats = await storage.getApiStats();
      res.json({
        status: "healthy",
        timestamp: new Date().toISOString(),
        uptime: `${stats.uptime.toFixed(1)}%`,
        totalRequests: stats.totalRequests,
        avgResponseTime: `${stats.avgResponseTime}ms`
      });
    } catch (error) {
      res.status(500).json({
        status: "unhealthy",
        message: "Health check failed"
      });
    }
  });

  // Get API statistics
  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getApiStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({
        message: "Failed to fetch statistics",
        status: "error"
      });
    }
  });

  // Get recent API logs
  app.get("/api/logs", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const logs = await storage.getApiLogs(limit);
      res.json(logs);
    } catch (error) {
      res.status(500).json({
        message: "Failed to fetch logs",
        status: "error"
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
