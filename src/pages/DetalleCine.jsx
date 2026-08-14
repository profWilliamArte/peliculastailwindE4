import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import CardPeliculas from '../components/CardPeliculas'

const DetalleCine = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [pelicula, setPelicula] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    // Tráiler: guarda el key del video y si el modal está abierto
    const [trailer, setTrailer] = useState(null)
    const [verTrailer, setVerTrailer] = useState(false)
    // Reparto: actores y sus personajes
    const [reparto, setReparto] = useState([])
    // Películas del actor: actor seleccionado y su lista de películas
    const [actorSeleccionado, setActorSeleccionado] = useState(null)
    const [peliculasActor, setPeliculasActor] = useState([])
    const [cargandoActor, setCargandoActor] = useState(false)
    // Películas similares: recomendaciones basadas en esta película
    const [similares, setSimilares] = useState([])
    // Modal de las tarjetas (mismo estado que usa CardPeliculas)
    const [selectedPelicula, setSelectedPelicula] = useState(null)
    // Pestañas: cuál sección extra se muestra (reparto o similares)
    const [tabActiva, setTabActiva] = useState('reparto')

    useEffect(() => {
        const controller = new AbortController();

        const fetchDetalle = async () => {
            try {
                setLoading(true)
                const response = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-ES`, { signal: controller.signal })
                if (!response.ok) {
                    throw new Error('No se pudo cargar la información de la película')
                }
                const data = await response.json()
                setPelicula(data)
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setError(err.message)
                }
            } finally {
                setLoading(false)
            }
        }

        if (id) {
            fetchDetalle()
        }

        return () => controller.abort(); // Cleanup de la petición
    }, [id])

    // Tráiler: busca el video en el endpoint /videos
    useEffect(() => {
        const controller = new AbortController();

        const fetchTrailer = async () => {
            try {
                const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-ES`, { signal: controller.signal })
                if (!response.ok) {
                    throw new Error('No se pudo cargar el tráiler')
                }
                const data = await response.json()
                // Filtramos: solo videos de YouTube y de tipo "Trailer"
                const trailerYoutube = data.results.find(
                    (video) => video.site === 'YouTube' && video.type === 'Trailer'
                )
                setTrailer(trailerYoutube ? trailerYoutube.key : null)
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setTrailer(null) // Si falla, no mostramos el botón
                }
            }
        }

        if (id) {
            fetchTrailer()
        }

        return () => controller.abort(); // Cleanup de la petición
    }, [id])

    // Reparto: busca los actores en el endpoint /credits
    useEffect(() => {
        const controller = new AbortController();

        const fetchReparto = async () => {
            try {
                const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/credits?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-ES`, { signal: controller.signal })
                if (!response.ok) {
                    throw new Error('No se pudo cargar el reparto')
                }
                const data = await response.json()
                setReparto(data.cast)
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setReparto([]) // Si falla, dejamos la lista vacía (no se muestra la sección)
                }
            }
        }

        if (id) {
            fetchReparto()
        }

        return () => controller.abort(); // Cleanup de la petición
    }, [id])

    // Películas del actor: al seleccionar un actor, buscamos dónde participó
    useEffect(() => {
        if (!actorSeleccionado) return // Si no hay actor seleccionado, no hacemos nada

        const controller = new AbortController();

        const fetchPeliculasActor = async () => {
            try {
                setCargandoActor(true)
                const response = await fetch(`https://api.themoviedb.org/3/person/${actorSeleccionado.id}/credits?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-ES&sort_by=popularity.desc`, { signal: controller.signal })
                if (!response.ok) {
                    throw new Error('No se pudieron cargar las películas del actor')
                }
                const data = await response.json()
                // Solo películas: las series usan "name" en vez de "title"
                setPeliculasActor(data.cast.filter(item => item.title))
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setPeliculasActor([])
                }
            } finally {
                setCargandoActor(false)
            }
        }

        fetchPeliculasActor()

        return () => controller.abort(); // Cleanup de la petición
    }, [actorSeleccionado])

    // Películas similares: busca recomendaciones en el endpoint /similar
    useEffect(() => {
        const controller = new AbortController();

        const fetchSimilares = async () => {
            try {
                const response = await fetch(`https://api.themoviedb.org/3/movie/${id}/similar?api_key=ecbcdcf9044928d12b179d9153f5a269&language=es-ES`, { signal: controller.signal })
                if (!response.ok) {
                    throw new Error('No se pudieron cargar las películas similares')
                }
                const data = await response.json()
                setSimilares(data.results)
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setSimilares([]) // Si falla, no se muestra la sección
                }
            }
        }

        if (id) {
            fetchSimilares()
        }

        return () => controller.abort(); // Cleanup de la petición
    }, [id])

    if (loading) {
        return (
            <div className="min-h-[80vh] flex flex-col justify-center items-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
                <p className="text-blue-400">Cargando detalles...</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="min-h-[80vh] flex justify-center items-center">
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-8 rounded-xl max-w-md text-center">
                    <h2 className="text-2xl font-bold mb-4">Error</h2>
                    <p>{error}</p>
                    <Link to="/" className="inline-block mt-6 px-6 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors">Volver al inicio</Link>
                </div>
            </div>
        )
    }

    if (!pelicula) return null;

    return (
        <div className="relative min-h-screen pb-12">
            {/* Backdrop Background */}
            <div
                className="absolute top-0 left-0 w-full h-[60vh] opacity-20 z-0"
                style={{
                    backgroundImage: `url(https://image.tmdb.org/t/p/original${pelicula.backdrop_path})`,
                    backgroundPosition: 'center top',
                    backgroundSize: 'cover'
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/80 to-transparent"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-16">
                <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 bg-gray-900/50 px-4 py-2 rounded-lg border border-gray-800 backdrop-blur-sm">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Volver
                </button>

                <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
                    {/* Poster */}
                    <div className="w-full md:w-1/3 lg:w-1/4 shrink-0 mx-auto md:mx-0 max-w-xs">
                        <img
                            src={`https://image.tmdb.org/t/p/w500${pelicula.poster_path}`}
                            alt={pelicula.title}
                            className="w-full rounded-2xl shadow-2xl shadow-black/50 border border-gray-800"
                        />
                    </div>

                    {/* Contenido */}
                    <div className="w-full md:w-2/3 lg:w-3/4 flex flex-col justify-center mt-4 md:mt-0">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 shadow-sm">
                            {pelicula.title}
                        </h1>
                        {pelicula.tagline && (
                            <p className="text-xl text-gray-400 italic mb-6">"{pelicula.tagline}"</p>
                        )}

                        <div className="flex flex-wrap items-center gap-4 mb-8 text-sm">
                            <span className="bg-yellow-500/20 text-yellow-500 font-bold px-3 py-1.5 rounded-lg border border-yellow-500/30 flex items-center gap-1">
                                <span>★</span> {pelicula.vote_average?.toFixed(1)}
                            </span>
                            {pelicula.runtime > 0 && (
                                <span className="text-gray-300 bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-700">
                                    {pelicula.runtime} min
                                </span>
                            )}
                            <span className="text-gray-400">
                                {new Date(pelicula.release_date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
                            </span>
                            {/* Botón: solo aparece si existe tráiler */}
                            {trailer && (
                                <button
                                    onClick={() => setVerTrailer(true)}
                                    className="bg-red-600 hover:bg-red-500 text-white font-medium px-4 py-1.5 rounded-lg border border-red-500/30 flex items-center gap-2 transition-colors"
                                >
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                    Ver tráiler
                                </button>
                            )}
                        </div>

                        <div className="mb-8">
                            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                                <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Sinopsis
                            </h3>
                            <p className="text-gray-300 leading-relaxed text-lg max-w-4xl">
                                {pelicula.overview || 'No hay sinopsis disponible para esta película.'}
                            </p>
                        </div>

                        <div>
                            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Géneros</h3>
                            <div className="flex flex-wrap gap-2">
                                {pelicula.genres?.map(g => (
                                    <span key={g.id} className="bg-blue-600/20 text-blue-400 px-3 py-1.5 rounded-lg border border-blue-600/30 text-sm font-medium">
                                        {g.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Barra de pestañas: Reparto | Similares */}
                <div className="mt-12 flex gap-2 border-b border-gray-800">
                    <button
                        onClick={() => setTabActiva('reparto')}
                        className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors border-b-2 ${tabActiva === 'reparto' ? 'text-blue-400 border-blue-500' : 'text-gray-400 border-transparent hover:text-gray-200'}`}
                    >
                        Reparto
                    </button>
                    <button
                        onClick={() => setTabActiva('similares')}
                        className={`px-4 py-2 rounded-t-lg text-sm font-medium transition-colors border-b-2 ${tabActiva === 'similares' ? 'text-blue-400 border-blue-500' : 'text-gray-400 border-transparent hover:text-gray-200'}`}
                    >
                        Películas similares
                    </button>
                </div>

                {/* Reparto: actores con sus fotos y personajes */}
                {tabActiva === 'reparto' && reparto.length > 0 && (
                    <div className="mt-6">
                        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                            <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            Reparto
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                            {reparto.map((actor) => (
                                <div key={actor.id} className="flex flex-col items-center text-center">
                                    {actor.profile_path ? (
                                        <img
                                            src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                                            alt={actor.name}
                                            className="w-24 h-24 rounded-full object-cover border-2 border-gray-700"
                                        />
                                    ) : (
                                        /* Actor sin foto: círculo gris con sus iniciales */
                                        <div className="w-24 h-24 rounded-full bg-gray-800 border-2 border-gray-700 flex items-center justify-center text-gray-400 font-bold text-xl">
                                            {actor.name.split(' ').map(palabra => palabra[0]).slice(0, 2).join('')}
                                        </div>
                                    )}
                                    <p className="text-white font-medium text-sm mt-3 line-clamp-1" title={actor.name}>
                                        {actor.name}
                                    </p>
                                    <p className="text-gray-400 text-xs mt-1 line-clamp-2" title={actor.character}>
                                        {actor.character || 'Sin personaje'}
                                    </p>
                                    {/* Botón: abre el modal con las películas del actor */}
                                    <button
                                        onClick={() => setActorSeleccionado(actor)}
                                        className="mt-2 text-xs bg-gray-800 hover:bg-gray-700 text-white font-medium px-3 py-1 rounded-lg border border-gray-700 transition-colors"
                                    >
                                        Ver películas
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Películas similares: recomendaciones de la API */}
                {tabActiva === 'similares' && similares.length > 0 && (
                    <div className="mt-6">
                        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                            <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                            Películas similares
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {similares.map((item) => (
                                <CardPeliculas key={item.id} item={item} setSelectedPelicula={setSelectedPelicula} selectedPelicula={selectedPelicula} />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Modal: películas del actor seleccionado */}
            {actorSeleccionado && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                    onClick={() => setActorSeleccionado(null)}
                >
                    <div
                        className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setActorSeleccionado(null)}
                            className="absolute top-4 right-4 z-20 bg-black/50 hover:bg-black/80 text-white rounded-full p-2 transition-colors backdrop-blur-md"
                        >
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        {/* Cabecera con la foto y el nombre del actor */}
                        <div className="flex items-center gap-4 p-6 border-b border-gray-800 shrink-0 pr-16">
                            {actorSeleccionado.profile_path ? (
                                <img
                                    src={`https://image.tmdb.org/t/p/w185${actorSeleccionado.profile_path}`}
                                    alt={actorSeleccionado.name}
                                    className="w-16 h-16 rounded-full object-cover border-2 border-gray-700"
                                />
                            ) : (
                                <div className="w-16 h-16 rounded-full bg-gray-800 border-2 border-gray-700 flex items-center justify-center text-gray-400 font-bold text-xl">
                                    {actorSeleccionado.name.split(' ').map(palabra => palabra[0]).slice(0, 2).join('')}
                                </div>
                            )}
                            <div>
                                <h3 className="text-2xl font-bold text-white">{actorSeleccionado.name}</h3>
                                <p className="text-gray-400 text-sm">Películas en las que participó</p>
                            </div>
                        </div>

                        {/* Lista de películas del actor */}
                        <div className="p-6 overflow-y-auto custom-scrollbar">
                            {cargandoActor ? (
                                <div className="flex justify-center items-center py-10">
                                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
                                </div>
                            ) : peliculasActor.length === 0 ? (
                                <p className="text-gray-400 text-center py-10">No se encontraron películas.</p>
                            ) : (
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                    {peliculasActor.map((movie) => (
                                        <Link
                                            key={movie.id}
                                            to={`/detalle-cine/${movie.id}`}
                                            className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-gray-600 hover:-translate-y-1 transition-all duration-300"
                                        >
                                            {movie.poster_path ? (
                                                <img
                                                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                                    alt={movie.title}
                                                    className="w-full aspect-[2/3] object-cover"
                                                />
                                            ) : (
                                                <div className="w-full aspect-[2/3] bg-gray-700 flex items-center justify-center text-gray-400 text-sm p-4 text-center">
                                                    Sin imagen
                                                </div>
                                            )}
                                            <div className="p-3">
                                                <p className="text-white text-sm font-medium line-clamp-1" title={movie.title}>
                                                    {movie.title}
                                                </p>
                                                <p className="text-gray-400 text-xs mt-1">
                                                    {movie.release_date ? movie.release_date.slice(0, 4) : 'Año desconocido'}
                                                </p>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Modal del tráiler: se abre al pulsar "Ver tráiler" */}
            {verTrailer && trailer && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                    onClick={() => setVerTrailer(false)}
                >
                    <div
                        className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setVerTrailer(false)}
                            className="absolute top-4 right-4 z-20 bg-black/50 hover:bg-black/80 text-white rounded-full p-2 transition-colors backdrop-blur-md"
                        >
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <div className="aspect-video">
                            <iframe
                                src={`https://www.youtube.com/embed/${trailer}`}
                                title="Tráiler de la película"
                                className="w-full h-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default DetalleCine