import { Controller, Get, Delete, Param, NotFoundException } from "@nestjs/common";
import { HistoryService } from "./history.service";

@Controller("history")
export class HistoryController {
  constructor(private readonly history: HistoryService) {}

  @Get()
  getAll() {
    return this.history.getAll();
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    const removed = this.history.remove(id);
    if (!removed) throw new NotFoundException(`History entry ${id} not found`);
    return { success: true };
  }

  @Delete()
  clear() {
    this.history.clear();
    return { success: true };
  }
}
