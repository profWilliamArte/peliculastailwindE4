# Favoritos con localStorage

Documentación de la mejora aplicada en el proyecto (Clase 3).

## ¿Por qué?

Cada tarjeta de película o serie tiene ahora un **corazón** ❤️.
Al pulsarlo, la película/serie se guarda en **favoritos** y el corazón se pone rojo.
Lo mejor: los favoritos **se quedan guardados en el navegador**, así que sobreviven
a recargar la página o cerrar el navegador.

## ¿Cómo funciona localStorage?

`localStorage` es un pequeño almacén que el navegador nos presta:

| Método | Qué hace |
|--------|----------|
| `localStorage.setItem('clave', valor)` | Guarda un valor (solo texto) |
| `localStorage.getItem('clave')` | Lee el valor guardado |
| `localStorage.removeItem('clave')` | Borra el valor |

Solo guarda **texto**. Como nosotros queremos guardar una lista de objetos
(las películas), usamos `JSON` para convertirlos:

- `JSON.stringify(lista)` → convierte la lista en texto (para guardar).
- `JSON.parse(texto)` → convierte el texto en lista (para leer).

## ¿Cómo compartimos los favoritos entre tarjetas?

El problema: la misma película aparece en varias secciones (tendencias, en cartelera,
similares...). Si cada tarjeta guardara su propio estado, al marcar un corazón
la otra tarjeta de la misma película no se enteraría.

Solución: un **Context**. Un "almacén global" que envuelve toda la app.
Cualquier tarjeta puede leer los favoritos o modificarlos, y **todas se actualizan juntas**.

## Los 3 archivos nuevos

```
src/context/favoritosContext.js     → crea el contexto (el "almacén" vacío)
src/context/FavoritosProvider.jsx   → componente que guarda el estado y la lógica
src/hooks/useFavoritos.js           → hook que usan las tarjetas
```

Separarlos en 3 archivos respeta la regla de lint
(un archivo solo exporta componentes, otro solo el contexto, otro solo el hook).

### 1. El contexto (`favoritosContext.js`)

```js
import { createContext } from 'react'
export const FavoritosContext = createContext()
```

Crea el "contenedor" donde va a vivir el estado compartido.

### 2. El Provider (`FavoritosProvider.jsx`)

```jsx
const [favoritos, setFavoritos] = useState(() => {
    const guardados = localStorage.getItem('favoritos')
    return guardados ? JSON.parse(guardados) : []
})

useEffect(() => {
    localStorage.setItem('favoritos', JSON.stringify(favoritos))
}, [favoritos])
```

- **Al iniciar**: lee lo guardado en `localStorage` y lo convierte en lista
  (si no hay nada, lista vacía). Fíjate que el estado se inicializa con una **función**:
  solo se ejecuta la primera vez.
- **Cada vez que cambia**: `useEffect` lo vuelve a guardar. Así la lectura y la escritura
  quedan en un solo lugar.

El toggle (agrega o quita):

```jsx
const toggleFavorito = (item, tipo) => {
    setFavoritos((previos) => {
        const existe = previos.some((f) => f.id === item.id && f.tipo === tipo)
        if (existe) {
            return previos.filter((f) => !(f.id === item.id && f.tipo === tipo))
        }
        return [...previos, { ...item, tipo }]
    })
}
```

- `some` → ¿ya está en la lista?
- Si existe → `filter` lo quita.
- Si no → `[...previos, item]` lo agrega (copia la lista + el nuevo elemento).

El `tipo` (`'movie'` o `'tv'`) se guarda con el item para no confundir
una película con una serie que tuvieran el mismo `id`.

### 3. El hook (`useFavoritos.js`)

```js
export const useFavoritos = () => {
    const context = useContext(FavoritosContext)
    if (!context) {
        throw new Error('useFavoritos debe usarse dentro de FavoritosProvider')
    }
    return context
}
```

Devuelve `{ favoritos, toggleFavorito }` a quien lo use.
El `if` evita usar el hook fuera del Provider (nos avisa si nos olvidamos).

## Cambios en los archivos existentes

### Envolver toda la app (`main.jsx`)

```jsx
<StrictMode>
    <FavoritosProvider>
        <App />
    </FavoritosProvider>
</StrictMode>
```

### El corazón en cada tarjeta (`CardPeliculas.jsx` y `CardTv.jsx`)

```jsx
import { useFavoritos } from "../hooks/useFavoritos";

const { favoritos, toggleFavorito } = useFavoritos();
const esFavorito = favoritos.some((f) => f.id === item.id && f.tipo === 'movie'); // 'tv' en CardTv

<button onClick={() => toggleFavorito(item, 'movie')} title={esFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos'} ...>
    <svg className={esFavorito ? 'text-red-500' : 'text-white'} fill={esFavorito ? 'currentColor' : 'none'} ...>
        <path ...corazón... />
    </svg>
</button>
```

- `esFavorito` mira si el item ya está en la lista.
- El `title` muestra "Agregar/Quitar de favoritos" al pasar el mouse.
- El corazón se rellena de rojo solo si es favorito.

## Puntos a explicar en clase

1. **localStorage**: guarda texto persistente en el navegador. Verlo en DevTools →
   Application → Local Storage.
2. **JSON.stringify / JSON.parse**: convertir entre texto y objetos.
3. **Context**: un estado global para toda la app, sin pasar props uno a uno.
4. **`some` / `filter` / spread**: herramientas de JavaScript para listas.
5. **Estado inicial con función**: `useState(() => ...)` para leer localStorage una sola vez.
6. **`useEffect` para persistir**: cada vez que cambia el estado, se guarda.
7. **Dato curioso**: si abres la app, marcas favoritos y recargas, siguen ahí.

## ¿Y la página de favoritos?

✅ Ya está implementada: la página **Mis Favoritos** (`/favoritos`) con su enlace en el
menú. Mira `docs/9_favoritos-pagina.md`.

## Archivos tocados

- `src/context/favoritosContext.js` (nuevo)
- `src/context/FavoritosProvider.jsx` (nuevo)
- `src/hooks/useFavoritos.js` (nuevo)
- `src/main.jsx`
- `src/components/CardPeliculas.jsx`
- `src/components/CardTv.jsx`
- `docs/8_favoritos.md` (este documento)
