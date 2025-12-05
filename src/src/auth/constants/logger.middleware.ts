import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction) {
        const start = Date.now();
        const { method, originalUrl, query, body } = req;
        const ip = req.ip || req.headers['x-forwarded-for'] || req.connection.remoteAddress;

        // Create a safe copy of the body to remove sensitive info
        const safeBody = { ...body };
        if (safeBody.password) safeBody.password = '****';
        if (safeBody.confirmPassword) safeBody.confirmPassword = '****';

        res.on('finish', () => {
            const elapsed = Date.now() - start;

            console.log(
                `[${new Date().toISOString()}] ${method} ${originalUrl} - ${res.statusCode} - ${elapsed}ms - IP: ${ip}`
            );

            if (Object.keys(query).length > 0) {
                console.log(`Query: ${JSON.stringify(query)}`);
            }

            if (Object.keys(safeBody).length > 0) {
                console.log(`Body: ${JSON.stringify(safeBody)}`);
            }

            if (req.user) {
                console.log(`User: ${req.user.email || req.user.id}`);
            }
        });

        next();
    }
}
