import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import NewPostBox from '../components/NewPostBox';
import PostCard from '../components/PostCard';
import api from '../services/api';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await api.get('/posts');
      setPosts(res.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
          Welcome, {user?.username}
        </h2>
        <p style={{ color: 'var(--text-muted)' }}>
          Share your thoughts or ask questions anonymously.
        </p>
      </div>

      <NewPostBox onPostCreated={handlePostCreated} />

      <div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '1.5rem', color: 'var(--text-main)' }}>
          Recent Discussions
        </h3>
        
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
            <div className="loader"></div>
          </div>
        ) : posts.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            No discussions yet. Be the first to post!
          </div>
        ) : (
          <div>
            {posts.map((post, index) => (
              <PostCard key={post._id} post={post} currentUser={user} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
