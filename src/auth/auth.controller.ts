// auth.controller.ts
import { Body, Controller, Post, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { Request } from 'express';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('login')
    async login(@Body() loginDto: LoginDto, @Req() req: Request) {
        const ip = req.ip;
        const userAgent = req.headers['user-agent'];
        return this.authService.login(loginDto, ip, userAgent);
    }
}
