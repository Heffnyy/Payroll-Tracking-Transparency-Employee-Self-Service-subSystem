import { IsEnum, IsNotEmpty, IsOptional, IsString, IsObject } from 'class-validator';
import type { ChangeRequestType } from '../models/employee-change-request.schema';

export class CreateChangeRequestDto {
  @IsEnum(['DATA_CORRECTION', 'LEGAL_CHANGE'] as const)
  type!: ChangeRequestType;

  @IsObject()
  @IsNotEmpty()
  requestedChanges!: Record<string, any>;

  @IsOptional() @IsString()
  comment?: string;
}