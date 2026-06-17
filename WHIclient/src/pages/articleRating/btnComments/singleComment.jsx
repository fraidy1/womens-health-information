import React from 'react';
import './comments.css';

const SingleComment = ({ rows, loading, error }) => {
  if (loading) {
    return (
      <div className="article-comments-state">
        <strong>טוען תגובות...</strong>
      </div>
    );
  }

  if (error) {
    return (
      <div className="article-comments-state article-comments-state-error">
        <strong>{error}</strong>
      </div>
    );
  }

  if (!rows.length) {
    return (
      <div className="article-comments-state">
        <strong>אין עדיין תגובות למאמר זה</strong>
        <span>היי הראשונה לשתף את חוויית הקריאה שלך.</span>
      </div>
    );
  }

  return (
    <div className="article-comments-list">
      {rows.map((row) => (
        <article key={row.idresponse || `${row.name}-${row.date}`} className="article-comment-card">
          <div className="article-comment-header">
            <div className="article-comment-avatar" aria-hidden="true">
              {row.name.charAt(0)}
            </div>
            <div>
              <h3 className="article-comment-name">{row.name}</h3>
              {row.date ? <p className="article-comment-date">{row.date}</p> : null}
            </div>
          </div>
          <p className="article-comment-text">{row.content}</p>
        </article>
      ))}
    </div>
  );
};

export default SingleComment;
