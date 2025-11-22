import { IsEnum, IsOptional, IsString } from 'class-validator';
import type { ChangeRequestStatus } from '../models/employee-change-request.schema';

export class UpdateChangeRequestStatusDto {
  @IsEnum(['Approved', 'Rejected'] as const)
  status!: ChangeRequestStatus;

  @IsOptional() @IsString()
  comment?: string;
}