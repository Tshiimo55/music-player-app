import React from 'react';
import { usePlayer } from '../context/PlayerContext';
import { 
  FaPlay, 
  FaPause, 
  FaStepForward, 
  FaStepBackward,
  FaRandom,
  FaRedo
} from 'react-icons/fa';

const Controls: React.FC = () => {
  const { 
    isPlaying, 
    togglePlay, 
    next, 
    previous, 
    isShuffle, 
    toggleShuffle,
    isRepeat,
    toggleRepeat 
  } = usePlayer();

  // Keyboard shortcuts
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      
      switch (e.code) {
        case 'Space':
          e.preventDefault();
          togglePlay();
          break;
        case 'ArrowRight':
          if (e.ctrlKey) next();
          break;
        case 'ArrowLeft':
          if (e.ctrlKey) previous();
          break;
        case 'KeyS':
          if (e.ctrlKey) {
            e.preventDefault();
            toggleShuffle();
          }
          break;
        case 'KeyR':
          if (e.ctrlKey) {
            e.preventDefault();
            toggleRepeat();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, next, previous, toggleShuffle, toggleRepeat]);

  return (
    <div className="d-flex justify-content-center align-items-center gap-4">
      <button
        className={`btn-player ${isShuffle ? 'btn-active' : ''}`}
        onClick={toggleShuffle}
        aria-label={isShuffle ? 'Disable shuffle' : 'Enable shuffle'}
        title="Shuffle (Ctrl+S)"
      >
        <FaRandom size={18} />
      </button>
      
      <button
        className="btn-player"
        onClick={previous}
        aria-label="Previous track"
        title="Previous (Ctrl+Left)"
      >
        <FaStepBackward size={24} />
      </button>
      
      <button
        className="btn-player"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause' : 'Play'}
        title="Play/Pause (Space)"
      >
        {isPlaying ? <FaPause size={32} /> : <FaPlay size={32} />}
      </button>
      
      <button
        className="btn-player"
        onClick={next}
        aria-label="Next track"
        title="Next (Ctrl+Right)"
      >
        <FaStepForward size={24} />
      </button>
      
      <button
        className={`btn-player ${isRepeat ? 'btn-active' : ''}`}
        onClick={toggleRepeat}
        aria-label={isRepeat ? 'Disable repeat' : 'Enable repeat'}
        title="Repeat (Ctrl+R)"
      >
        <FaRedo size={18} />
      </button>
    </div>
  );
};

export default Controls;