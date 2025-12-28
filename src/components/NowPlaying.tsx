import React from 'react';
import { usePlayer } from '../context/PlayerContext';
import { FaHeart, FaRegHeart, FaPlay, FaPause, FaStepForward, FaStepBackward } from 'react-icons/fa';

const NowPlaying: React.FC = () => {
  const { currentSong, isPlaying, toggleFavorite, favorites, togglePlay, next, previous } = usePlayer();

  if (!currentSong) {
    return (
      <div className="text-center p-5">
        <div className="mb-3">
          <div className="bg-dark bg-opacity-50 rounded-circle d-inline-flex align-items-center justify-content-center" 
               style={{ width: '200px', height: '200px' }}>
            <FaPlay size={48} className="text-muted" />
          </div>
        </div>
        <h4 className="text-white">No song selected</h4>
        <p className="text-muted">Select a song to start playing</p>
      </div>
    );
  }

  const isFavorite = favorites.includes(currentSong.id);

  return (
    <div className="p-4">
      <div className="row align-items-center">
        <div className="col-md-5 mb-4 mb-md-0">
          <div className="position-relative">
            <img 
              src={currentSong.albumArt} 
              alt={`${currentSong.album} album cover`}
              className="img-fluid rounded shadow-lg"
              style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover' }}
            />
            <div className="position-absolute bottom-0 start-0 right-0 m-3 d-flex gap-2">
              <button
                className="btn btn-outline-light rounded-circle d-flex align-items-center justify-content-center"
                style={{ width: '44px', height: '44px' }}
                onClick={previous}
                aria-label="Previous"
              >
                <FaStepBackward />
              </button>
              <button
                className="btn btn-success rounded-circle d-flex align-items-center justify-content-center"
                style={{ width: '56px', height: '56px' }}
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <FaPause size={24} /> : <FaPlay size={24} />}
              </button>
              <button
                className="btn btn-outline-light rounded-circle d-flex align-items-center justify-content-center"
                style={{ width: '44px', height: '44px' }}
                onClick={next}
                aria-label="Next"
              >
                <FaStepForward />
              </button>
            </div>
          </div>
        </div>
        
        <div className="col-md-7">
          <div className="d-flex align-items-start justify-content-between mb-3">
            <div>
              <small className="text-success fw-bold">NOW PLAYING</small>
              <h1 className="text-white mt-1 mb-2">{currentSong.title}</h1>
              <h4 className="text-muted mb-3">
                {currentSong.artist} • {currentSong.album}
              </h4>
              
              <div className="d-flex align-items-center gap-3 mb-3">
                <button
                  className="btn btn-outline-success btn-sm"
                  onClick={() => {
                    // Add to queue functionality
                    alert(`Added "${currentSong.title}" to queue`);
                  }}
                >
                  Add to Queue
                </button>
                <button
                  className="btn btn-outline-light btn-sm"
                  onClick={() => {
                    // Share functionality
                    alert(`Share "${currentSong.title}" by ${currentSong.artist}`);
                  }}
                >
                  Share
                </button>
              </div>
            </div>
            
            <button
              className="btn btn-link text-decoration-none p-0 ms-3"
              onClick={() => toggleFavorite(currentSong.id)}
              aria-label={isFavorite ? `Remove ${currentSong.title} from favorites` : `Add ${currentSong.title} to favorites`}
            >
              {isFavorite ? (
                <FaHeart className="text-danger" size={28} />
              ) : (
                <FaRegHeart className="text-muted" size={28} />
              )}
            </button>
          </div>
          
          <div className="mt-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="text-muted">Song Progress</span>
              <span className="text-white fw-medium">
                {Math.floor(currentSong.duration / 60)}:
                {(currentSong.duration % 60).toString().padStart(2, '0')}
              </span>
            </div>
            
            <div className="row mb-4">
              <div className="col-4">
                <div className="text-center p-2 bg-dark bg-opacity-50 rounded">
                  <div className="text-muted small">BPM</div>
                  <div className="text-white fw-bold">128</div>
                </div>
              </div>
              <div className="col-4">
                <div className="text-center p-2 bg-dark bg-opacity-50 rounded">
                  <div className="text-muted small">Key</div>
                  <div className="text-white fw-bold">C#m</div>
                </div>
              </div>
              <div className="col-4">
                <div className="text-center p-2 bg-dark bg-opacity-50 rounded">
                  <div className="text-muted small">Year</div>
                  <div className="text-white fw-bold">2021</div>
                </div>
              </div>
            </div>
            
            <div className="mt-4">
              <div className="text-muted small mb-2">Tags</div>
              <div className="d-flex flex-wrap gap-2">
                <span className="badge bg-dark bg-opacity-75 text-white px-3 py-2">Pop</span>
                <span className="badge bg-dark bg-opacity-75 text-white px-3 py-2">Chart</span>
                <span className="badge bg-dark bg-opacity-75 text-white px-3 py-2">Top 100</span>
                <span className="badge bg-dark bg-opacity-75 text-white px-3 py-2">Dance</span>
                <span className="badge bg-dark bg-opacity-75 text-white px-3 py-2">Radio Hit</span>
              </div>
            </div>
            
            <div className="mt-4">
              <div className="text-muted small mb-2">Lyrics Preview</div>
              <div className="bg-dark bg-opacity-50 rounded p-3">
                <p className="text-white mb-0">
                  "Cause you said forever, now I drive alone past your street..."
                </p>
                <button className="btn btn-link text-success p-0 mt-2">
                  View Full Lyrics →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NowPlaying;