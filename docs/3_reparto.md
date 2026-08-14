# Reparto con fotos en el detalle de la película

Documentación de la mejora aplicada en `src/pages/DetalleCine.jsx` (Clase 3).

## ¿Por qué?

Para que el alumno vea quiénes actúan en la película y el personaje que interpretan.
Aporta curiosidad: caras conocidas, datos de personas reales que devuelve la API.

## ¿Cómo funciona la API?

`GET /movie/{id}/credits` devuelve el reparto y el equipo técnico:

```json
{
  "cast": [
    { "id": 123, "name": "Tom Hanks", "character": "Forrest Gump", "profile_path": "/abc.jpg" }
  ],
  "crew": [ ... ]
}
```

- `cast` → actores con su `name`, el `character` que interpretan y su foto `profile_path`.
- `profile_path` → puede venir en `null` si la API no tiene la foto del actor.

La foto se construye igual que los posters:

```
https://image.tmdb.org/t/p/w185{profile_path}
```

## Cambios en el código

### 1. Estado nuevo

```js
// Reparto: actores y sus personajes
const [reparto, setReparto] = useState([])
```

### 2. `useEffect` que pide los créditos

```js
const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/credits?api_key=...&language=es-ES`, { signal: controller.signal })
...
setReparto(data.cast)
```

En el `catch` dejamos la lista vacía:

```js
setReparto([]) // Si falla, no se muestra la sección
```

### 3. Sección "Reparto"

```jsx
{reparto.length > 0 && ( ... )}
```

Solo se renderiza si hay actores. Cada tarjeta muestra:
- Foto circular (`w-24 h-24 rounded-full`)
- Nombre del actor
- Personaje que interpreta

### 4. Actor sin foto (caso didáctico)

La API a veces devuelve `profile_path` como `null`. Lo resolvemos con un **círculo gris con las iniciales**:

```jsx
{actor.profile_path ? (
    <img src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`} ... />
) : (
    /* Actor sin foto: círculo gris con sus iniciales */
    <div className="w-24 h-24 rounded-full bg-gray-800 ...">
        {actor.name.split(' ').map(palabra => palabra[0]).slice(0, 2).join('')}
    </div>
)}
```

Las iniciales se calculan tomando la primera letra de hasta 2 palabras del nombre ("Tom Hanks" → "TH").

## Puntos a explicar en clase

1. **La API también trae datos de personas** (no solo películas): actores, personajes, fotos.
2. **Renderizado condicional** de dos formas: la sección entera (`reparto.length > 0`) y cada foto (`actor.profile_path ?`).
3. **Datos que faltan**: `profile_path` en `null` y cómo cubrirlo.
4. **`line-clamp-1` / `line-clamp-2`**: recorta el texto largo con `...` y `title` muestra el texto completo al pasar el mouse.
5. **Sin librerías**: las iniciales se calculan con `split`, `map`, `slice` y `join` de JavaScript puro.

## Tarea para los alumnos: replicarlo en DetalleTv

En `src/pages/DetalleTv.jsx` es exactamente igual, solo cambia el endpoint:

```
/movie/{id}/credits   →   /tv/{id}/credits
```

## Archivos tocados

- `src/pages/DetalleCine.jsx`
- `docs/3_reparto.md` (este documento)
