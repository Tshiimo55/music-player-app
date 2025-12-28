export interface Playlist {
  id: number;
  name: string;
  description: string;
  songCount: number;
  color: string;
  icon: string;
}

export const playlists: Playlist[] = [
  {
    id: 1,
    name: "Today's Top Hits",
    description: "The biggest songs right now",
    songCount: 50,
    color: "linear-gradient(135deg, #8a2387, #e94057, #f27121)",
    icon: "🔥"
  },
  {
    id: 2,
    name: "Chill Vibes",
    description: "Relax and unwind",
    songCount: 30,
    color: "linear-gradient(135deg, #2193b0, #6dd5ed)",
    icon: "😌"
  },
  {
    id: 3,
    name: "Workout Mix",
    description: "High energy for your workout",
    songCount: 40,
    color: "linear-gradient(135deg, #f46b45, #eea849)",
    icon: "💪"
  },
  {
    id: 4,
    name: "Party Anthems",
    description: "The ultimate party playlist",
    songCount: 35,
    color: "linear-gradient(135deg, #834d9b, #d04ed6)",
    icon: "🎉"
  },
  {
    id: 5,
    name: "Study Focus",
    description: "Concentration and focus",
    songCount: 25,
    color: "linear-gradient(135deg, #2c3e50, #4ca1af)",
    icon: "📚"
  },
  {
    id: 6,
    name: "Road Trip",
    description: "Songs for the open road",
    songCount: 45,
    color: "linear-gradient(135deg, #ff5f6d, #ffc371)",
    icon: "🚗"
  }
];