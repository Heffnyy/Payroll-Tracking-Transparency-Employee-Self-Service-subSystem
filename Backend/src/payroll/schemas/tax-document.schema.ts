import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type TaxDocumentDocument = TaxDocument & Document;

@Schema({ timestamps: true })
export class TaxDocument {
  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: 'Employee',
    required: true,
  })
  employeeId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  documentType: string;

  @Prop({ required: true })
  year: number;

  @Prop({ required: true })
  documentUrl: string;

  @Prop({ default: Date.now })
  uploadDate: Date;
}

export const TaxDocumentSchema = SchemaFactory.createForClass(TaxDocument);
