import {
  Body,
  Controller,
  Post,
  Req,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import type { Request } from 'express';
import { CreateClaimDto } from './dto/create-claim.dto';
import { CreateDisputeDto } from './dto/create-dispute.dto';
import { PayrollTrackingService } from './payroll-tracking.service';

@Controller('payroll-tracking')
export class PayrollTrackingController {
  constructor(
    private readonly payrollTrackingService: PayrollTrackingService,
  ) {}

  @Post('claims')
  @HttpCode(HttpStatus.CREATED)
  async submitClaim(@Body() dto: CreateClaimDto, @Req() req: Request) {
    const user = req.user as { sub: string };
    const employeeProfileId = user.sub;
    const result = await this.payrollTrackingService.submitClaim(
      dto,
      employeeProfileId,
    );
    return result;
  }

  @Post('disputes')
  @HttpCode(HttpStatus.CREATED)
  async submitDispute(@Body() dto: CreateDisputeDto, @Req() req: Request) {
    const user = req.user as { sub: string };
    const employeeProfileId = user.sub;
    const result = await this.payrollTrackingService.submitDispute(
      dto,
      employeeProfileId,
    );
    return result;
  }
}
