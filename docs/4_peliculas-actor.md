# Películas de un actor en el detalle de la película

Documentación de la mejora aplicada en `src/pages/DetalleCine.jsx` (Clase 3).

## ¿Por qué?

En la sección Reparto, cada actor tiene un botón **"Ver películas"**.
Al pulsarlo se abre un modal con todas las películas donde participó.
Aporta curiosidad: descubrir la filmografía del actor y navegar de película en película.

## ¿Cómo funciona la API?

`GET /person/{id}/credits` devuelve la filmografía de una persona:

```json
{
  "cast": [
    { "id": 13, "title": "Forrest Gump", "release_date": "1994-07-06", "poster_path": "/abc.jpg" },
    { "id": 21, "name": "Alguna Serie", "first_air_date": "2010-..." }
  ],
  "crew": [ ... ]
}
```

Ojo: el mismo array `cast` mezcla **películas** y **series**.
- Las películas usan la propiedad `title`.
- Las series usan `name`.

Por eso filtramos solo las películas con `item.title`.

## Cambios en el código

### 1. Estados nuevos

```js
// Películas del actor: actor seleccionado y su lista de películas
const [actorSeleccionado, setActorSeleccionado] = useState(null)
const [peliculasActor, setPeliculasActor] = useState([])
const [cargandoActor, setCargandoActor] = useState(false)
```

### 2. Botón "Ver películas" en cada tarjeta del reparto

```jsx
<button onClick={() => setActorSeleccionado(actor)} className="mt-2 text-xs bg-gray-800 ...">
    Ver películas
</button>
```

### 3. `useEffect` que busca la filmografía

Se dispara cada vez que cambia `actorSeleccionado`:

```js
useEffect(() => {
    if (!actorSeleccionado) return // Si no hay actor seleccionado, no hacemos nada

    const response = await fetch(`https://api.themoviedb.org/3/person/${actorSeleccionado.id}/credits?api_key=...&language=es-ES&sort_by=popularity.desc`, { signal: controller.signal })
    ...
    // Solo películas: las series usan "name" en vez de "title"
    setPeliculasActor(data.cast.filter(item => item.title))
}, [actorSeleccionado])
```

### 4. Modal con la filmografía

Mismo patrón que los otros modales:
- Cabecera con la foto y el nombre del actor.
- Grid con las películas (póster, título, año).
- Cada película es un `Link` a `/detalle-cine/{id}` → navega a su detalle.
- `max-h-[90vh]` + `overflow-y-auto`: si hay muchas películas, se desplazan con scroll dentro del modal.

El año se saca cortando la fecha:

```jsx
{movie.release_date ? movie.release_date.slice(0, 4) : 'Año desconocido'}
```

## Puntos a explicar en clase

1. **El mismo `cast` mezcla películas y series**: distinguirlas por la propiedad `title` vs `name`.
2. **`filter`**: método de JavaScript que devuelve solo los elementos que cumplen la condición.
3. **`useEffect` con guard**: `if (!actorSeleccionado) return` evita pedir datos cuando no hay actor.
4. **`slice(0, 4)`**: sacar el año de una fecha sin usar `Date`.
5. **Navegación interna**: el modal enlaza a otras páginas con `Link` (router).
6. **Modal con scroll interno**: `max-h-[90vh]` limita la altura y `overflow-y-auto` permite desplazarse.

## Tarea para los alumnos: replicarlo en DetalleTv

En `src/pages/DetalleTv.jsx` es el mismo patrón, pero el endpoint de la persona es igual:
`/person/{id}/credits` (los créditos de una persona son los mismos para cine y TV).

## Archivos tocados

- `src/pages/DetalleCine.jsx`
- `docs/4_peliculas-actor.md` (este documento)
