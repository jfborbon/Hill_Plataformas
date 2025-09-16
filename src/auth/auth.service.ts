// src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { Db } from 'mongodb';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private db: Db) {}

  async register(username: string, password: string) {
    const usersCollection = this.db.collection('users');
    
    const userExists = await usersCollection.findOne({ username });
    if (userExists) throw new UnauthorizedException('Usuario ya existe');
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await usersCollection.insertOne({ username, password: hashedPassword });

    return { id: newUser.insertedId, username };
  }

  async login(username: string, password: string) {
    const usersCollection = this.db.collection('users');
    
    const user = await usersCollection.findOne({ username });
    if (!user) throw new UnauthorizedException('Usuario no encontrado');
    
    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new UnauthorizedException('Contraseña incorrecta');
    
    return { id: user._id, username: user.username };
  }

  async getUsers() {
    const usersCollection = this.db.collection('users');
    return usersCollection.find().toArray();
  }
}
