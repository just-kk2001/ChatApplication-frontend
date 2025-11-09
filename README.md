# SocialHub - Social Media Application

A full-stack social media application built with Node.js, Express, MongoDB, and vanilla JavaScript.

## Features

✅ **User Authentication**
- Register new users
- Login with email and password
- JWT token-based authentication
- Secure password hashing with bcryptjs

✅ **Posts**
- Create posts with text and images
- Upload images via Cloudinary
- View all posts in a feed
- Like/unlike posts
- Like counts visible to all users

✅ **Comments**
- Add comments to any post
- View all comments publicly
- Like/unlike comments
- Delete own comments
- Comment counts displayed on posts

✅ **Social Features**
- Public visibility - anyone can see posts and comments
- Like functionality for posts and comments
- Real-time comment updates
- User information displayed on posts and comments

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Cloudinary** - Image hosting
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Multer** - File upload handling
- **CORS** - Cross-origin requests

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Axios** - HTTP client
- **Context API** - State management
- **CSS3** - Styling (responsive design)

## Project Structure

```
kostubs'assignment/
├── backend/
│   ├── config/
│   │   ├── cloudinary.js
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── postController.js
│   ├── middleware/
│   │   └── upload.js
│   ├── models/
│   │   ├── user.js
│   │   ├── post.js
│   │   └── comment.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── postRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
└── frontend-react/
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

## Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables** (`.env` file already exists)
   - `PORT` - Server port (default: 5000)
   - `MONGO_URI` - MongoDB connection string
   - `CLOUDINARY_CLOUD_NAME` - Cloudinary cloud name
   - `CLOUDINARY_API_KEY` - Cloudinary API key
   - `CLOUDINARY_API_SECRET` - Cloudinary API secret
   - `JWT_SECRET` - JWT secret for token signing

4. **Start the server**
   ```bash
   npm start
   ```

   Server will run on `http://localhost:5000`

### React Frontend Setup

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

4. **Access the application**
   - Open `http://localhost:3000` in your browser

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Posts
- `POST /api/posts/create` - Create new post (requires auth)
- `GET /api/posts/getall` - Get all posts
- `POST /api/posts/:postId/like` - Like/unlike post (requires auth)

### Comments
- `POST /api/posts/:postId/comments` - Add comment (requires auth)
- `GET /api/posts/:postId/comments` - Get comments for post
- `DELETE /api/posts/comments/:commentId` - Delete comment (requires auth)
- `POST /api/posts/comments/:commentId/like` - Like/unlike comment (requires auth)

## Usage

### Register & Login
1. Click "Login" button
2. Switch to "Sign up" tab
3. Enter name, email, and password
4. Click "Sign Up"
5. Login with your credentials

### Create a Post
1. Enter text in the post input field
2. (Optional) Click the photo icon to add an image
3. Click "Post" button
4. Post will appear at the top of the feed

### Interact with Posts
- **Like**: Click the heart icon to like/unlike
- **Comment**: Click the comment icon to open comment section
- **Add Comment**: Type comment and click "Post"
- **Like Comment**: Click heart on any comment
- **Delete Comment**: Click trash icon (only on your own comments)

## Database Schema

### User
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Post
```javascript
{
  userId: ObjectId (ref: User, required),
  text: String (required),
  image: String (Cloudinary URL),
  likes: [ObjectId] (ref: User),
  commentCount: Number (default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

### Comment
```javascript
{
  postId: ObjectId (ref: Post, required),
  userId: ObjectId (ref: User, required),
  text: String (required),
  likes: [ObjectId] (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

## Security Features

- **Password Hashing**: Passwords are hashed using bcryptjs
- **JWT Authentication**: Secure token-based authentication
- **Authorization**: Protected routes require valid JWT token
- **CORS**: Configured to allow frontend requests
- **Input Validation**: Server-side validation on all endpoints

## Troubleshooting

### "Must supply api_key" Error
- Ensure `.env` file has correct Cloudinary credentials
- Verify `dotenv` is loaded in `backend/config/cloudinary.js`
- Restart the backend server

### MongoDB Connection Error
- Check `MONGO_URI` in `.env`
- Verify MongoDB user has proper permissions
- Ensure database name matches connection string

### CORS Issues
- Backend CORS is configured to accept all origins
- Ensure frontend is making requests to correct API URL

### Comments Not Loading
- Verify backend is running
- Check browser console for errors
- Ensure JWT token is valid

## Future Enhancements

- User profiles with follow/unfollow
- Direct messaging
- Notifications
- Search functionality
- Post editing
- Hashtags and mentions
- Real-time updates with WebSockets
- Image filters and editing
- Share posts feature

## License

MIT License - Feel free to use this project for learning and development.

## Support

For issues or questions, please check the console logs and ensure all environment variables are properly configured.
