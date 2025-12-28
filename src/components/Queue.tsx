import React from 'react';
import { usePlayer } from '../context/PlayerContext';
import { songs } from '../data/songs';
import { FaList, FaTimes, FaPlay } from 'react-icons/fa';

const Queue: React.FC = () => {
  const { currentSong, play } = usePlayer();
  const [showQueue, setShowQueue] = React.useState(false);
  const [queue, setQueue] = React.useState(songs.slice(1, 6));

  const addToQueue = (songId: number) => {
    const songToAdd = songs.find(s => s.id === songId);
    if (songToAdd) {
      setQueue(prev => [...prev, songToAdd]);
    }
  };

  const removeFromQueue = (index: number) => {
    setQueue(prev => prev.filter((_, i) => i !== index));
  };

  const playNext = (songId: number) => {
    const songToPlay = songs.find(s => s.id === songId);
    if (songToPlay) {
      play(songToPlay);
    }
  };

  return (
    <>
      <button
        className="btn btn-outline-light position-fixed bottom-0 end-0 m-3 d-flex align-items-center gap-2"
        style={{ zIndex: 1000 }}
        onClick={() => setShowQueue(true)}
      >
        <FaList />
        <span>Queue ({queue.length})</span>
      </button>

      {showQueue && (
        <div className="position-fixed top-0 end-0 h-100 w-100 w-md-50 bg-dark bg-opacity-95 p-4 shadow-lg"
             style={{ zIndex: 2000, overflowY: 'auto' }}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="text-white">Queue</h4>
            <button className="btn btn-outline-light" onClick={() => setShowQueue(false)}>
              <FaTimes />
            </button>
          </div>

          {currentSong && (
            <div className="mb-4">
              <h6 className="text-muted mb-3">Now Playing</h6>
              <div className="bg-dark bg-opacity-50 rounded p-3 d-flex align-items-center">
                <img 
                  src={currentSong.albumArt} 
                  alt="Album"
                  className="rounded me-3"
                  style={{ width: '50px', height: '50px' }}
                />
                <div className="flex-grow-1">
                  <div className="text-white fw-medium">{currentSong.title}</div>
                  <div className="text-muted small">{currentSong.artist}</div>
                </div>
                <div className="text-success small">▶ Playing</div>
              </div>
            </div>
          )}

          <div className="mb-4">
            <h6 className="text-muted mb-3">Next Up</h6>
            <div className="list-group">
              {queue.map((song, index) => (
                <div key={song.id} className="list-group-item bg-transparent border-secondary text-white d-flex align-items-center">
                  <span className="text-muted me-3">{index + 1}</span>
                  <img 
                    src={song.albumArt} 
                    alt="Album"
                    className="rounded me-3"
                    style={{ width: '40px', height: '40px' }}
                  />
                  <div className="flex-grow-1">
                    <div className="fw-medium">{song.title}</div>
                    <div className="text-muted small">{song.artist}</div>
                  </div>
                  <div className="d-flex gap-2">
                    <button 
                      className="btn btn-link text-success p-0"
                      onClick={() => playNext(song.id)}
                    >
                      <FaPlay />
                    </button>
                    <button 
                      className="btn btn-link text-danger p-0"
                      onClick={() => removeFromQueue(index)}
                    >
                      <FaTimes />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h6 className="text-muted mb-3">Add to Queue</h6>
            <div className="row g-2">
              {songs.filter(s => !queue.find(q => q.id === s.id) && s.id !== currentSong?.id)
                .slice(0, 4).map(song => (
                <div key={song.id} className="col-6">
                  <button 
                    className="btn btn-dark w-100 text-start p-2"
                    onClick={() => addToQueue(song.id)}
                  >
                    <div className="d-flex align-items-center">
                      <img 
                        src={song.albumArt} 
                        alt="Album"
                        className="rounded me-2"
                        style={{ width: '30px', height: '30px' }}
                      />
                      <div>
                        <div className="small text-white">{song.title}</div>
                        <div className="text-muted small">{song.artist}</div>
                      </div>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Queue;