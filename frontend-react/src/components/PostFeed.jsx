import React, { useState, useEffect } from 'react';
import { postsAPI } from '../utils/api';
import { Post } from './Post';
import '../styles/PostFeed.css';

export const PostFeed = ({ refreshTrigger }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await postsAPI.getAll();
      setPosts(response.data);
    } catch (err) {
      setError('Failed to load posts');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, [refreshTrigger]);

  if (loading) {
    return <div className="loading">Loading posts...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="posts-feed">
      {posts.length === 0 ? (
        <div className="no-posts">No posts yet. Be the first to post!</div>
      ) : (
        posts.map((post) => (
          <Post
            key={post._id}
            post={post}
            onPostUpdated={loadPosts}
          />
        ))
      )}
    </div>
  );
};
