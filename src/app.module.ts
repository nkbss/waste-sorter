import { Module } from "@nestjs/common";
import { ClassifyModule } from "./classify/classify.module";
import { HistoryModule } from "./history/history.module";
import { CostModule } from "./cost/cost.module";

@Module({
  imports: [ClassifyModule, HistoryModule, CostModule],
})
export class AppModule {}
