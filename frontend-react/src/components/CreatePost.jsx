import React, { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { postsAPI } from '../utils/api';
import '../styles/CreatePost.css';

export const CreatePost = ({ onPostCreated }) => {
  const { user } = useAuth();
  const [text, setText] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        setPreview(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImage(null);
    setPreview(null);
    fileInputRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!text.trim() && !image) {
      alert('Please write something or add an image');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('text', text);
      if (image) {
        formData.append('image', image);
      }

      await postsAPI.create(formData);
      setText('');
      removeImage();
      onPostCreated();
    } catch (error) {
      alert('Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-post-card">
      <div className="post-user-info">
        <div className="avatar">👤</div>
        <div className="user-name">{user?.name}</div>
      </div>

      <form onSubmit={handleSubmit}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What's on your mind?"
          rows="3"
        />

        {preview && (
          <div className="image-preview">
            <img src={preview} alt="Preview" />
            <button type="button" className="remove-btn" onClick={removeImage}>
              ×
            </button>
          </div>
        )}

        <div className="create-actions">
          <button
            type="button"
            className="action-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            🖼️ Photo
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            style={{ display: 'none' }}
          />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Posting...' : 'Post'}
          </button>
        </div>
      </form>
    </div>
  );
};
