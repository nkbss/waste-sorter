import { Injectable, BadRequestException, BadGatewayException } from "@nestjs/common";
import * as sharp from "sharp";
import { classifyImageBuffer } from "../lib/imageClassifier";
import { classifyByText } from "../lib/textClassifier";
import { HistoryService } from "../history/history.service";
import { ClassificationResult } from "../types";

@Injectable()
export class ClassifyService {
  constructor(private readonly history: HistoryService) {}

  async fromImage(file: Express.Multer.File): Promise<ClassificationResult> {
    const jpeg = await sharp(file.buffer)
      .resize({ width: 1024, withoutEnlargement: true })
      .jpeg({ quality: 80 })
      .toBuffer();

    try {
      const classified = await classifyImageBuffer(jpeg);
      const result: ClassificationResult = {
        ...classified,
        id: crypto.randomUUID(),
        created_at: new Date().toISOString(),
        image_base64: `data:image/jpeg;base64,${jpeg.toString("base64")}`,
      };
      this.history.add(result);
      return result;
    } catch (err) {
      console.error("[ClassifyService] fromImage error:", err);
      throw new BadGatewayException("Classification failed. Please try again.");
    }
  }

  async fromText(itemName: string): Promise<ClassificationResult> {
    if (!itemName?.trim()) throw new BadRequestException("item_name is required");

    const classified = classifyByText(itemName.trim());
    const result: ClassificationResult = {
      ...classified,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      search_query: itemName.trim(),
    };
    this.history.add(result);
    return result;
  }
}
