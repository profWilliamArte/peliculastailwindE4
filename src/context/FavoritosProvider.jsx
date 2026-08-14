import { useEffect, useState } from 'react'
import { FavoritosContext } from './favoritosContext'

// Componente que envuelve toda la app y comparte el estado de favoritos
export const FavoritosProvider = ({ children }) => {
    // Favoritos: al iniciar leemos lo que quedó guardado en el navegador
    const [favoritos, setFavoritos] = useState(() => {
        const guardados = localStorage.getItem('favoritos')
        return guardados ? JSON.parse(guardados) : []
    })

    // Cada vez que cambian los favoritos, los guardamos en el navegador
    useEffect(() => {
        localStorage.setItem('favoritos', JSON.stringify(favoritos))
    }, [favoritos])

    // Agrega o quita una película/serie de los favoritos
    const toggleFavorito = (item, tipo) => {
        setFavoritos((previos) => {
            const existe = previos.some((f) => f.id === item.id && f.tipo === tipo)
            if (existe) {
                return previos.filter((f) => !(f.id === item.id && f.tipo === tipo))
            }
            return [...previos, { ...item, tipo }]
        })
    }

    return (
        <FavoritosContext.Provider value={{ favoritos, toggleFavorito }}>
            {children}
        </FavoritosContext.Provider>
    )
}
