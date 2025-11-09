# Quick Start Guide - SocialHub

## Prerequisites
- Node.js installed
- MongoDB Atlas account (connection string in `.env`)
- Cloudinary account (credentials in `.env`)

## Step 1: Start Backend Server

```bash
cd backend
npm install  # (if not already done)
npm start
```

Expected output:
```
📢 Starting server.js...
✅ Environment variables loaded
✅ Middleware applied
✅ MongoDB connected
🚀 Server running on port 5000
✅ Cloudinary Config Loaded: dntcieyya
```

## Step 2: Open Frontend

**Option A: Using Python (Recommended)**
```bash
cd frontend
python -m http.server 8000
```
Then open: `http://localhost:8000`

**Option B: Using Node.js**
```bash
cd frontend
npx http-server
```

**Option C: Direct File**
- Simply open `frontend/index.html` in your browser (limited functionality)

## Step 3: Test the Application

### Register a New User
1. Click "Login" button
2. Click "Sign up" link
3. Enter: Name, Email, Password
4. Click "Sign Up"

### Login
1. Enter your email and password
2. Click "Login"

### Create a Post
1. Type text in the input field
2. (Optional) Click 📷 Photo to add an image
3. Click "Post" button

### Interact with Posts
- **Like**: Click ❤️ heart icon
- **Comment**: Click 💬 comment icon
- **Add Comment**: Type and press Enter or click "Post"
- **Like Comment**: Click heart on comment
- **Delete Comment**: Click 🗑️ (only your own comments)

## Troubleshooting

### Backend Won't Start
```
Error: Cannot find module 'dotenv'
→ Run: npm install
```

### MongoDB Connection Error
```
❌ MongoDB connection failed
→ Check MONGO_URI in backend/.env
→ Verify MongoDB user has proper permissions
```

### Cloudinary Upload Error
```
Must supply api_key
→ Verify CLOUDINARY_API_KEY in backend/.env
→ Restart backend server
```

### CORS Error in Browser Console
```
Access to XMLHttpRequest blocked by CORS policy
→ Ensure backend is running on http://localhost:5000
→ Check API_BASE_URL in frontend/script.js
```

### Posts Not Loading
```
→ Check browser console for errors
→ Verify backend is running
→ Check network tab in DevTools
```

## API Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"123456"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"123456"}'
```

### Get All Posts
```bash
curl http://localhost:5000/api/posts/getall
```

### Create Post (requires token)
```bash
curl -X POST http://localhost:5000/api/posts/create \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -F "text=Hello World" \
  -F "image=@/path/to/image.jpg"
```

## File Locations

- **Backend**: `backend/`
- **Frontend**: `frontend/`
- **Environment Config**: `backend/.env`
- **Database Models**: `backend/models/`
- **API Routes**: `backend/routes/`
- **Controllers**: `backend/controllers/`

## Features Checklist

✅ User Registration
✅ User Login
✅ Create Posts
✅ Upload Images
✅ View All Posts
✅ Like/Unlike Posts
✅ Add Comments
✅ View Comments
✅ Like/Unlike Comments
✅ Delete Comments
✅ Public Visibility
✅ User Information Display
✅ Real-time Updates
✅ Responsive Design

## Next Steps

1. Test all features thoroughly
2. Check browser console for errors
3. Monitor backend console logs
4. Try with multiple user accounts
5. Test image uploads
6. Test comment interactions

## Support

For detailed documentation, see `README.md`
