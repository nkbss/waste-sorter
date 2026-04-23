import { Injectable } from "@nestjs/common";
import { ClassificationResult } from "../types";

const MAX_HISTORY = 50;

@Injectable()
export class HistoryService {
  private items: ClassificationResult[] = [];

  add(result: ClassificationResult): void {
    this.items.unshift(result);
    if (this.items.length > MAX_HISTORY) this.items.pop();
  }

  getAll(): ClassificationResult[] {
    return this.items;
  }

  remove(id: string): boolean {
    const before = this.items.length;
    this.items = this.items.filter((i) => i.id !== id);
    return this.items.length < before;
  }

  clear(): void {
    this.items = [];
  }
}
