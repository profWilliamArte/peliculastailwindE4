# Paginación en el Inicio

Documentación de la mejora aplicada en `src/pages/Inicio.jsx` (Clase 3).

## ¿Por qué?

Los endpoints de TMDB solo devuelven **20 resultados por página**.
Antes solo veíamos los 20 primeros; ahora podemos recorrer todos con botones de navegación.

## ¿Cómo funciona la API?

Cada respuesta de listado trae tres datos útiles:

```json
{
  "results": [...],      // películas de ESTA página (máx. 20)
  "page": 3,             // página actual
  "total_pages": 150     // páginas disponibles en total
}
```

Para pedir una página concreta se agrega `&page=N` a la URL.

## Cambios en el código

### 1. Nuevos estados

```js
const [pagina, setPagina] = useState(1);
const [totalPaginas, setTotalPaginas] = useState(1);
```

- `pagina` → la página que se muestra (empieza en 1).
- `totalPaginas` → cuántas páginas hay, para saber cuándo deshabilitar "Siguiente".

### 2. URL del fetch con la página

```js
const response = await fetch(`${APIPelTendenciasCine}&page=${pagina}`, { signal: controller.signal });
```

### 3. `pagina` en las dependencias del `useEffect`

```js
}, [pagina]);
```

Al cambiar `pagina`, el `useEffect` se vuelve a ejecutar y se hace una petición nueva
(igual que ya pasaba con `id` en otras páginas).

### 4. `setLoading(true)` al iniciar cada petición

```js
setLoading(true);
```

Sin esto, al cambiar de página seguiríamos viendo la grilla anterior durante la carga,
en vez del spinner.

### 5. Guardar el total de páginas

```js
setTotalPaginas(data.total_pages);
```

### 6. Botonera (arriba y abajo de la grilla)

Cada bloque tiene:

- **← Anterior**: `onClick={() => setPagina(pagina - 1)}` y `disabled={pagina === 1}`
- **Texto**: `Página {pagina} de {totalPaginas}`
- **Siguiente →**: `onClick={() => setPagina(pagina + 1)}` y `disabled={pagina >= totalPaginas}`

Con `disabled` los botones no se pueden pulsar en los extremos (ni antes de la 1 ni después de la última).

## Puntos a explicar en clase

1. La API ya trae paginación: solo hay que enviar `page`.
2. `useState` guarda el estado "página actual".
3. `useEffect` se re-ejecuta cuando cambia una dependencia (`pagina`).
4. `disabled` en un botón de HTML: se apaga visualmente y no responde al clic.
5. El patrón queda duplicado en cada página (a propósito) para que sea fácil de leer.
   Cuando se replique en `Peliculas`, `Tv` y `Busqueda`, habrá que **volver a página 1**
   al cambiar de género o de búsqueda.

## Archivos tocados

- `src/pages/Inicio.jsx` (única página con paginación por ahora)
