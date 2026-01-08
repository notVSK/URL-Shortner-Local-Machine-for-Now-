const express = require('express');
const { nanoid } = require('nanoid');
const validator = require('validator');
const Url = require('../models/Url');

const router = express.Router();

// @route   POST /api/url/shorten
// @desc    Create short URL
router.post('/shorten', async (req, res) => {
  try {
    const { originalUrl, customCode, expiresIn } = req.body;

    // Validate URL
    if (!originalUrl || !validator.isURL(originalUrl)) {
      return res.status(400).json({ error: 'Invalid URL provided' });
    }

    // Check if URL already exists
    let url = await Url.findOne({ originalUrl });
    if (url && url.isActive) {
      return res.json({
        originalUrl: url.originalUrl,
        shortUrl: url.shortUrl,
        urlCode: url.urlCode,
        createdAt: url.createdAt,
        clicks: url.clicks
      });
    }

    // Generate URL code
    let urlCode;
    if (customCode) {
      // Check if custom code is available
      const existingCustom = await Url.findOne({ urlCode: customCode });
      if (existingCustom) {
        return res.status(400).json({ error: 'Custom code already exists' });
      }
      urlCode = customCode;
    } else {
      urlCode = nanoid(8);
    }

    const shortUrl = `${process.env.BASE_URL}/${urlCode}`;

    // Set expiration if provided
    let expiresAt = null;
    if (expiresIn) {
      expiresAt = new Date(Date.now() + expiresIn * 24 * 60 * 60 * 1000); // days to milliseconds
    }

    // Create new URL
    url = new Url({
      originalUrl,
      shortUrl,
      urlCode,
      expiresAt
    });

    await url.save();

    res.json({
      originalUrl: url.originalUrl,
      shortUrl: url.shortUrl,
      urlCode: url.urlCode,
      createdAt: url.createdAt,
      expiresAt: url.expiresAt,
      clicks: url.clicks
    });

  } catch (error) {
    console.error('Error creating short URL:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/url/analytics/:code
// @desc    Get URL analytics
router.get('/analytics/:code', async (req, res) => {
  try {
    const { code } = req.params;

    const url = await Url.findOne({ urlCode: code });
    if (!url) {
      return res.status(404).json({ error: 'URL not found' });
    }

    const analytics = {
      originalUrl: url.originalUrl,
      shortUrl: url.shortUrl,
      urlCode: url.urlCode,
      totalClicks: url.clicks,
      createdAt: url.createdAt,
      isActive: url.isActive,
      expiresAt: url.expiresAt,
      clickHistory: url.clickHistory.map(click => ({
        timestamp: click.timestamp,
        ip: click.ip ? click.ip.substring(0, 8) + '...' : 'Unknown', // Partial IP for privacy
        userAgent: click.userAgent,
        referer: click.referer
      })),
      analytics: url.analytics
    };

    res.json(analytics);

  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/url/list
// @desc    Get all URLs (with pagination)
router.get('/list', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const urls = await Url.find({ isActive: true })
      .select('-clickHistory') // Exclude detailed click history for performance
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Url.countDocuments({ isActive: true });

    res.json({
      urls: urls.map(url => ({
        ...url.toObject(),
        analytics: url.analytics
      })),
      pagination: {
        current: page,
        pages: Math.ceil(total / limit),
        total
      }
    });

  } catch (error) {
    console.error('Error fetching URLs:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   DELETE /api/url/:code
// @desc    Deactivate URL
router.delete('/:code', async (req, res) => {
  try {
    const { code } = req.params;

    const url = await Url.findOneAndUpdate(
      { urlCode: code },
      { isActive: false },
      { new: true }
    );

    if (!url) {
      return res.status(404).json({ error: 'URL not found' });
    }

    res.json({ message: 'URL deactivated successfully' });

  } catch (error) {
    console.error('Error deactivating URL:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;