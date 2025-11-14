import React, { useState } from 'react';
import { Wand2 } from 'lucide-react';
import LoadingSpinner from './LoadingSpinner';

const StoryForm = ({ onStoryGenerated, isLoading }) => {
  const [formData, setFormData] = useState({
    genre: '',
    style: '',
    characters: '',
    length: 'Medium',
    prompt: ''
  });

  const { genre, style, characters, length, prompt } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    onStoryGenerated(formData);
  };

  const genreSuggestions = ['Fantasy', 'Sci-Fi', 'Mystery', 'Romance', 'Horror', 'Adventure', 'Comedy', 'Drama'];
  const styleSuggestions = ['Poetic', 'Dark', 'Humorous', 'Epic', 'Suspenseful', 'Romantic', 'Mysterious', 'Casual'];

  return (
    <div className="card fade-in">
      <h2 style={{ marginBottom: '.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Wand2 size={24} />
        Weave Your Story
      </h2>
      <p style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>Short: 100-499 words - Medium: 500-999 words - Long: 1000-1500 words</p>
      
      <form onSubmit={onSubmit}>
        <div className="grid grid-2">
          {/* Genre */}
          <div className="form-group">
            <label className="form-label">Genre *</label>
            <select
              name="genre"
              value={genre}
              onChange={onChange}
              className="form-select"
              required
            >
              <option value="">Select a genre</option>
              {genreSuggestions.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>

          {/* Style */}
          <div className="form-group">
            <label className="form-label">Writing Style *</label>
            <select
              name="style"
              value={style}
              onChange={onChange}
              className="form-select"
              required
            >
              <option value="">Select a style</option>
              {styleSuggestions.map(style => (
                <option key={style} value={style}>{style}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Characters */}
        <div className="form-group">
          <label className="form-label">Characters (Optional)</label>
          <input
            type="text"
            name="characters"
            value={characters}
            onChange={onChange}
            className="form-input"
            placeholder="e.g., A brave knight, a wise wizard, a mischievous fairy"
          />
        </div>

        {/* Story Length */}
        <div className="form-group">
          <label className="form-label">Story Length *</label>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {['Short', 'Medium', 'Long'].map(option => (
              <label key={option} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="radio"
                  name="length"
                  value={option}
                  checked={length === option}
                  onChange={onChange}
                  required
                />
                {option}
              </label>
            ))}
          </div>
        </div>

        {/* Prompt */}
        <div className="form-group">
          <label className="form-label">Main Idea / Prompt *</label>
          <textarea
            name="prompt"
            value={prompt}
            onChange={onChange}
            className="form-textarea"
            placeholder="Describe your story idea... e.g., A young farmer discovers they have magical powers and must save their village from a mysterious curse"
            required
            rows="4"
          />
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={isLoading}
          style={{ width: '100%' }}
        >
          {isLoading ? (
            <>
              <LoadingSpinner size="small" />
              Weaving Your Story...
            </>
          ) : (
            <>
              <Wand2 size={20} />
              Generate Story
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default StoryForm;