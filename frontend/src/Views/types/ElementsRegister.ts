import type { FieldPath } from "react-hook-form"

export type PropsElements = {
    id: number
    name: FieldPath<RegisterForm>
    label: string
    tipo: string
    description: string
}

export type ProfileForm = Pick<User, 'handle' | 'description'>

export type RegisterForm = {
    name: string
    email: string
    handle: string
    password: string
    password_confirmation: string
}

export type User = {
    __id: string,
    handle: string,
    name: string,
    email: string,
    description: string,
    image: string
}


export const ElementsRegister: PropsElements[] = [
    {
        id: 1,
        name: "name",
        label: "Nombre",
        tipo: "text",
        description: "Tu Nombre"
    },
    {
        id: 2,
        name: "email",
        label: "Correo",
        tipo: "email",
        description: "Tu correo"
    },
    {
        id: 3,
        name: "handle",
        label: "Usuario",
        tipo: "text",
        description: "Tu nombre de usuario"
    },
    {
        id: 4,
        name: "password",
        label: "Contraseña",
        tipo: "password",
        description: "Tu contraseña"
    },
    {
        id: 5,
        name: "password_confirmation",
        label: "Repetir contraseña",
        tipo: "password",
        description: "Repite tu contraseña"
    },
]
