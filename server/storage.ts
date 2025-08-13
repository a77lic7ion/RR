import { 
  users, 
  candidates,
  jobs,
  interviews,
  companies,
  settings,
  type User, 
  type InsertUser,
  type Candidate,
  type InsertCandidate,
  type Job,
  type InsertJob,
  type Interview,
  type InsertInterview,
  type Company,
  type InsertCompany,
  type Settings,
  type InsertSettings
} from "@shared/schema";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Candidates
  getCandidates(): Promise<Candidate[]>;
  getCandidate(id: number): Promise<Candidate | undefined>;
  createCandidate(candidate: InsertCandidate): Promise<Candidate>;
  updateCandidate(id: number, candidate: Partial<InsertCandidate>): Promise<Candidate | undefined>;
  deleteCandidate(id: number): Promise<boolean>;

  // Jobs
  getJobs(): Promise<Job[]>;
  getJob(id: number): Promise<Job | undefined>;
  createJob(job: InsertJob): Promise<Job>;
  updateJob(id: number, job: Partial<InsertJob>): Promise<Job | undefined>;
  deleteJob(id: number): Promise<boolean>;

  // Interviews
  getInterviews(): Promise<Interview[]>;
  getInterview(id: number): Promise<Interview | undefined>;
  createInterview(interview: InsertInterview): Promise<Interview>;
  updateInterview(id: number, interview: Partial<InsertInterview>): Promise<Interview | undefined>;
  deleteInterview(id: number): Promise<boolean>;

  // Companies
  getCompanies(): Promise<Company[]>;
  getCompany(id: number): Promise<Company | undefined>;
  createCompany(company: InsertCompany): Promise<Company>;
  updateCompany(id: number, company: Partial<InsertCompany>): Promise<Company | undefined>;

  // Settings
  getSettings(): Promise<Settings | undefined>;
  updateSettings(settings: Partial<InsertSettings>): Promise<Settings>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private candidates: Map<number, Candidate>;
  private jobs: Map<number, Job>;
  private interviews: Map<number, Interview>;
  private companies: Map<number, Company>;
  private settings: Settings | undefined;
  private currentUserId: number;
  private currentCandidateId: number;
  private currentJobId: number;
  private currentInterviewId: number;
  private currentCompanyId: number;

  constructor() {
    this.users = new Map();
    this.candidates = new Map();
    this.jobs = new Map();
    this.interviews = new Map();
    this.companies = new Map();
    this.currentUserId = 1;
    this.currentCandidateId = 1;
    this.currentJobId = 1;
    this.currentInterviewId = 1;
    this.currentCompanyId = 1;

    // Initialize with default settings
    this.settings = {
      id: 1,
      aiProvider: "gemini",
      apiKey: null,
      theme: "light",
      notifications: true,
      autoSchedule: false,
      language: "en",
    };

    // Initialize with sample companies
    this.initializeSampleData();
  }

  private initializeSampleData() {
    const sampleCompanies = [
      { name: "Google", description: "Technology company", candidateCount: 15 },
      { name: "Microsoft", description: "Software company", candidateCount: 12 },
      { name: "Apple", description: "Technology company", candidateCount: 8 },
      { name: "Amazon", description: "E-commerce and cloud computing", candidateCount: 20 },
    ];

    sampleCompanies.forEach(company => {
      const id = this.currentCompanyId++;
      this.companies.set(id, { ...company, id });
    });

    // Add sample candidates with different statuses
    const sampleCandidates = [
      {
        name: "Sarah Johnson",
        email: "sarah.johnson@email.com",
        phone: "+1 (555) 123-4567",
        job: "Senior Frontend Developer",
        status: "New",
        skills: ["React", "TypeScript", "CSS", "Node.js"],
        experience: "5+ years in frontend development",
        summary: "Passionate about creating exceptional user experiences"
      },
      {
        name: "Michael Chen",
        email: "michael.chen@email.com",
        phone: "+1 (555) 234-5678",
        job: "Full Stack Engineer",
        status: "Screening",
        skills: ["Python", "Django", "React", "PostgreSQL"],
        experience: "3+ years full-stack development",
        summary: "Full-stack developer with strong backend expertise"
      },
      {
        name: "Emily Rodriguez",
        email: "emily.rodriguez@email.com",
        phone: "+1 (555) 345-6789",
        job: "Product Manager",
        status: "Interviewing",
        skills: ["Product Strategy", "Agile", "Analytics", "Leadership"],
        experience: "7+ years in product management",
        summary: "Strategic product leader with track record of successful launches"
      },
      {
        name: "David Kim",
        email: "david.kim@email.com",
        phone: "+1 (555) 456-7890",
        job: "DevOps Engineer",
        status: "Hired",
        skills: ["AWS", "Docker", "Kubernetes", "Terraform"],
        experience: "4+ years in DevOps and infrastructure",
        summary: "Cloud infrastructure specialist with automation expertise"
      },
      {
        name: "Lisa Thompson",
        email: "lisa.thompson@email.com",
        phone: "+1 (555) 567-8901",
        job: "UX Designer",
        status: "Rejected",
        skills: ["Figma", "User Research", "Prototyping", "Design Systems"],
        experience: "6+ years in UX/UI design",
        summary: "User-centered designer focused on accessible experiences"
      }
    ];

    sampleCandidates.forEach(candidate => {
      const id = this.currentCandidateId++;
      this.candidates.set(id, { 
        ...candidate,
        phone: candidate.phone || null,
        photo: null,
        resume: null,
        linkedin: null,
        github: null,
        skills: candidate.skills || null,
        experience: candidate.experience || null,
        summary: candidate.summary || null,
        id, 
        createdAt: new Date()
      });
    });
  }

  // Users
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Candidates
  async getCandidates(): Promise<Candidate[]> {
    return Array.from(this.candidates.values());
  }

  async getCandidate(id: number): Promise<Candidate | undefined> {
    return this.candidates.get(id);
  }

  async createCandidate(insertCandidate: InsertCandidate): Promise<Candidate> {
    const id = this.currentCandidateId++;
    const candidate: Candidate = { 
      ...insertCandidate,
      phone: insertCandidate.phone || null,
      photo: insertCandidate.photo || null,
      resume: insertCandidate.resume || null,
      linkedin: insertCandidate.linkedin || null,
      github: insertCandidate.github || null,
      skills: insertCandidate.skills || null,
      experience: insertCandidate.experience || null,
      summary: insertCandidate.summary || null,
      id, 
      createdAt: new Date()
    };
    this.candidates.set(id, candidate);
    return candidate;
  }

  async updateCandidate(id: number, updates: Partial<InsertCandidate>): Promise<Candidate | undefined> {
    const candidate = this.candidates.get(id);
    if (!candidate) return undefined;
    
    const updatedCandidate = { ...candidate, ...updates };
    this.candidates.set(id, updatedCandidate);
    return updatedCandidate;
  }

  async deleteCandidate(id: number): Promise<boolean> {
    return this.candidates.delete(id);
  }

  // Jobs
  async getJobs(): Promise<Job[]> {
    return Array.from(this.jobs.values());
  }

  async getJob(id: number): Promise<Job | undefined> {
    return this.jobs.get(id);
  }

  async createJob(insertJob: InsertJob): Promise<Job> {
    const id = this.currentJobId++;
    const job: Job = { 
      ...insertJob,
      description: insertJob.description || null,
      requirements: insertJob.requirements || null,
      applicantCount: insertJob.applicantCount || null,
      id, 
      postedAt: new Date()
    };
    this.jobs.set(id, job);
    return job;
  }

  async updateJob(id: number, updates: Partial<InsertJob>): Promise<Job | undefined> {
    const job = this.jobs.get(id);
    if (!job) return undefined;
    
    const updatedJob = { ...job, ...updates };
    this.jobs.set(id, updatedJob);
    return updatedJob;
  }

  async deleteJob(id: number): Promise<boolean> {
    return this.jobs.delete(id);
  }

  // Interviews
  async getInterviews(): Promise<Interview[]> {
    return Array.from(this.interviews.values());
  }

  async getInterview(id: number): Promise<Interview | undefined> {
    return this.interviews.get(id);
  }

  async createInterview(insertInterview: InsertInterview): Promise<Interview> {
    const id = this.currentInterviewId++;
    const interview: Interview = { 
      ...insertInterview,
      candidateId: insertInterview.candidateId || null,
      jobId: insertInterview.jobId || null,
      notes: insertInterview.notes || null,
      id, 
      status: "scheduled",
      createdAt: new Date()
    };
    this.interviews.set(id, interview);
    return interview;
  }

  async updateInterview(id: number, updates: Partial<InsertInterview>): Promise<Interview | undefined> {
    const interview = this.interviews.get(id);
    if (!interview) return undefined;
    
    const updatedInterview = { ...interview, ...updates };
    this.interviews.set(id, updatedInterview);
    return updatedInterview;
  }

  async deleteInterview(id: number): Promise<boolean> {
    return this.interviews.delete(id);
  }

  // Companies
  async getCompanies(): Promise<Company[]> {
    return Array.from(this.companies.values());
  }

  async getCompany(id: number): Promise<Company | undefined> {
    return this.companies.get(id);
  }

  async createCompany(insertCompany: InsertCompany): Promise<Company> {
    const id = this.currentCompanyId++;
    const company: Company = { 
      ...insertCompany,
      description: insertCompany.description || null,
      candidateCount: insertCompany.candidateCount || null,
      id 
    };
    this.companies.set(id, company);
    return company;
  }

  async updateCompany(id: number, updates: Partial<InsertCompany>): Promise<Company | undefined> {
    const company = this.companies.get(id);
    if (!company) return undefined;
    
    const updatedCompany = { ...company, ...updates };
    this.companies.set(id, updatedCompany);
    return updatedCompany;
  }

  // Settings
  async getSettings(): Promise<Settings | undefined> {
    return this.settings;
  }

  async updateSettings(updates: Partial<InsertSettings>): Promise<Settings> {
    if (!this.settings) {
      this.settings = {
        id: 1,
        aiProvider: "gemini",
        apiKey: null,
        theme: "light",
        notifications: true,
        autoSchedule: false,
        language: "en",
        ...updates
      };
    } else {
      this.settings = { ...this.settings, ...updates };
    }
    return this.settings;
  }
}

export const storage = new MemStorage();
