import { Injectable, Post, Req, Res, UnauthorizedException, UseGuards } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { Response } from 'express';
import { LocalAuthGuard } from './constants/local.guard';

@Injectable()
export class AuthService {
    constructor(
        private userService: UsersService,
        private jwtService: JwtService,
    ) { }

    // Validate user during login
    async validateUser(email: string, password: string) {
        const user = await this.userService.findBYEmail(email);

        if (!user) throw new UnauthorizedException('Invalid email or password');

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) throw new UnauthorizedException('Invalid email or password');

        return user;
    }


    // Login and return token
    // async login(user: any) {
    //     const payload = {
    //         email: user.email,
    //         role: user.role,
    //     };

    //     return {
    //         message: 'Login successful',
    //         access_token: await this.jwtService.signAsync(payload),
    //     };
    // }

    async login(user: any) {
        const payload = {
            email: user.email,
            role: user.role,
        };

        const token = await this.jwtService.signAsync(payload);

        return {
            message: 'Login successful',
            token, // return only if you also want it in body
        };
    }



    // Register user
    async register(createUserDto: any) {
        const user = await this.userService.create(createUserDto);

        return {
            message: 'User registered successfully',
            user,
        };
    }
}
