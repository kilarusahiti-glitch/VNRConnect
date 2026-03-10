import React, { useState } from 'react';
import { ThumbsUp, MessageSquare } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import RoleBadge from './RoleBadge';
import ReplySection from './ReplySection';
import api from '../services/api';

const PostCard = ({ post, currentUser }) => {
  const [upvotes, setUpvotes] = useState(post.upvotes);
  const [isUpvoted, setIsUpvoted] = useState(post.upvotes.includes(currentUser?._id));

  const handleUpvote = async () => {
    try {
      const res = await api.put(`/posts/${post._id}/upvote`);
      setUpvotes(res.data.upvotes);
      setIsUpvoted(res.data.upvotes.includes(currentUser?._id));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="card animate-slide-up" style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem' }}>
      {/* Upvote Sidebar */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', width: '40px' }}>
        <button 
          onClick={handleUpvote}
          style={{
            color: isUpvoted ? 'var(--primary)' : 'var(--text-muted)',
            padding: '0.25rem',
            borderRadius: 'var(--radius-sm)',
            background: isUpvoted ? 'rgba(195, 154, 102, 0.1)' : 'transparent',
            transition: 'all 0.2s'
          }}
        >
          <ThumbsUp size={24} fill={isUpvoted ? 'var(--primary)' : 'none'} />
        </button>
        <span style={{ fontWeight: '600', color: 'var(--text-main)', fontSize: '0.9rem' }}>
          {upvotes.length}
        </span>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ 
              width: '32px', 
              height: '32px', 
              borderRadius: '50%', 
              background: 'var(--primary)',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              marginRight: '0.75rem',
              fontSize: '0.9rem'
            }}>
              {post.username.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>{post.username}</span>
                <RoleBadge role={post.role} />
              </div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                 {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
              </div>
            </div>
          </div>
        </div>

        <h3 style={{ fontSize: '1.1rem', fontWeight: '500', marginBottom: '1rem', color: 'var(--text-main)' }}>
          {post.text}
        </h3>

        {post.tags && post.tags.length > 0 && (
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            {post.tags.map((tag, i) => (
              <span key={i} style={{
                background: 'var(--bg-color)',
                color: 'var(--text-muted)',
                padding: '0.25rem 0.5rem',
                borderRadius: '0.25rem',
                fontSize: '0.75rem',
                border: '1px solid var(--border-color)'
              }}>
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem' }}>
            <MessageSquare size={16} />
            <span>Reply</span>
          </div>
        </div>
        
        <ReplySection postId={post._id} currentUser={currentUser} />
      </div>
    </div>
  );
};

export default PostCard;
