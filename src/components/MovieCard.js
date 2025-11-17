import React, { useState } from "react";
import "./MovieCard.css";


const MovieCard = ({ movie }) => {
  const [showTrailer, setShowTrailer] = useState(false);

  const handleMainPicClick = () => setShowTrailer(true);
  const handleClose = () => setShowTrailer(false);

  return (
    <div className="movie-card">
      <div className="poster-wrapper" onClick={handleMainPicClick}>
        <img src={movie.img} alt={movie.title} className="movie-img" />

        <div className="play-btn">▶</div>
      </div>

      <div className="card-title">{movie.title}</div>
      <div className="card-subtitle">{movie.subtitle}</div>

      {showTrailer && (
        <div className="modal-overlay">
          <div className="modal-box">
            <button className="close-btn" onClick={handleClose}>✕</button>

            {movie.trailer?.includes("youtube.com") ? (
              <iframe
                className="trailer-frame"
                src={movie.trailer.replace("watch?v=", "embed/")}
                title="YouTube Trailer"
                frameBorder="0"
                allowFullScreen
              />
            ) : (
              <video className="trailer-frame" controls src={movie.trailer}></video>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieCard;
