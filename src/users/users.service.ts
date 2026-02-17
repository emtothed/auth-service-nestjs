import {
    BadRequestException,
    ConflictException,
    Injectable,
    InternalServerErrorException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcrypt';

import { SignupDto } from './dto/signup.dto';
import { Role } from './roles/role.enum';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ) {}

    async create(signupDto: SignupDto): Promise<Omit<User, 'password'>> {
        const { username, email, password } = signupDto;

        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = this.usersRepository.create({
            username,
            email,
            password: hashedPassword,
        });

        try {
            await this.usersRepository.save(user);
        } catch (error: any) {
            if (error.code === '23505') {
                throw new ConflictException('Username already exists');
            } else {
                throw new InternalServerErrorException('Could not create user');
            }
        }

        const { password: _, ...result } = user;
        return result;
    }

    async changePassword(userId: string, newPassword: string) {
        const hashed = await bcrypt.hash(newPassword, 10);
        if (!userId) throw new BadRequestException('User id missing');
        await this.usersRepository.update(userId, { password: hashed });
    }

    async promoteToAdmin(userId: string) {
        await this.usersRepository.update(userId, { role: Role.ADMIN });
    }

    async findByEmailWithPassword(email: string) {
        return this.usersRepository.findOne({
            where: { email },
            select: ['id', 'email', 'password', 'role'],
        });
    }

    async findByEmailWithDevices(email: string): Promise<User | null> {
        return this.usersRepository.findOne({
            where: { email },
            relations: ['devices'],
        });
    }
}
