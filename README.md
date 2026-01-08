# LinkSnap - URL Shortener Service

A beautiful, full-stack URL shortening service built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring unique hash-based short URLs, comprehensive analytics, and a modern glass-morphism UI design.

## ✨ Features

- **🔗 URL Shortening**: Generate unique hash-based short URLs using Nanoid
- **🎨 Custom Short Codes**: Create branded short links with custom codes
- **📊 Real-time Analytics**: Detailed click tracking with comprehensive metrics
- **⏰ Expiration Support**: Set expiration dates for temporary links
- **📈 Analytics Dashboard**: Beautiful dashboard with click history and statistics
- **🎯 Modern UI**: Glass-morphism design with gradient backgrounds
- **🛡️ Rate Limiting**: Built-in protection against abuse
- **⚡ Optimized Performance**: MongoDB indexing and efficient queries
- **📱 Responsive Design**: Works perfectly on all devices

## 🔧 How It Works

### Architecture Overview
LinkSnap follows a modern full-stack architecture with clear separation of concerns:

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Client  │◄──►│  Express Server │◄──►│   MongoDB DB    │
│   (Frontend)    │    │   (Backend)     │    │   (Database)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### 1. URL Shortening Process

**Step 1: User Input**
- User enters a long URL in the frontend form
- Optional: Custom short code or expiration date
- Frontend validates URL format using `validator` library

**Step 2: Backend Processing**
```javascript
// Generate unique code using Nanoid
const urlCode = customCode || nanoid(8); // e.g., "aB3xY9kL"

// Create short URL
const shortUrl = `${BASE_URL}/${urlCode}`; // e.g., "localhost:5000/aB3xY9kL"
```

**Step 3: Database Storage**
- Check if URL already exists (avoid duplicates)
- Store in MongoDB with schema:
```javascript
{
  originalUrl: "https://very-long-url.com/path",
  shortUrl: "http://localhost:5000/aB3xY9kL",
  urlCode: "aB3xY9kL",
  clicks: 0,
  clickHistory: [],
  createdAt: Date,
  expiresAt: Date (optional),
  isActive: true
}
```

### 2. URL Redirection Process

**Step 1: User Clicks Short Link**
- Browser requests: `GET /aB3xY9kL`
- Express router catches the request

**Step 2: Database Lookup**
```javascript
// Find URL by code
const url = await Url.findOne({ urlCode: code, isActive: true });
```

**Step 3: Analytics Tracking**
```javascript
// Collect analytics data
const clickData = {
  timestamp: new Date(),
  ip: req.ip,
  userAgent: req.get('User-Agent'),
  referer: req.get('Referer')
};

// Update database atomically
await Url.findByIdAndUpdate(url._id, {
  $inc: { clicks: 1 },           // Increment counter
  $push: { clickHistory: clickData } // Add to history
});
```

**Step 4: Redirect**
```javascript
res.redirect(url.originalUrl); // HTTP 302 redirect
```

### 3. Analytics System

**Real-time Metrics**
- Total clicks across all URLs
- Click history with timestamps
- User agent and referrer tracking
- Geographic data (IP-based)

**Time-based Analytics**
- Last 24 hours clicks
- Last 7 days clicks  
- Last 30 days clicks
- Historical trends

**Database Optimization**
```javascript
// Indexes for fast queries
urlSchema.index({ urlCode: 1 });        // O(log n) lookup
urlSchema.index({ createdAt: -1 });     // Recent URLs first
urlSchema.index({ clicks: -1 });        // Popular URLs first
```

### 4. Frontend Architecture

**Component Structure**
```
App.js
├── Navbar.js (Navigation)
├── Home.js (Landing page)
│   └── UrlShortener.js (Main form)
├── Dashboard.js (URL management)
└── Analytics.js (Detailed stats)
```

**State Management**
- React Hooks (`useState`, `useEffect`)
- Local component state for forms
- API calls with Axios
- Toast notifications for feedback

**UI Design System**
- Material-UI components
- Custom gradient themes
- Glass-morphism effects
- Responsive grid layouts

### 5. Security & Performance

**Security Measures**
```javascript
// Rate limiting (100 requests per 15 minutes)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

// Security headers
app.use(helmet()); // XSS, clickjacking protection

// Input validation
validator.isURL(originalUrl); // Prevent malicious URLs
```

**Performance Optimizations**
- Database indexing for O(log n) queries
- Connection pooling for MongoDB
- Pagination for large datasets
- Frontend code splitting (potential)
- Caching headers for static assets

### 6. Data Flow Example

**Creating a Short URL:**
```
1. User: "https://example.com/very-long-url" → Frontend
2. Frontend: POST /api/url/shorten → Backend
3. Backend: Generate "aB3xY9kL" → Database
4. Database: Store mapping → Backend
5. Backend: Return "localhost:5000/aB3xY9kL" → Frontend
6. Frontend: Display result with copy/share buttons
```

**Using a Short URL:**
```
1. User: Click "localhost:5000/aB3xY9kL" → Backend
2. Backend: Query database by "aB3xY9kL" → Database
3. Database: Return original URL → Backend
4. Backend: Log analytics + redirect → Original URL
5. Browser: Navigate to "https://example.com/very-long-url"
```

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database with optimized indexing
- **Nanoid** - Unique ID generation
- **Mongoose** - MongoDB object modeling
- **Helmet** - Security middleware
- **Express Rate Limit** - Rate limiting

