/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { UserProfile, UserPreferences } from '../data/profile';
import { initialProfile } from '../data/profile';

interface ProfileContextType {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  updatePreferences: (preferences: Partial<UserPreferences>) => void;
  unlockAchievement: (achievementId: string) => void;
  isEditing: boolean;
  setIsEditing: (editing: boolean) => void;
  logout: () => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};

interface ProfileProviderProps {
  children: ReactNode;
}

export const ProfileProvider: React.FC<ProfileProviderProps> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('userProfile');
    return saved ? JSON.parse(saved) : initialProfile;
  });

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    localStorage.setItem('userProfile', JSON.stringify(profile));
  }, [profile]);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const updatePreferences = (preferences: Partial<UserPreferences>) => {
    setProfile(prev => ({
      ...prev,
      preferences: { ...prev.preferences, ...preferences },
    }));
  };

  const unlockAchievement = (achievementId: string) => {
    setProfile(prev => ({
      ...prev,
      achievements: prev.achievements.map(ach =>
        ach.id === achievementId && !ach.unlocked
          ? { ...ach, unlocked: true, unlockedDate: new Date().toISOString().split('T')[0] }
          : ach
      ),
    }));
  };

  const logout = () => {
    // Reset to initial profile but keep some preferences
    const currentPreferences = profile.preferences;
    setProfile({
      ...initialProfile,
      preferences: currentPreferences, // Keep preferences on logout
    });
  };

  return (
    <ProfileContext.Provider
      value={{
        profile,
        updateProfile,
        updatePreferences,
        unlockAchievement,
        isEditing,
        setIsEditing,
        logout,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
};