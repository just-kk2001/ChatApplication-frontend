# Complete Setup Guide - SocialHub Full Stack

Complete step-by-step guide to run the entire SocialHub application.

## Prerequisites

- **Node.js** 16+ (https://nodejs.org)
- **MongoDB Atlas** account (https://www.mongodb.com/cloud/atlas)
- **Cloudinary** account (https://cloudinary.com)
- **Git** (optional)

## Step 1: Backend Setup

### 1.1 Navigate to Backend
```bash
cd backend
```

### 1.2 Install Dependencies
```bash
npm install
```

### 1.3 Verify .env Configuration
Check `backend/.env` has:
```
PORT=5000
MONGO_URI=mongodb+srv://Shantanu:Shantanu%40123@cluster0.a9hmhfp.mongodb.net/socialAppDB?retryWrites=true&w=majority
CLOUDINARY_CLOUD_NAME=dntcieyya
CLOUDINARY_API_KEY=915476354859115
CLOUDINARY_API_SECRET="-9kriSqIQYZUl_rciV14urQ7rCs"
JWT_SECRET=dcdscsdcdscdcscscdcscsvsdvsefeecscdcdadvadvfbfgbsdbrbgfbgfbfgbgfbgsfbsfbsgbrfbgfbsrnfgnghmhcxvx
```

### 1.4 Fix MongoDB Permissions (Important!)

If you get "user is not allowed to do action [find]" error:

1. Go to https://cloud.mongodb.com
2. Click your cluster (Cluster0)
3. Go to "Database Access" in left sidebar
4. Find user "Shantanu" and click Edit
5. Change role to **"Atlas admin"**
6. Click "Update User"
7. Wait 1-2 minutes for changes to propagate

### 1.5 Start Backend Server
```bash
npm start
```

Expected output:
```
📢 Starting server.js...
✅ Environment variables loaded
✅ Middleware applied
✅ MongoDB connected
✅ Cloudinary Config Loaded: dntcieyya
🚀 Server running on port 5000
```

✅ **Backend is ready!** Keep this terminal running.

---

## Step 2: React Frontend Setup

### 2.1 Open New Terminal
Open a new terminal window/tab while backend keeps running.

### 2.2 Navigate to React Frontend
```bash
cd frontend-react
```

### 2.3 Install Dependencies
```bash
npm install
```

### 2.4 Start Development Server
```bash
npm run dev
```

Expected output:
```
VITE v5.0.0  ready in 123 ms

➜  Local:   http://localhost:3000/
➜  press h to show help
```

✅ **React Frontend is ready!**

### 2.5 Open in Browser
Navigate to: **http://localhost:3000**

---

## Step 3: Test the Application

### 3.1 Register a New User
1. Click "Login" button
2. Click "Sign up" link
3. Enter:
   - **Name**: John Doe
   - **Email**: john@example.com
   - **Password**: password123
4. Click "Sign Up"

### 3.2 Login
1. Enter your email and password
2. Click "Login"

### 3.3 Create a Post
1. Type in the text area: "Hello World! 🎉"
2. (Optional) Click 📷 Photo to add an image
3. Click "Post" button

### 3.4 Interact with Posts
- **Like**: Click ❤️ heart icon
- **Comment**: Click 💬 comment icon
- **Add Comment**: Type and press Enter or click "Post"
- **Like Comment**: Click heart on comment
- **Delete Comment**: Click 🗑️ (only your own comments)

### 3.5 Test with Multiple Users
1. Open another browser window (or incognito)
2. Register a different user
3. Create posts and comments
4. See real-time updates

---

## Step 4: Vanilla JS Frontend (Optional)

If you want to use the original Vanilla JS frontend instead:

### 4.1 Start Simple HTTP Server
```bash
cd frontend
python -m http.server 8000
```

Or with Node.js:
```bash
cd frontend
npx http-server
```

### 4.2 Open in Browser
Navigate to: **http://localhost:8000**

---

## Project Structure

```
kostubs'assignment/
├── backend/                    # Node.js/Express backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env                    # Environment variables
│   ├── server.js
│   └── package.json
│
├── frontend/                   # Vanilla JS frontend
│   ├── index.html
│   ├── styles.css
│   └── script.js
│
├── frontend-react/             # React frontend (NEW)
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── utils/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── README.md                   # Main documentation
├── QUICKSTART.md              # Quick start guide
├── REACT_SETUP.md             # React setup
├── REACT_MIGRATION_GUIDE.md   # Migration guide
└── COMPLETE_SETUP.md          # This file
```

---

## Running All Services

### Terminal 1: Backend
```bash
cd backend
npm start
```

### Terminal 2: React Frontend
```bash
cd frontend-react
npm run dev
```

### Terminal 3 (Optional): Vanilla JS Frontend
```bash
cd frontend
python -m http.server 8000
```

---

## Access Points

| Service | URL | Status |
|---------|-----|--------|
| React Frontend | http://localhost:3000 | ✅ Recommended |
| Vanilla JS Frontend | http://localhost:8000 | ✅ Alternative |
| Backend API | http://localhost:5000 | ✅ Internal |

---

## Troubleshooting

### Backend Issues

**Error: "Cannot find module"**
```bash
cd backend
npm install
npm start
```

**Error: "MongoDB connection failed"**
- Check MONGO_URI in `.env`
- Verify MongoDB user has permissions
- Check internet connection

**Error: "Must supply api_key"**
- Verify Cloudinary credentials in `.env`
- Restart backend server

**Error: "Cannot overwrite User model"**
- This is fixed! Just restart the server

### Frontend Issues

**Error: "Cannot connect to API"**
- Ensure backend is running on port 5000
- Check browser console for errors
- Verify CORS is enabled in backend

**Error: "Port 3000 already in use"**
```bash
npm run dev -- --port 3001
```

**Error: "Images not uploading"**
- Check Cloudinary credentials
- Verify file size (max 5MB)
- Check supported formats (jpg, png, jpeg)

**Error: "Login not working"**
- Check MongoDB permissions
- Verify JWT secret in `.env`
- Check backend logs

### General Issues

**Everything is slow**
- Check internet connection
- Verify MongoDB is responsive
- Check backend logs for errors

**Posts/Comments not appearing**
- Refresh the page
- Check browser console
- Verify backend is running

**Images not showing**
- Check Cloudinary URL format
- Verify image uploaded successfully
- Check browser console for errors

---

## API Endpoints

### Authentication
```
POST /api/auth/register
POST /api/auth/login
```

### Posts
```
POST /api/posts/create
GET /api/posts/getall
POST /api/posts/:postId/like
```

### Comments
```
POST /api/posts/:postId/comments
GET /api/posts/:postId/comments
DELETE /api/posts/comments/:commentId
POST /api/posts/comments/:commentId/like
```

---

## Testing Checklist

- [ ] Backend starts without errors
- [ ] React frontend loads on http://localhost:3000
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Can create post with text
- [ ] Can upload image with post
- [ ] Can like/unlike post
- [ ] Can add comment to post
- [ ] Can like/unlike comment
- [ ] Can delete own comment
- [ ] Comments visible to all users
- [ ] Real-time updates work
- [ ] Responsive on mobile

---

## Performance Tips

1. **Use React DevTools** - Inspect components
2. **Check Network Tab** - Monitor API calls
3. **Clear Cache** - If having issues
4. **Check Console** - For error messages
5. **Monitor Backend Logs** - For server errors

---

## Production Deployment

### Build React Frontend
```bash
cd frontend-react
npm run build
```

Output in `dist/` folder - ready to deploy!

### Deploy Options
- **Netlify** - Drag & drop `dist/` folder
- **Vercel** - Connect GitHub repo
- **GitHub Pages** - Push to gh-pages branch
- **Traditional Server** - Copy files via FTP/SSH

---

## Development Workflow

1. **Start Backend**: `npm start` (backend folder)
2. **Start Frontend**: `npm run dev` (frontend-react folder)
3. **Open Browser**: http://localhost:3000
4. **Make Changes**: Files auto-reload
5. **Test Features**: Register, create posts, comment
6. **Check Logs**: Monitor backend console

---

## Common Commands

### Backend
```bash
npm start          # Start server
npm install        # Install dependencies
```

### React Frontend
```bash
npm run dev        # Start dev server
npm run build      # Build for production
npm run preview    # Preview production build
npm install        # Install dependencies
```

### Vanilla JS Frontend
```bash
python -m http.server 8000    # Python 3
python -m SimpleHTTPServer 8000  # Python 2
npx http-server               # Node.js
```

---

## Support & Help

### Documentation
- `README.md` - Main documentation
- `frontend-react/README.md` - React component docs
- `REACT_SETUP.md` - React setup guide
- `REACT_MIGRATION_GUIDE.md` - Migration details

### Browser DevTools
- **React DevTools** - Component inspection
- **Network Tab** - API debugging
- **Console** - Error messages
- **Lighthouse** - Performance audit

### Debugging
1. Check browser console for errors
2. Check backend console for logs
3. Check Network tab for API calls
4. Verify `.env` configuration
5. Check MongoDB permissions

---

## Next Steps

1. ✅ Complete setup
2. ✅ Test all features
3. ✅ Explore code
4. ✅ Customize styling
5. ✅ Add new features
6. ✅ Deploy to production

---

## Congratulations! 🎉

Your SocialHub application is now fully set up and running!

**Features:**
- ✅ User authentication
- ✅ Post creation with images
- ✅ Comments on posts
- ✅ Like functionality
- ✅ Real-time updates
- ✅ Responsive design
- ✅ Modern React frontend

**Happy coding!** 🚀
