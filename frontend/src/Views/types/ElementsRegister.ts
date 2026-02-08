import type { FieldPath } from "react-hook-form"

export type PropsElements = {
    id: number
    name: FieldPath<RegisterForm>
    label: string
    tipo: string
    description: string
}

// de igual manera, pero un poco mas enredeso. Andamos aprendiendo con la practica :D
export type RegisterForm = {
    name: string
    email: string
    handle: string
    password: string
    password_confirmation: string
}

// Type de trabajo en conexiones de back y front
export type User = {
    __id: string,
    handle: string,
    name: string,
    email: string,
    description: string,
    image: string,
    links: string
}

export type UserHandle = Pick<User, 'description' | 'handle' | 'image' |'links' | 'name'>

export type ProfileForm = Pick<User, 'handle' | 'description'>

// Elementos de mapeo por componentes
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

// Manejo de links
export type SocialNetworks = {
    id: number,
    name: string,
    url: string, 
    enabled: boolean
}

// Omitimos los atributos que no vamos a usar para algunos casos
export type DevTreeLink = Pick<SocialNetworks, 'name' | 'url' | 'enabled'>
