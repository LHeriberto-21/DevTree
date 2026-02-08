import { isAxiosError } from 'axios'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { Fragment } from 'react/jsx-runtime'
import { toast } from 'sonner'
import Button from '../components/GUI/Button'
import ErrorMessage from '../components/GUI/ErrorMessage'
import Input from '../components/GUI/Input'
import Label from '../components/GUI/Label'
import { ElementsLogin, type LoginForm } from './types/ElementsLogin'
import { api } from '../Config/Axios'

export default function LoginView() {

    const navigate = useNavigate()
    const initialValues: LoginForm = {
        email: '',
        password: ''
    }
    const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: initialValues })

    const handleLogin = async (formData: LoginForm)=> {
        try{
            const {data} = await api.post('/auth/login', formData)
            localStorage.setItem('AUTH_TOKEN', data)
            navigate('/admin')
        } catch (error){
            if(isAxiosError(error)) {
                toast.error(error.response?.data.error, {
                    richColors: true
                })
            }
        }
    }
    return (
        <>
            <h1 className='text-4xl text-white font-bold text-center'>Iniciar sesión</h1>

            <form
                onSubmit={handleSubmit(handleLogin)}
                className="bg-white px-5 py-20 rounded-lg space-y-10 mt-10"
                noValidate
            >
                <div className="grid grid-cols-1 space-y-3">
                    {ElementsLogin.map((elements) => (
                        <Fragment key={elements.id}>
                            <Label htmlFor={elements.tipo}>{elements.label}</Label>
                            <Input
                                id={elements.tipo}
                                type={elements.tipo}
                                placeholder={elements.description}
                                {...register(elements.name, {
                                    required: `${elements.label} es obligatorio`,
                                    ...(elements.name === "email" && {
                                        pattern: {
                                            value: /\S+@\S+\.\S+/,
                                            message: "E-mail no válido",
                                        }
                                    }),
                                    ...(elements.name === 'password' && {
                                        required: "El password es obligatorio"
                                    })
                                })}
                            />
                            {errors[elements.name] && <ErrorMessage>{errors[elements.name]?.message as string}</ErrorMessage>}
                        </Fragment>
                    ))}
                </div>
                    <Button>Iniciar sesion</Button>
            </form>
            <nav className='mt-10'>
                <Link className='text-center text-white text-lg block'
                    to="/auth/register">
                    ¿No tienes una cuenta? Registrate aquí
                </Link>
            </nav>
        </>
    )
}
