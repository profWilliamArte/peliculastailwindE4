# Más secciones en el inicio

Documentación de la mejora aplicada en `src/pages/Inicio.jsx` (Clase 3).

## ¿Por qué?

El inicio solo mostraba "Películas en Tendencia". Ahora añadimos dos secciones más:
**Próximamente** y **En cartelera**, para darle más vida a la página
y aprovechar otros endpoints de TMDB.

## ¿Cómo funciona la API?

Dos endpoints que devuelven listados con el mismo formato que "En Tendencia":

- `GET /movie/upcoming` → próximos estrenos
- `GET /movie/now_playing` → en cartelera hoy

```json
{ "results": [ { "id": 13, "title": "...", "poster_path": "...", "vote_average": 8.5 } ] }
```

Como el formato es el mismo, se reutiliza la tarjeta `CradPeliculas` sin cambios.

## Cambios en el código

### 1. Constantes de URL

```js
// Nuevas secciones: próximos estrenos y películas en cartelera
const APIPelProximamente = 'https://api.themoviedb.org/3/movie/upcoming?api_key=...&language=es-VE';
const APIPelEnCartelera  = 'https://api.themoviedb.org/3/movie/now_playing?api_key=...&language=es-VE';
```

### 2. Estados nuevos

```js
// Nuevas secciones: próximos estrenos y en cartelera
const [proximamente, setProximamente] = useState([]);
const [enCartelera, setEnCartelera] = useState([]);
```

### 3. Dos `useEffect` (uno por endpoint)

El mismo patrón de siempre: `fetch` + `AbortController` + guardar `data.results`.
En el `catch` dejamos la lista vacía para que la sección simplemente no se pinte.

### 4. Secciones con scroll horizontal

En vez de una grilla (que haría la página muy larga), usamos una **fila con scroll**:

```jsx
{proximamente.length > 0 && (
    <div className="mt-16">
        <h2 className="text-2xl font-bold text-white mb-6">Próximamente</h2>
        <div className="flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
            {proximamente.map((item) => (
                <div key={item.id} className="min-w-[220px] w-[220px] shrink-0">
                    <CradPeliculas item={item} setSelectedPelicula={setSelectedPelicula} selectedPelicula={selectedPelicula} />
                </div>
            ))}
        </div>
    </div>
)}
```

Detalles clave:
- `overflow-x-auto` → permite desplazarse horizontalmente.
- `min-w-[220px] w-[220px] shrink-0` → cada tarjeta mantiene su ancho fijo y no se comprime.
- Reutilizan el estado `selectedPelicula` que ya existía, así el modal de las tarjetas
  funciona igual desde cualquier sección.

## Puntos a explicar en clase

1. **Reutilización de componentes**: la misma tarjeta sirve para tendencias, próximos estrenos
   y en cartelera. No se escribe código duplicado para cada listado.
2. **Dos formas de mostrar listados**: grilla con paginación (En Tendencia) vs fila con scroll
   (Próximamente / En cartelera). Cada una según el espacio disponible.
3. **`flex` + `overflow-x-auto`**: técnica simple para carruseles sin librerías.
4. **`shrink-0`**: evita que los elementos flexibles se compriman para caber.
5. **Estado compartido**: `selectedPelicula` es uno solo para las tres secciones.

## Tarea para los alumnos

Probar cambiar el orden de las secciones, o añadir una sección más con otro endpoint
de TMDB (por ejemplo `movie/top_rated` para "Mejor valoradas"),
siguiendo los mismos 4 pasos: constante de URL, estado, `useEffect` y sección con scroll.

## Archivos tocados

- `src/pages/Inicio.jsx`
- `docs/7_secciones-inicio.md` (este documento)

## Documentación relacionada

- `docs/1_paginacion.md` — la sección "En Tendencia" con su paginador
