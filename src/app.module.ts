// src/app.module.ts
import { Module } from '@nestjs/common';
import { HabitsModule } from './habits/habits.module';  // Importa tu módulo de hábitos
import { DatabaseConnection } from './connectDB';  // Importa el servicio de conexión

@Module({
  imports: [HabitsModule],  // Asegúrate de que HabitsModule esté incluido
  providers: [DatabaseConnection],  // Asegúrate de que DatabaseConnection esté declarado aquí
})
export class AppModule {}

