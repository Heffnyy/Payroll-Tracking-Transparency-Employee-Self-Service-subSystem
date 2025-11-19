import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type ClaimDocument = Claim & Document;

@Schema({ timestamps: true })
export class Claim {
  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: 'Employee',
    required: true,
  })
  employeeId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  claimType: string;

  @Prop({ required: true })
  amount: number;

  @Prop({ default: 'Submitted' })
  status: string; // e.g., Submitted, Approved, Rejected

  @Prop()
  description: string;

  @Prop({ required: true })
  dateOfClaim: Date;

  @Prop([String])
  supportingDocuments: string[];
}

export const ClaimSchema = SchemaFactory.createForClass(Claim);
