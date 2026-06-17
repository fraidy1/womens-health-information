import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import SingleArticle from './SingleArticle';
import AutocompleteComponent from '../../components/AutocompleteComponentProps ';
import './articles.css';

const ArticleList = () => {
  const location = useLocation();
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      setIsLoading(true);
      try {
        const { data } = await axios.get('http://localhost:3600/api/article');
        if (!cancelled) {
          setArticles(Array.isArray(data) ? data : []);
          setError('');
        }
      } catch (err) {
        console.log(err);
        if (!cancelled) {
          setError('לא ניתן לטעון את המאמרים כרגע');
          setArticles([]);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      cancelled = true;
    };
  }, [location.key]);

  return (
    <main className="articles-page">
      <div className="articles-shell">
        <header className="articles-topbar">
          <p className="articles-eyebrow">מאגר ידע</p>
          <h1>מאמרים מקצועיים</h1>
          <p className="articles-lead">
            מאמרים ברורים ונגישים בנושאי בריאות האישה — לקריאה, לימוד והעמקה
            מתוך מקורות מקצועיים.
          </p>
        </header>

        <div className="articles-toolbar">
          <span className="articles-count">
            {isLoading ? 'טוען...' : `${articles.length} מאמרים זמינים`}
          </span>
          <div className="articles-search">
            <AutocompleteComponent
              path="article"
              searchType="חיפוש מאמר"
              setData={setArticles}
              optionLabel="title"
              sx={{ width: '100%' }}
            />
          </div>
        </div>

        {isLoading && (
          <div className="articles-state">
            <strong>טוען מאמרים...</strong>
            <span>רגע אחד, אנחנו מביאות את המידע העדכני.</span>
          </div>
        )}

        {!isLoading && error && (
          <div className="articles-state">
            <strong>שגיאה בטעינה</strong>
            <span>{error}</span>
          </div>
        )}

        {!isLoading && !error && articles.length > 0 && (
          <div className="articles-grid">
            {articles.map((article) => (
              <SingleArticle
                key={article.idarticle}
                article={article}
                onArticleDeleted={(id) =>
                  setArticles((prev) => prev.filter((a) => a.idarticle !== id))
                }
              />
            ))}
          </div>
        )}

        {!isLoading && !error && articles.length === 0 && (
          <div className="articles-state">
            <strong>לא נמצאו מאמרים</strong>
            <span>נסי לחפש מונח אחר או חזרי מאוחר יותר.</span>
          </div>
        )}
      </div>
    </main>
  );
};

export default ArticleList;
