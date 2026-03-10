import React, { useState } from 'react';
import api from '../services/api';

const NewPostBox = ({ onPostCreated }) => {
  const [text, setText] = useState('');
  const [tag, setTag] = useState('');
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(false);

  const predefinedTags = ['Academics', 'Placements', 'Clubs', 'Projects', 'Internships'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setLoading(true);
    try {
      const { data } = await api.post('/posts', { text, tags });
      onPostCreated(data);
      setText('');
      setTags([]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTag = (t) => {
    if (!tags.includes(t)) {
      setTags([...tags, t]);
    }
  };

  const removeTag = (t) => {
    setTags(tags.filter(tag => tag !== t));
  };

  return (
    <div className="card" style={{ marginBottom: '2rem' }}>
      <form onSubmit={handleSubmit}>
        <textarea
          className="input-field"
          style={{ width: '100%', minHeight: '100px', resize: 'vertical' }}
          placeholder="Ask something anonymously..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        
        <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {tags.map((t) => (
            <span key={t} style={{
              background: 'var(--primary)',
              color: 'white',
              padding: '0.25rem 0.5rem',
              borderRadius: '0.25rem',
              fontSize: '0.875rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem'
            }}>
              #{t}
              <button
                type="button"
                onClick={() => removeTag(t)}
                style={{ color: 'white', fontSize: '1rem', marginLeft: '0.25rem' }}
              >
                &times;
              </button>
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Tags:</span>
            {predefinedTags.map(t => (
              <button
                key={t}
                type="button"
                onClick={() => handleAddTag(t)}
                style={{
                  fontSize: '0.75rem',
                  padding: '0.25rem 0.5rem',
                  border: '1px solid var(--border-color)',
                  borderRadius: '1rem',
                  background: tags.includes(t) ? 'var(--primary)' : 'var(--bg-color)',
                  color: tags.includes(t) ? 'white' : 'var(--text-muted)'
                }}
              >
                {t}
              </button>
            ))}
          </div>
          
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading || !text.trim()}
          >
            {loading ? 'Posting...' : 'Post'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewPostBox;
