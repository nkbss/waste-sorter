import { Controller, Get, Delete } from "@nestjs/common";
import { CostService } from "./cost.service";

@Controller("cost")
export class CostController {
  constructor(private readonly cost: CostService) {}

  @Get()
  getSummary() {
    return this.cost.getSummary();
  }

  @Delete("reset")
  reset() {
    this.cost.reset();
    return { success: true };
  }
}
