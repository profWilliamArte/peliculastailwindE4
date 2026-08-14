# Página "Mis Favoritos"

Documentación de la mejora aplicada en el proyecto (Clase 3).

## ¿Por qué?

Los favoritos se guardan con el corazón ❤️ pero hasta ahora no había dónde verlos.
Con esta mejora creamos una **página de favoritos** a la que se llega desde el menú,
que muestra en grillas todas las películas y series guardadas.

## ¿Cómo funciona?

1. **Menú**: se agregó el enlace **Favoritos** (con corazoncito) en la barra de
   navegación, tanto en escritorio como en el menú móvil.
2. **Ruta**: en `App.jsx` se registró `/favoritos` → `<Favoritos />`.
3. **Página**: `src/pages/Favoritos.jsx` lee los favoritos del contexto y los pinta.

## La página (`Favoritos.jsx`)

```jsx
import { useFavoritos } from "../hooks/useFavoritos";

const { favoritos } = useFavoritos();
```

Leer los favoritos es muy fácil: el hook nos da la lista completa.
Como el contexto es global y compartido, **la página se actualiza sola**
cuando se agrega o quita un favorito en cualquier otra parte de la app.

### Separar películas y series

Los favoritos se guardaron con un campo `tipo` (`'movie'` o `'tv'`).
Con `filter` los separamos:

```jsx
const peliculas = favoritos.filter((f) => f.tipo === 'movie');
const series = favoritos.filter((f) => f.tipo === 'tv');
```

Así cada grupo se dibuja con su propia tarjeta (`CardPeliculas` para películas,
`CardTv` para series), porque cada una muestra datos distintos
(`title`/`release_date` vs `name`/`first_air_date`).

### Estados separados para el modal

`CardPeliculas` y `CardTv` muestran un modal cuando reciben la prop `selectedPelicula`.
Para que una película y una serie no abran su modal al mismo tiempo, usamos **dos
estados**:

```jsx
const [peliculaSeleccionada, setPeliculaSeleccionada] = useState(null);
const [serieSeleccionada, setSerieSeleccionada] = useState(null);
```

- Las `CardPeliculas` reciben `peliculaSeleccionada`.
- Las `CardTv` reciben `serieSeleccionada`.

### El estado vacío

```jsx
{favoritos.length === 0 ? (
    // Corazón gris + "Aún no tienes favoritos" + botón "Ver películas"
) : (
    // Secciones Películas y Series
)}
```

Si no hay favoritos, en vez de una página en blanco mostramos un mensaje amigable
con un enlace a la página de inicio.

### Quitar favoritos desde la misma página

Las tarjetas siguen teniendo su corazón ❤️. Si pulsas el corazón de un favorito,
se **quita de la lista al instante** (porque todo se comparte por Context).

## Puntos a explicar en clase

1. **El contexto simplifica todo**: la página de favoritos no necesita saber de dónde
   vienen los datos; solo pide `favoritos` con el hook.
2. **`filter`** para separar la lista según el `tipo`.
3. **Reutilizar componentes**: la misma `CardPeliculas`/`CardTv` de todo el proyecto.
4. **Dos estados para dos modales**: cada tipo de tarjeta gestiona su propio modal.
5. **Unión de mejoras**: esta página usa las mejoras anteriores (Context + tarjetas),
   y los alumnos ven el resultado completo de lo aprendido en clase.

## Archivos tocados

- `src/pages/Favoritos.jsx` (nuevo)
- `src/App.jsx`
- `src/components/NavBar.jsx`
- `docs/9_favoritos-pagina.md` (este documento)

## Documentación relacionada

- `docs/8_favoritos.md` — cómo se guardan los favoritos (localStorage + Context)
