export type WasteCategory =
  | "Recyclable"
  | "Organic"
  | "Hazardous"
  | "General Waste"
  | "E-Waste"
  | "Unknown";

export interface ClassificationResult {
  id: string;
  item_name: string;
  category: WasteCategory;
  confidence: "High" | "Medium" | "Low";
  score: number; // 0–100
  reason: string;
  disposal_tips: string[];
  image_base64?: string;
  search_query?: string;
  created_at: string;
}
