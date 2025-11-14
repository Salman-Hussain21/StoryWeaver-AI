const axios = require('axios');

// Api Configuration
const OPENROUTER_API_URL = process.env.DEEPSEEK_API_URL;

const generateStory = async (userInput) => {
  const { genre, style, characters, length, prompt } = userInput;

  const systemMessage = `You are StoryWeaver AI, a creative and engaging storytelling assistant. Generate compelling narratives based on user specifications. Always respond with just the story content.`;

  const lengthGuidelines = {
    'Short': '100-499 words',
    'Medium': '500-999 words',
    'Long': '1000-1500 words',
  };

  const userMessage = `
Create a complete story with these specifications:

**Genre:** ${genre}
**Writing Style:** ${style}
**Characters:** ${characters || 'Create interesting characters as needed'}
**Length:** ${lengthGuidelines[length]}
**Main Idea:** ${prompt}

Generate a well-structured story that matches all requirements. Focus on engaging narrative and good flow. The story should be to the point of prompt, title, writting style and genre. 
STRICT RULE: 
01. Dont create any offensive or controversial story be carefull of that.
02. Never used "—" in your results, instead, use other symboles like "," ";" etc.
03. Be aligned and Clean in text and story, always make story humanized and plagiarism free!!
  `;

  const requestBody = {
    model: "deepseek/deepseek-chat", // Open Router model format
    messages: [
      { role: "system", content: systemMessage },
      { role: "user", content: userMessage }
    ],
    max_tokens: getMaxTokens(length),
    temperature: 0.8,
  };

  try {
    console.log('📡 Calling Open Router API...');
    
    const response = await axios.post(OPENROUTER_API_URL, requestBody, {
      headers: {
        'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:3000', 
        'X-Title': 'StoryWeaver AI'
      },
      timeout: 60000 // timeout
    });

    console.log('✅ Open Router Response Structure:', JSON.stringify(response.data, null, 2));

    const storyText = response.data.choices[0]?.message?.content?.trim();
    
    if (!storyText) {
      console.error('❌ Empty story text in response');
      throw new Error('AI returned empty response. Please try again.');
    }

    console.log('✅ Story generated successfully, length:', storyText.length);
    return storyText;

  } catch (error) {
    console.error('❌ Open Router API Error:', {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data
    });
    
    if (error.response?.status === 401) {
      throw new Error('Invalid Open Router API key. Please check your configuration.');
    } else if (error.response?.status === 429) {
      throw new Error('API rate limit exceeded. Please try again later.');
    } else if (error.code === 'ECONNABORTED') {
      throw new Error('Request timeout. Please try again.');
    } else {
      throw new Error(`AI service error: ${error.response?.data?.error?.message || error.message}`);
    }
  }
};

// Helper function to map length to tokens
function getMaxTokens(length) {
  const tokenMap = {
    'Short': 800,
    'Medium': 1500,
    'Long': 2500
  };
  return tokenMap[length] || 1000;
}

// Generate title from story content (simple method)
const generateTitle = async (storyText) => {
  const firstLine = storyText.split('\n')[0];
  let title = firstLine.length > 60 ? firstLine.substring(0, 57) + '...' : firstLine;
  
  // Clean up the title
  title = title.replace(/^["']|["']$/g, '').trim();
  return title || 'Untitled Story';
};

module.exports = { generateStory, generateTitle };