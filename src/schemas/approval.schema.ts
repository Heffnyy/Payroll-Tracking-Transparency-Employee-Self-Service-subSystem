import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Schema as MongooseSchema } from "mongoose";

export type ApprovalDocument = Approval & Document;

@Schema({ timestamps: true })
export class Approval {
  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: "Claim",
    required: true,
  })
  claimId!: MongooseSchema.Types.ObjectId;

  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: "User",
    required: true,
  })
  payrollManagerId!: MongooseSchema.Types.ObjectId;

  @Prop({ default: "Confirmed" })
  status!: string;

  @Prop()
  comments?: string;
}

export const ApprovalSchema = SchemaFactory.createForClass(Approval);
