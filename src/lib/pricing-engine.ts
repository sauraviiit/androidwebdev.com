import { z } from "zod";

export const HOURLY_RATE_RANGE = {
  min: 25,
  max: 49,
  currency: "USD",
} as const;

export const PLATFORM_OPTIONS = [
  {
    id: "web-app",
    label: "Web App",
    description: "Next.js App Router, RSC & edge APIs",
    baseHours: 140,
    multiplier: 1,
  },
  {
    id: "mobile-app",
    label: "iOS / Android Mobile",
    description: "Kotlin Jetpack Compose / cross-platform",
    baseHours: 200,
    multiplier: 1.15,
  },
  {
    id: "saas",
    label: "SaaS Platform",
    description: "Multi-tenant billing, portal & analytics",
    baseHours: 240,
    multiplier: 1.2,
  },
  {
    id: "ai-agent",
    label: "AI Agent / RAG System",
    description: "LLM orchestration, vector search & guardrails",
    baseHours: 220,
    multiplier: 1.25,
  },
] as const;

export const STAGE_OPTIONS = [
  {
    id: "mvp",
    label: "MVP (Launch)",
    description: "Core user journeys to validate & launch fast",
    multiplier: 1,
    teamStructure: "2 Full-Stack/Mobile Engineers + 1 UI/UX Designer",
  },
  {
    id: "growth",
    label: "Growth (Scale)",
    description: "Production hardening, analytics & integrations",
    multiplier: 1.45,
    teamStructure: "3 Engineers + 1 Designer + 1 QA Automation",
  },
  {
    id: "enterprise",
    label: "Enterprise Modernization",
    description: "Multi-region scale, SSO, audits & legacy migration",
    multiplier: 2.1,
    teamStructure: "5 Engineers + Tech Lead + Security Architect + QA",
  },
] as const;

export const MODULE_OPTIONS = [
  { id: "auth", label: "Auth & Role Access", hours: 32 },
  { id: "payments", label: "Payments & Subscriptions", hours: 48 },
  { id: "admin", label: "Admin Dashboard", hours: 64 },
  { id: "ai-copilot", label: "AI Copilot / RAG", hours: 96 },
  { id: "erp-crm", label: "Third-Party ERP / CRM APIs", hours: 72 },
  { id: "compliance", label: "Compliance (HIPAA / GDPR / SOC 2)", hours: 88 },
] as const;

export const ENGAGEMENT_OPTIONS = [
  {
    id: "fixed-scope",
    label: "Fixed-Scope Project",
    description: "Milestone-based delivery with locked specification",
    rateAdjustment: 1,
    sprintCapacityHours: 140,
  },
  {
    id: "dedicated-team",
    label: "Dedicated Monthly Team",
    description: "Embedded agile squad with flexible roadmap sprints",
    rateAdjustment: 0.92,
    sprintCapacityHours: 160,
  },
] as const;

export const BUDGET_TIERS = [
  "<$25K",
  "$25K-$50K",
  "$50K-$100K",
  "$100K+",
] as const;

export type PlatformId = (typeof PLATFORM_OPTIONS)[number]["id"];
export type StageId = (typeof STAGE_OPTIONS)[number]["id"];
export type ModuleId = (typeof MODULE_OPTIONS)[number]["id"];
export type EngagementId = (typeof ENGAGEMENT_OPTIONS)[number]["id"];
export type BudgetTier = (typeof BUDGET_TIERS)[number];

export const CalculatorStateSchema = z.object({
  platform: z.enum(["web-app", "mobile-app", "saas", "ai-agent"]),
  stage: z.enum(["mvp", "growth", "enterprise"]),
  modules: z.array(
    z.enum(["auth", "payments", "admin", "ai-copilot", "erp-crm", "compliance"])
  ),
  engagement: z.enum(["fixed-scope", "dedicated-team"]),
});

export type CalculatorConfigInput = z.infer<typeof CalculatorStateSchema>;

