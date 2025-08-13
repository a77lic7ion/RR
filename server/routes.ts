import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertCandidateSchema, 
  insertJobSchema, 
  insertInterviewSchema,
  insertCompanySchema,
  insertSettingsSchema
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Candidates routes
  app.get("/api/candidates", async (req, res) => {
    try {
      const candidates = await storage.getCandidates();
      res.json(candidates);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch candidates" });
    }
  });

  app.get("/api/candidates/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const candidate = await storage.getCandidate(id);
      if (!candidate) {
        return res.status(404).json({ message: "Candidate not found" });
      }
      res.json(candidate);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch candidate" });
    }
  });

  app.post("/api/candidates", async (req, res) => {
    try {
      const candidateData = insertCandidateSchema.parse(req.body);
      const candidate = await storage.createCandidate(candidateData);
      res.status(201).json(candidate);
    } catch (error) {
      res.status(400).json({ message: "Invalid candidate data" });
    }
  });

  app.patch("/api/candidates/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updates = insertCandidateSchema.partial().parse(req.body);
      const candidate = await storage.updateCandidate(id, updates);
      if (!candidate) {
        return res.status(404).json({ message: "Candidate not found" });
      }
      res.json(candidate);
    } catch (error) {
      res.status(400).json({ message: "Invalid update data" });
    }
  });

  app.delete("/api/candidates/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteCandidate(id);
      if (!deleted) {
        return res.status(404).json({ message: "Candidate not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete candidate" });
    }
  });

  // Jobs routes
  app.get("/api/jobs", async (req, res) => {
    try {
      const jobs = await storage.getJobs();
      res.json(jobs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch jobs" });
    }
  });

  app.post("/api/jobs", async (req, res) => {
    try {
      const jobData = insertJobSchema.parse(req.body);
      const job = await storage.createJob(jobData);
      res.status(201).json(job);
    } catch (error) {
      res.status(400).json({ message: "Invalid job data" });
    }
  });

  app.patch("/api/jobs/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updates = insertJobSchema.partial().parse(req.body);
      const job = await storage.updateJob(id, updates);
      if (!job) {
        return res.status(404).json({ message: "Job not found" });
      }
      res.json(job);
    } catch (error) {
      res.status(400).json({ message: "Invalid update data" });
    }
  });

  // Interviews routes
  app.get("/api/interviews", async (req, res) => {
    try {
      const interviews = await storage.getInterviews();
      res.json(interviews);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch interviews" });
    }
  });

  app.post("/api/interviews", async (req, res) => {
    try {
      const interviewData = insertInterviewSchema.parse(req.body);
      const interview = await storage.createInterview(interviewData);
      res.status(201).json(interview);
    } catch (error) {
      res.status(400).json({ message: "Invalid interview data" });
    }
  });

  app.patch("/api/interviews/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updates = insertInterviewSchema.partial().parse(req.body);
      const interview = await storage.updateInterview(id, updates);
      if (!interview) {
        return res.status(404).json({ message: "Interview not found" });
      }
      res.json(interview);
    } catch (error) {
      res.status(400).json({ message: "Invalid update data" });
    }
  });

  // Companies routes
  app.get("/api/companies", async (req, res) => {
    try {
      const companies = await storage.getCompanies();
      res.json(companies);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch companies" });
    }
  });

  app.post("/api/companies", async (req, res) => {
    try {
      const companyData = insertCompanySchema.parse(req.body);
      const company = await storage.createCompany(companyData);
      res.status(201).json(company);
    } catch (error) {
      res.status(400).json({ message: "Invalid company data" });
    }
  });

  // Settings routes
  app.get("/api/settings", async (req, res) => {
    try {
      const settings = await storage.getSettings();
      res.json(settings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch settings" });
    }
  });

  app.patch("/api/settings", async (req, res) => {
    try {
      const updates = insertSettingsSchema.partial().parse(req.body);
      const settings = await storage.updateSettings(updates);
      res.json(settings);
    } catch (error) {
      res.status(400).json({ message: "Invalid settings data" });
    }
  });

  // AI Resume Analysis route
  app.post("/api/analyze-resume", async (req, res) => {
    try {
      const { resumeText, provider = "gemini", model } = req.body;
      if (!resumeText) {
        return res.status(400).json({ message: "Resume text is required" });
      }

      const settings = await storage.getSettings();
      const apiKey = settings?.apiKey || process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY;
      
      // Import AI service
      const { aiService } = await import("./ai");
      
      try {
        const analysis = await aiService.analyzeResume(resumeText, provider, apiKey, model);
        res.json(analysis);
      } catch (aiError) {
        console.error("AI analysis error:", aiError);
        res.status(500).json({ 
          message: `Failed to analyze resume with ${provider}: ${aiError instanceof Error ? aiError.message : 'Unknown error'}` 
        });
      }
    } catch (error) {
      console.error("Resume analysis route error:", error);
      res.status(500).json({ message: "Failed to analyze resume" });
    }
  });

  // AI Models and Status routes
  app.get("/api/ai/status", async (req, res) => {
    try {
      const { aiService } = await import("./ai");
      
      const status = {
        openai: !!process.env.OPENAI_API_KEY,
        ollama: await aiService.checkOllamaAvailability(),
        gemini: true // Always available as fallback
      };
      
      res.json(status);
    } catch (error) {
      res.status(500).json({ message: "Failed to check AI status" });
    }
  });

  app.get("/api/ai/ollama/models", async (req, res) => {
    try {
      const { aiService } = await import("./ai");
      const models = await aiService.getOllamaModels();
      res.json({ models });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch Ollama models" });
    }
  });

  // Dashboard metrics endpoint
  app.get("/api/dashboard/metrics", async (req, res) => {
    try {
      const candidates = await storage.getCandidates();
      const jobs = await storage.getJobs();
      const interviews = await storage.getInterviews();

      // Calculate this week's interviews
      const now = new Date();
      const startOfWeek = new Date(now);
      startOfWeek.setDate(now.getDate() - now.getDay());
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);

      const thisWeekInterviews = interviews.filter(interview => {
        const interviewDate = new Date(interview.date);
        return interviewDate >= startOfWeek && interviewDate <= endOfWeek;
      });

      // Calculate this month's hires
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

      const thisMonthHires = candidates.filter(candidate => {
        return candidate.status === "Hired" && 
               candidate.createdAt && 
               new Date(candidate.createdAt) >= startOfMonth && 
               new Date(candidate.createdAt) <= endOfMonth;
      });

      const metrics = {
        totalCandidates: candidates.length,
        openPositions: jobs.filter(job => job.status === "Active").length,
        interviewsThisWeek: thisWeekInterviews.length,
        hiresThisMonth: thisMonthHires.length,
      };

      res.json(metrics);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch metrics" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
