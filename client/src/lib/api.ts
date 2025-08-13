import { apiRequest } from "./queryClient";
import type { 
  Candidate, 
  InsertCandidate, 
  Job, 
  InsertJob, 
  Interview, 
  InsertInterview,
  Company,
  InsertCompany,
  Settings,
  InsertSettings
} from "@shared/schema";

export const api = {
  // Candidates
  candidates: {
    getAll: () => fetch("/api/candidates").then(res => res.json()) as Promise<Candidate[]>,
    getById: (id: number) => fetch(`/api/candidates/${id}`).then(res => res.json()) as Promise<Candidate>,
    create: (data: InsertCandidate) => apiRequest("POST", "/api/candidates", data).then(res => res.json()) as Promise<Candidate>,
    update: (id: number, data: Partial<InsertCandidate>) => apiRequest("PATCH", `/api/candidates/${id}`, data).then(res => res.json()) as Promise<Candidate>,
    delete: (id: number) => apiRequest("DELETE", `/api/candidates/${id}`),
  },

  // Jobs
  jobs: {
    getAll: () => fetch("/api/jobs").then(res => res.json()) as Promise<Job[]>,
    create: (data: InsertJob) => apiRequest("POST", "/api/jobs", data).then(res => res.json()) as Promise<Job>,
    update: (id: number, data: Partial<InsertJob>) => apiRequest("PATCH", `/api/jobs/${id}`, data).then(res => res.json()) as Promise<Job>,
  },

  // Interviews
  interviews: {
    getAll: () => fetch("/api/interviews").then(res => res.json()) as Promise<Interview[]>,
    create: (data: InsertInterview) => apiRequest("POST", "/api/interviews", data).then(res => res.json()) as Promise<Interview>,
    update: (id: number, data: Partial<InsertInterview>) => apiRequest("PATCH", `/api/interviews/${id}`, data).then(res => res.json()) as Promise<Interview>,
  },

  // Companies
  companies: {
    getAll: () => fetch("/api/companies").then(res => res.json()) as Promise<Company[]>,
    create: (data: InsertCompany) => apiRequest("POST", "/api/companies", data).then(res => res.json()) as Promise<Company>,
  },

  // Settings
  settings: {
    get: () => fetch("/api/settings").then(res => res.json()) as Promise<Settings>,
    update: (data: Partial<InsertSettings>) => apiRequest("PATCH", "/api/settings", data).then(res => res.json()) as Promise<Settings>,
  },

  // Dashboard
  dashboard: {
    getMetrics: () => fetch("/api/dashboard/metrics").then(res => res.json()) as Promise<{
      totalCandidates: number;
      openPositions: number;
      interviewsThisWeek: number;
      hiresThisMonth: number;
    }>,
  },

  // AI
  ai: {
    analyzeResume: (resumeText: string, provider?: string, model?: string) => 
      apiRequest("POST", "/api/analyze-resume", { resumeText, provider, model }).then(res => res.json()) as Promise<{
        skills: string[];
        experience: string;
        summary: string;
      }>,
    getStatus: () => fetch("/api/ai/status").then(res => res.json()) as Promise<{
      openai: boolean;
      ollama: boolean;
      gemini: boolean;
    }>,
    getOllamaModels: () => fetch("/api/ai/ollama/models").then(res => res.json()) as Promise<{
      models: string[];
    }>,
  },
};
