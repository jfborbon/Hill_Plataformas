// src/habits/habits.controller.ts
import { Controller, Post, Get, Put, Delete, Body, Param } from '@nestjs/common';
import { HabitsService } from './habits.service';

@Controller('habits')
export class HabitsController {
  constructor(private readonly habitsService: HabitsService) {}

  // Crear hábito
  @Post()
  createHabit(@Body() body: { userId: string; habitData: any }) {
    return this.habitsService.createHabit(body.userId, body.habitData);
  }

  // Obtener todos los hábitos de un usuario
  @Get(':userId')
  getAllHabits(@Param('userId') userId: string) {
    return this.habitsService.getAllHabits(userId);
  }

  // Obtener hábito por ID
  @Get(':id')
  getHabitById(@Param('id') id: string) {
    return this.habitsService.getHabitById(id);
  }

  // Actualizar hábito
  @Put(':id')
  updateHabit(@Param('id') id: string, @Body() updates: any) {
    return this.habitsService.updateHabit(id, updates);
  }

  // Eliminar hábito
  @Delete(':id')
  deleteHabit(@Param('id') id: string) {
    return this.habitsService.deleteHabit(id);
  }

  // Registrar progreso del hábito (track habit)
  @Post(':id/track')
  trackHabit(@Param('id') id: string, @Body() body: any) {
    return this.habitsService.trackHabit(id, body);
  }

  // Obtener historial del hábito
  @Get(':id/history')
  getHabitHistory(@Param('id') id: string) {
    return this.habitsService.getHabitHistory(id);
  }

  // Agregar recordatorio
  @Post(':id/reminders')
  addReminder(@Param('id') id: string, @Body() body: any) {
    return this.habitsService.addReminder(id, body);
  }

  // Obtener recordatorios del hábito
  @Get(':id/reminders')
  getReminders(@Param('id') id: string) {
    return this.habitsService.getReminders(id);
  }

  // Eliminar un recordatorio
  @Delete(':id/reminders/:index')
  deleteReminder(@Param('id') id: string, @Param('index') index: number) {
    return this.habitsService.deleteReminder(id, index);
  }
}

