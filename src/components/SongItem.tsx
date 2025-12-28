import React from 'react';
import type { Song } from '../data/songs';
import { usePlayer } from '../context/PlayerContext';
import { FaHeart, FaRegHeart, FaPlay, FaPause } from 'react-icons/fa';

interface SongItemProps {
  song: Song;
}

const SongItem: React.FC<SongItemProps> = ({ song }) => {
  const { 
    currentSong, 
    isPlaying, 
    play, 
    toggleFavorite, 
    favorites 
  } = usePlayer();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const isCurrentSong = currentSong?.id === song.id;
  const isFavorite = favorites.includes(song.id);

  return (
    <div 
      className={`d-flex align-items-center p-3 song-item ${isCurrentSong ? 'bg-success bg-opacity-10 border-start border-success border-3' : ''}`}
      onClick={() => play(song)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && play(song)}
      aria-label={`Play ${song.title} by ${song.artist}`}
    >
      <div className="position-relative me-3 flex-shrink-0">
        <img 
          src={song.albumArt} 
          alt={`${song.album} album cover`}
          className="rounded"
          style={{ width: '50px', height: '50px', objectFit: 'cover' }}
        />
        {isCurrentSong && isPlaying && (
          <div className="position-absolute top-50 start-50 translate-middle">
            <FaPause className="text-success" size={12} />
          </div>
        )}
      </div>
      
      <div className="flex-grow-1 me-3">
        <div className={`fw-medium ${isCurrentSong ? 'text-success' : 'text-white'}`}>
          {song.title}
        </div>
        <div className="text-muted small">{song.artist}</div>
        <div className="text-muted small">{song.album}</div>
      </div>
      
      <div className="d-flex align-items-center gap-3">
        <button
          className="btn btn-link text-decoration-none p-0"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(song.id);
          }}
          aria-label={isFavorite ? `Remove ${song.title} from favorites` : `Add ${song.title} to favorites`}
        >
          {isFavorite ? (
            <FaHeart className="text-danger" size={18} />
          ) : (
            <FaRegHeart className="text-muted" size={18} />
          )}
        </button>
        
        <div className="text-muted small" style={{ minWidth: '45px' }}>
          {formatTime(song.duration)}
        </div>
        
        <button
          className="btn btn-link text-decoration-none p-0"
          onClick={(e) => {
            e.stopPropagation();
            play(song);
          }}
          aria-label={`Play ${song.title}`}
        >
          {isCurrentSong && isPlaying ? (
            <FaPause className="text-success" />
          ) : (
            <FaPlay className="text-muted" />
          )}
        </button>
      </div>
    </div>
  );
};

export default SongItem;