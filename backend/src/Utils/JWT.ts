import dotenv from 'dotenv'
import Jwt, { JwtPayload } from 'jsonwebtoken'
dotenv.config()

export const generateJWT = ( payload: JwtPayload) => {
    const token = Jwt.sign(payload, process.env.JWT_SECRET_TOKEN!, {
        expiresIn: '10d'
    })
    return token
}