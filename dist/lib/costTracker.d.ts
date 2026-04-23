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
    totalTokens: {
        input: number;
        output: number;
        cacheWrite: number;
        cacheRead: number;
    };
    totalCostUSD: number;
    byStep: Partial<Record<StepName, {
        calls: number;
        costUSD: number;
    }>>;
    recentEntries: CostEntry[];
}
export declare function recordCost(step: StepName, tokens: TokenUsage, durationMs: number, success: boolean, errorMessage?: string): CostEntry;
export declare function getSummary(): CostSummary;
export declare function resetEntries(): void;
