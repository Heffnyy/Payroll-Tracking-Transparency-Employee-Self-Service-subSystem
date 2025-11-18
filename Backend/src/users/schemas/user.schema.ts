import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ required: true, unique: true })
  username: string;

  @Prop({ required: true })
  passwordHash: string;

  @Prop({
    required: true,
    enum: [
      'employee',
      'payroll_specialist',
      'finance_staff',
      'payroll_manager',
      'admin',
    ],
  })
  role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
