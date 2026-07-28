const axios = require('axios');

class UtilsService {
  async extractArea(address, city) {
    if (!address) {
      throw new Error('Address is required');
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      throw new Error('GROQ_API_KEY is not configured on the server');
    }

    const prompt = `You are a strict location extractor. Given an address, return ONLY the name of the local area, neighborhood, or suburb. Do not return city, state, or any conversational text. If no area can be found, return the exact word NONE.\n\nAddress: ${address}${city ? `\nCity: ${city}` : ''}`;

    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'llama-3.1-8b-instant',
        messages: [
          { role: 'system', content: prompt },
          { role: 'user', content: `Extract the area for this address: ${address}${city ? `, ${city}` : ''}` }
        ],
        temperature: 0.1
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const resultText = response.data.choices[0].message.content.trim();
    return resultText === 'NONE' ? '' : resultText;
  }
}

module.exports = new UtilsService();
