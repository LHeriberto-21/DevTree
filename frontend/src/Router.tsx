import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import AuthLayouts from './layouts/AuthLayouts'
import LinkTreeView from './Views/LinkTreeView'
import LoginView from './Views/LoginView'
import ProfileView from './Views/ProfileView'
import RegisterView from './Views/RegisterView'

export default function Router() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route element={<AuthLayouts/>}>
                        {/* ruta provisional */}
                        <Route path='/' element={<LoginView/>} /> 
                        <Route path='/auth/login' element={<LoginView/>} />
                        <Route path='/auth/register' element={<RegisterView/>} />
                    </Route>
                    {/*hereda las rutas del padre */}
                    <Route path='/admin' element={<AppLayout />}>
                        {/* automaticamente coloca /admin/profile. Es como links o rutas anidadas */}
                        <Route index={true} element={<LinkTreeView/>}/>
                        <Route path='profile' element={<ProfileView/>}/> 
                    </Route>
                </Routes>
            </BrowserRouter>
        </>
    )
}