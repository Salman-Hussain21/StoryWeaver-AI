import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Download, Copy } from 'lucide-react';
import StoryDisplay from '../components/StoryDisplay';
import LoadingSpinner from '../components/LoadingSpinner';

const StoryView = () => {
  const { id } = useParams();
  const [story, setStory] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStory();
  }, [id]);

  const fetchStory = async () => {
    try {
      const response = await axios.get(`https://storyweaver-ai-30m1.onrender.com/api/stories/${id}`);
      
      if (response.data.success) {
        setStory(response.data.data);
      } else {
        setError('Story not found');
      }
    } catch (error) {
      setError('Failed to load story. Please try again.');
      console.error('Error fetching story:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async (story) => {
    try {
      const response = await axios.get(`https://storyweaver-ai-30m1.onrender.com/api/stories/${story.id || story._id}/download`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${story.title.replace(/\s+/g, '_')}.txt`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download error:', error);
      alert('Failed to download story');
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('Story copied to clipboard!');
    }).catch(() => {
      alert('Failed to copy to clipboard');
    });
  };

  if (isLoading) {
    return (
      <div style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
            <LoadingSpinner size="large" />
            <p style={{ marginTop: '1rem', color: 'var(--text-light)' }}>
              Loading story...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Story Not Found</h3>
            <p style={{ marginBottom: '2rem', color: 'var(--text-light)' }}>
              {error}
            </p>
            <Link to="/history" className="btn btn-primary">
              <ArrowLeft size={18} />
              Back to History
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem 0 4rem' }}>
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <Link 
            to="/history" 
            className="btn btn-outline"
            style={{ marginBottom: '2rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <ArrowLeft size={18} />
            Back to History
          </Link>

          {story && (
            <StoryDisplay
              story={story}
              onDownload={handleDownload}
              onCopy={handleCopy}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default StoryView;