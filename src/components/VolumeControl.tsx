import React from 'react';
import { usePlayer } from '../context/PlayerContext';
import { FaVolumeUp, FaVolumeMute, FaVolumeDown } from 'react-icons/fa';

const VolumeControl: React.FC = () => {
  const { volume, isMuted, setVolume, toggleMute } = usePlayer();

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
  };

  const getVolumeIcon = () => {
    if (isMuted || volume === 0) {
      return <FaVolumeMute />;
    } else if (volume < 0.5) {
      return <FaVolumeDown />;
    } else {
      return <FaVolumeUp />;
    }
  };

  return (
    <div className="d-flex align-items-center gap-2">
      <button
        className="btn-player"
        onClick={toggleMute}
        aria-label={isMuted ? 'Unmute' : 'Mute'}
      >
        {getVolumeIcon()}
      </button>
      
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={isMuted ? 0 : volume}
        onChange={handleVolumeChange}
        className="form-range volume-slider"
        aria-label="Volume control"
      />
      
      <span className="text-muted small" style={{ width: '40px' }}>
        {Math.round((isMuted ? 0 : volume) * 100)}%
      </span>
    </div>
  );
};

export default VolumeControl;