import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { PayrollService } from './payroll.service';
import { PayrollRecord } from './schemas/payroll-record.schema';

@Controller('payroll')
export class PayrollController {
  constructor(private readonly payrollService: PayrollService) {}

  @Get()
  getAll(): PayrollRecord[] {
    return this.payrollService.findAll();
  }

  @Get(':id')
  getOne(@Param('id') id: string): PayrollRecord {
    return this.payrollService.findOne(id);
  }

  @Post()
  create(@Body() body: Partial<PayrollRecord>): PayrollRecord {
    return this.payrollService.create(body);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() body: Partial<PayrollRecord>,
  ): PayrollRecord | null {
    return this.payrollService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string): { success: boolean } {
    const success = this.payrollService.remove(id);
    return { success };
  }
}
