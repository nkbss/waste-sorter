const PRICING = {
  input: 3.0,
  output: 15.0,
  cacheWrite: 3.75,
  cacheRead: 0.30,
};

export type StepName = "image_classification" | "text_classification" | "retry";

export interface TokenUsage {
  inputTokens: number;
  outputTokens: number;
  cacheWriteTokens?: number;
  cacheReadTokens?: number;
}

export interface CostEntry {
  id: string;
  step: StepName;
  timestamp: string;
  tokens: TokenUsage;
  costUSD: number;
  durationMs: number;
  success: boolean;
  errorMessage?: string;
}

export interface CostSummary {
  totalCalls: number;
  successCalls: number;
  failedCalls: number;
  totalTokens: { input: number; output: number; cacheWrite: number; cacheRead: number };
  totalCostUSD: number;
  byStep: Partial<Record<StepName, { calls: number; costUSD: number }>>;
  recentEntries: CostEntry[];
}

const entries: CostEntry[] = [];

function calcCost(tokens: TokenUsage): number {
  return (
    (tokens.inputTokens / 1_000_000) * PRICING.input +
    (tokens.outputTokens / 1_000_000) * PRICING.output +
    ((tokens.cacheWriteTokens ?? 0) / 1_000_000) * PRICING.cacheWrite +
    ((tokens.cacheReadTokens ?? 0) / 1_000_000) * PRICING.cacheRead
  );
}

export function recordCost(
  step: StepName,
  tokens: TokenUsage,
  durationMs: number,
  success: boolean,
  errorMessage?: string,
): CostEntry {
  const entry: CostEntry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    step,
    timestamp: new Date().toISOString(),
    tokens,
    costUSD: calcCost(tokens),
    durationMs,
    success,
    errorMessage,
  };
  entries.push(entry);
  if (process.env.NODE_ENV !== "production") {
    console.log(
      `[CostTracker] ${entry.step} | in=${entry.tokens.inputTokens} out=${entry.tokens.outputTokens} | $${entry.costUSD.toFixed(6)} | ${entry.durationMs}ms | ${entry.success ? "✓" : `✗ ${entry.errorMessage}`}`,
    );
  }
  return entry;
}

export function getSummary(): CostSummary {
  const summary: CostSummary = {
    totalCalls: entries.length,
    successCalls: entries.filter((e) => e.success).length,
    failedCalls: entries.filter((e) => !e.success).length,
    totalTokens: { input: 0, output: 0, cacheWrite: 0, cacheRead: 0 },
    totalCostUSD: 0,
    byStep: {},
    recentEntries: entries.slice(-10).reverse(),
  };

  for (const e of entries) {
    summary.totalTokens.input += e.tokens.inputTokens;
    summary.totalTokens.output += e.tokens.outputTokens;
    summary.totalTokens.cacheWrite += e.tokens.cacheWriteTokens ?? 0;
    summary.totalTokens.cacheRead += e.tokens.cacheReadTokens ?? 0;
    summary.totalCostUSD += e.costUSD;

    if (!summary.byStep[e.step]) summary.byStep[e.step] = { calls: 0, costUSD: 0 };
    summary.byStep[e.step]!.calls += 1;
    summary.byStep[e.step]!.costUSD += e.costUSD;
  }

  return summary;
}

export function resetEntries(): void {
  entries.length = 0;
}
