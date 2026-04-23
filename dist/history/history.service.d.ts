import { ClassificationResult } from "../types";
export declare class HistoryService {
    private items;
    add(result: ClassificationResult): void;
    getAll(): ClassificationResult[];
    remove(id: string): boolean;
    clear(): void;
}
