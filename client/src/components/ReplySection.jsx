import React, { useState } from 'react';
import api from '../services/api';
import RoleBadge from './RoleBadge';

const ReplySection = ({ postId, currentUser }) => {
  const [replies, setReplies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showReplies, setShowReplies] = useState(false);
  const [newReply, setNewReply] = useState('');

  const fetchReplies = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/replies/${postId}`);
      setReplies(res.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const handleToggleReplies = () => {
    if (!showReplies && replies.length === 0) {
      fetchReplies();
    }
    setShowReplies(!showReplies);
  };

  const handleReplySubmit = async (e) => {
    e.preventDefault();
    if (!newReply.trim()) return;

    try {
      const res = await api.post(`/replies/${postId}`, { text: newReply });
      setReplies([...replies, res.data]);
      setNewReply('');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
      <button 
        onClick={handleToggleReplies}
        style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: '500' }}
      >
        {showReplies ? 'Hide Replies' : `Show Replies (${replies.length})`}
      </button>

      {showReplies && (
        <div style={{ marginTop: '1rem' }}>
          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '1rem' }}>
              <div className="loader"></div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1rem' }}>
              {replies.map((reply) => (
                <div key={reply._id} style={{
                  background: 'var(--bg-color)',
                  padding: '1rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-color)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span style={{ fontWeight: '600' }}>{reply.username}</span>
                      {/* Assuming role isn't tracked in reply, could pass down or update schema */}
                    </div>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                      {new Date(reply.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p style={{ color: 'var(--text-main)', fontSize: '0.9rem' }}>{reply.text}</p>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleReplySubmit} style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              className="input-field"
              value={newReply}
              onChange={(e) => setNewReply(e.target.value)}
              placeholder="Add a comment..."
              style={{ flex: 1, padding: '0.5rem' }}
            />
            <button type="submit" className="btn btn-primary" disabled={!newReply.trim()}>
              Reply
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ReplySection;
