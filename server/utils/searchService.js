const axios = require('axios');
const cheerio = require('cheerio');

const searchWeb = async (query) => {
    try {
        console.log(`Searching web for: ${query}`);
        const response = await axios.get(`https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });

        const $ = cheerio.load(response.data);
        const results = [];

        $('.result').each((i, element) => {
            if (i >= 3) return false; // Top 3 results
            const title = $(element).find('.result__title').text().trim();
            const snippet = $(element).find('.result__snippet').text().trim();
            if (title && snippet) {
                results.push(`- ${title}: ${snippet}`);
            }
        });

        if (results.length === 0) return "No relevant real-time data found.";
        return results.join('\n');

    } catch (error) {
        console.error("Search Error:", error.message);
        return "Error fetching real-time data.";
    }
};

module.exports = { searchWeb };
