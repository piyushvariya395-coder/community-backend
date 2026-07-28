const axios = require('axios');

const geocodeAddress = async (address, area, city) => {
  try {
    const parts = [address, area, city].filter(Boolean);
    if (parts.length === 0) return { latitude: null, longitude: null };

    const nominatimUrl = process.env.NOMINATIM_URL || 'https://nominatim.openstreetmap.org';
    const userAgent = process.env.NOMINATIM_USER_AGENT || 'Community-ReactNode-App/1.0';
    
    const query = encodeURIComponent(parts.join(', '));
    const url = `${nominatimUrl}/search?q=${query}&format=json&limit=1`;
    
    // Add User-Agent as Nominatim strictly requires it
    const response = await axios.get(url, {
      headers: {
        'User-Agent': userAgent
      }
    });

    if (response.data && response.data.length > 0) {
      return {
        latitude: parseFloat(response.data[0].lat),
        longitude: parseFloat(response.data[0].lon)
      };
    }

    return { latitude: null, longitude: null };
  } catch (error) {
    console.error('Geocoding error:', error.message);
    return { latitude: null, longitude: null };
  }
};

module.exports = { geocodeAddress };
