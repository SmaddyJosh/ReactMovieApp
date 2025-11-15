import "../css/Favorite.css"
import { useMovieContext } from "../context/MovieContext"
import MovieCard from "../Components/MovieCard"
function Favorite() {

    const { favorites } = useMovieContext()

    if (favorites) {
        return (
            <div className="favorites">
                <h2>Your favorites</h2>
                <div className="movies-grid">
                    {favorites.map(movie =>
                    (<MovieCard movie={movie} key={movie.id} />
                    ))}
                </div>
            </div>
        )
    }
        



    return (
        <div className="favorites-empty">
            <h2>No favorite movies added yet</h2>
            <p>Start adding movies to your favorite and they will appear here</p>
        </div>
    )
}  

export default Favorite