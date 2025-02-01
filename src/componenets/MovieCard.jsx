import "../css/MovieCard.css";
import { useMovieContext } from "../Context/MovieContext";

const MovieCard = ({ movie }) => {
  const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext(); // Correct destructuring
  const favorite = isFavorite(movie.id);

  function onFavoriteClick() {
    if (favorite) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie); // Pass the entire movie object
    }
  }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} // Template literal is better
          alt={movie.title}
        />
        <div className="movie-overlay">
          <button
            className={`favorite-btn ${favorite ? "active" : ""}`} // Correct class assignment
            onClick={onFavoriteClick}
          >
            ♡
          </button>
        </div>
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date?.split("-")[0]}</p>
      </div>
    </div>
  );
};

export default MovieCard;