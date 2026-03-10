import React from 'react';

const RoleBadge = ({ role }) => {
  const isJunior = role === 'Junior';
  
  const badgeStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '0.25rem 0.75rem',
    borderRadius: '1rem',
    fontSize: '0.75rem',
    fontWeight: '600',
    backgroundColor: isJunior ? 'var(--junior-bg)' : 'var(--senior-bg)',
    color: isJunior ? 'var(--junior-color)' : 'var(--senior-color)',
    border: `1px solid ${isJunior ? 'rgba(47, 133, 90, 0.2)' : 'rgba(43, 108, 176, 0.2)'}`,
    marginLeft: '0.5rem'
  };

  return <span style={badgeStyle}>{role}</span>;
};

export default RoleBadge;
