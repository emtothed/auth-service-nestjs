import { Controller, Post, Body, UseGuards, Param } from '@nestjs/common';
import { UsersService } from './users.service';
import { SignupDto } from './dto/signup.dto';
import { JwtAuthGuard } from '../auth/jwt/jwt-auth.guard';
import { RolesGuard } from './roles/roles.guard';
import { Roles } from './roles/roles.decorator';
import { Role } from './roles/role.enum';
import { GetUser } from './get-user.decorator';
import { User } from './user.entity';
import { ChangePasswordDto } from './dto/changePassword.dto';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Post('signup')
    async signup(@Body() signupDto: SignupDto) {
        const user = await this.usersService.create(signupDto);

        return user;
    }

    @UseGuards(JwtAuthGuard)
    @Post('change-password')
    async changePassword(
        @GetUser() user: User,
        @Body() body: ChangePasswordDto,
    ) {
        console.log({ user });

        await this.usersService.changePassword(user.id, body.newPassword);
        return { message: 'Password updated successfully' };
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    @Post('promote/:id')
    async promoteUser(@Param('id') id: string) {
        await this.usersService.promoteToAdmin(id);
        return { message: 'User promoted to admin' };
    }
}
