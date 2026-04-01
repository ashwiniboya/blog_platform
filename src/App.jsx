import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ReelFeed from './components/ReelFeed';
import UploadModal from './components/UploadModal';
import './App.css';

const REAL_MOCK_VIDEOS = [
  {
    id: 1,
    url: 'https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-light-1282-large.mp4',
    username: 'neon_soul',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop',
    description: "Lost in the neon lights of the city. There's a certain magic that happens after midnight, when the world slows down and the colors start to speak. Exploring the intersection of technology and human emotion. #Cyberpunk #NeonVibes #UrbanBlog",
    likes: 8900,
    comments: 432,
    music: 'Midnight City - Synthwave'
  },
  {
    id: 2,
    url: 'https://assets.mixkit.co/videos/preview/mixkit-urban-fashion-in-the-city-2176-large.mp4',
    username: 'city_chic',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    description: "Street style isn't just about clothes; it's about the confidence to walk your own path. Today's look is inspired by the raw energy of the downtown streets. Check out the full breakdown in my profile. #FashionBlog #StreetStyle #OOTD",
    likes: 5400,
    comments: 215,
    music: 'Lofi Hip Hop - Street Mix'
  },
  {
    id: 3,
    url: 'https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4',
    username: 'nature_notes',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    description: "The sound of water is the world's oldest lullaby. Taking a moment to breathe and reconnect with the earth. Nature doesn't hurry, yet everything is accomplished. #NatureBlog #Mindfulness #Serenity",
    likes: 12300,
    comments: 654,
    music: 'Echoes of the Wild'
  }
];

function App() {
  const [videos, setVideos] = useState(REAL_MOCK_VIDEOS);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const handleUpload = (newPost) => {
    const videoPost = {
      id: Date.now(),
      url: URL.createObjectURL(newPost.file),
      username: 'current_user',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop',
      description: newPost.description,
      likes: 0,
      comments: 0,
      music: 'Original Audio'
    };
    setVideos([videoPost, ...videos]);
  };

  return (
    <div className="app-container">
      <Navbar 
        onUploadClick={() => setIsUploadOpen(true)} 
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      
      <div className="main-layout">
        <ReelFeed videos={videos} />

        <aside className="sidebar-desktop">
          <div className="sidebar-content animate-fade-in">
            <div className="sidebar-section">
              <h2 className="sidebar-title gradient-text">Top Creators</h2>
              <div className="creator-list">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="creator-card">
                    <div className="creator-info">
                      <img 
                        src={`https://i.pravatar.cc/150?u=${i + 20}`} 
                        className="creator-avatar"
                        alt="Creator"
                      />
                      <div>
                        <p className="creator-handle">Creator_{i}</p>
                        <p className="creator-stats">1.2M Followers</p>
                      </div>
                    </div>
                    <button className="follow-btn">
                      Follow
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="sidebar-section">
              <h2 className="sidebar-title gradient-text">Trending Blogs</h2>
              <div className="blog-list">
                {[
                  { title: "The Future of Short-form Video", reads: "45K" },
                  { title: "10 Tips for Viral Reels", reads: "32K" },
                  { title: "Building an Aesthetic Feed", reads: "28K" }
                ].map((blog, i) => (
                  <div key={i} className="blog-card">
                    <p className="blog-title">{blog.title}</p>
                    <p className="blog-reads">{blog.reads} reads</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="community-box">
              <h3 className="community-title">VlogStream Pro</h3>
              <p className="community-text">
                Unlock exclusive filters and long-form video capabilities.
              </p>
              <button 
                onClick={() => setIsUploadOpen(true)}
                className="start-creating-btn"
              >
                Go Premium
              </button>
            </div>
          </div>
        </aside>
      </div>

      <UploadModal 
        isOpen={isUploadOpen} 
        onClose={() => setIsUploadOpen(false)} 
        onUpload={handleUpload}
      />
    </div>
  );
}

export default App;
