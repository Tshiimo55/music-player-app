import React from 'react';
import { useProfile } from '../context/ProfileContext';

interface ProfileAvatarProps {
  size?: number;
  onClick?: () => void;
  showDropdown?: boolean;
}

const ProfileAvatar: React.FC<ProfileAvatarProps> = ({ size = 40, onClick, showDropdown = false }) => {
  const { profile } = useProfile();
  const initials = profile.displayName.charAt(0).toUpperCase();

  return (
    <div className="position-relative">
      <div
        className="rounded-circle d-flex align-items-center justify-content-center fw-bold cursor-pointer"
        style={{
          width: size,
          height: size,
          backgroundColor: profile.avatarColor,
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
      {showDropdown && (
        <div className="position-absolute top-100 end-0 mt-1 bg-dark rounded shadow-lg border border-secondary"
             style={{ minWidth: '200px', zIndex: 1000 }}>
          <div className="p-3 border-bottom border-secondary">
            <div className="d-flex align-items-center gap-2">
              <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold"
                   style={{ width: '40px', height: '40px', backgroundColor: profile.avatarColor, color: 'white' }}>
                {initials}
              </div>
              <div>
                <div className="text-white fw-medium">{profile.displayName}</div>
                <div className="text-muted small">@{profile.username}</div>
              </div>
            </div>
          </div>
          <div className="py-2">
            <button className="dropdown-item text-white d-flex align-items-center gap-2 px-3 py-2">
              <i className="bi bi-person"></i>
              <span>View Profile</span>
            </button>
            <button className="dropdown-item text-white d-flex align-items-center gap-2 px-3 py-2">
              <i className="bi bi-gear"></i>
              <span>Settings</span>
            </button>
            <div className="dropdown-divider border-secondary"></div>
            <button className="dropdown-item text-danger d-flex align-items-center gap-2 px-3 py-2">
              <i className="bi bi-box-arrow-right"></i>
              <span>Log Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileAvatar;