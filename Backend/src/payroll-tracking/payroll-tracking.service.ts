import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { claims } from './models/claims.schema';
import { disputes } from './models/disputes.schema';
import { CreateClaimDto } from './dto/create-claim.dto';
import { CreateDisputeDto } from './dto/create-dispute.dto';
import { ClaimStatus, DisputeStatus } from './enums/payroll-tracking-enum';

@Injectable()
export class PayrollTrackingService {
  constructor(
    @InjectModel(claims.name) private claimModel: Model<claims>,
    @InjectModel(disputes.name) private disputeModel: Model<disputes>,
  ) {}

  async submitClaim(dto: CreateClaimDto, employeeProfileId: string) {
    const count = await this.claimModel.countDocuments();
    const claimId = `CLAIM-${(count + 1).toString().padStart(4, '0')}`;
    const created = await this.claimModel.create({
      claimId,
      description: dto.description,
      claimType: dto.claimType,
      employeeId: employeeProfileId,
      amount: dto.amount,
      status: ClaimStatus.UNDER_REVIEW,
    });
    // Use toObject to get timestamps
    const createdObj = created.toObject();
    return {
      id: claimId,
      status: createdObj.status,
      submittedAt: createdObj.createdAt,
    };
  }

  async submitDispute(dto: CreateDisputeDto, employeeProfileId: string) {
    const count = await this.disputeModel.countDocuments();
    const disputeId = `DISPUTE-${(count + 1).toString().padStart(4, '0')}`;
    const created = await this.disputeModel.create({
      disputeId,
      description: dto.description,
      disputeType: dto.disputeType,
      employeeId: employeeProfileId,
      payslipId: dto.payslipId,
      status: DisputeStatus.UNDER_REVIEW,
    });
    const createdObj = created.toObject();
    return {
      id: disputeId,
      status: createdObj.status,
      submittedAt: createdObj.createdAt,
    };
  }
}
