import React from 'react';
import { useProfile } from '../context/ProfileContext';

const ProfileAchievements: React.FC = () => {
  const { profile } = useProfile();
  const unlocked = profile.achievements.filter(a => a.unlocked);
  const locked = profile.achievements.filter(a => !a.unlocked);

  return (
    <div className="card bg-dark bg-opacity-50 border-0">
      <div className="card-header bg-transparent border-secondary">
        <h5 className="text-white m-0">Achievements</h5>
        <div className="text-muted small">
          {unlocked.length} unlocked • {locked.length} remaining
        </div>
      </div>
      <div className="card-body">
        <div className="row g-3">
          {profile.achievements.map(achievement => (
            <div key={achievement.id} className="col-6 col-md-4 col-lg-3">
              <div className={`text-center p-3 rounded ${achievement.unlocked ? 'bg-success bg-opacity-10' : 'bg-dark bg-opacity-25'}`}>
                <div className="mb-2" style={{ fontSize: '32px' }}>{achievement.icon}</div>
                <div className="text-white fw-medium small">{achievement.name}</div>
                <div className="text-muted small">{achievement.description}</div>
                {achievement.unlocked && achievement.unlockedDate && (
                  <div className="text-success small mt-1">
                    Unlocked {new Date(achievement.unlockedDate).toLocaleDateString()}
                  </div>
                )}
                {!achievement.unlocked && (
                  <div className="text-muted small mt-1 opacity-50">Locked</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileAchievements;