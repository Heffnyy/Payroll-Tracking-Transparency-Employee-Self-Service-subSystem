// src/payroll/schemas/payroll-record.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PayrollRecordDocument = PayrollRecord & Document;

@Schema({ timestamps: true })
export class PayrollRecord {
  @Prop({ required: true })
  employeeId: string;

  @Prop({ required: true })
  basicSalary: number;

  @Prop({ required: true })
  month: string; // e.g. "2025-11"

  @Prop({ default: 0 })
  bonuses: number;

  @Prop({ default: 0 })
  deductions: number;

  @Prop()
  netSalary: number;
}

export const PayrollRecordSchema = SchemaFactory.createForClass(PayrollRecord);
