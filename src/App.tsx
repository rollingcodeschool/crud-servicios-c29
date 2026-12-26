import Administrador from './components/pages/Administrador';
import Inicio from './components/pages/Inicio';
import { BrowserRouter, Routes, Route } from 'react-router';
import Menu from './components/shared/Menu';
import Footer from './components/shared/Footer';
import DetalleServicio from './components/pages/DetalleServicio';
import Login from './components/pages/Login';
import FormularioServicio from './components/pages/FormularioServicio';
import Error404 from './components/pages/Error404';
function App() {

  return (
    <BrowserRouter>

        <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
         <Menu></Menu>
          <main className="grow container mx-auto my-4 px-4 py-8">
            <Routes>
              <Route path='/' element={<Inicio/>}/>
              <Route path='/detalle-servicio' element={<DetalleServicio/>}/>
              <Route path='/login' element={<Login/>}/>
              <Route path='/administrador' element={<Administrador/>}/>
              <Route path='/administrador/crear' element={<FormularioServicio titulo ='Crear servicio'/>}/>
              <Route path='/administrador/editar' element={<FormularioServicio titulo ='Editar servicio'/>}/>
              <Route path='*' element={<Error404/>}/>
            </Routes>
   
          </main>
          <Footer></Footer>
        </div>

    </BrowserRouter>
  )
}

export default App