### Frontend
- **React** - UI library with hooks
- **Material-UI (MUI)** - Modern component library
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Beautiful toast notifications
- **CSS-in-JS** - Styled components with emotion

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd url-shortener
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/url-shortener
   NODE_ENV=development
   BASE_URL=http://localhost:5000
   ```

5. **Start MongoDB**
   Make sure MongoDB is running on your system.

## Usage

### Development Mode

1. **Start the backend server**
   ```bash
   npm run dev
   ```

2. **Start the frontend (in a new terminal)**
   ```bash
   npm run client
   ```

The application will be available at:
- **Frontend (LinkSnap UI)**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **MongoDB**: mongodb://localhost:27017/url-shortener

## 🎯 User Experience & Features

### Homepage (LinkSnap)
- **Beautiful gradient background** with modern glass-morphism design
- **Simple URL input form** with placeholder text
- **Advanced options**: Custom short codes and expiration dates
- **Instant results** with copy and share buttons
- **Success animations** and toast notifications

### Dashboard
- **Overview statistics**: Total clicks, active URLs, and analytics
- **URL management table** with search and pagination
- **Quick actions**: Copy, share, view analytics, deactivate
- **Real-time data** updates

### Analytics Page
- **Detailed metrics** for each shortened URL
- **Time-based analytics**: 24h, 7d, 30d statistics
- **Click history table** with timestamps and user data
- **Visual indicators** for URL status and performance

### Key User Flows

**Creating a Short URL:**
1. Visit http://localhost:3000
2. Enter your long URL in the input field
3. (Optional) Click "Advanced Options" for custom code/expiration
4. Click "✨ Shorten URL" button
5. Copy the generated short link
6. Share anywhere!

**Managing URLs:**
1. Navigate to Dashboard
2. View all your shortened URLs in a table
3. Click "Analytics" to see detailed stats
4. Use copy/share buttons for quick actions
5. Deactivate URLs when no longer needed

**Tracking Performance:**
1. Click on any short link to redirect (and track the click)
2. Visit Analytics page to see click data
3. Monitor geographic and device information
4. Track referrer sources and user agents

### Production Mode

1. **Build the frontend**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

## API Endpoints

### URL Management
- `POST /api/url/shorten` - Create a short URL
- `GET /api/url/analytics/:code` - Get URL analytics
- `GET /api/url/list` - List all URLs (paginated)
- `DELETE /api/url/:code` - Deactivate a URL

### Redirection
- `GET /:code` - Redirect to original URL and track click

### Health Check
- `GET /api/health` - API health status

## 🎨 UI Design & Features

### Modern Design System
- **Glass-morphism effects** with backdrop blur and transparency
- **Gradient backgrounds** using purple-to-blue color scheme
- **Rounded corners** and soft shadows for modern look
- **Responsive design** that works on all screen sizes
- **Smooth animations** and hover effects

### Color Palette
- **Primary Gradient**: `#667eea` to `#764ba2` (Purple to Blue)
- **Background**: Light gradients and glass effects
- **Text**: High contrast for accessibility
- **Accents**: Consistent purple theme throughout

### Component Design
- **Navbar**: Solid gradient with white text and rounded buttons
- **Forms**: Clean inputs with focus states and validation
- **Cards**: Elevated surfaces with subtle shadows
- **Buttons**: Gradient backgrounds with hover animations
- **Tables**: Clean data presentation with action buttons

## Database Schema

The MongoDB schema includes:
- **originalUrl**: The original long URL
- **shortUrl**: The complete short URL (e.g., `http://localhost:5000/aB3xY9kL`)
- **urlCode**: The unique short code (e.g., `aB3xY9kL`)
- **clicks**: Total click count (incremented atomically)
- **clickHistory**: Array of detailed click analytics
- **createdAt**: Creation timestamp
- **expiresAt**: Optional expiration date (with TTL)
- **isActive**: Active status (for soft deletion)

### Database Indexes (Optimized for Performance)
```javascript
// Primary lookup index (most important)
{ urlCode: 1 }           // O(log n) redirect lookups

// Secondary indexes
{ originalUrl: 1 }       // Check for existing URLs
{ createdAt: -1 }        // Recent URLs first
{ clicks: -1 }           // Popular URLs first

// TTL index for automatic cleanup
{ expiresAt: 1, expireAfterSeconds: 0 }
```

## Features in Detail

### URL Shortening
- Uses Nanoid for generating unique 8-character codes
- Supports custom short codes
- Validates URLs before processing
- Prevents duplicate URLs

### Analytics & Tracking
- Real-time click counting
- IP address tracking (partially masked for privacy)
- User agent detection
- Referer tracking
- Time-based analytics (24h, 7d, 30d)

### Security
- Rate limiting (100 requests per 15 minutes)
- Helmet.js for security headers
- Input validation and sanitization
- MongoDB injection protection

### Performance
- Database indexing for fast lookups
- Pagination for large datasets
- Efficient click tracking
- TTL indexes for automatic cleanup

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details