export interface UserProfile {
  id: string;
  username: string;
  displayName: string;
  email: string;
  avatarColor: string;
  joinDate: string;
  totalListeningTime: number; // in hours
  likedSongsCount: number;
  playlistsCreated: number;
  topGenres: string[];
  achievements: Achievement[];
  preferences: UserPreferences;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
}

export interface UserPreferences {
  theme: 'dark' | 'light' | 'auto';
  audioQuality: 'low' | 'medium' | 'high';
  crossfade: boolean;
  crossfadeDuration: number; // seconds
  autoplay: boolean;
  explicitContent: boolean;
  privacy: {
    showActivity: boolean;
    showRecentlyPlayed: boolean;
    privateSession: boolean;
  };
}

export const initialProfile: UserProfile = {
  id: 'user_001',
  username: 'Tshimologo55',
  displayName: 'Tshimologo',
  email: 'tshimologo55@musicplayer.com',
  avatarColor: '#1db954',
  joinDate: '2024-01-15',
  totalListeningTime: 247,
  likedSongsCount: 42,
  playlistsCreated: 6,
  topGenres: ['Pop', 'Hip Hop', 'R&B', 'Electronic'],
  achievements: [
    { id: 'first_song', name: 'First Listen', description: 'Played your first song', icon: '🎵', unlocked: true, unlockedDate: '2024-01-15' },
    { id: 'playlist_maker', name: 'Playlist Creator', description: 'Created your first playlist', icon: '📝', unlocked: true, unlockedDate: '2024-01-20' },
    { id: 'music_lover', name: 'Music Lover', description: 'Listened for 100+ hours', icon: '❤️', unlocked: true, unlockedDate: '2024-03-10' },
    { id: 'genre_explorer', name: 'Genre Explorer', description: 'Listened to 5+ genres', icon: '🌍', unlocked: false },
    { id: 'early_bird', name: 'Early Bird', description: 'Listened before 7 AM', icon: '🌅', unlocked: true, unlockedDate: '2024-02-05' },
    { id: 'night_owl', name: 'Night Owl', description: 'Listened after 11 PM', icon: '🦉', unlocked: false },
    { id: 'top_fan', name: 'Top Fan', description: '500+ hours of listening', icon: '🏆', unlocked: false },
    { id: 'social_butterfly', name: 'Social Butterfly', description: 'Shared 10+ songs', icon: '🦋', unlocked: false },
  ],
  preferences: {
    theme: 'dark',
    audioQuality: 'high',
    crossfade: true,
    crossfadeDuration: 3,
    autoplay: true,
    explicitContent: true,
    privacy: {
      showActivity: true,
      showRecentlyPlayed: true,
      privateSession: false,
    },
  },
};