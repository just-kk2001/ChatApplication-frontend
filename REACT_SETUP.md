# React Frontend Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
cd frontend-react
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

Expected output:
```
VITE v5.0.0  ready in 123 ms

➜  Local:   http://localhost:3000/
➜  press h to show help
```

### 3. Open in Browser

Navigate to `http://localhost:3000`

## Prerequisites

- Node.js 16+ installed
- Backend server running on `http://localhost:5000`
- MongoDB connection working
- Cloudinary credentials configured

## Project Structure

```
frontend-react/
├── src/
│   ├── components/        # React components
│   ├── context/          # Context API
│   ├── utils/            # Helper functions and API calls
│   ├── styles/           # CSS files
│   ├── App.jsx           # Main app component
│   └── main.jsx          # Entry point
├── index.html            # HTML template
├── vite.config.js        # Vite configuration
├── package.json          # Dependencies
└── README.md             # Component documentation
```

## Available Scripts

### Development
```bash
npm run dev
```
Starts Vite dev server with hot module replacement.

### Build
```bash
npm run build
```
Creates optimized production build in `dist/` folder.

### Preview
```bash
npm run preview
```
Preview production build locally.

## Component Hierarchy

```
App
├── Navbar
│   └── Login/User Button
├── AuthModal
│   ├── Login Form
│   └── Register Form
├── CreatePost
│   ├── Textarea
│   ├── Image Upload
│   └── Submit Button
└── PostFeed
    └── Post (multiple)
        ├── Post Header
        ├── Post Content
        ├── Like Button
        ├── Comment Button
        └── Comments Section
            ├── Comment (multiple)
            │   ├── Comment Text
            │   ├── Like Button
            │   └── Delete Button
            └── Add Comment Form
```

## State Management

### AuthContext
Manages:
- User authentication state
- JWT token
- Login/Register/Logout functions
- Loading and error states

### Component State
- Post creation form data
- Comment form data
- Like states
- Loading states

## API Integration

All API calls go through `src/utils/api.js`:

```javascript
// Posts
postsAPI.getAll()           // Get all posts
postsAPI.create(formData)   // Create post
postsAPI.like(postId)       // Like/unlike post

// Comments
commentsAPI.add(postId, text)      // Add comment
commentsAPI.get(postId)            // Get comments
commentsAPI.delete(commentId)      // Delete comment
commentsAPI.like(commentId)        // Like/unlike comment
```

## Styling

Global styles in `src/styles/index.css`:
- CSS variables for colors
- Button and utility classes
- Responsive breakpoints

Component-specific styles in individual CSS files.

## Key Features

### Authentication
- JWT token stored in localStorage
- Auto-login on page refresh
- Protected routes (only visible when logged in)

### Posts
- Real-time feed updates
- Image upload with preview
- Like functionality
- Comment management

### Comments
- Nested comment display
- Like/unlike comments
- Delete own comments
- Real-time updates

## Environment Variables

No `.env` file needed for frontend. Backend URL is hardcoded in `src/utils/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

To change, edit this file.

## Troubleshooting

### Port 3000 already in use
```bash
# Use different port
npm run dev -- --port 3001
```

### Module not found errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### API connection errors
- Check backend is running: `http://localhost:5000`
- Verify CORS is enabled in backend
- Check browser console for errors

### Images not uploading
- Verify Cloudinary credentials in backend
- Check file size (max 5MB recommended)
- Supported formats: jpg, png, jpeg

## Performance Tips

1. **Use React DevTools** - Debug component renders
2. **Check Network Tab** - Monitor API calls
3. **Lighthouse** - Run performance audit
4. **Vite Dashboard** - Monitor bundle size

## Development Workflow

1. **Start backend**: `npm start` (in backend folder)
2. **Start frontend**: `npm run dev` (in frontend-react folder)
3. **Open browser**: `http://localhost:3000`
4. **Make changes**: Files auto-reload with HMR
5. **Test features**: Register, login, create posts, comment

## Production Build

```bash
npm run build
npm run preview
```

Deploy `dist/` folder to hosting service (Netlify, Vercel, etc.)

## Browser DevTools

### React DevTools
- Inspect component tree
- View props and state
- Track re-renders

### Network Tab
- Monitor API requests
- Check response times
- Debug CORS issues

### Console
- View error messages
- Check API responses
- Debug JavaScript

## Next Steps

1. ✅ Install dependencies
2. ✅ Start backend server
3. ✅ Start frontend server
4. ✅ Test all features
5. ✅ Build for production

## Support

For detailed component documentation, see `frontend-react/README.md`
