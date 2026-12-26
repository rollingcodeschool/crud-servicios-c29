import { Navigate, Outlet } from 'react-router';
import { useAppContext } from '../../context/AppContext';

const ProtectorRutas = () => {
    const {usuarioLogueado}= useAppContext()
    if(!usuarioLogueado){
        //este usuario no puede ingresar a las rutas del admin
        return <Navigate to={'/'}></Navigate>
    }
    return <Outlet/>
};

export default ProtectorRutas;