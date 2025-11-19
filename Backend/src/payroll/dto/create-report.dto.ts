import { IsEnum, IsOptional, IsString, IsDateString } from 'class-validator';
import { ReportType } from '../schemas/report.schema';

export class CreateReportDto {
  @IsEnum(ReportType)
  reportType: ReportType;

  @IsOptional()
  @IsString()
  department?: string;

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;
}
