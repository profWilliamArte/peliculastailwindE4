import { useContext } from 'react'
import { FavoritosContext } from '../context/favoritosContext'

// Hook que usan las tarjetas para acceder a los favoritos
export const useFavoritos = () => {
    const context = useContext(FavoritosContext)
    if (!context) {
        throw new Error('useFavoritos debe usarse dentro de FavoritosProvider')
    }
    return context
}
