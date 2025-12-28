import React from 'react';
import Controls from './Controls';
import ProgressBar from './ProgressBar';
import VolumeControl from './VolumeControl';
import NowPlaying from './NowPlaying';

const Player: React.FC = () => {
  return (
    <div>
      <NowPlaying />
      
      <div className="px-4 pb-4">
        <div className="mb-4">
          <ProgressBar />
        </div>
        
        <div className="mb-4">
          <Controls />
        </div>
        
        <div className="d-flex justify-content-center">
          <VolumeControl />
        </div>
      </div>
    </div>
  );
};

export default Player;