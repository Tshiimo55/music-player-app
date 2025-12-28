/* eslint-disable react-hooks/static-components */
import React, { useState } from 'react';
import { songs } from '../data/songs';
import { playlists } from '../data/playlists';
import SongItem from './SongItem';
import { usePlayer } from '../context/PlayerContext';
import { 
  FaSpotify, FaHome, FaSearch, FaBook, FaPlus, FaHeart, 
  FaFire, FaUmbrellaBeach, FaDumbbell, FaGlassCheers, 
  FaGraduationCap, FaCar, FaUser, FaCog, FaSignOutAlt
} from 'react-icons/fa';
import { MdLibraryMusic } from 'react-icons/md';

type ViewType = 'home' | 'search' | 'library' | 'playlist' | 'favorites' | 'profile';

interface SidebarProps {
  onNavigate?: (view: 'player' | 'profile') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onNavigate }) => {
  const { favorites, play } = usePlayer();
  const [activeView, setActiveView] = useState<ViewType>('home');
  const [selectedPlaylist, setSelectedPlaylist] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreatePlaylist, setShowCreatePlaylist] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const favoriteSongs = songs.filter(song => favorites.includes(song.id));

  // Filter songs based on search
  const filteredSongs = songs.filter(song =>
    song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.album.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get songs for selected playlist
  const getPlaylistSongs = (playlistId: number) => {
    switch(playlistId) {
      case 1: // Today's Top Hits
        return songs.slice(0, 5);
      case 2: // Chill Vibes
        return songs.filter(s => ['Blinding Lights', 'Stay', 'Save Your Tears'].includes(s.title));
      case 3: // Workout Mix
        return songs.filter(s => ['good 4 u', 'Industry Baby', 'Heat Waves'].includes(s.title));
      case 4: // Party Anthems
        return songs.filter(s => ['Levitating', 'Industry Baby', 'Blinding Lights'].includes(s.title));
      case 5: // Study Focus
        return songs.filter(s => ['Stay', 'Save Your Tears', 'Shivers'].includes(s.title));
      default:
        return songs.slice(0, 3);
    }
  };

  const handlePlayAllFavorites = () => {
    if (favoriteSongs.length > 0) {
      play(favoriteSongs[0]);
    }
  };

  const handlePlayPlaylist = (playlistId: number) => {
    const playlistSongs = getPlaylistSongs(playlistId);
    if (playlistSongs.length > 0) {
      play(playlistSongs[0]);
      setSelectedPlaylist(playlistId);
      setActiveView('playlist');
    }
  };

  const handleCreatePlaylist = () => {
    if (newPlaylistName.trim()) {
      alert(`Created new playlist: ${newPlaylistName}`);
      setNewPlaylistName('');
      setShowCreatePlaylist(false);
    }
  };

  const getPlaylistIcon = (playlistId: number) => {
    switch(playlistId) {
      case 1: return <FaFire />;
      case 2: return <FaUmbrellaBeach />;
      case 3: return <FaDumbbell />;
      case 4: return <FaGlassCheers />;
      case 5: return <FaGraduationCap />;
      case 6: return <FaCar />;
      default: return <MdLibraryMusic />;
    }
  };

  // Profile avatar component (inline since we're not importing the separate component yet)
  const ProfileAvatar = ({ size = 40, onClick }: { size?: number; onClick?: () => void }) => {
    const initials = "T"; // For Tshimologo
    const avatarColor = "#1db954"; // Spotify green
    
    return (
      <div
        className="rounded-circle d-flex align-items-center justify-content-center fw-bold cursor-pointer"
        style={{
          width: size,
          height: size,
          backgroundColor: avatarColor,
          color: 'white',
          fontSize: size * 0.4,
          transition: 'transform 0.2s',
        }}
        onClick={onClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onClick?.()}
        aria-label="User profile"
      >
        {initials}
      </div>
    );
  };

  return (
    <div className="sidebar p-0">
      <div className="p-3">
        {/* Header with Spotify logo and Profile Avatar */}
        <div className="d-flex align-items-center justify-content-between mb-4">
          <div className="d-flex align-items-center gap-2">
            <FaSpotify size={32} className="text-success" />
            <h3 className="m-0 text-white fw-bold">Music Player</h3>
          </div>
          <div className="position-relative">
            <ProfileAvatar 
              size={36}
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            />
            {showProfileDropdown && (
              <div className="position-absolute top-100 end-0 mt-1 bg-dark rounded shadow-lg border border-secondary"
                   style={{ minWidth: '200px', zIndex: 1000 }}>
                <div className="p-3 border-bottom border-secondary">
                  <div className="d-flex align-items-center gap-2">
                    <ProfileAvatar size={40} />
                    <div>
                      <div className="text-white fw-medium">Tshimologo</div>
                      <div className="text-muted small">@Tshimologo55</div>
                    </div>
                  </div>
                </div>
                <div className="py-2">
                  <button 
                    className="dropdown-item text-white d-flex align-items-center gap-2 px-3 py-2"
                    onClick={() => {
                      onNavigate?.('profile');
                      setShowProfileDropdown(false);
                    }}
                  >
                    <FaUser />
                    <span>View Profile</span>
                  </button>
                  <button className="dropdown-item text-white d-flex align-items-center gap-2 px-3 py-2">
                    <FaCog />
                    <span>Settings</span>
                  </button>
                  <div className="dropdown-divider border-secondary"></div>
                  <button className="dropdown-item text-danger d-flex align-items-center gap-2 px-3 py-2">
                    <FaSignOutAlt />
                    <span>Log Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Navigation */}
        <nav className="nav flex-column mb-4">
          <button 
            className={`nav-link text-start text-white d-flex align-items-center gap-3 py-3 ${activeView === 'home' ? 'bg-success bg-opacity-10 active' : ''}`}
            onClick={() => {
              setActiveView('home');
              onNavigate?.('player');
            }}
          >
            <FaHome size={20} />
            <span className="fw-medium">Home</span>
          </button>
          
          <button 
            className={`nav-link text-start text-white d-flex align-items-center gap-3 py-3 ${activeView === 'search' ? 'bg-success bg-opacity-10 active' : ''}`}
            onClick={() => {
              setActiveView('search');
              onNavigate?.('player');
            }}
          >
            <FaSearch size={20} />
            <span className="fw-medium">Search</span>
          </button>
          
          <button 
            className={`nav-link text-start text-white d-flex align-items-center gap-3 py-3 ${activeView === 'library' ? 'bg-success bg-opacity-10 active' : ''}`}
            onClick={() => {
              setActiveView('library');
              onNavigate?.('player');
            }}
          >
            <FaBook size={20} />
            <span className="fw-medium">Your Library</span>
          </button>
        </nav>

        {/* Library Section */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <button 
              className="nav-link text-start text-white d-flex align-items-center gap-3 py-2 px-3 rounded bg-dark bg-opacity-50"
              onClick={() => setShowCreatePlaylist(true)}
            >
              <FaPlus size={16} />
              <span className="fw-medium">Create Playlist</span>
            </button>
          </div>
          
          {/* Create Playlist Modal */}
          {showCreatePlaylist && (
            <div className="mb-3 p-3 bg-dark bg-opacity-75 rounded">
              <div className="mb-2">
                <label className="form-label text-white small mb-1">Playlist Name</label>
                <input
                  type="text"
                  className="form-control bg-dark text-white border-secondary"
                  value={newPlaylistName}
                  onChange={(e) => setNewPlaylistName(e.target.value)}
                  placeholder="Enter playlist name"
                  autoFocus
                />
              </div>
              <div className="d-flex gap-2">
                <button 
                  className="btn btn-success btn-sm flex-grow-1"
                  onClick={handleCreatePlaylist}
                >
                  Create
                </button>
                <button 
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setShowCreatePlaylist(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
          
          {/* Liked Songs */}
          <div className="ps-3">
            <button 
              className={`nav-link text-start text-white d-flex align-items-center gap-3 py-2 ${activeView === 'favorites' ? 'bg-success bg-opacity-10 active' : ''}`}
              onClick={() => {
                setActiveView('favorites');
                setSelectedPlaylist(null);
                onNavigate?.('player');
              }}
            >
              <div 
                className="bg-gradient-primary rounded d-flex align-items-center justify-content-center" 
                style={{ width: '24px', height: '24px' }}
              >
                <FaHeart size={12} className="text-white" />
              </div>
              <span className="fw-medium">Liked Songs</span>
              <span className="ms-auto badge bg-light text-dark">{favoriteSongs.length}</span>
            </button>
          </div>
        </div>
      </div>
      
      <div className="border-top border-secondary mx-3"></div>
      
      <div className="p-3">
        <div className="mb-3">
          <h6 className="text-uppercase text-muted small fw-bold mb-3">Playlists</h6>
          <div className="list-group list-group-flush">
            {playlists.map(playlist => (
              <button 
                key={playlist.id}
                className={`list-group-item list-group-item-action bg-transparent border-0 text-white py-2 px-0 d-flex align-items-center ${selectedPlaylist === playlist.id ? 'text-success' : ''}`}
                onClick={() => handlePlayPlaylist(playlist.id)}
              >
                <div 
                  className="me-3 rounded d-flex align-items-center justify-content-center" 
                  style={{ 
                    width: '30px', 
                    height: '30px', 
                    background: playlist.color 
                  }}
                >
                  <span className="text-white">{playlist.icon}</span>
                </div>
                <div className="text-start flex-grow-1">
                  <div className="fw-medium">{playlist.name}</div>
                  <div className="text-muted small">{playlist.songCount} songs</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="border-top border-secondary mx-3"></div>
      
      {/* Content Area based on active view */}
      <div className="p-3 flex-grow-1 overflow-auto">
        {activeView === 'search' && (
          <div>
            <h6 className="text-uppercase text-muted small fw-bold mb-3">Search</h6>
            <div className="mb-3">
              <input
                type="text"
                className="form-control bg-dark text-white border-secondary"
                placeholder="Search songs, artists, albums..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="list-group list-group-flush">
              {filteredSongs.map(song => (
                <SongItem key={song.id} song={song} />
              ))}
              {filteredSongs.length === 0 && (
                <div className="text-center text-muted p-3">
                  No songs found matching "{searchQuery}"
                </div>
              )}
            </div>
          </div>
        )}
        
        {activeView === 'favorites' && (
          <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="text-uppercase text-muted small fw-bold mb-0">Liked Songs</h6>
              {favoriteSongs.length > 0 && (
                <button 
                  className="btn btn-success btn-sm"
                  onClick={handlePlayAllFavorites}
                >
                  Play All
                </button>
              )}
            </div>
            <div className="list-group list-group-flush">
              {favoriteSongs.map(song => (
                <SongItem key={song.id} song={song} />
              ))}
              {favoriteSongs.length === 0 && (
                <div className="text-center text-muted p-3">
                  No liked songs yet. Click the heart icon to add favorites!
                </div>
              )}
            </div>
          </div>
        )}
        
        {activeView === 'library' && (
          <div>
            <h6 className="text-uppercase text-muted small fw-bold mb-3">Your Library</h6>
            <div className="row g-2 mb-3">
              <div className="col-6">
                <button className="btn btn-dark w-100 text-start p-2">
                  <div className="small text-muted">Playlists</div>
                  <div className="fw-medium">{playlists.length}</div>
                </button>
              </div>
              <div className="col-6">
                <button className="btn btn-dark w-100 text-start p-2">
                  <div className="small text-muted">Liked Songs</div>
                  <div className="fw-medium">{favoriteSongs.length}</div>
                </button>
              </div>
            </div>
            <div className="list-group list-group-flush">
              {playlists.map(playlist => (
                <button 
                  key={playlist.id}
                  className="list-group-item list-group-item-action bg-transparent border-0 text-white py-3"
                  onClick={() => handlePlayPlaylist(playlist.id)}
                >
                  <div className="d-flex align-items-center">
                    <div 
                      className="me-3 rounded d-flex align-items-center justify-content-center" 
                      style={{ 
                        width: '40px', 
                        height: '40px', 
                        background: playlist.color 
                      }}
                    >
                      {getPlaylistIcon(playlist.id)}
                    </div>
                    <div className="text-start">
                      <div className="fw-medium">{playlist.name}</div>
                      <div className="text-muted small">Playlist • {playlist.songCount} songs</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
        
        {activeView === 'playlist' && selectedPlaylist && (
          <div>
            <button 
              className="btn btn-link text-muted p-0 mb-3 d-flex align-items-center gap-2"
              onClick={() => setActiveView('library')}
            >
              ← Back to Library
            </button>
            <div className="mb-3">
              <div 
                className="rounded p-4 mb-3 text-white"
                style={{ 
                  background: playlists.find(p => p.id === selectedPlaylist)?.color || '#1db954'
                }}
              >
                <h4 className="fw-bold">{playlists.find(p => p.id === selectedPlaylist)?.name}</h4>
                <p className="mb-0">{playlists.find(p => p.id === selectedPlaylist)?.description}</p>
              </div>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="text-uppercase text-muted small fw-bold mb-0">Songs</h6>
                <button 
                  className="btn btn-success btn-sm"
                  onClick={() => {
                    const playlistSongs = getPlaylistSongs(selectedPlaylist);
                    if (playlistSongs.length > 0) {
                      play(playlistSongs[0]);
                    }
                  }}
                >
                  Play All
                </button>
              </div>
              <div className="list-group list-group-flush">
                {getPlaylistSongs(selectedPlaylist).map(song => (
                  <SongItem key={song.id} song={song} />
                ))}
              </div>
            </div>
          </div>
        )}
        
        {activeView === 'home' && (
          <div>
            <h6 className="text-uppercase text-muted small fw-bold mb-3">Recently Played</h6>
            <div className="list-group list-group-flush">
              {songs.slice(0, 5).map(song => (
                <SongItem key={song.id} song={song} />
              ))}
            </div>
            
            <h6 className="text-uppercase text-muted small fw-bold mb-3 mt-4">Quick Play</h6>
            <div className="row g-2">
              {playlists.slice(0, 4).map(playlist => (
                <div key={playlist.id} className="col-6">
                  <button 
                    className="btn btn-dark w-100 text-start p-3 rounded"
                    onClick={() => handlePlayPlaylist(playlist.id)}
                  >
                    <div 
                      className="rounded-circle mb-2 d-flex align-items-center justify-content-center mx-auto"
                      style={{ 
                        width: '40px', 
                        height: '40px', 
                        background: playlist.color 
                      }}
                    >
                      <span className="text-white">{playlist.icon}</span>
                    </div>
                    <div className="small text-center fw-medium">{playlist.name}</div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;