export type ATSCategory = "formatting" | "keywords" | "content" | "completeness" | "readability" | "structure";

export type ATSIssue = {
  id: string;
  category: ATSCategory;
  severity: "low" | "medium" | "high";
  title: string;
  suggestion: string;
};

export type ATSScoreResult = {
  score: number;
  breakdown: Record<ATSCategory, number>;
  issues: ATSIssue[];
  suggestions: string[];
  matchedKeywords: string[];
  missingKeywords: string[];
};
