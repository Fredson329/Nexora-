const fs = require('fs');
const path = require('path');

const CATEGORIES_FILE = path.join(__dirname, '../data/categories.json');
const VIDEOS_FILE = path.join(__dirname, '../data/videos.json');

function readData(file) {
    if (!fs.existsSync(file)) {
        fs.writeFileSync(file, JSON.stringify([]));
    }
    const data = fs.readFileSync(file, 'utf8');
    return JSON.parse(data);
}

function writeData(file, data) {
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

module.exports = {
    getCategories: () => readData(CATEGORIES_FILE),
    saveCategories: (categories) => writeData(CATEGORIES_FILE, categories),
    getVideos: () => readData(VIDEOS_FILE),
    saveVideos: (videos) => writeData(VIDEOS_FILE, videos)
};
