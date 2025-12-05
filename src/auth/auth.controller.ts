import { Controller, Post, Body, HttpException, Req, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import type { Response } from 'express';
import { LocalAuthGuard } from './constants/local.guard';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    // Register
    @Post('register')
    async register(@Body() body) {
        if (!body) throw new HttpException('NO user detected', 400);
        return this.authService.register(body);
    }

    // Login
    @UseGuards(LocalAuthGuard)
    @Post('login')
    async login(@Req() req, @Res({ passthrough: true }) res: Response) {
        const data = await this.authService.login(req.user);

        res.cookie('access_token', data.token, {
            httpOnly: true,
            secure: false,        //true for https
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000
        });
        console.log("REQ USER =", req.user);


        return {
            message: 'Login successful',
        };
    }

    @UseGuards(LocalAuthGuard)
    @Post('logout')
    async logout(@Res({ passthrough: true }) res: Response) {
        res.clearCookie('access_token', {
            sameSite: 'lax',
            secure: false,
            httpOnly: true
        })
        return {
            message: "Logout successful"
        }
    }
}
