const { searchWeb } = require('./utils/searchService');

async function verifySearch() {
    console.log("Testing Search Scraper...");
    const result = await searchWeb("latest technology news");
    console.log("--- Result ---");
    console.log(result);
}

verifySearch();
