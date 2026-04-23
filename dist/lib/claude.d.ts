export interface ClassificationResponse {
    item_name: string;
    category: "Recyclable" | "Organic" | "Hazardous" | "General Waste" | "E-Waste" | "Unknown";
    confidence: "High" | "Medium" | "Low";
    score: number;
    reason: string;
    disposal_tips: string[];
}
export declare function classifyByImage(base64Jpeg: string): Promise<ClassificationResponse>;
export declare function classifyByText(itemName: string): Promise<ClassificationResponse>;
