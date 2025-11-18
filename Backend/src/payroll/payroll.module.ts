import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Payroll, PayrollSchema } from './schemas/payroll.schema';
import { PayrollService } from './payroll.service';
import { PayrollController } from './payroll.controller';
import { Claim, ClaimSchema } from './schemas/claim.schema';
import { Dispute, DisputeSchema } from './schemas/dispute.schema';
import { TaxDocument, TaxDocumentSchema } from './schemas/tax-document.schema';
import { Report, ReportSchema } from './schemas/report.schema';
import { ReportService } from './report.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Payroll.name, schema: PayrollSchema },
      { name: Claim.name, schema: ClaimSchema },
      { name: Dispute.name, schema: DisputeSchema },
      { name: TaxDocument.name, schema: TaxDocumentSchema },
      { name: Report.name, schema: ReportSchema },
    ]),
  ],
  providers: [PayrollService, ReportService],
  controllers: [PayrollController],
})
export class PayrollModule {}
