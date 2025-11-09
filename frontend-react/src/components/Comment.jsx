import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { commentsAPI } from '../utils/api';
import { formatTime } from '../utils/helpers';
import '../styles/Comment.css';

export const Comment = ({ comment, postId, onCommentUpdated }) => {
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(
    comment.likes?.some((like) => like._id === user?.id)
  );
  const [likeCount, setLikeCount] = useState(comment.likes?.length || 0);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(comment.text);
  const [loading, setLoading] = useState(false);

  const handleLike = async () => {
    try {
      await commentsAPI.like(comment._id);
      setIsLiked(!isLiked);
      setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
      onCommentUpdated();
    } catch (error) {
      console.error('Failed to like comment');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this comment?')) return;

    try {
      await commentsAPI.delete(comment._id);
      onCommentUpdated();
    } catch (error) {
      alert('Failed to delete comment');
    }
  };

  const handleEditSubmit = async () => {
    if (!editText.trim()) {
      alert('Comment cannot be empty');
      return;
    }

    setLoading(true);
    try {
      await commentsAPI.edit(comment._id, editText);
      setIsEditing(false);
      onCommentUpdated();
    } catch (error) {
      alert('Failed to edit comment');
    } finally {
      setLoading(false);
    }
  };

  const isCommentAuthor = comment.userId?._id === user?.id;

  return (
    <div className="comment">
      <div className="comment-header">
        <div className="comment-user">
          <span className="avatar">👤</span>
          <strong>{comment.userId?.name}</strong>
          <span className="comment-badge">
            {isCommentAuthor ? '✓ You' : ''}
          </span>
        </div>
        {isCommentAuthor && (
          <div className="comment-actions-menu">
            <button
              className="edit-btn"
              onClick={() => setIsEditing(!isEditing)}
              title="Edit comment"
            >
              ✏️
            </button>
            <button className="delete-btn" onClick={handleDelete} title="Delete comment">
              🗑️
            </button>
          </div>
        )}
      </div>

      {isEditing ? (
        <div className="comment-edit-form">
          <textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="edit-textarea"
            placeholder="Edit your comment..."
          />
          <div className="edit-actions">
            <button
              className="btn btn-small btn-primary"
              onClick={handleEditSubmit}
              disabled={loading}
            >
              {loading ? '💾 Saving...' : '💾 Save'}
            </button>
            <button
              className="btn btn-small btn-secondary"
              onClick={() => {
                setIsEditing(false);
                setEditText(comment.text);
              }}
            >
              ✕ Cancel
            </button>
          </div>
        </div>
      ) : (
        <p className="comment-text">{comment.text}</p>
      )}

      <div className="comment-actions">
        <button
          className={`like-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          <span>{isLiked ? '❤️' : '🤍'}</span> {likeCount}
        </button>
        <span className="comment-time">{formatTime(comment.createdAt)}</span>
      </div>
    </div>
  );
};
