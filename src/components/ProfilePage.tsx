import React, { useState } from 'react';
import ProfileHeader from './ProfileHeader';
import ProfileStats from './ProfileStats';
import ProfileAchievements from './ProfileAchievements';
import ProfilePreferences from './ProfilePreferences';
import { FaUser, FaChartBar, FaTrophy, FaCog, FaArrowLeft } from 'react-icons/fa';

type ProfileTab = 'overview' | 'stats' | 'achievements' | 'preferences';

const ProfilePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ProfileTab>('overview');

  const tabs = [
    { id: 'overview' as ProfileTab, label: 'Overview', icon: <FaUser /> },
    { id: 'stats' as ProfileTab, label: 'Statistics', icon: <FaChartBar /> },
    { id: 'achievements' as ProfileTab, label: 'Achievements', icon: <FaTrophy /> },
    { id: 'preferences' as ProfileTab, label: 'Preferences', icon: <FaCog /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <>
            <ProfileStats />
            <div className="mt-4">
              <ProfileAchievements />
            </div>
          </>
        );
      case 'stats':
        return <ProfileStats />;
      case 'achievements':
        return <ProfileAchievements />;
      case 'preferences':
        return <ProfilePreferences />;
      default:
        return <ProfileStats />;
    }
  };

  return (
    <div className="container-fluid p-0">
      <div className="position-relative">
        {/* Back button for mobile */}
        <button className="btn btn-outline-light d-md-none position-absolute top-0 start-0 m-3 z-2">
          <FaArrowLeft /> Back
        </button>
        
        {/* Profile Header - Always visible */}
        <ProfileHeader />
        
        {/* Tab Navigation */}
        <div className="border-top border-secondary">
          <div className="container">
            <div className="nav nav-tabs border-0" style={{ marginTop: '-1px' }}>
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`nav-link border-0 py-3 px-4 rounded-0 ${activeTab === tab.id ? 'active text-white border-bottom border-success' : 'text-muted'}`}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    backgroundColor: activeTab === tab.id ? 'transparent' : 'transparent',
                    borderBottom: activeTab === tab.id ? '3px solid var(--accent-color)' : 'none',
                  }}
                >
                  <div className="d-flex align-items-center gap-2">
                    {tab.icon}
                    <span className="d-none d-md-inline">{tab.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
        
        {/* Tab Content */}
        <div className="container py-4">
          <div className="animate-in">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;