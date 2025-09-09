import { Injectable } from "@nestjs/common";
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Request } from 'express';
import { EnvConfig } from "src/config/env-config";

function cookieExtractor(req: Request) {
    if (req && req.cookies) {
        return req.cookies['access_token']
    }
    return null
}

@Injectable()
export class jwtStrategy extends PassportStrategy(Strategy) {
    constructor() {

        super({
            jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
            ignoreExpiration: false,
            secretOrKey: EnvConfig.jwtSecret!,
        })
    }


    async validate(payload: any) {
        // payload devuelto por JwtService.sign()
        return { sub: payload.sub, email: payload.email, rol: payload.rol };
    }
}