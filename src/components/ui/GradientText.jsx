import React from 'react';

/**
 * GradientText — wraps children in a teal→purple gradient text fill.
 *
 * Pattern: "Gradient accents (modern but risky)" — used sparingly
 * for hero numbers, key CTAs, and section labels. Avoid using on
 * long paragraphs (legibility drops).
 */
export const GradientText = ({ children, className = '', as: Tag = 'span' }) => {
  return (
    <Tag
      className={`bg-gradient-to-r from-teal-300 via-cyan-400 to-purple-400 bg-clip-text text-transparent ${className}`}
    >
      {children}
    </Tag>
  );
};
