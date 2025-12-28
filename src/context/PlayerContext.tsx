 
/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, useRef, type ReactNode, useCallback } from 'react';
import type { Song } from '../data/songs';
import { songs } from '../data/songs';

interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  isShuffle: boolean;
  isRepeat: boolean;
  currentTime: number;
  favorites: number[];
}

interface PlayerContextType extends PlayerState {
  play: (song: Song) => void;
  pause: () => void;
  togglePlay: () => void;
  next: () => void;
  previous: () => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  seek: (time: number) => void;
  toggleFavorite: (songId: number) => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
};

interface PlayerProviderProps {
  children: ReactNode;
}

export const PlayerProvider: React.FC<PlayerProviderProps> = ({ children }) => {
  const [state, setState] = useState<PlayerState>({
    currentSong: songs[0],
    isPlaying: false,
    volume: 0.7,
    isMuted: false,
    isShuffle: false,
    isRepeat: false,
    currentTime: 0,
    favorites: JSON.parse(localStorage.getItem('favorites') || '[]')
  });

  const audioRef = useRef<HTMLAudioElement>(null);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(state.favorites));
  }, [state.favorites]);

  // Audio control functions
  const play = useCallback((song: Song) => {
    setState(prev => ({ ...prev, currentSong: song, isPlaying: true }));
    if (audioRef.current) {
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play().catch(error => {
            console.error('Error playing audio:', error);
            setState(prev => ({ ...prev, isPlaying: false }));
          });
        }
      }, 100);
    }
  }, []);

  const pause = useCallback(() => {
    setState(prev => ({ ...prev, isPlaying: false }));
    audioRef.current?.pause();
  }, []);

  const togglePlay = useCallback(() => {
    if (state.isPlaying) {
      pause();
    } else {
      if (audioRef.current) {
        setState(prev => ({ ...prev, isPlaying: true }));
        audioRef.current.play().catch(error => {
          console.error('Error playing audio:', error);
          setState(prev => ({ ...prev, isPlaying: false }));
        });
      }
    }
  }, [state.isPlaying, pause]);

  const getNextSong = useCallback(() => {
    if (!state.currentSong) return songs[0];
    
    const currentIndex = songs.findIndex(s => s.id === state.currentSong!.id);
    if (state.isShuffle) {
      let randomIndex;
      do {
        randomIndex = Math.floor(Math.random() * songs.length);
      } while (randomIndex === currentIndex && songs.length > 1);
      return songs[randomIndex];
    }
    return songs[(currentIndex + 1) % songs.length];
  }, [state.currentSong, state.isShuffle]);

  const getPreviousSong = useCallback(() => {
    if (!state.currentSong) return songs[0];
    
    const currentIndex = songs.findIndex(s => s.id === state.currentSong!.id);
    const prevIndex = currentIndex === 0 ? songs.length - 1 : currentIndex - 1;
    return songs[prevIndex];
  }, [state.currentSong]);

  const next = useCallback(() => {
    const nextSong = getNextSong();
    play(nextSong);
  }, [getNextSong, play]);

  const previous = useCallback(() => {
    const prevSong = getPreviousSong();
    play(prevSong);
  }, [getPreviousSong, play]);

  const toggleShuffle = useCallback(() => {
    setState(prev => ({ ...prev, isShuffle: !prev.isShuffle }));
  }, []);

  const toggleRepeat = useCallback(() => {
    setState(prev => ({ ...prev, isRepeat: !prev.isRepeat }));
  }, []);

  const setVolume = useCallback((volume: number) => {
    const newVolume = Math.max(0, Math.min(1, volume));
    setState(prev => ({ ...prev, volume: newVolume, isMuted: newVolume === 0 }));
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  }, []);

  const toggleMute = useCallback(() => {
    if (audioRef.current) {
      const newIsMuted = !state.isMuted;
      if (newIsMuted) {
        audioRef.current.volume = 0;
      } else {
        audioRef.current.volume = state.volume;
      }
      setState(prev => ({ ...prev, isMuted: newIsMuted }));
    }
  }, [state.isMuted, state.volume]);

  const seek = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setState(prev => ({ ...prev, currentTime: time }));
    }
  }, []);

  const toggleFavorite = useCallback((songId: number) => {
    setState(prev => ({
      ...prev,
      favorites: prev.favorites.includes(songId)
        ? prev.favorites.filter(id => id !== songId)
        : [...prev.favorites, songId]
    }));
  }, []);

  // Audio event handlers
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setState(prev => ({ ...prev, currentTime: audio.currentTime }));
    };

    const handleEnded = () => {
      if (state.isRepeat) {
        audio.currentTime = 0;
        audio.play().catch(error => {
          console.error('Error replaying audio:', error);
        });
      } else {
        next();
      }
    };

    const handleError = (error: Event) => {
      console.error('Audio error:', error);
      setState(prev => ({ ...prev, isPlaying: false }));
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, [state.isRepeat, next]);

  return (
    <PlayerContext.Provider
      value={{
        ...state,
        play,
        pause,
        togglePlay,
        next,
        previous,
        toggleShuffle,
        toggleRepeat,
        setVolume,
        toggleMute,
        seek,
        toggleFavorite,
        audioRef
      }}
    >
      {children}
      <audio
        ref={audioRef}
        src={state.currentSong?.audioUrl}
        onPlay={() => setState(prev => ({ ...prev, isPlaying: true }))}
        onPause={() => setState(prev => ({ ...prev, isPlaying: false }))}
        onError={() => setState(prev => ({ ...prev, isPlaying: false }))}
      />
    </PlayerContext.Provider>
  );
};