const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
  originalUrl: {
    type: String,
    required: true,
    trim: true
  },
  shortUrl: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  urlCode: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  clicks: {
    type: Number,
    default: 0
  },
  clickHistory: [{
    timestamp: {
      type: Date,
      default: Date.now
    },
    ip: String,
    userAgent: String,
    referer: String
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  expiresAt: {
    type: Date,
    default: null
  },
  isActive: {
    type: Boolean,
    default: true
  }
});

// Indexes for better performance (urlCode already has unique index)
urlSchema.index({ originalUrl: 1 });
urlSchema.index({ createdAt: -1 });
urlSchema.index({ clicks: -1 });

// TTL index for expiration
urlSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Virtual for analytics
urlSchema.virtual('analytics').get(function() {
  const now = new Date();
  const last24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const last7d = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const last30d = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  return {
    totalClicks: this.clicks,
    clicksLast24h: this.clickHistory.filter(click => click.timestamp >= last24h).length,
    clicksLast7d: this.clickHistory.filter(click => click.timestamp >= last7d).length,
    clicksLast30d: this.clickHistory.filter(click => click.timestamp >= last30d).length,
    createdAt: this.createdAt,
    isActive: this.isActive
  };
});

module.exports = mongoose.model('Url', urlSchema);