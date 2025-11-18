import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type PayrollDocument = Payroll & Document;

@Schema({ timestamps: true })
export class Deduction {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  amount: number;
}

@Schema({ timestamps: true })
export class Allowance {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  amount: number;
}

@Schema({ timestamps: true })
export class Payroll {
  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: 'Employee',
    required: true,
  })
  employeeId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  payPeriodStartDate: Date;

  @Prop({ required: true })
  payPeriodEndDate: Date;

  @Prop({ required: true })
  baseSalary: number;

  @Prop([Allowance])
  allowances: Allowance[];

  @Prop([Deduction])
  deductions: Deduction[];

  @Prop({ required: true })
  netSalary: number;

  @Prop({ default: 'Processed' })
  status: string;
}

export const PayrollSchema = SchemaFactory.createForClass(Payroll);
