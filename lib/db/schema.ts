import { boolean, integer, jsonb, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import type { ResumeData } from "@/types/resume";

export const planEnum = pgEnum("plan", ["free", "pro"]);

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  name: text("name"),
  username: text("username").unique(),
  avatarUrl: text("avatar_url"),
  plan: planEnum("plan").default("free"),
  createdAt: timestamp("created_at").defaultNow()
});

export const resumes = pgTable("resumes", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  templateId: text("template_id").notNull(),
  themeId: text("theme_id").notNull(),
  data: jsonb("data").$type<ResumeData>().notNull(),
  isPublic: boolean("is_public").default(false),
  publicSlug: text("public_slug").unique(),
  passwordHash: text("password_hash"),
  views: integer("views").default(0),
  atsScore: integer("ats_score"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});

export const resumeVersions = pgTable("resume_versions", {
  id: uuid("id").primaryKey().defaultRandom(),
  resumeId: uuid("resume_id").notNull().references(() => resumes.id, { onDelete: "cascade" }),
  data: jsonb("data").$type<ResumeData>().notNull(),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow()
});

export const coverLetters = pgTable("cover_letters", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  resumeId: uuid("resume_id").references(() => resumes.id),
  title: text("title").notNull(),
  content: text("content").notNull(),
  jobDescription: text("job_description"),
  createdAt: timestamp("created_at").defaultNow()
});

export const resumeAnalytics = pgTable("resume_analytics", {
  id: uuid("id").primaryKey().defaultRandom(),
  resumeId: uuid("resume_id").notNull().references(() => resumes.id, { onDelete: "cascade" }),
  visitorId: text("visitor_id"),
  country: text("country"),
  referrer: text("referrer"),
  userAgent: text("user_agent"),
  viewedAt: timestamp("viewed_at").defaultNow()
});

export const jobMatches = pgTable("job_matches", {
  id: uuid("id").primaryKey().defaultRandom(),
  resumeId: uuid("resume_id").notNull().references(() => resumes.id, { onDelete: "cascade" }),
  jobTitle: text("job_title"),
  jobDescription: text("job_description").notNull(),
  matchScore: integer("match_score"),
  missingKeywords: jsonb("missing_keywords").$type<string[]>(),
  suggestions: jsonb("suggestions").$type<string[]>(),
  createdAt: timestamp("created_at").defaultNow()
});
