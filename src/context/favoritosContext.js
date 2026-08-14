import { createContext } from 'react'

// El contexto es un "almacén" global: cualquier componente puede
// leer los favoritos o modificarlos sin pasar props de componente en componente.
export const FavoritosContext = createContext()
