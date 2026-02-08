import { useEffect, useState } from "react";
import { Logo, Nav, NumResults, Search } from "./components/Nav";
import { Box } from "./components/Box";
import { MovieList } from "./components/Movie";
import { WatchedMoviesContainer, WatchedMoviesList, WatchedSummary } from
    "./components/WatchedMovie";
import { useFetchMovies } from "./hooks/useFetchMovies";
import { MovieDetails } from "./components/MovieDetails";

/** 
 * Componente principal de la aplicación. 
 */
export default function App() {

    // Estado para la búsqueda de películas 
    const [query, setQuery] = useState("");

    // Obtiene películas basadas en la consulta 
    const { movies, isLoading, error } = useFetchMovies(query);

    // Estado de películas vistas (almacenadas en localStorage a la vez)
    const [watched, setWatched] = useState(() => {
        try {
            const stored = localStorage.getItem("watched");
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    });

    // Guarda en localStorage cada vez que cambie watched
    useEffect(() => {
        localStorage.setItem("watched", JSON.stringify(watched));
    }, [watched]);

    // Estado para la película seleccionada 
    const [selectedId, setSelectedId] = useState(null);

    /** 
     * Maneja la selección de una película. 
     * @param {string} id - ID de la película seleccionada. 
     */
    function handleSelectMovie(id) {
        setSelectedId(id);
    }

    /** 
     * Cierra los detalles de la película. 
     */
    function handleCloseMovie() {
        setSelectedId(null);
    }
    /*
    // Se obtiene la lista de películas vistas, para filtrar y
    // dejar todas las películas menos la que se bsuca eliminar
    */
    function deleteMovie({watched, movie}) {
        const newCurrent = watched.filter((m) => m.imdbID !== movie.imdbID);
        setWatched(newCurrent);
}

    /** 
     * Agrega una película a la lista de vistas. 
     * @param {Object} movie - Película a agregar. 
     */
    function handleAddWatched(movie) {
        setWatched((watched) => [...watched, movie]);
    }

    return (
        <>
            <Nav>
                <Logo />
                <Search query={query} setQuery={setQuery} />
                <NumResults movies={movies} />
            </Nav>
            <main className="main">
                <Box>
                    {isLoading && <p className="loader">Cargando...</p>}
                    {error && <p className="error">⛔ {error}</p>}
                    <MovieList movies={movies} onSelectMovie={handleSelectMovie} />
                </Box>

                <Box>
                    <WatchedMoviesContainer>
                        {selectedId ? (
                            <MovieDetails 
                selectedId={selectedId}
                        onCloseMovie={handleCloseMovie}
                        onAddWatched={handleAddWatched}
                        watched={watched}/>
                        ) : (
                        <>
                            <WatchedSummary watched={watched} />
                            <WatchedMoviesList watched={watched} deleteMovie = {deleteMovie}/>
                        </> 
            )}
                    </WatchedMoviesContainer>
                </Box>
            </main>
        </>
    );
} 