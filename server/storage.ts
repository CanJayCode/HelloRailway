import { type User, type InsertUser, type ApiLog, type InsertApiLog } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createApiLog(log: InsertApiLog): Promise<ApiLog>;
  getApiLogs(limit?: number): Promise<ApiLog[]>;
  getApiStats(): Promise<{
    totalRequests: number;
    avgResponseTime: number;
    uptime: number;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private apiLogs: Map<string, ApiLog>;
  private startTime: Date;

  constructor() {
    this.users = new Map();
    this.apiLogs = new Map();
    this.startTime = new Date();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createApiLog(insertLog: InsertApiLog): Promise<ApiLog> {
    const id = randomUUID();
    const log: ApiLog = {
      ...insertLog,
      id,
      timestamp: new Date(),
      responseTime: insertLog.responseTime || null,
      statusCode: insertLog.statusCode || null,
    };
    this.apiLogs.set(id, log);
    return log;
  }

  async getApiLogs(limit = 100): Promise<ApiLog[]> {
    const logs = Array.from(this.apiLogs.values())
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
    return logs;
  }

  async getApiStats(): Promise<{
    totalRequests: number;
    avgResponseTime: number;
    uptime: number;
  }> {
    const logs = Array.from(this.apiLogs.values());
    const totalRequests = logs.length;
    
    const responseTimes = logs
      .map(log => log.responseTime ? parseFloat(log.responseTime) : 0)
      .filter(time => time > 0);
    
    const avgResponseTime = responseTimes.length > 0 
      ? responseTimes.reduce((sum, time) => sum + time, 0) / responseTimes.length
      : 0;

    const uptime = (Date.now() - this.startTime.getTime()) / (1000 * 60 * 60 * 24); // days

    return {
      totalRequests,
      avgResponseTime: Math.round(avgResponseTime),
      uptime: Math.min(uptime / 365 * 100, 99.9), // percentage, capped at 99.9%
    };
  }
}

export const storage = new MemStorage();
