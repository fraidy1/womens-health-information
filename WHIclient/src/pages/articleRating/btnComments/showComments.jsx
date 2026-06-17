import axios from 'axios';
import { useEffect, useState } from 'react';
import SingleComment from './singleComment';

function formatCommentDate(date) {
  if (!date) {
    return '';
  }

  const clean = String(date).trim();
  const dateOnlyMatch = clean.match(/^(\d{4}-\d{2}-\d{2})/);
  if (dateOnlyMatch) {
    return dateOnlyMatch[1];
  }

  const parsed = new Date(clean);
  if (!Number.isNaN(parsed.getTime())) {
    const pad = (value) => String(value).padStart(2, '0');
    return `${parsed.getFullYear()}-${pad(parsed.getMonth() + 1)}-${pad(parsed.getDate())}`;
  }

  return clean;
}

const ShowComments = ({ idarticle }) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      setLoading(true);
      setError('');

      try {
        const { data } = await axios.get(`http://localhost:3600/api/response_article/${idarticle}`);
        if (!cancelled) {
          setComments(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (!cancelled) {
          setError('לא ניתן לטעון את התגובות כרגע');
          setComments([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    if (idarticle) {
      fetchData();
    }

    return () => {
      cancelled = true;
    };
  }, [idarticle]);

  const rows = comments
    .filter((comment) => String(comment.content || '').trim())
    .map((comment) => {
      const firstName = comment.userr?.firstName || '';
      const lastName = comment.userr?.lastName || '';
      const name = `${firstName} ${lastName}`.trim() || 'משתמשת';

      return {
        content: comment.content,
        name,
        date: formatCommentDate(comment.date),
        idresponse: comment.idresponse,
      };
    });

  return <SingleComment rows={rows} loading={loading} error={error} />;
};

export default ShowComments;
