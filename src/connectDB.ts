// src/connectDB.ts
import { Injectable } from '@nestjs/common';
import { MongoClient, Db } from 'mongodb';

@Injectable()
export class DatabaseConnection {
  private db: Db;

  async connect(): Promise<Db> {
    if (this.db) return this.db;

    const client = await MongoClient.connect('mongodb+srv://<usuario>:<contraseña>@cluster.mongodb.net', {
      // No es necesario usar useNewUrlParser y useUnifiedTopology en versiones recientes
    });
   this.db = client.db('test');  // Usamos 'test' como el nombre de la base de datos

    return this.db;
  }
}

