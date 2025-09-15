// src/auth/auth.service.ts
import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

interface User {
  id: string;
  username: string;
  password: string; // hashed
}

@Injectable()
export class AuthService {
  private users: User[] = [];

  // Helper para hashear la contraseña
  private async hashPassword(password: string): Promise<string> {
    // 10 rounds es razonable para desarrollo; en producción puedes ajustarlo
    return bcrypt.hash(password, 10);
  }

  // Registrar usuario
  async register(username: string, password: string) {
    if (!username || !password) {
      throw new BadRequestException('Username y password son obligatorios');
    }

    const exists = this.users.find(u => u.username === username);
    if (exists) {
      throw new BadRequestException('El usuario ya existe');
    }

    const hashed = await this.hashPassword(password);
    const id = (this.users.length + 1).toString();

    const user: User = { id, username, password: hashed };
    this.users.push(user);

    return { id: user.id, username: user.username };
  }

  // Login
  async login(username: string, password: string) {
    if (!username || !password) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const user = this.users.find(u => u.username === username);
    if (!user) {
      throw new UnauthorizedException('Usuario o contraseña incorrectos');
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      throw new UnauthorizedException('Usuario o contraseña incorrectos');
    }

    // En una versión real emitirías un JWT aquí
    return {
      message: 'Login exitoso',
      user: { id: user.id, username: user.username },
    };
  }

  // Logout (sencillo: mensaje)
  logout(username: string) {
    if (!username) {
      return { message: 'Logout: username no provisto' };
    }
    return { message: `Usuario ${username} cerró sesión correctamente` };
  }

  // Obtener usuarios (sin passwords)
  getUsers() {
    return this.users.map(u => ({ id: u.id, username: u.username }));
  }
}
