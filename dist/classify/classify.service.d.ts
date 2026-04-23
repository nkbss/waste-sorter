import { HistoryService } from "../history/history.service";
import { ClassificationResult } from "../types";
export declare class ClassifyService {
    private readonly history;
    constructor(history: HistoryService);
    fromImage(file: Express.Multer.File): Promise<ClassificationResult>;
    fromText(itemName: string): Promise<ClassificationResult>;
}
