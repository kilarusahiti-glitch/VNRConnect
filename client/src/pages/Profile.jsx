import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import PostCard from '../components/PostCard';
import RoleBadge from '../components/RoleBadge';
import api from '../services/api';
import { Calendar, MessageSquare, ThumbsUp } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('posts');
  const [posts, setPosts] = useState([]);
  const [replies, setReplies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    try {
      const [postsRes, repliesRes] = await Promise.all([
        api.get('/posts/user'),
        api.get('/replies/user')
      ]);
      setPosts(postsRes.data);
      setReplies(repliesRes.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const totalUpvotes = posts.reduce((acc, post) => acc + post.upvotes.length, 0);

  if (!user) return null;

  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      {/* Profile Header */}
      <div className="card" style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <div style={{ 
          width: '80px', 
          height: '80px', 
          borderRadius: '50%', 
          background: 'var(--primary)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2.5rem',
          fontWeight: 'bold',
          marginBottom: '1rem',
          boxShadow: 'var(--shadow-md)'
        }}>
          {user.username.charAt(0).toUpperCase()}
        </div>
        
        <h2 style={{ fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          {user.username}
          <RoleBadge role={user.role} />
        </h2>
        
        <div style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem', color: 'var(--text-muted)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--text-main)' }}>{posts.length}</span>
            <span style={{ fontSize: '0.875rem' }}>Posts</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--text-main)' }}>{replies.length}</span>
            <span style={{ fontSize: '0.875rem' }}>Replies</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--text-main)' }}>{totalUpvotes}</span>
            <span style={{ fontSize: '0.875rem' }}>Upvotes</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-color)', marginBottom: '2rem' }}>
        <button
          onClick={() => setActiveTab('posts')}
          style={{
            padding: '1rem 2rem',
            borderBottom: activeTab === 'posts' ? '2px solid var(--primary)' : '2px solid transparent',
            color: activeTab === 'posts' ? 'var(--primary)' : 'var(--text-muted)',
            fontWeight: activeTab === 'posts' ? '600' : '500',
            background: 'none',
            outline: 'none',
            fontSize: '1rem'
          }}
        >
          My Posts
        </button>
        <button
          onClick={() => setActiveTab('replies')}
          style={{
            padding: '1rem 2rem',
            borderBottom: activeTab === 'replies' ? '2px solid var(--primary)' : '2px solid transparent',
            color: activeTab === 'replies' ? 'var(--primary)' : 'var(--text-muted)',
            fontWeight: activeTab === 'replies' ? '600' : '500',
            background: 'none',
            outline: 'none',
            fontSize: '1rem'
          }}
        >
          My Replies
        </button>
      </div>

      {/* Content */}
      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
          <div className="loader"></div>
        </div>
      ) : activeTab === 'posts' ? (
        posts.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            No posts yet. Start a discussion!
          </div>
        ) : (
          <div>
            {posts.map((post) => (
              <PostCard key={post._id} post={post} currentUser={user} />
            ))}
          </div>
        )
      ) : (
        replies.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            No replies yet! Engage with other's discussions.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {replies.map(reply => (
              <div key={reply._id} className="card animate-fade-in" style={{ padding: '1.2rem' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <MessageSquare size={16} />
                      <span>You replied to a post</span>
                    </div>
                    <span>{formatDistanceToNow(new Date(reply.createdAt), { addSuffix: true })}</span>
                 </div>
                 <p style={{ color: 'var(--text-main)', fontSize: '1rem', background: 'var(--bg-color)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                   {reply.text}
                 </p>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
};

export default Profile;
