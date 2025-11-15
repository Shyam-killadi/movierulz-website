import React, { useState } from "react";

const MovieCard = ({ movie }) => {
  const [showTrailer, setShowTrailer] = useState(false);

  const handleMainPicClick = () => setShowTrailer(true);
  const handleClose = () => setShowTrailer(false);

  return (
    <div className="card">
      <div 
        className="main-poster" 
        style={{position: 'relative', cursor: 'pointer'}}
        onClick={handleMainPicClick}
      >
        <img src={movie.img} alt={movie.title} style={{width: '100%'}} />
        <div style={{
          position: "absolute",
          bottom: "10px",
          right: "10px",
          background: "rgba(0,0,0,0.6)",
          color: "#fff",
          borderRadius: "50%",
          padding: "8px"
        }}>
          ▶
        </div>
      </div>
      <div className="card-title">{movie.title}</div>
      <div className="card-subtitle">{movie.subtitle}</div>

      {showTrailer && (
        <div className="modal" style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(13,13,13,0.85)",
          display: "flex", alignItems: "center", justifyContent: "center",
          zIndex: 2000
        }}>
          <div style={{background: "#222", padding: "15px", borderRadius: "12px", maxWidth: 420, position: "relative"}}>
            <button onClick={handleClose} style={{
              position: "absolute", top: 10, right: 25, color: "#fff", fontSize: 22, border: "none", background: "none", borderRadius: 4
            }}>
              ×
            </button>
            {movie.trailer?.includes("youtube.com") ? (
              <iframe
                width="380"
                height="215"
                src={movie.trailer.replace("watch?v=", "embed/")}
                title="YouTube Trailer"
                frameBorder="0"
                allowFullScreen
              />
            ) : (
              <video width="380" height="215" controls src={movie.trailer}></video>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieCard;
