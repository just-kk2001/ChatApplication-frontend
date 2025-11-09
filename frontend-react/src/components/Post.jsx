import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { postsAPI, commentsAPI } from '../utils/api';
import { formatTime } from '../utils/helpers';
import { Comment } from './Comment';
import '../styles/Post.css';

export const Post = ({ post, onPostUpdated }) => {
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(
    post.likes?.some((like) => like._id === user?.id)
  );
  const [likeCount, setLikeCount] = useState(post.likes?.length || 0);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState(post.comments || []);
  const [loading, setLoading] = useState(false);

  const handleLike = async () => {
    try {
      await postsAPI.like(post._id);
      setIsLiked(!isLiked);
      setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
      onPostUpdated();
    } catch (error) {
      console.error('Failed to like post');
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!commentText.trim()) return;

    setLoading(true);
    try {
      await commentsAPI.add(post._id, commentText);
      setCommentText('');
      onPostUpdated();
    } catch (error) {
      alert('Failed to add comment');
    } finally {
      setLoading(false);
    }
  };

  const handleCommentUpdated = () => {
    onPostUpdated();
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <div className="post-user">
          <div className="avatar">👤</div>
          <div className="post-meta">
            <h3>{post.userId?.name}</h3>
            <span className="post-time">{formatTime(post.createdAt)}</span>
          </div>
        </div>
      </div>

      <div className="post-content">
        <p className="post-text">{post.text}</p>
        {post.image && <img src={post.image} alt="Post" className="post-image" />}
      </div>

      <div className="post-stats">
        <span>{likeCount} likes</span>
        <span>{comments.length} comments</span>
      </div>

      <div className="post-actions">
        <button
          className={`action-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          <span>{isLiked ? '❤️' : '🤍'}</span> Like
        </button>
        <button
          className="action-btn"
          onClick={() => setShowComments(!showComments)}
        >
          💬 Comment
        </button>
      </div>

      {showComments && (
        <div className="comments-section">
          <div className="comments-list">
            {comments.map((comment) => (
              <Comment
                key={comment._id}
                comment={comment}
                postId={post._id}
                onCommentUpdated={handleCommentUpdated}
              />
            ))}
          </div>

          <form className="add-comment" onSubmit={handleAddComment}>
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
            />
            <button type="submit" disabled={loading}>
              {loading ? '...' : 'Post'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
