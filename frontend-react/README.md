# SocialHub React Frontend

Modern React.js frontend for the SocialHub social media application.

## Features

✅ **User Authentication**
- Register new users
- Login with email and password
- JWT token management
- Persistent login with localStorage

✅ **Posts**
- Create posts with text and images
- View all posts in real-time feed
- Like/unlike posts
- Like counts visible

✅ **Comments**
- Add comments to posts
- View all comments publicly
- Like/unlike comments
- Delete own comments
- Real-time comment updates

✅ **Modern UI**
- Responsive design (mobile & desktop)
- Clean component-based architecture
- Context API for state management
- Smooth animations and transitions

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Axios** - HTTP client
- **Context API** - State management
- **CSS3** - Styling

## Project Structure

```
frontend-react/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── AuthModal.jsx
│   │   ├── CreatePost.jsx
│   │   ├── Post.jsx
│   │   ├── Comment.jsx
│   │   └── PostFeed.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── utils/
│   │   ├── api.js
│   │   └── helpers.js
│   ├── styles/
│   │   ├── index.css
│   │   ├── Navbar.css
│   │   ├── AuthModal.css
│   │   ├── CreatePost.css
│   │   ├── Post.css
│   │   ├── Comment.css
│   │   └── PostFeed.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## Installation

1. **Navigate to frontend-react directory**
   ```bash
   cd frontend-react
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

## API Configuration

The frontend connects to the backend API at `http://localhost:5000/api`

Update `src/utils/api.js` if your backend runs on a different port:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

## Components Overview

### Navbar
- Displays SocialHub logo
- Shows user name when logged in
- Login/Logout buttons

### AuthModal
- Login form
- Register form
- Form toggle between login and register
- Error handling

### CreatePost
- Text input for post content
- Image upload with preview
- Remove image button
- Submit button

### Post
- Display post content and image
- Like button with count
- Comment button
- Comments section (expandable)
- Add comment form

### Comment
- Display comment text
- Like button for comments
- Delete button (own comments only)
- Timestamp

### PostFeed
- Loads all posts from API
- Displays posts in reverse chronological order
- Loading and error states
- Auto-refresh on post creation

## State Management

Uses React Context API for:
- User authentication state
- Token management
- User information

## API Endpoints Used

- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/posts/getall` - Get all posts
- `POST /api/posts/create` - Create post
- `POST /api/posts/:postId/like` - Like post
- `POST /api/posts/:postId/comments` - Add comment
- `GET /api/posts/:postId/comments` - Get comments
- `DELETE /api/posts/comments/:commentId` - Delete comment
- `POST /api/posts/comments/:commentId/like` - Like comment

## Styling

All styles are in CSS files in `src/styles/` directory:
- **index.css** - Global styles and utilities
- **Navbar.css** - Navigation bar styling
- **AuthModal.css** - Authentication modal styling
- **CreatePost.css** - Create post form styling
- **Post.css** - Post card styling
- **Comment.css** - Comment styling
- **PostFeed.css** - Feed layout styling

## Responsive Design

The application is fully responsive:
- Mobile: 320px and up
- Tablet: 768px and up
- Desktop: 1200px and up

## Error Handling

- API errors are caught and displayed to users
- Loading states prevent multiple submissions
- Form validation on client side

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Hot Module Replacement (HMR)
Vite provides HMR for fast development experience. Changes are reflected instantly in the browser.

### Debugging
Use React DevTools browser extension for component inspection and state debugging.

## Performance

- Code splitting with Vite
- Lazy loading of components
- Optimized re-renders with React hooks
- Efficient state management with Context API

## Future Enhancements

- User profiles
- Follow/unfollow users
- Direct messaging
- Notifications
- Search functionality
- Post editing
- Hashtags and mentions
- Dark mode
- Real-time updates with WebSockets

## Troubleshooting

### Backend not connecting
- Ensure backend is running on `http://localhost:5000`
- Check CORS configuration in backend
- Verify API base URL in `src/utils/api.js`

### Images not uploading
- Verify Cloudinary credentials in backend `.env`
- Check file size limits
- Ensure image format is supported (jpg, png, jpeg)

### Login not working
- Check MongoDB permissions
- Verify JWT secret in backend
- Check token storage in localStorage

## Support

For issues or questions, refer to the main README.md in the project root.
