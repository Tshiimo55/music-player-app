import { useState } from 'react';
import { PlayerProvider } from './context/PlayerContext';
import { ProfileProvider } from './context/ProfileContext';
import Sidebar from './components/Sidebar';
import Player from './components/Player';
import ProfilePage from './components/ProfilePage';
import Queue from './components/Queue';
import { FaHome, FaUser } from 'react-icons/fa';

type View = 'player' | 'profile';

function App() {
  const [currentView, setCurrentView] = useState<View>('player');

  return (
    <ProfileProvider>
      <PlayerProvider>
        <div className="container-fluid player-container p-0">
          <div className="row g-0">
            {/* Sidebar - Desktop */}
            <div className="col-md-3 col-lg-2 d-none d-md-block p-0">
              <Sidebar onNavigate={setCurrentView} />
            </div>
            
            {/* Mobile Header */}
            <div className="col-12 d-md-none p-3 bg-dark bg-opacity-95 position-sticky top-0 z-3">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-2">
                  <h5 className="m-0 text-white fw-bold">Music Player</h5>
                </div>
                <div className="d-flex gap-2">
                  <button 
                    className={`btn ${currentView === 'player' ? 'btn-success' : 'btn-outline-light'} btn-sm`}
                    onClick={() => setCurrentView('player')}
                  >
                    <FaHome />
                  </button>
                  <button 
                    className={`btn ${currentView === 'profile' ? 'btn-success' : 'btn-outline-light'} btn-sm`}
                    onClick={() => setCurrentView('profile')}
                  >
                    <FaUser />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Main Content */}
            <div className="col-md-9 col-lg-10 offset-md-3 offset-lg-2 p-0">
              {currentView === 'player' ? (
                <div className="min-vh-100">
                  <div className="position-absolute top-0 start-0 w-100 h-50 bg-gradient-primary opacity-10"></div>
                  <div className="position-relative z-1">
                    <div className="container py-4 py-md-5">
                      <div className="row justify-content-center">
                        <div className="col-12 col-xl-10">
                          <div className="card bg-dark bg-opacity-75 border-0 shadow-lg overflow-hidden card-hover">
                            <div className="card-body p-0">
                              <Player />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <ProfilePage />
              )}
            </div>
          </div>
          
          {/* Queue Component */}
          <Queue />
        </div>
      </PlayerProvider>
    </ProfileProvider>
  );
}

export default App;