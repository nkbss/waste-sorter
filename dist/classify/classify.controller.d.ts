import { ClassifyService } from "./classify.service";
export declare class ClassifyController {
    private readonly classify;
    constructor(classify: ClassifyService);
    image(file: Express.Multer.File): Promise<import("../types").ClassificationResult>;
    text(itemName: string): Promise<import("../types").ClassificationResult>;
}
