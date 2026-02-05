
import type { FieldPath } from "react-hook-form"

export type ElementsLoginProps = {
    id: number,
    name: FieldPath<LoginForm>
    label: string,
    tipo: string,
    description: string
}

export type LoginForm= {
    email: string,
    password: string
}
export type UpdateProfileResponse = {
    message: string
}

export const ElementsLogin: ElementsLoginProps[] = [
    {
        id: 1,
        name: "email",
        label: "Correo",
        tipo: "email",
        description: "Tu correo"
    },
    {
        id: 2,
        name: "password",
        label: "Contraseña",
        tipo: "password",
        description: "Tu contraseña"
    }
]