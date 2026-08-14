import { useState } from "react";
import { Link } from "react-router-dom";
import { useFavoritos } from "../hooks/useFavoritos";
import CardPeliculas from "../components/CardPeliculas";
import CardTv from "../components/CardTv";

const Favoritos = () => {
    // Leemos los favoritos del contexto global (se actualizan solos)
    const { favoritos } = useFavoritos();

    // Estados para los modales: separados por tipo para no pisarse entre sí
    const [peliculaSeleccionada, setPeliculaSeleccionada] = useState(null);
    const [serieSeleccionada, setSerieSeleccionada] = useState(null);

    // Separamos los favoritos en películas y series según el "tipo"
    const peliculas = favoritos.filter((f) => f.tipo === 'movie');
    const series = favoritos.filter((f) => f.tipo === 'tv');

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <h1 className="text-3xl font-bold text-white mb-2">Mis Favoritos</h1>
            <p className="text-gray-400 mb-8">
                Las películas y series que guardaste con el corazón ❤️
            </p>

            {/* Si no hay favoritos, mostramos un mensaje amigable */}
            {favoritos.length === 0 ? (
                <div className="text-center py-20">
                    <svg className="w-16 h-16 mx-auto text-gray-700 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <h2 className="text-xl font-bold text-white mb-2">Aún no tienes favoritos</h2>
                    <p className="text-gray-400 mb-6">
                        Pulsa el corazón ❤️ en cualquier película o serie y se guardará aquí.
                    </p>
                    <Link to="/" className="bg-blue-600 hover:bg-blue-500 text-white font-medium py-2 px-6 rounded-xl transition-colors shadow-lg shadow-blue-500/20">
                        Ver películas
                    </Link>
                </div>
            ) : (
                <>
                    {/* Sección de películas favoritas */}
                    {peliculas.length > 0 && (
                        <section className="mb-12">
                            <h2 className="text-2xl font-bold text-white mb-6">Películas</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                {peliculas.map((pelicula) => (
                                    <CardPeliculas
                                        key={pelicula.id}
                                        item={pelicula}
                                        setSelectedPelicula={setPeliculaSeleccionada}
                                        selectedPelicula={peliculaSeleccionada}
                                    />
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Sección de series favoritas */}
                    {series.length > 0 && (
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-6">Series</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                {series.map((serie) => (
                                    <CardTv
                                        key={serie.id}
                                        item={serie}
                                        setSelectedPelicula={setSerieSeleccionada}
                                        selectedPelicula={serieSeleccionada}
                                    />
                                ))}
                            </div>
                        </section>
                    )}
                </>
            )}
        </div>
    );
};

export default Favoritos;
