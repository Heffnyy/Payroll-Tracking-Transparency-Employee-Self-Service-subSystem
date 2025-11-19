// backend/src/modules/payroll-phase3.module.ts
import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Approval, ApprovalSchema } from "../schemas/approval.schema";
import { Claim, ClaimSchema } from "../schemas/claim.schema";
import { ApprovalController } from "../controllers/approval.controller";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Approval.name, schema: ApprovalSchema },
      { name: Claim.name, schema: ClaimSchema },
    ]),
  ],
  controllers: [ApprovalController],
  providers: [],
})
export class PayrollPhase3Module {}
