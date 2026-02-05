import { Request, Response, NextFunction } from "express";
import Jwt  from "jsonwebtoken";
import { User, UserInterface } from "../models/UserModels"

declare global {
    namespace Express {
        interface Request{
            user?: UserInterface
        }
    }
}

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
    const bearer = req.headers.authorization

    if (!bearer) {
        const error = new Error("No autorizado")
        return res.status(401).json({ error: error.message })
    }

    // se deja una variable sin definir para guardar el espcaio que genera el token
    const [, token] = bearer.split(' ')

    if (!token) {
        const error = new Error("No autorizado")
        return res.status(401).json({ error: error.message })
    }

    try {
        const result = Jwt.verify(token, process.env.JWT_SECRET_TOKEN!)
        if (typeof result === 'object' && result.id) {
            // seleccionar los campos que quiero escoger
            const user = await User.findById(result.id).select('-password')
            if (!user) {
                const error = new Error("El usuario no existe")
                return res.status(404).json({ error: error.message })
            }
            req.user = user
            next()
        }
    } catch (error: any) {
        res.status(500).json({ error: 'Token no valido' })
    }

}