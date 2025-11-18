import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type DisputeDocument = Dispute & Document;

@Schema({ timestamps: true })
export class Dispute {
  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: 'Employee',
    required: true,
  })
  employeeId: MongooseSchema.Types.ObjectId;

  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: 'Payroll',
    required: true,
  })
  payrollId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  reason: string;

  @Prop({ default: 'Raised' })
  status: string; // e.g., Raised, In-Review, Resolved, Rejected

  @Prop()
  description: string;

  @Prop({ required: true })
  dateOfDispute: Date;
}

export const DisputeSchema = SchemaFactory.createForClass(Dispute);
