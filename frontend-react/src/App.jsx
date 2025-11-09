import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { CreatePost } from './components/CreatePost';
import { PostFeed } from './components/PostFeed';
import './styles/index.css';

function App() {
  const { token } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(!token);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handlePostCreated = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="app">
      <Navbar onLoginClick={() => setShowAuthModal(true)} />

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => {
          if (token) {
            setShowAuthModal(false);
          }
        }}
      />

      {token && (
        <main style={{ flex: 1, padding: '20px' }}>
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <CreatePost onPostCreated={handlePostCreated} />
            <PostFeed refreshTrigger={refreshTrigger} />
          </div>
        </main>
      )}
    </div>
  );
}

export default App;
