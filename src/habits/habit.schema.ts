import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type HabitDocument = Habit & Document;

@Schema({ timestamps: true })
export class Habit {
  @Prop({ required: true })
  userId: string;

  @Prop({ required: true })
  name: string;

  @Prop({
    enum: ['hidratacion', 'ejercicio', 'sueño', 'alimentacion', 'otro'],
    required: true,
  })
  category: 'hidratacion' | 'ejercicio' | 'sueño' | 'alimentacion' | 'otro';

  @Prop({ enum: ['diario', 'semanal', 'mensual'], required: true })
  frequencyType: 'diario' | 'semanal' | 'mensual';

  @Prop({ default: 1 })
  frequencyValue: number;

  @Prop()
  goal?: number;

  @Prop()
  unit?: string;

  @Prop({ default: true })
  active: boolean;

  @Prop({ type: [{ time: String, repeat: String }], default: [] })
  reminders: { time: string; repeat: string }[];
}

export const HabitSchema = SchemaFactory.createForClass(Habit);
