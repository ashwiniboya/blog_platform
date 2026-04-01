import React, { useState, useRef, useEffect } from 'react';
import { Heart, MessageCircle, Share2, MoreVertical, Music, UserPlus, Send, Bookmark } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './ReelCard.css';

const ReelCard = ({ video }) => {
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [showDescription, setShowDescription] = useState(false);
  const videoRef = useRef(null);

  const onVideoPress = () => {
    if (playing) {
      videoRef.current.pause();
      setPlaying(false);
    } else {
      videoRef.current.play();
      setPlaying(true);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            videoRef.current.play();
            setPlaying(true);
          } else {
            videoRef.current.pause();
            setPlaying(false);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, []);

  return (
    <div className="reel-container">
      <video
        ref={videoRef}
        onClick={onVideoPress}
        className="reel-video"
        loop
        playsInline
        src={video.url}
      />

      <div className="reel-overlay">
        <div className="user-info">
          <div className="avatar-wrapper">
            <img 
              src={video.avatar} 
              alt={video.username} 
              className="avatar-image"
            />
            <button className="plus-follow">
              <UserPlus size={12} fill="currentColor" />
            </button>
          </div>
          <div className="user-meta">
            <h3>@{video.username}</h3>
            <p className="music-tag">
              <Music size={12} /> {video.music || 'Original Audio'}
            </p>
          </div>
        </div>

        <div className="reel-description">
          <p 
            className={`description-text ${showDescription ? '' : 'clamped'}`}
            onClick={() => setShowDescription(!showDescription)}
          >
            {video.description}
          </p>
          {video.description.length > 50 && (
            <button 
              onClick={() => setShowDescription(!showDescription)}
              className="see-more-btn"
            >
              {showDescription ? 'See Less' : 'See More'}
            </button>
          )}
        </div>
      </div>

      <div className="reel-sidebar">
        <div className="sidebar-item">
          <button 
            onClick={() => setLiked(!liked)}
            className={`control-btn ${liked ? 'liked' : ''}`}
          >
            <Heart size={28} fill={liked ? 'currentColor' : 'none'} strokeWidth={liked ? 0 : 2} />
          </button>
          <span className="item-count">{video.likes + (liked ? 1 : 0)}</span>
        </div>

        <div className="sidebar-item">
          <button className="control-btn">
            <MessageCircle size={28} />
          </button>
          <span className="item-count">{video.comments}</span>
        </div>

        <div className="sidebar-item">
          <button 
            onClick={() => setBookmarked(!bookmarked)}
            className={`control-btn ${bookmarked ? 'bookmarked' : ''}`}
          >
            <Bookmark size={28} fill={bookmarked ? 'currentColor' : 'none'} strokeWidth={bookmarked ? 0 : 2} />
          </button>
          <span className="item-count">Save</span>
        </div>

        <button className="control-btn">
          <Share2 size={28} />
        </button>

        <button className="control-btn">
          <MoreVertical size={24} />
        </button>
      </div>
    </div>
  );
};

export default ReelCard;
