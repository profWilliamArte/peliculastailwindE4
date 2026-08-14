import { useEffect, useState } from "react";
import CradPeliculas from "../components/CardPeliculas";

const APIPelTendenciasCine = 'https://api.themoviedb.org/3/trending/movie/day?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-VE';
// Nuevas secciones: próximos estrenos y películas en cartelera
const APIPelProximamente = 'https://api.themoviedb.org/3/movie/upcoming?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-VE';
const APIPelEnCartelera = 'https://api.themoviedb.org/3/movie/now_playing?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-VE';

const Inicio = () => {
    const [datos, setDatos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedPelicula, setSelectedPelicula] = useState(null);
    // Paginación: página actual y total de páginas que devuelve la API
    const [pagina, setPagina] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);
    // Nuevas secciones: próximos estrenos y en cartelera
    const [proximamente, setProximamente] = useState([]);
    const [enCartelera, setEnCartelera] = useState([]);

    useEffect(() => {
        const controller = new AbortController();

        const getDatos = async () => {
            try {
                setLoading(true); // Mostrar spinner al cambiar de página
                // Se agrega &page=N a la URL para pedir esa página
                const response = await fetch(`${APIPelTendenciasCine}&page=${pagina}`, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error(
                        `HTTP error! status: ${response.status}`
                    );
                }
                const data = await response.json();
                setDatos(data.results);
                setTotalPaginas(data.total_pages); // Guardamos cuántas páginas hay
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setError(err.message || 'Error de red o parseo');
                }
            } finally {
                setLoading(false);
            }
        };

        getDatos();

        return () => controller.abort(); // Cleanup de la petición
    }, [pagina]); // Al cambiar de página se vuelve a ejecutar el fetch

    // Próximamente: pide los estrenos del endpoint /upcoming
    useEffect(() => {
        const controller = new AbortController();

        const getProximamente = async () => {
            try {
                const response = await fetch(APIPelProximamente, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setProximamente(data.results);
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setProximamente([]); // Si falla, la sección no se muestra
                }
            }
        };

        getProximamente();

        return () => controller.abort(); // Cleanup de la petición
    }, []);

    // En cartelera: pide las películas del endpoint /now_playing
    useEffect(() => {
        const controller = new AbortController();

        const getEnCartelera = async () => {
            try {
                const response = await fetch(APIPelEnCartelera, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setEnCartelera(data.results);
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setEnCartelera([]); // Si falla, la sección no se muestra
                }
            }
        };

        getEnCartelera();

        return () => controller.abort(); // Cleanup de la petición
    }, []);

    if (loading) {
        return (
            <div className="text-center py-10">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-emerald-500 mx-auto"></div>
                <p className="text-emerald-400 mt-4">Cargando películas...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-10 text-red-400 bg-red-500/10 rounded-xl border border-red-500/20">
                <h4 className="font-bold mb-2">Error al cargar</h4>
                <p>{error}</p>
            </div>
        );
    }
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <h1 className="text-3xl font-bold text-white mb-8 text-center md:text-left">
                Películas en Tendencia
            </h1>

            {/* Paginador: arriba de la grilla */}
            <div className="flex items-center justify-center gap-4 mb-10">
                <button
                    onClick={() => setPagina(pagina - 1)}
                    disabled={pagina === 1}
                    className="px-5 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-white font-medium border border-gray-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    ← Anterior
                </button>
                <span className="text-gray-400 text-sm">
                    Página {pagina} de {totalPaginas}
                </span>
                <button
                    onClick={() => setPagina(pagina + 1)}
                    disabled={pagina >= totalPaginas}
                    className="px-5 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-white font-medium border border-gray-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    Siguiente →
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {datos.map((item) => (
                    <CradPeliculas key={item.id} item={item} setSelectedPelicula={setSelectedPelicula} selectedPelicula={selectedPelicula} />
                ))}
            </div>

            {/* Paginador: abajo de la grilla */}
            <div className="flex items-center justify-center gap-4 mt-10">
                <button
                    onClick={() => setPagina(pagina - 1)}
                    disabled={pagina === 1}
                    className="px-5 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-white font-medium border border-gray-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    ← Anterior
                </button>
                <span className="text-gray-400 text-sm">
                    Página {pagina} de {totalPaginas}
                </span>
                <button
                    onClick={() => setPagina(pagina + 1)}
                    disabled={pagina >= totalPaginas}
                    className="px-5 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-white font-medium border border-gray-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    Siguiente →
                </button>
            </div>

            {/* Próximamente: fila horizontal con scroll */}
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

            {/* En cartelera: fila horizontal con scroll */}
            {enCartelera.length > 0 && (
                <div className="mt-16">
                    <h2 className="text-2xl font-bold text-white mb-6">En cartelera</h2>
                    <div className="flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
                        {enCartelera.map((item) => (
                            <div key={item.id} className="min-w-[220px] w-[220px] shrink-0">
                                <CradPeliculas item={item} setSelectedPelicula={setSelectedPelicula} selectedPelicula={selectedPelicula} />
                            </div>
                        ))}
                    </div>
                </div>
            )}

        </div>
    );
}

export default Inicio