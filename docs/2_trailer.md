# Tráiler de YouTube en el detalle de la película

Documentación de la mejora aplicada en `src/pages/DetalleCine.jsx` (Clase 3).

## ¿Por qué?

Para que el alumno vea el avance de la película sin salir de la aplicación.
La API de TMDB nos da el enlace del video y lo reproducimos con un `<iframe>` de YouTube.

## Importante: no hace falta ninguna librería

El `<iframe>` es HTML nativo. Lo único que necesitamos es el **`key`** del video,
que lo sacamos del endpoint de TMDB. No instalamos dependencias.

## ¿Cómo funciona la API?

`GET /movie/{id}/videos` devuelve todos los videos asociados a la película:

```json
{
  "results": [
    { "id": 123, "key": "uPIEn0M2su0", "site": "YouTube", "type": "Trailer", "name": "Tráiler oficial" }
  ]
}
```

- `key` → identificador del video.
- `site` → plataforma donde vive (YouTube).
- `type` → tipo de video (Trailer, Teaser, Featurette, etc.).

El video se reproduce embebiendo el `key` en la URL de YouTube:

```
https://www.youtube.com/embed/{key}
```

## Cambios en el código

### 1. Estados nuevos

```js
// Tráiler: guarda el key del video y si el modal está abierto
const [trailer, setTrailer] = useState(null)
const [verTrailer, setVerTrailer] = useState(false)
```

### 2. `useEffect` que pide los videos

```js
const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=...&language=es-ES`, { signal: controller.signal })
```

Después filtramos la lista: solo nos interesan los videos de **YouTube** y de tipo **Trailer**.

```js
const trailerYoutube = data.results.find(
    (video) => video.site === 'YouTube' && video.type === 'Trailer'
)
setTrailer(trailerYoutube ? trailerYoutube.key : null)
```

Si no encuentra ninguno, `trailer` queda en `null` y no se muestra el botón.

### 3. Botón "Ver tráiler"

Se muestra solo si existe tráiler:

```jsx
{trailer && (
    <button onClick={() => setVerTrailer(true)} className="bg-red-600 ...">
        ▶ Ver tráiler
    </button>
)}
```

### 4. Modal con el iframe

```jsx
<div className="aspect-video">
    <iframe
        src={`https://www.youtube.com/embed/${trailer}`}
        title="Tráiler de la película"
        className="w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
    ></iframe>
</div>
```

Detalles:
- `aspect-video` mantiene la proporción 16:9.
- El fondo oscuro con `onClick` cierra el modal.
- `e.stopPropagation()` evita que se cierre al hacer clic dentro del modal.

## Puntos a explicar en clase

1. **No todo lo que devuelve la API nos sirve**: hay que filtrar por `site` y `type`.
2. **Renderizado condicional**: el botón solo aparece si hay tráiler.
3. **El iframe**: HTML nativo que embebe contenido externo (YouTube) sin librerías.
4. **Modal**: mismo patrón que el modal de las tarjetas.

## Tarea para los alumnos: replicarlo en DetalleTv

En `src/pages/DetalleTv.jsx` es exactamente igual, solo cambia el endpoint:

```
/movie/{id}/videos   →   /tv/{id}/videos
```

## Archivos tocados

- `src/pages/DetalleCine.jsx`
- `docs/2_trailer.md` (este documento)
