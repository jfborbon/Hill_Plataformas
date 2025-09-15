import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { Habit } from './habit.interface';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class HabitsService {
  private habits: Habit[] = [];

  // Crear hábito
  createHabit(userId: string, data: Partial<Habit>): Habit {
    if (!data.name || !data.category || !data.frequencyType) {
      throw new BadRequestException('Faltan campos obligatorios (name, category, frequencyType)');
    }

    const newHabit: Habit = {
      id: uuidv4(),
      userId,
      name: data.name!,
      category: data.category as any,
      frequencyType: data.frequencyType as any,
      frequencyValue: data.frequencyValue ?? 1,
      goal: data.goal ?? undefined,
      unit: data.unit ?? undefined,
      active: data.active ?? true,
      reminders: data.reminders ?? [],
      history: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.habits.push(newHabit);
    return newHabit;
  }

  // Listar habitos de un usuario
  getAllHabits(userId: string): Habit[] {
    return this.habits.filter(h => h.userId === userId);
  }

  // Obtener por id
  getHabitById(id: string): Habit {
    const habit = this.habits.find(h => h.id === id);
    if (!habit) throw new NotFoundException(`Hábito con id ${id} no encontrado`);
    return habit;
  }

  // Actualizar
  updateHabit(id: string, updates: Partial<Habit>): Habit {
    const habit = this.getHabitById(id);
    Object.assign(habit, updates, { updatedAt: new Date() });
    return habit;
  }

  // Eliminar
  deleteHabit(id: string): { deleted: boolean } {
    const idx = this.habits.findIndex(h => h.id === id);
    if (idx === -1) throw new NotFoundException(`Hábito con id ${id} no encontrado`);
    this.habits.splice(idx, 1);
    return { deleted: true };
  }

  // Registrar cumplimiento
  trackHabit(id: string, trackData: { date: string; value?: number }) {
    const habit = this.getHabitById(id);
    habit.history = habit.history ?? [];
    habit.history.push({ date: trackData.date, value: trackData.value });
    habit.updatedAt = new Date();
    return habit;
  }

  // Obtener historial
  getHabitHistory(id: string) {
    const habit = this.getHabitById(id);
    return habit.history ?? [];
  }

  // Recordatorios
  addReminder(id: string, reminder: { time: string; repeat: string }) {
    const habit = this.getHabitById(id);
    habit.reminders = habit.reminders ?? [];
    habit.reminders.push(reminder);
    habit.updatedAt = new Date();
    return habit;
  }

  getReminders(id: string) {
    const habit = this.getHabitById(id);
    return habit.reminders ?? [];
  }

  deleteReminder(habitId: string, index: number) {
    const habit = this.getHabitById(habitId);
    if (!habit.reminders || index < 0 || index >= habit.reminders.length) {
      throw new NotFoundException(`Recordatorio en índice ${index} no encontrado`);
    }
    habit.reminders.splice(index, 1);
    habit.updatedAt = new Date();
    return habit;
  }
}
