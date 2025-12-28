/* eslint-disable react-hooks/set-state-in-effect */
import React, { useRef, useState, useEffect } from 'react';
import { usePlayer } from '../context/PlayerContext';

const ProgressBar: React.FC = () => {
  const { currentTime, seek, audioRef } = usePlayer();
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [duration, setDuration] = useState(0);
  const [progressPercentage, setProgressPercentage] = useState(0);

  // Update duration when audio metadata is loaded
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
    };

    const handleTimeUpdate = () => {
      const currentDuration = audio.duration || 0;
      setDuration(currentDuration);
      if (currentDuration > 0) {
        setProgressPercentage((audio.currentTime / currentDuration) * 100);
      }
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);

    // Initialize duration
    if (audio.duration) {
      setDuration(audio.duration);
    }

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [audioRef]);

  // Update progress percentage when currentTime changes
  useEffect(() => {
    if (duration > 0) {
      setProgressPercentage((currentTime / duration) * 100);
    }
  }, [currentTime, duration]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current || !audioRef.current) return;
    
    const rect = progressBarRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const audioDuration = audioRef.current.duration || 0;
    const newTime = percentage * audioDuration;
    
    seek(newTime);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const change = e.key === 'ArrowLeft' ? -5 : 5;
      const newTime = Math.max(0, Math.min(duration, currentTime + change));
      seek(newTime);
    }
  };

  return (
    <div className="d-flex align-items-center gap-3">
      <span className="text-muted small">{formatTime(currentTime)}</span>
      
      <div 
        ref={progressBarRef}
        className="progress-bar flex-grow-1"
        onClick={handleClick}
        role="slider"
        aria-label="Progress bar"
        aria-valuemin={0}
        aria-valuemax={duration}
        aria-valuenow={currentTime}
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        <div 
          className="progress"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
      
      <span className="text-muted small">{formatTime(duration)}</span>
    </div>
  );
};

export default ProgressBar;