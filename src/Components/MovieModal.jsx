import { useEffect } from "react";
import "../css/MovieModal.css";
import { useMovieContext } from "../context/MovieContext";

function MovieModal({ movie, onClose }) {
    const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();

    // Close modal on Escape key press
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                onClose();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    if (!movie) return null;

    const favorite = isFavorite(movie.id);

    const handleFavoriteToggle = (e) => {
        e.stopPropagation();
        if (favorite) {
            removeFromFavorites(movie.id);
        } else {
            addToFavorites(movie);
        }
    };

    const imageSrc = movie.backdrop_path
        ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`
        : movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : null;

    return (
        <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button
                    className="modal-close-btn"
                    onClick={onClose}
                    aria-label="Close modal"
                >
                    ✕
                </button>

                {imageSrc && (
                    <div className="modal-header-image">
                        <img src={imageSrc} alt={movie.title} />
                        <div className="modal-image-gradient" />
                    </div>
                )}

                <div className="modal-body">
                    <div className="modal-title-row">
                        <h2>{movie.title}</h2>
                        <button
                            className={`modal-favorite-btn ${favorite ? "active" : ""}`}
                            onClick={handleFavoriteToggle}
                            title={favorite ? "Remove from favorites" : "Add to favorites"}
                        >
                            {favorite ? "❤️" : "🤍"}
                        </button>
                    </div>

                    <div className="modal-meta">
                        {movie.release_date && (
                            <span className="modal-badge">
                                📅 {movie.release_date.split("-")[0]}
                            </span>
                        )}
                        {movie.vote_average !== undefined && (
                            <span className="modal-badge modal-rating">
                                ⭐ {movie.vote_average.toFixed(1)} / 10
                            </span>
                        )}
                        {movie.vote_count !== undefined && (
                            <span className="modal-votes">
                                ({movie.vote_count.toLocaleString()} votes)
                            </span>
                        )}
                    </div>

                    <div className="modal-overview-section">
                        <h3>Overview</h3>
                        <p className="modal-overview">
                            {movie.overview
                                ? movie.overview
                                : "No description available for this movie."}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MovieModal;
