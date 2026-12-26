import Administrador from './components/pages/Administrador';
import Inicio from './components/pages/Inicio';
import { BrowserRouter, Routes, Route, Router } from 'react-router';
import Menu from './components/shared/Menu';
import Footer from './components/shared/Footer';
import DetalleServicio from './components/pages/DetalleServicio';
import Login from './components/pages/Login';
import FormularioServicio from './components/pages/FormularioServicio';
import Error404 from './components/pages/Error404';
import { useEffect, useState } from 'react';
import { AppContext } from './context/AppContext';
import ProtectorRutas from './components/routes/ProtectorRutas';


function App() {
  const usuarioSessionStorage = JSON.parse(sessionStorage.getItem('usuarioKey') || "false")
  const [usuarioLogueado, setUsuarioLogueado] = useState(usuarioSessionStorage)
  const serviciosLocalStorage = JSON.parse(localStorage.getItem('serviciosKey') || "[]")
  const [servicios, setServicios] = useState(serviciosLocalStorage)

  //guardar en el session storage el usuario loguado
  useEffect(() => {
    sessionStorage.setItem('usuarioKey', JSON.stringify(usuarioLogueado))
  }, [usuarioLogueado])

  useEffect(() => {
    localStorage.setItem('serviciosKey', JSON.stringify(servicios))
  }, [servicios])

  return (
    <AppContext.Provider
      value={{
        usuarioLogueado,
        setUsuarioLogueado,
        servicios,
        setServicios
      }}
    >

      <BrowserRouter>

        <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
          <Menu></Menu>
          <main className="grow container mx-auto my-4 px-4 py-8">
            <Routes>
              <Route path='/' element={<Inicio />} />
              <Route path='/detalle-servicio' element={<DetalleServicio />} />
              <Route path='/login' element={<Login />} />
              <Route path='/administrador' element={<ProtectorRutas />}>
                <Route index element={<Administrador />} />
                <Route path='crear' element={<FormularioServicio titulo='Crear servicio' />} />
                <Route path='editar' element={<FormularioServicio titulo='Editar servicio' />} />
              </Route>
              <Route path='*' element={<Error404 />} />
            </Routes>

          </main>
          <Footer></Footer>
        </div>

      </BrowserRouter>

    </AppContext.Provider>
  )
}

export default App
