export interface Habit {
  id: string;
  userId: string;
  name: string;
  category: 'hidratacion' | 'ejercicio' | 'sueño' | 'alimentacion' | 'otro';
  frequencyType: 'diario' | 'semanal' | 'mensual' | 'dias_especificos';
  frequencyValue?: number;
  goal?: number;
  unit?: string;
  active: boolean;
  reminders?: { time: string; repeat: string }[];
  history?: { date: string; value?: number }[];
  createdAt: Date;
  updatedAt: Date;
}
