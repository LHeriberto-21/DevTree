import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import AuthLayouts from './layouts/AuthLayouts'
import LinkTreeView from './Views/LinkTreeView'
import LoginView from './Views/LoginView'
import ProfileView from './Views/ProfileView'
import RegisterView from './Views/RegisterView'
import HandleView from './Views/HandleView'
import NotFoundView from './Views/NotFoundView'
import HomeView from './Views/HomeView'

export default function Router() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route element={<AuthLayouts/>}>
                        <Route path='/auth/login' element={<LoginView/>} />
                        <Route path='/auth/register' element={<RegisterView/>} />
                    </Route>
                    {/*hereda las rutas del padre */}
                    <Route path='/admin' element={<AppLayout />}>
                        {/* automaticamente coloca /admin/profile. Es como links o rutas anidadas */}
                        <Route index={true} element={<LinkTreeView/>}/>
                        <Route path='profile' element={<ProfileView/>}/> 
                    </Route>

                    <Route path='/:handle' element={<AuthLayouts/>}>
                        <Route element={<HandleView/>} index={true}/>
                    </Route>

                    <Route path='/' element={<HomeView />}/>
                    
                    <Route path={'/404'} element={<AuthLayouts/>}>
                        <Route element={<NotFoundView/>} index={true} />

                    </Route>
                </Routes>
            </BrowserRouter>
        </>
    )
}