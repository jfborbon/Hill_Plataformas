// src/habits/habits.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { Db, ObjectId } from 'mongodb';
import { DatabaseConnection } from '../connectDB';  // Asegúrate de que estás importando correctamente DatabaseConnection

@Injectable()
export class HabitsService {
  constructor(private dbConnection: DatabaseConnection) {}

  // Crear hábito
  async createHabit(userId: string, habitData: any) {
    const db: Db = await this.dbConnection.connect();  // Conectamos con la base de datos
    const habitsCollection = db.collection('habits');
    const result = await habitsCollection.insertOne({ ...habitData, userId });
    return { ...habitData, _id: result.insertedId };  // Devolvemos el documento insertado
  }

  // Obtener todos los hábitos de un usuario
  async getAllHabits(userId: string) {
    const db: Db = await this.dbConnection.connect();  // Conectamos con la base de datos
    const habitsCollection = db.collection('habits');
    return habitsCollection.find({ userId }).toArray();
  }

  // Obtener hábito por ID
  async getHabitById(id: string) {
    const db: Db = await this.dbConnection.connect();  // Conectamos con la base de datos
    const habitsCollection = db.collection('habits');
    const habit = await habitsCollection.findOne({ _id: new ObjectId(id) });
    if (!habit) throw new NotFoundException('Hábito no encontrado');
    return habit;
  }

  // Actualizar hábito
  async updateHabit(id: string, updates: any) {
    const db: Db = await this.dbConnection.connect();  // Conectamos con la base de datos
    const habitsCollection = db.collection('habits');
    const result = await habitsCollection.updateOne(
      { _id: new ObjectId(id) }, 
      { $set: updates }
    );
    if (result.matchedCount === 0) {
      throw new NotFoundException('Hábito no encontrado');
    }
    return this.getHabitById(id);  // Retorna el hábito actualizado
  }

  // Eliminar hábito
  async deleteHabit(id: string) {
    const db: Db = await this.dbConnection.connect();  // Conectamos con la base de datos
    const habitsCollection = db.collection('habits');
    const result = await habitsCollection.deleteOne({ _id: new ObjectId(id) });
    if (result.deletedCount === 0) {
      throw new NotFoundException('Hábito no encontrado');
    }
    return { message: 'Hábito eliminado exitosamente' };
  }

  // Registrar progreso del hábito (track habit)
  async trackHabit(id: string, data: any) {
    const db: Db = await this.dbConnection.connect();  // Conectamos con la base de datos
    const habitsCollection = db.collection('habits');
    const result = await habitsCollection.updateOne(
      { _id: new ObjectId(id) },
      { $push: { history: data } }  // Añadir el historial del hábito
    );
    if (result.matchedCount === 0) {
      throw new NotFoundException('Hábito no encontrado');
    }
    return this.getHabitById(id);  // Retorna el hábito actualizado con el historial
  }

  // Obtener historial del hábito
  async getHabitHistory(id: string) {
    const habit = await this.getHabitById(id);  // Usamos el método existente para obtener el hábito
    return habit.history;  // Retorna solo el historial del hábito
  }

  // Agregar recordatorio
  async addReminder(id: string, reminder: any) {
    const db: Db = await this.dbConnection.connect();  // Conectamos con la base de datos
    const habitsCollection = db.collection('habits');
    const result = await habitsCollection.updateOne(
      { _id: new ObjectId(id) },
      { $push: { reminders: reminder } }  // Añadir un recordatorio al hábito
    );
    if (result.matchedCount === 0) {
      throw new NotFoundException('Hábito no encontrado');
    }
    return this.getHabitById(id);  // Retorna el hábito con el recordatorio agregado
  }

  // Obtener recordatorios del hábito
  async getReminders(id: string) {
    const habit = await this.getHabitById(id);  // Usamos el método existente para obtener el hábito
    return habit.reminders;  // Retorna solo los recordatorios del hábito
  }

  // Eliminar un recordatorio
  async deleteReminder(id: string, reminderIndex: number) {
    const db: Db = await this.dbConnection.connect();  // Conectamos con la base de datos
    const habit = await this.getHabitById(id);
    if (reminderIndex < 0 || reminderIndex >= habit.reminders.length) {
      throw new NotFoundException('Recordatorio no encontrado');
    }
    habit.reminders.splice(reminderIndex, 1);
    const habitsCollection = db.collection('habits');
    const result = await habitsCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { reminders: habit.reminders } }
    );
    if (result.matchedCount === 0) {
      throw new NotFoundException('Hábito no encontrado');
    }
    return this.getHabitById(id);  // Retorna el hábito con el recordatorio eliminado
  }
}

