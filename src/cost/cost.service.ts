import { Injectable } from "@nestjs/common";
import { getSummary, resetEntries } from "../lib/costTracker";

@Injectable()
export class CostService {
  getSummary() {
    return getSummary();
  }

  reset() {
    resetEntries();
  }
}