export const LeadGateSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters."),
  email: z.string().trim().email("Please enter a valid work email."),
  budgetTier: z.enum(["<$25K", "$25K-$50K", "$50K-$100K", "$100K+"]),
  includeNda: z.boolean(),
});

export const AttributionSchema = z.object({
  utm_source: z.string().optional().default(""),
  utm_medium: z.string().optional().default(""),
  utm_campaign: z.string().optional().default(""),
  gclid: z.string().optional().default(""),
  landingPage: z.string().optional().default("/"),
  currentPage: z.string().optional().default("/"),
  referrer: z.string().optional().default(""),
});

export type AttributionData = z.infer<typeof AttributionSchema>;

export const LeadPayloadSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().email("Valid work email is required."),
  budgetTier: z.enum(["<$25K", "$25K-$50K", "$50K-$100K", "$100K+"]),
  projectType: z.string().trim().optional().default("Custom Software"),
  details: z.string().trim().optional().default(""),
  includeNda: z.boolean().optional().default(false),
  turnstileToken: z.string().optional(),
  attribution: AttributionSchema.optional(),
  calculator: CalculatorStateSchema.optional(),
});

export type LeadPayload = z.infer<typeof LeadPayloadSchema>;

export interface ModuleEstimateItem {
  id: string;
  label: string;
  hours: number;
  minCost: number;
  maxCost: number;
}

export interface EstimateResult {
  totalHours: number;
  minCost: number;
  maxCost: number;
  sprintCount: number;
  teamStructure: string;
  suggestedBudgetTier: BudgetTier;
  breakdown: ModuleEstimateItem[];
}

export function calculateEstimate(input: CalculatorConfigInput): EstimateResult {
  const platform =
    PLATFORM_OPTIONS.find((p) => p.id === input.platform) ?? PLATFORM_OPTIONS[0];
  const stage =
    STAGE_OPTIONS.find((s) => s.id === input.stage) ?? STAGE_OPTIONS[0];
  const engagement =
    ENGAGEMENT_OPTIONS.find((e) => e.id === input.engagement) ??
    ENGAGEMENT_OPTIONS[0];

  const minRate = HOURLY_RATE_RANGE.min * engagement.rateAdjustment;
  const maxRate = HOURLY_RATE_RANGE.max * engagement.rateAdjustment;

  const baseHours = Math.round(platform.baseHours * stage.multiplier);
  const breakdown: ModuleEstimateItem[] = [
    {
      id: platform.id,
      label: `${platform.label} Core (${stage.label})`,
      hours: baseHours,
      minCost: Math.round((baseHours * minRate) / 100) * 100,
      maxCost: Math.round((baseHours * maxRate) / 100) * 100,
    },
  ];

  let moduleHoursSum = 0;
  for (const modId of input.modules) {
    const mod = MODULE_OPTIONS.find((m) => m.id === modId);
    if (!mod) continue;
    const adjustedHours = Math.round(mod.hours * platform.multiplier * (stage.id === "enterprise" ? 1.35 : 1));
    moduleHoursSum += adjustedHours;
    breakdown.push({
      id: mod.id,
      label: mod.label,
      hours: adjustedHours,
      minCost: Math.round((adjustedHours * minRate) / 100) * 100,
      maxCost: Math.round((adjustedHours * maxRate) / 100) * 100,
    });
  }

  const totalHours = baseHours + moduleHoursSum;
  const minCost = Math.round((totalHours * minRate) / 500) * 500;
  const maxCost = Math.round((totalHours * maxRate) / 500) * 500;
  const sprintCount = Math.max(2, Math.ceil(totalHours / engagement.sprintCapacityHours));

  const midpoint = (minCost + maxCost) / 2;
  const suggestedBudgetTier: BudgetTier =
    midpoint < 25000
      ? "<$25K"
      : midpoint < 50000
      ? "$25K-$50K"
      : midpoint < 100000
      ? "$50K-$100K"
      : "$100K+";

  return {
    totalHours,
    minCost,
    maxCost,
    sprintCount,
    teamStructure: stage.teamStructure,
    suggestedBudgetTier,
    breakdown,
  };
}
