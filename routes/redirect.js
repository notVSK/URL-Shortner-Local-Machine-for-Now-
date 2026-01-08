const express = require('express');
const Url = require('../models/Url');

const router = express.Router();

// @route   GET /:code
// @desc    Redirect to original URL and track click
router.get('/:code', async (req, res) => {
  try {
    const { code } = req.params;

    // Find URL by code
    const url = await Url.findOne({ urlCode: code, isActive: true });

    if (!url) {
      return res.status(404).json({ error: 'URL not found or inactive' });
    }

    // Check if URL has expired
    if (url.expiresAt && new Date() > url.expiresAt) {
      await Url.findByIdAndUpdate(url._id, { isActive: false });
      return res.status(410).json({ error: 'URL has expired' });
    }

    // Track click analytics
    const clickData = {
      timestamp: new Date(),
      ip: req.ip || req.connection.remoteAddress,
      userAgent: req.get('User-Agent'),
      referer: req.get('Referer')
    };

    // Update click count and add to history
    await Url.findByIdAndUpdate(url._id, {
      $inc: { clicks: 1 },
      $push: { clickHistory: clickData }
    });

    // Redirect to original URL
    res.redirect(url.originalUrl);

  } catch (error) {
    console.error('Error redirecting:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;