# Películas similares en el detalle de la película

Documentación de la mejora aplicada en `src/pages/DetalleCine.jsx` (Clase 3).

## ¿Por qué?

Debajo del reparto se muestra una sección **"Películas similares"**:
recomendaciones que la API calcula para la película actual.
Aporta descubrimiento: "si te gustó esto, mira..." — y de paso se reutiliza la
misma tarjeta `CardPeliculas` que ya conocemos.

## ¿Cómo funciona la API?

`GET /movie/{id}/similar` devuelve películas parecidas con el mismo formato
que cualquier listado (igual que "En tendencia"):

```json
{
  "results": [
    { "id": 13, "title": "Forrest Gump", "poster_path": "/abc.jpg", "vote_average": 8.5 }
  ]
}
```

Por eso podemos pintarlas con el mismo componente `CardPeliculas` sin cambios.

## Cambios en el código

### 1. Importar la tarjeta

```js
import CardPeliculas from '../components/CardPeliculas'
```

### 2. Estados nuevos

```js
// Películas similares: recomendaciones basadas en esta película
const [similares, setSimilares] = useState([])
// Modal de las tarjetas (mismo estado que usa CardPeliculas)
const [selectedPelicula, setSelectedPelicula] = useState(null)
```

`selectedPelicula` es el mismo estado que `CardPeliculas` ya espera para su modal.

### 3. `useEffect` que pide las similares

```js
const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/similar?api_key=...&language=es-ES`, { signal: controller.signal })
...
setSimilares(data.results)
```

### 4. Sección "Películas similares"

```jsx
{similares.length > 0 && (
    <div className="mt-16">
        <h3 className="text-2xl font-bold text-white mb-6 ...">Películas similares</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {similares.map((item) => (
                <CardPeliculas key={item.id} item={item} setSelectedPelicula={setSelectedPelicula} selectedPelicula={selectedPelicula} />
            ))}
        </div>
    </div>
)}
```

## Puntos a explicar en clase

1. **Reutilización de componentes**: la misma `CardPeliculas` sirve para "En tendencia",
   para la búsqueda y ahora para las similares. No hay que escribir la tarjeta otra vez.
2. **Mismo formato de datos**: `similar` devuelve `results` con las mismas propiedades,
   por eso la tarjeta funciona sin tocarla.
3. **Estado compartido**: `selectedPelicula` pasa de la página a las tarjetas para el modal.

## Tarea para los alumnos: replicarlo en DetalleTv

En `src/pages/DetalleTv.jsx` es lo mismo, solo cambia el endpoint y la tarjeta:

```
/movie/{id}/similar  →  /tv/{id}/similar
CardPeliculas        →  CardTv
```

## Archivos tocados

- `src/pages/DetalleCine.jsx`
- `docs/5_similares.md` (este documento)
