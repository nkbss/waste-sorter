import { HistoryService } from "./history.service";
export declare class HistoryController {
    private readonly history;
    constructor(history: HistoryService);
    getAll(): import("../types").ClassificationResult[];
    remove(id: string): {
        success: boolean;
    };
    clear(): {
        success: boolean;
    };
}
