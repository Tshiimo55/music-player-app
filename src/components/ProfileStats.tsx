 
import React from 'react';
import { useProfile } from '../context/ProfileContext';
import { FaClock, FaHeart, FaMusic, FaChartLine, FaCalendarAlt } from 'react-icons/fa';

const ProfileStats: React.FC = () => {
  const { profile } = useProfile();

  // Mock listening data
  const listeningData = {
    dailyAverage: 3.2, // hours
    peakHour: '19:00',
    favoriteDay: 'Friday',
    topArtist: 'The Weeknd',
    mostPlayedSong: 'Blinding Lights',
    monthlyTrend: '+12%',
  };


  return (
    <div className="row g-3">
      <div className="col-md-6">
        <div className="card bg-dark bg-opacity-50 border-0 h-100">
          <div className="card-header bg-transparent border-secondary d-flex align-items-center gap-2">
            <FaChartLine className="text-success" />
            <h6 className="text-white m-0">Listening Insights</h6>
          </div>
          <div className="card-body">
            <div className="row g-2">
              <div className="col-6">
                <div className="text-center p-2 bg-dark rounded">
                  <div className="text-muted small">Daily Average</div>
                  <div className="text-white fw-bold">{listeningData.dailyAverage}h</div>
                </div>
              </div>
              <div className="col-6">
                <div className="text-center p-2 bg-dark rounded">
                  <div className="text-muted small">Peak Time</div>
                  <div className="text-white fw-bold">{listeningData.peakHour}</div>
                </div>
              </div>
              <div className="col-6">
                <div className="text-center p-2 bg-dark rounded">
                  <div className="text-muted small">Favorite Day</div>
                  <div className="text-white fw-bold">{listeningData.favoriteDay}</div>
                </div>
              </div>
              <div className="col-6">
                <div className="text-center p-2 bg-dark rounded">
                  <div className="text-muted small">Monthly Trend</div>
                  <div className="text-success fw-bold">{listeningData.monthlyTrend}</div>
                </div>
              </div>
            </div>
            
            <div className="mt-3">
              <div className="text-muted small mb-2">Top Genres</div>
              <div className="d-flex flex-wrap gap-2">
                {profile.topGenres.map(genre => (
                  <span key={genre} className="badge bg-success bg-opacity-25 text-success px-3 py-2">
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="col-md-6">
        <div className="card bg-dark bg-opacity-50 border-0 h-100">
          <div className="card-header bg-transparent border-secondary d-flex align-items-center gap-2">
            <FaCalendarAlt className="text-success" />
            <h6 className="text-white m-0">Recent Activity</h6>
          </div>
          <div className="card-body">
            <div className="list-group list-group-flush">
              <div className="list-group-item bg-transparent border-secondary text-white d-flex align-items-center gap-3">
                <div className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center p-2">
                  <FaMusic />
                </div>
                <div>
                  <div className="fw-medium">Listened to "Save Your Tears"</div>
                  <div className="text-muted small">2 hours ago</div>
                </div>
              </div>
              
              <div className="list-group-item bg-transparent border-secondary text-white d-flex align-items-center gap-3">
                <div className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center p-2">
                  <FaHeart />
                </div>
                <div>
                  <div className="fw-medium">Liked "Levitating"</div>
                  <div className="text-muted small">Yesterday</div>
                </div>
              </div>
              
              <div className="list-group-item bg-transparent border-secondary text-white d-flex align-items-center gap-3">
                <div className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center p-2">
                  <FaClock />
                </div>
                <div>
                  <div className="fw-medium">3.5 hours of listening</div>
                  <div className="text-muted small">Daily total</div>
                </div>
              </div>
              
              <div className="list-group-item bg-transparent border-secondary text-white d-flex align-items-center gap-3">
                <div className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center p-2">
                  <FaMusic />
                </div>
                <div>
                  <div className="fw-medium">Created "Study Focus" playlist</div>
                  <div className="text-muted small">3 days ago</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileStats;