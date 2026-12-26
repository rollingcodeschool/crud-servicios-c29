import { createContext, useContext } from "react";

//especificar el type de lo que guardo en el contexto
export interface AppContextType{
    usuarioLogueado: boolean
    setUsuarioLogueado: React.Dispatch<React.SetStateAction<boolean>>
}

export const AppContext = createContext<AppContextType | undefined >(undefined);

export function useAppContext(){
    const context = useContext(AppContext)
    if(!context){
        throw new Error('useAppContext debe usuarse dentro de un appProvider')
    }
    return context;
}