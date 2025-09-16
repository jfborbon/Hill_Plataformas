// src/habits/habits.module.ts
import { Module } from '@nestjs/common';
import { HabitsService } from './habits.service';  // Asegúrate de que el servicio esté importado
import { HabitsController } from './habits.controller';  // Asegúrate de que el controlador esté importado
import { DatabaseConnection } from '../connectDB';  // Importa DatabaseConnection para usarlo en el servicio

@Module({
  imports: [],  // No necesitas importar nada si solo necesitas DatabaseConnection
  controllers: [HabitsController],  // Declara el controlador de hábitos
  providers: [HabitsService, DatabaseConnection],  // Declara el servicio y la conexión a la base de datos
})
export class HabitsModule {}

