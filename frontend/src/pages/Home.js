import React, { useState } from 'react';
import axios from 'axios';
import { Sparkles } from 'lucide-react';
import StoryForm from '../components/StoryForm';
import StoryDisplay from '../components/StoryDisplay';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
  const [currentStory, setCurrentStory] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleStoryGeneration = async (formData) => {
    setIsLoading(true);
    setError('');
    
    try {
      const response = await axios.post('https://storyweaver-ai-30m1.onrender.com/api/stories/generate', formData);
      
      if (response.data.success) {
        setCurrentStory(response.data.data);
      } else {
        setError(response.data.error || 'Failed to generate story');
      }
    } catch (error) {
      setError(error.response?.data?.error || 'Something went wrong. Please try again.');
      console.error('Story generation error:', error);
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

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Weave Magic with Words</h1>
          <p>
            Transform your ideas into captivating stories with the power of AI. 
            Choose your genre, style, and watch the magic unfold.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={20} />
              <span>AI-Powered</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={20} />
              <span>Multiple Genres</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={20} />
              <span>Instant Generation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section style={{ padding: '2rem 0 4rem' }}>
        <div className="container">
          <div className="grid grid-2">
            {/* Story Form */}
            <div>
              <StoryForm 
                onStoryGenerated={handleStoryGeneration}
                isLoading={isLoading}
              />
            </div>

            {/* Story Display */}
            <div>
              {error && (
                <div className="alert alert-error">
                  {error}
                </div>
              )}
              
              {isLoading ? (
                <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
                  <LoadingSpinner size="large" />
                  <p style={{ marginTop: '1rem', color: 'var(--text-light)' }}>
                    Weaving your story with AI magic...
                  </p>
                </div>
              ) : (
                currentStory && (
                  <StoryDisplay
                    story={currentStory}
                    onDownload={handleDownload}
                    onCopy={handleCopy}
                  />
                )
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;