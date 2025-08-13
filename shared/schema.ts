import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const candidates = pgTable("candidates", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  job: text("job").notNull(),
  status: text("status").notNull(),
  photo: text("photo"),
  resume: text("resume"),
  linkedin: text("linkedin"),
  github: text("github"),
  skills: text("skills").array(),
  experience: text("experience"),
  summary: text("summary"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const jobs = pgTable("jobs", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  department: text("department").notNull(),
  status: text("status").notNull(),
  description: text("description"),
  requirements: text("requirements").array(),
  applicantCount: integer("applicant_count").default(0),
  postedAt: timestamp("posted_at").defaultNow(),
});

export const interviews = pgTable("interviews", {
  id: serial("id").primaryKey(),
  candidateId: integer("candidate_id").references(() => candidates.id),
  candidateName: text("candidate_name").notNull(),
  jobId: integer("job_id").references(() => jobs.id),
  jobTitle: text("job_title").notNull(),
  date: text("date").notNull(),
  time: text("time").notNull(),
  type: text("type").notNull(),
  notes: text("notes"),
  status: text("status").default("scheduled"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const companies = pgTable("companies", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  candidateCount: integer("candidate_count").default(0),
});

export const settings = pgTable("settings", {
  id: serial("id").primaryKey(),
  aiProvider: text("ai_provider").default("gemini"),
  apiKey: text("api_key"),
  openaiApiKey: text("openai_api_key"),
  ollamaUrl: text("ollama_url").default("http://localhost:11434"),
  theme: text("theme").default("light"),
  notifications: boolean("notifications").default(true),
  autoSchedule: boolean("auto_schedule").default(false),
  language: text("language").default("en"),
});

export const insertCandidateSchema = createInsertSchema(candidates).omit({
  id: true,
  createdAt: true,
}).extend({
  phone: z.string().optional(),
  photo: z.string().optional(), 
  resume: z.string().optional(),
  linkedin: z.string().optional(),
  github: z.string().optional(),
  skills: z.array(z.string()).optional(),
  experience: z.string().optional(),
  summary: z.string().optional(),
});

export const insertJobSchema = createInsertSchema(jobs).omit({
  id: true,
  postedAt: true,
}).extend({
  description: z.string().optional(),
  requirements: z.array(z.string()).optional(),
  applicantCount: z.number().optional(),
});

export const insertInterviewSchema = createInsertSchema(interviews).omit({
  id: true,
  createdAt: true,
  status: true,
}).extend({
  candidateId: z.number().nullable().optional(),
  jobId: z.number().nullable().optional(),
  notes: z.string().optional(),
});

export const insertCompanySchema = createInsertSchema(companies).omit({
  id: true,
}).extend({
  description: z.string().optional(),
  candidateCount: z.number().optional(),
});

export const insertSettingsSchema = createInsertSchema(settings).omit({
  id: true,
}).extend({
  apiKey: z.string().optional(),
  openaiApiKey: z.string().optional(),
  ollamaUrl: z.string().optional(),
  notifications: z.boolean().optional(),
  autoSchedule: z.boolean().optional(),
});

export type InsertCandidate = z.infer<typeof insertCandidateSchema>;
export type Candidate = typeof candidates.$inferSelect;

export type InsertJob = z.infer<typeof insertJobSchema>;
export type Job = typeof jobs.$inferSelect;

export type InsertInterview = z.infer<typeof insertInterviewSchema>;
export type Interview = typeof interviews.$inferSelect;

export type InsertCompany = z.infer<typeof insertCompanySchema>;
export type Company = typeof companies.$inferSelect;

export type InsertSettings = z.infer<typeof insertSettingsSchema>;
export type Settings = typeof settings.$inferSelect;

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});
