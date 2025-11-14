import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StoryHistory from '../components/StoryHistory';
import LoadingSpinner from '../components/LoadingSpinner';

const History = () => {
  const [stories, setStories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStories();
  }, []);

  const fetchStories = async () => {
    try {
      const response = await axios.get('https://storyweaver-ai-30m1.onrender.com/api/stories');
      
      if (response.data.success) {
        setStories(response.data.data);
      } else {
        setError('Failed to load stories');
      }
    } catch (error) {
      setError('Failed to load stories. Please try again.');
      console.error('Error fetching stories:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
            <LoadingSpinner size="large" />
            <p style={{ marginTop: '1rem', color: 'var(--text-light)' }}>
              Loading your stories...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem 0 4rem' }}>
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h1 style={{ marginBottom: '0.5rem' }}>Your Story Archive</h1>
            <p style={{ color: 'var(--text-light)' }}>
              All your generated stories in one place
            </p>
          </div>

          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          <StoryHistory stories={stories} />
        </div>
      </div>
    </div>
  );
};

export default History;