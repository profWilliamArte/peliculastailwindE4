# Pestañas (tabs) en el detalle de la película

Documentación de la mejora aplicada en `src/pages/DetalleCine.jsx` (Clase 3).
Aquí se explica **cómo usar pestañas** en React, con el ejemplo real de este proyecto.

## ¿Qué es una pestaña y para qué sirve?

Las pestañas (tabs) sirven para organizar contenido en una misma página
mostrando **un solo bloque a la vez**.

En este proyecto el detalle de la película crecía mucho (detalle principal,
reparto completo y películas similares en vertical), así que la página era
demasiado larga. Con pestañas, el usuario elige qué bloque ver.

## El patrón en 3 pasos

Cualquier pestaña en React se arma con la misma receta de 3 pasos:

### Paso 1: un estado que recuerda la pestaña activa

```js
// Pestañas: cuál sección extra se muestra (reparto o similares)
const [tabActiva, setTabActiva] = useState('reparto')
```

- `tabActiva` guarda **cuál** pestaña está abierta.
- Se inicializa con la pestaña por defecto: `'reparto'`.
- Cada pestaña se identifica con un **texto único** (`'reparto'`, `'similares'`).

### Paso 2: la barra de pestañas (botones)

Un botón por pestaña. Al hacer clic, cambia el estado:

```jsx
<div className="mt-12 flex gap-2 border-b border-gray-800">
    <button
        onClick={() => setTabActiva('reparto')}
        className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors border-b-2 ${
            tabActiva === 'reparto'
                ? 'text-blue-400 border-blue-500'                          // activa
                : 'text-gray-400 border-transparent hover:text-gray-200'   // inactiva
        }`}
    >
        Reparto
    </button>

    <button
        onClick={() => setTabActiva('similares')}
        className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors border-b-2 ${
            tabActiva === 'similares'
                ? 'text-blue-400 border-blue-500'
                : 'text-gray-400 border-transparent hover:text-gray-200'
        }`}
    >
        Películas similares
    </button>
</div>
```

### Paso 3: mostrar solo la pestaña activa

Cada sección se envuelve en un renderizado condicional. Solo se pinta si
`tabActiva` coincide con su texto:

```jsx
{tabActiva === 'reparto' && reparto.length > 0 && (
    <div className="mt-6">
        ...sección Reparto...
    </div>
)}

{tabActiva === 'similares' && similares.length > 0 && (
    <div className="mt-6">
        ...sección Películas similares...
    </div>
)}
```

## Las clases dinámicas, en detalle

El `className` de los botones se arma con **template string** + una **condición**:

```
clase fija                    clase según el estado
   ↓                          ↓
`px-4 py-2 ... ${tabActiva === 'reparto' ? 'activa' : 'inactiva'}`
```

- **Pestaña activa**: `text-blue-400 border-blue-500` → texto azul y borde inferior azul.
- **Pestaña inactiva**: `text-gray-400 border-transparent hover:text-gray-200` → texto gris,
  sin borde visible, y se aclara al pasar el mouse.

Es la misma técnica de clases dinámicas que ya usa el `NavBar` para marcar la página actual.

## ¿Cómo agregar una pestaña nueva? (guía paso a paso)

1. **Inventa un texto único** para la pestaña, por ejemplo `'trailer'`.
2. **Añade un botón** en la barra copiando uno existente y cambiando:
   - `onClick={() => setTabActiva('trailer')}`
   - La condición del `className` a `tabActiva === 'trailer'`
   - El texto visible del botón.
3. **Envuelve el contenido** nuevo con:
   ```jsx
   {tabActiva === 'trailer' && ( ...contenido... )}
   ```

No hace falta tocar nada más: ni el estado ni las demás pestañas.

## Errores comunes (para avisar en clase)

| Error | Por qué no funciona | Cómo evitarlo |
|-------|--------------------|---------------|
| Textos distintos en el `useState` y en la condición | Nunca coincide y no se muestra nada | Usar el mismo texto exacto en todos lados |
| Olvidar el `&&` en el renderizado condicional | Se intenta pintar el contenido siempre | Cada sección va envuelta con `{tabActiva === '...' && ...}` |
| Dos secciones activas a la vez | Comparar con `==` a medias o poner condiciones duplicadas | Cada pestaña compara con su propio texto |
| Creer que la pestaña "vuelve a cargar datos" | Confusión entre estado y datos | Los `useEffect` cargan los datos una vez; la pestaña solo muestra/oculta |

## Puntos a explicar en clase

1. **Misma técnica que ya conocen**: `useState` + renderizado condicional. No hay librerías.
2. **Clave del patrón**: los datos se cargan una sola vez; la pestaña solo decide qué se pinta.
   Si la pestaña hiciera un fetch nuevo por cada clic, tendríamos peticiones innecesarias.
3. **`&&` encadenado**: `{condicion && condicion2 && (jsx)}` — ambas condiciones deben cumplirse
   (pestaña activa **y** datos disponibles).
4. **Clases dinámicas**: template string + condición ternaria, igual que el NavBar.
5. **El estado es la "fuente de la verdad"**: la UI se ve como está el estado, nunca al revés.

## Tarea para los alumnos: replicarlo en DetalleTv

En `src/pages/DetalleTv.jsx` se aplica el mismo patrón:
1. Estado `tabActiva` (inicial `'reparto'`).
2. Barra de pestañas (Reparto | Películas similares) debajo del detalle de la serie.
3. Envolver sus secciones con el renderizado condicional.

## Archivos tocados

- `src/pages/DetalleCine.jsx`
- `docs/6_pestanas.md` (este documento)

## Documentación relacionada

- `docs/3_reparto.md` — sección Reparto (contenido de la primera pestaña)
- `docs/5_similares.md` — sección Películas similares (contenido de la segunda pestaña)
- `docs/4_peliculas-actor.md` — modal que se abre desde el reparto
