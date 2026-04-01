import React from 'react';
import ReelCard from './ReelCard';

const ReelFeed = ({ videos }) => {
  return (
    <main className="h-screen w-full relative pt-[var(--nav-height)] bg-[#050505]">
      <div className="h-[calc(100vh-var(--nav-height))] max-w-[450px] mx-auto overflow-y-scroll snap-y snap-mandatory hide-scrollbar">
        {videos.map((video) => (
          <div key={video.id} className="h-full w-full snap-start relative flex-shrink-0">
             <ReelCard video={video} />
          </div>
        ))}
      </div>

      <style jsx="true">{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </main>
  );
};

export default ReelFeed;
