import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Schema as MongooseSchema } from "mongoose";

export type ClaimDocument = Claim & Document;

@Schema({ timestamps: true })
export class Claim {
  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: "User",
    required: true,
  })
  employeeId!: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  type!: string; // e.g., 'Dispute' or 'Reimbursement'

  @Prop({ required: true })
  description!: string;

  @Prop()
  amount?: number; // only for reimbursements

  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: "Payslip",
  })
  payslipId?: MongooseSchema.Types.ObjectId;

  @Prop({ default: "pending" })
  status!: string; // pending, approved, rejected

  @Prop([String])
  documents?: string[]; // URLs to uploaded files
}

export const ClaimSchema = SchemaFactory.createForClass(Claim);
