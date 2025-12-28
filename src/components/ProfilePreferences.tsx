import React from 'react';
import { useProfile } from '../context/ProfileContext';

const ProfilePreferences: React.FC = () => {
  const { profile, updatePreferences } = useProfile();

  const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value === 'dark' || value === 'light' || value === 'auto') {
      updatePreferences({ theme: value });
    }
  };

  const handleAudioQualityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value === 'low' || value === 'medium' || value === 'high') {
      updatePreferences({ audioQuality: value });
    }
  };

  return (
    <div className="card bg-dark bg-opacity-50 border-0">
      <div className="card-header bg-transparent border-secondary">
        <h5 className="text-white m-0">Preferences</h5>
      </div>
      <div className="card-body">
        <div className="row g-3">
          <div className="col-md-6">
            <div className="mb-3">
              <label className="form-label text-white">Theme</label>
              <select 
                className="form-select bg-dark text-white border-secondary"
                value={profile.preferences.theme}
                onChange={handleThemeChange}
              >
                <option value="dark">Dark</option>
                <option value="light">Light</option>
                <option value="auto">Auto (System)</option>
              </select>
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="mb-3">
              <label className="form-label text-white">Audio Quality</label>
              <select 
                className="form-select bg-dark text-white border-secondary"
                value={profile.preferences.audioQuality}
                onChange={handleAudioQualityChange}
              >
                <option value="low">Low (96 kbps)</option>
                <option value="medium">Medium (192 kbps)</option>
                <option value="high">High (320 kbps)</option>
              </select>
            </div>
          </div>
          
          <div className="col-12">
            <div className="form-check form-switch mb-3">
              <input
                className="form-check-input"
                type="checkbox"
                id="crossfade"
                checked={profile.preferences.crossfade}
                onChange={(e) => updatePreferences({ crossfade: e.target.checked })}
              />
              <label className="form-check-label text-white" htmlFor="crossfade">
                Crossfade between songs
              </label>
              {profile.preferences.crossfade && (
                <div className="mt-2">
                  <label className="form-label text-muted small">Crossfade duration: {profile.preferences.crossfadeDuration}s</label>
                  <input
                    type="range"
                    className="form-range"
                    min="1"
                    max="12"
                    step="1"
                    value={profile.preferences.crossfadeDuration}
                    onChange={(e) => updatePreferences({ crossfadeDuration: parseInt(e.target.value) })}
                  />
                </div>
              )}
            </div>
            
            <div className="form-check form-switch mb-3">
              <input
                className="form-check-input"
                type="checkbox"
                id="autoplay"
                checked={profile.preferences.autoplay}
                onChange={(e) => updatePreferences({ autoplay: e.target.checked })}
              />
              <label className="form-check-label text-white" htmlFor="autoplay">
                Autoplay similar songs
              </label>
            </div>
            
            <div className="form-check form-switch mb-3">
              <input
                className="form-check-input"
                type="checkbox"
                id="explicitContent"
                checked={profile.preferences.explicitContent}
                onChange={(e) => updatePreferences({ explicitContent: e.target.checked })}
              />
              <label className="form-check-label text-white" htmlFor="explicitContent">
                Allow explicit content
              </label>
            </div>
          </div>
          
          <div className="col-12">
            <h6 className="text-white mb-3">Privacy Settings</h6>
            <div className="form-check form-switch mb-2">
              <input
                className="form-check-input"
                type="checkbox"
                id="showActivity"
                checked={profile.preferences.privacy.showActivity}
                onChange={(e) => updatePreferences({
                  privacy: { ...profile.preferences.privacy, showActivity: e.target.checked }
                })}
              />
              <label className="form-check-label text-white" htmlFor="showActivity">
                Show my activity
              </label>
            </div>
            
            <div className="form-check form-switch mb-2">
              <input
                className="form-check-input"
                type="checkbox"
                id="showRecentlyPlayed"
                checked={profile.preferences.privacy.showRecentlyPlayed}
                onChange={(e) => updatePreferences({
                  privacy: { ...profile.preferences.privacy, showRecentlyPlayed: e.target.checked }
                })}
              />
              <label className="form-check-label text-white" htmlFor="showRecentlyPlayed">
                Show recently played
              </label>
            </div>
            
            <div className="form-check form-switch mb-2">
              <input
                className="form-check-input"
                type="checkbox"
                id="privateSession"
                checked={profile.preferences.privacy.privateSession}
                onChange={(e) => updatePreferences({
                  privacy: { ...profile.preferences.privacy, privateSession: e.target.checked }
                })}
              />
              <label className="form-check-label text-white" htmlFor="privateSession">
                Enable private session
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePreferences;