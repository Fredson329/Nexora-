const express = require('express');
const router = express.Router();
const db = require('../lib/db');

router.get('/', (req, res) => {
    const videos = db.getVideos();
    const categories = db.getCategories();
    res.render('public/index', { videos, categories, activeCategory: null });
});

router.get('/video/:id', (req, res) => {
    const videos = db.getVideos();
    const video = videos.find(v => v.id === req.params.id);
    if (!video) return res.status(404).send('Vidéo non trouvée');

    video.views = (video.views || 0) + 1;
    db.saveVideos(videos);

    const relatedVideos = videos.filter(v => v.category === video.category && v.id !== video.id);
    const categories = db.getCategories();

    res.render('public/video', { video, relatedVideos, categories });
});

router.get('/category/:name', (req, res) => {
    const videos = db.getVideos().filter(v => v.category === req.params.name);
    const categories = db.getCategories();
    res.render('public/index', { videos, categories, activeCategory: req.params.name });
});

router.post('/video/:id/vote', (req, res) => {
    const { type } = req.body; // 'like' or 'dislike'
    const videos = db.getVideos();
    const video = videos.find(v => v.id === req.params.id);
    if (video) {
        if (type === 'like') video.likes = (video.likes || 0) + 1;
        else if (type === 'dislike') video.dislikes = (video.dislikes || 0) + 1;
        db.saveVideos(videos);
        return res.json({ success: true, likes: video.likes, dislikes: video.dislikes });
    }
    res.status(404).json({ success: false });
});

module.exports = router;
