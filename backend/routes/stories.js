const express = require('express');
const router = express.Router();
const Story = require('../models/Story');
const { generateStory, generateTitle } = require('../services/deepseekService');

// generate storyy
router.post('/generate', async (req, res) => {
  try {
    const { genre, style, characters, length, prompt } = req.body;

    // Input validate
    if (!genre || !style || !length || !prompt) {
      return res.status(400).json({ 
        success: false,
        error: 'Missing required fields: genre, style, length, prompt.' 
      });
    }

    // length value
    const validLengths = ['Short', 'Medium', 'Long'];
    if (!validLengths.includes(length)) {
      return res.status(400).json({
        success: false,
        error: 'Length must be one of: Short, Medium, Long'
      });
    }

    console.log('🎭 Generating story with input:', { genre, style, length });

    // calling api
    const storyText = await generateStory({ genre, style, characters, length, prompt });
    
    // title generation from story
    const title = await generateTitle(storyText);

    // Save the story to database - not configured
    const newStory = new Story({
      genre,
      style,
      characters: characters || '',
      length,
      prompt,
      storyText,
      title,
      userId: 'anonymous' 
    });

    const savedStory = await newStory.save();

    // Send success response
    res.status(201).json({
      success: true,
      message: 'Story generated successfully',
      data: savedStory
    });

  } catch (error) {
    console.error('❌ Story generation error:', error);
    
    res.status(500).json({
      success: false,
      error: error.message || 'Internal server error during story generation'
    });
  }
});


router.get('/', async (req, res) => {
  try {
    const stories = await Story.find()
      .select('-storyText') // Exclude story text for list view
      .sort({ createdAt: -1 })
      .limit(50); // Limit to recent 50 stories

    res.json({
      success: true,
      count: stories.length,
      data: stories
    });

  } catch (error) {
    console.error('❌ Error fetching stories:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch stories'
    });
  }
});


router.get('/:id', async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    
    if (!story) {
      return res.status(404).json({
        success: false,
        error: 'Story not found'
      });
    }

    res.json({
      success: true,
      data: story
    });

  } catch (error) {
    console.error('❌ Error fetching story:', error);
    
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        error: 'Invalid story ID'
      });
    }
    
    res.status(500).json({
      success: false,
      error: 'Failed to fetch story'
    });
  }
});


router.get('/:id/download', async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    
    if (!story) {
      return res.status(404).json({
        success: false,
        error: 'Story not found'
      });
    }

    // Set headers for file download
    res.setHeader('Content-Type', 'text/plain');
    res.setHeader('Content-Disposition', `attachment; filename="${story.title.replace(/\s+/g, '_')}.txt"`);

    // Create formatted text content
    const textContent = `
${story.title}
${'='.repeat(story.title.length)}

Genre: ${story.genre}
Style: ${story.style}
Characters: ${story.characters || 'N/A'}
Length: ${story.length}
Generated on: ${story.createdAt.toLocaleDateString()}

${story.storyText}

Word Count: ${story.wordCount}
    `.trim();

    res.send(textContent);

  } catch (error) {
    console.error('❌ Download error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to download story'
    });
  }
});


router.delete('/:id', async (req, res) => {
  try {
    const story = await Story.findByIdAndDelete(req.params.id);
    
    if (!story) {
      return res.status(404).json({
        success: false,
        error: 'Story not found'
      });
    }

    res.json({
      success: true,
      message: 'Story deleted successfully'
    });

  } catch (error) {
    console.error('❌ Delete error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete story'
    });
  }
});

module.exports = router;