import React, { useState } from 'react';
import { useProfile } from '../context/ProfileContext';
import { FaEdit, FaCheck, FaTimes, FaCamera, FaShareAlt } from 'react-icons/fa';

const ProfileHeader: React.FC = () => {
  const { profile, isEditing, setIsEditing, updateProfile } = useProfile();
  const [tempName, setTempName] = useState(profile.displayName);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);

  const handleSave = () => {
    updateProfile({ displayName: tempName });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempName(profile.displayName);
    setIsEditing(false);
  };

  const handleAvatarColorChange = (color: string) => {
    updateProfile({ avatarColor: color });
    setShowAvatarPicker(false);
  };

  const avatarColors = [
    '#1db954', '#1ed760', '#ff6b6b', '#4ecdc4', '#45b7d1',
    '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd'
  ];

  return (
    <div className="position-relative">
      {/* Background gradient */}
      <div className="position-absolute top-0 start-0 w-100 h-100 bg-gradient-primary opacity-10"></div>
      
      <div className="position-relative z-1 p-4">
        <div className="row align-items-center">
          <div className="col-md-3 text-center mb-4 mb-md-0">
            <div className="position-relative d-inline-block">
              <div
                className="rounded-circle d-flex align-items-center justify-content-center fw-bold"
                style={{
                  width: '120px',
                  height: '120px',
                  backgroundColor: profile.avatarColor,
                  color: 'white',
                  fontSize: '48px',
                  margin: '0 auto',
                }}
              >
                {profile.displayName.charAt(0).toUpperCase()}
              </div>
              <button
                className="btn btn-dark rounded-circle position-absolute bottom-0 end-0 border border-secondary"
                style={{ width: '36px', height: '36px' }}
                onClick={() => setShowAvatarPicker(!showAvatarPicker)}
                aria-label="Change avatar color"
              >
                <FaCamera size={14} />
              </button>
              
              {showAvatarPicker && (
                <div className="position-absolute top-100 start-50 translate-middle-x mt-2 p-3 bg-dark rounded shadow-lg border border-secondary"
                     style={{ minWidth: '200px', zIndex: 1000 }}>
                  <div className="text-white small mb-2">Choose a color</div>
                  <div className="d-flex flex-wrap gap-2">
                    {avatarColors.map(color => (
                      <button
                        key={color}
                        className="rounded-circle border border-secondary"
                        style={{ width: '30px', height: '30px', backgroundColor: color }}
                        onClick={() => handleAvatarColorChange(color)}
                        aria-label={`Select color ${color}`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="col-md-9">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-3">
              <div>
                {isEditing ? (
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <input
                      type="text"
                      className="form-control bg-dark text-white border-secondary"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      style={{ maxWidth: '300px' }}
                      autoFocus
                    />
                    <button className="btn btn-success" onClick={handleSave}>
                      <FaCheck />
                    </button>
                    <button className="btn btn-outline-secondary" onClick={handleCancel}>
                      <FaTimes />
                    </button>
                  </div>
                ) : (
                  <div className="d-flex align-items-center gap-3 mb-2">
                    <h1 className="text-white m-0">{profile.displayName}</h1>
                    <button
                      className="btn btn-outline-light btn-sm"
                      onClick={() => setIsEditing(true)}
                      aria-label="Edit profile"
                    >
                      <FaEdit />
                    </button>
                  </div>
                )}
                <div className="text-muted">@{profile.username}</div>
                <div className="text-muted small mt-1">Member since {new Date(profile.joinDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</div>
              </div>
              
              <div className="d-flex gap-2 mt-3 mt-md-0">
                <button className="btn btn-outline-light d-flex align-items-center gap-2">
                  <FaShareAlt />
                  <span>Share Profile</span>
                </button>
              </div>
            </div>
            
            <div className="row">
              <div className="col-6 col-md-3 mb-2">
                <div className="text-center p-2 bg-dark bg-opacity-50 rounded">
                  <div className="text-muted small">Listening Time</div>
                  <div className="text-white fw-bold">{profile.totalListeningTime}h</div>
                </div>
              </div>
              <div className="col-6 col-md-3 mb-2">
                <div className="text-center p-2 bg-dark bg-opacity-50 rounded">
                  <div className="text-muted small">Liked Songs</div>
                  <div className="text-white fw-bold">{profile.likedSongsCount}</div>
                </div>
              </div>
              <div className="col-6 col-md-3 mb-2">
                <div className="text-center p-2 bg-dark bg-opacity-50 rounded">
                  <div className="text-muted small">Playlists</div>
                  <div className="text-white fw-bold">{profile.playlistsCreated}</div>
                </div>
              </div>
              <div className="col-6 col-md-3 mb-2">
                <div className="text-center p-2 bg-dark bg-opacity-50 rounded">
                  <div className="text-muted small">Achievements</div>
                  <div className="text-white fw-bold">
                    {profile.achievements.filter(a => a.unlocked).length}/{profile.achievements.length}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;