import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, FileText, ArrowRight } from 'lucide-react';

const StoryHistory = ({ stories }) => {
  if (!stories || stories.length === 0) {
    return (
      <div className="card">
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <FileText size={48} style={{ margin: '0 auto 1rem', color: 'var(--text-light)' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>No Stories Yet</h3>
          <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>
            Your generated stories will appear here
          </p>
          <Link to="/" className="btn btn-primary">
            Create Your First Story
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 style={{ marginBottom: '1.5rem' }}>Story History</h2>
      <div className="story-list">
        {stories.map((story) => (
          <div key={story.id || story._id} className="story-item">
            <div className="story-info">
              <h3>{story.title}</h3>
              <div className="story-meta-small">
                <span>Genre: {story.genre}</span>
                <span>Style: {story.style}</span>
                <span>Length: {story.length}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Calendar size={14} />
                  {new Date(story.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
            <Link 
              to={`/story/${story.id || story._id}`}
              className="btn btn-outline"
            >
              View <ArrowRight size={16} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoryHistory;