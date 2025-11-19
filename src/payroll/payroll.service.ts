import { Injectable } from '@nestjs/common';
import { PayrollRecord } from './schemas/payroll-record.schema';

@Injectable()
export class PayrollService {
  private records: any[] = [];

  findAll(): PayrollRecord[] {
    return this.records;
  }

  findOne(id: string): PayrollRecord {
    return this.records.find((r) => r._id === id);
  }

  create(payload: Partial<PayrollRecord>): PayrollRecord {
    const record: any = {
      _id: (this.records.length + 1).toString(),
      employeeId: payload.employeeId ?? 'EMP001',
      basicSalary: payload.basicSalary ?? 10000,
      month: payload.month ?? '2025-11',
      bonuses: payload.bonuses ?? 0,
      deductions: payload.deductions ?? 0,
    };
    record.netSalary =
      record.basicSalary + record.bonuses - record.deductions;

    this.records.push(record);
    return record;
  }

  update(id: string, payload: Partial<PayrollRecord>): PayrollRecord | null {
    const index = this.records.findIndex((r) => r._id === id);
    if (index === -1) return null;

    const updated = { ...this.records[index], ...payload };
    updated.netSalary =
      updated.basicSalary + updated.bonuses - updated.deductions;

    this.records[index] = updated;
    return updated;
  }

  remove(id: string): boolean {
    const before = this.records.length;
    this.records = this.records.filter((r) => r._id !== id);
    return this.records.length < before;
  }
}
