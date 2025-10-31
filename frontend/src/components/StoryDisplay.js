import React from 'react';
import { Download, Copy, Calendar, FileText } from 'lucide-react';

const StoryDisplay = ({ story, onDownload, onCopy }) => {
  if (!story) return null;

  return (
    <div className="card fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ marginBottom: '0.5rem', color: 'var(--text)' }}>{story.title}</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-light)' }}>
            <Calendar size={16} />
            <span>{new Date(story.createdAt).toLocaleDateString()}</span>
            <FileText size={16} />
            <span>{story.wordCount} words</span>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            onClick={() => onCopy(story.storyText)}
            className="btn btn-outline"
            title="Copy to clipboard"
          >
            <Copy size={18} />
          </button>
          <button 
            onClick={() => onDownload(story)}
            className="btn btn-success"
            title="Download as TXT"
          >
            <Download size={18} />
          </button>
        </div>
      </div>

      {/* Story Metadata */}
      <div className="story-meta">
        <span className="meta-tag">Genre: {story.genre}</span>
        <span className="meta-tag">Style: {story.style}</span>
        <span className="meta-tag">Length: {story.length}</span>
        {story.characters && (
          <span className="meta-tag">Characters: {story.characters}</span>
        )}
      </div>

      {/* Story Content */}
      <div className="story-content">
        {story.storyText}
      </div>

      {/* Original Prompt */}
      <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8fafc', borderRadius: '8px' }}>
        <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-light)' }}>Original Prompt:</h4>
        <p style={{ color: 'var(--text)', fontStyle: 'italic' }}>{story.prompt}</p>
      </div>
    </div>
  );
};

export default StoryDisplay;