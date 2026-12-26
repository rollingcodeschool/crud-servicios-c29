import Administrador from './components/pages/Administrador';
import Inicio from './components/pages/Inicio';
function App() {

  return (
    <>
     
        <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
         
          <main className="grow container mx-auto my-4 px-4 py-8">
            <Inicio></Inicio>
          </main>
      
        </div>

    </>
  )
}

export default App
