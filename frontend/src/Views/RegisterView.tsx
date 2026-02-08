import { isAxiosError } from 'axios'
import { Fragment } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import Button from '../components/GUI/Button'
import ErrorMessage from '../components/GUI/ErrorMessage'
import Input from '../components/GUI/Input'
import Label from '../components/GUI/Label'
import { api } from '../Config/Axios'
import { ElementsRegister, type RegisterForm } from './types/ElementsRegister'

export default function RegisterView() {
    const location = useLocation()
    const navigate = useNavigate()


    const initialValues: RegisterForm = {
        name:'',
        email: '',
        handle: location?.state?.handle || '',
        password: '',
        password_confirmation: ''
    }
    const { register, watch,reset,  handleSubmit, formState: { errors } } = useForm<RegisterForm>({defaultValues: initialValues})

    const password = watch('password')

    const handleRegister = async (formData: RegisterForm) => {
        try{
            const {data} = await api.post('/auth/register', formData)
            toast.success(data.message, {
                richColors: true
            })
            reset()
            navigate('/auth/login')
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
            <h1 className=' text-4xl text-white font-bold text-center'>Crear cuenta</h1>
            <form
                onSubmit={handleSubmit(handleRegister)}
                className=' bg-white px-5 py-20 rounded-lg space-y-10 mt-10'
            >
                <div className="grid grid-cols-1 space-y-3">
                    {ElementsRegister.map((elements) => (
                        <Fragment key={elements.id}>
                            <Label
                                htmlFor={elements.name}
                            >{elements.label}</Label>
                            <Input
                                id={elements.name}
                                type={elements.tipo}
                                placeholder={elements.description}
                                {...register(elements.name, {
                                    required: `${elements.label} es obligatorio`,
                                    ...(elements.name === "email" && { // toma una copia de los tipos de elementos, y si el elemento es "correo", manda a llamar al 
                                        // patron y le asigna las expresiones regulares con el mensaje
                                        pattern: {
                                            value: /\S+@\S+\.\S+/,
                                            message: "El formato del correo es inválido"
                                        }
                                    }),
                                    ...(elements.name === "password" && {
                                        minLength: {
                                            value: 8,
                                            message: "El password debe de tener minimo 8 carácteres"
                                        }
                                    }),
                                    ...(elements.name === "password_confirmation" && {
                                        validate: (val) => val === password || 'Las contraseñas no coinciden'
                                    })
                                },
                                )}
                            />
                            {/* Los errores vienen como un arreglo. Si queremos mappear todos los errores, debemos llamar a los nombres de los elementos
                                como principio de el renderizado de los mensajes y dentro del componente, de igual manera llamarlos mediante el arreglo de nombres, 
                                con el mensaje de los errores a un tipo string para que se renderice cada uno de los errores dentro del mismo mensaje */}
                            {errors[elements.name] && <ErrorMessage>{errors[elements.name]?.message as string}</ErrorMessage>}
                        </Fragment>
                    ))}
                </div>

                <Button>Crear cuenta</Button>
            </form>

            <nav className='mt-10'>
                <Link
                    className=' text-center text-white text-lg block '
                    to="/auth/login">
                    ¿Ya tienes una cuenta? Inicia sesión aquí
                </Link>
            </nav>
        </>
    )
}
