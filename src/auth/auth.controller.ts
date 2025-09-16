// src/auth/auth.controller.ts
import { Controller, Post, Body, HttpCode, Get } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @HttpCode(201)
  async register(@Body() body: { username: string; password: string }) {
    return this.authService.register(body.username, body.password);
  }

  @Post('login')
  @HttpCode(200)
  async login(@Body() body: { username: string; password: string }) {
    return this.authService.login(body.username, body.password);
  }

// src/auth/auth.controller.ts
@Post('logout')
async logout(@Body() body: { username: string }) {
  // Si no tienes lógica de logout, simplemente elimina este método o implementa la lógica
  return { message: 'Logout exitoso' };
}


  // GET /auth/users -> lista simple de usuarios (solo para pruebas/admin)
  @Get('users')
  getUsers() {
    return this.authService.getUsers();
  }
}
