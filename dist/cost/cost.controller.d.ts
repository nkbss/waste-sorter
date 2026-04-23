import { CostService } from "./cost.service";
export declare class CostController {
    private readonly cost;
    constructor(cost: CostService);
    getSummary(): import("../lib/costTracker").CostSummary;
    reset(): {
        success: boolean;
    };
}
