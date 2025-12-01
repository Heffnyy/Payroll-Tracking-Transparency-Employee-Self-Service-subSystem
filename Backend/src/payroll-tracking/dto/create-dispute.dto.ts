import { IsString, IsNotEmpty } from 'class-validator';
import { IsEnum } from 'class-validator';

export enum DisputeType {
  PAYSLIP = 'payslip',
  OTHER = 'other',
}

export class CreateDisputeDto {
  @IsString()
  @IsNotEmpty()
  description: string;

  @IsEnum(DisputeType)
  disputeType: DisputeType;

  @IsString()
  @IsNotEmpty()
  payslipId: string;
}
