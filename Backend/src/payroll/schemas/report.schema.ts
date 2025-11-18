import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export enum ReportType {
  BY_DEPARTMENT = 'by_department',
  MONTH_END_SUMMARY = 'month_end_summary',
  YEAR_END_SUMMARY = 'year_end_summary',
  TAX_REPORT = 'tax_report',
  INSURANCE_CONTRIBUTIONS = 'insurance_contributions',
  BENEFITS = 'benefits',
}

@Schema({ timestamps: true })
export class Report extends Document {
  @Prop({ required: true, enum: ReportType })
  reportType: ReportType;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  generatedBy: MongooseSchema.Types.ObjectId;

  @Prop({ default: Date.now })
  generationDate: Date;

  @Prop({ type: MongooseSchema.Types.Mixed, required: true })
  data: any;

  @Prop()
  department?: string;

  @Prop()
  startDate?: Date;

  @Prop()
  endDate?: Date;
}

export const ReportSchema = SchemaFactory.createForClass(Report);
