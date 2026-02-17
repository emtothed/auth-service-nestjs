import {
    ForbiddenException,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtPayload } from './jwt/jwt-payload.interface';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Device } from './device.entity';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(Device)
        private deviceRepository: Repository<Device>,
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService,
    ) {}

    async login(loginDto: LoginDto, ip: string, userAgent: string) {
        const { email, password } = loginDto;

        const user = await this.usersService.findByEmailWithPassword(email);

        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            throw new UnauthorizedException('Invalid credentials');
        }

        await this.verifyAndAddDevice(email, ip, userAgent);

        const payload: JwtPayload = {
            sub: user.id,
            email: user.email,
            role: user.role,
        };

        const accessToken = await this.jwtService.signAsync(payload);

        return {
            accessToken,
        };
    }

    async verifyAndAddDevice(
        email: string,
        ip: string,
        userAgent: string,
    ): Promise<void> {
        const user = await this.usersService.findByEmailWithDevices(email);

        let device = user.devices.find((d) => d.ip === ip);

        if (!device) {
            if (user.devices.length >= 5) {
                throw new ForbiddenException('Device limit reached (5)');
            }

            device = this.deviceRepository.create({
                ip,
                userAgent,
                user,
            });
        }

        device.lastLogin = new Date();

        await this.deviceRepository.save(device);
    }
}
