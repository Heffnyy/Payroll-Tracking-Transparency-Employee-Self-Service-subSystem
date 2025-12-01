import { IsString, IsNotEmpty, IsNumber, IsEnum } from 'class-validator';
import { ClaimStatus } from '../enums/payroll-tracking-enum';

export enum ClaimType {
  MEDICAL = 'medical',
  TRAVEL = 'travel',
  OTHER = 'other',
}

export class CreateClaimDto {
  @IsString()
  @IsNotEmpty()
  description: string;

  @IsEnum(ClaimType)
  claimType: ClaimType;

  @IsNumber()
  amount: number;
}
