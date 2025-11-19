// backend/src/app.module.ts
import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { PayrollPhase3Module } from "./modules/payroll-phase3.module";

@Module({
  imports: [
    MongooseModule.forRoot("mongodb://localhost:27017/hr-payroll-phase3"),
    PayrollPhase3Module, // ← add this
  ],
})
export class AppModule {}
