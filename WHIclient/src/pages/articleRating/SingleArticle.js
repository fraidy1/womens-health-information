import { useState, useContext } from 'react';
import Button from '@mui/material/Button';
import DisplayRating from './displayRating';
import RatingArticle from './ratingArticle';
import UnsignedRating from './articleRating/unsignedRating';
import ArticleComments from './btnComments/articleComments';
import Update from './update';
import Delete from './delete';
import { AuthContext } from '../../context/authContex';
import { useNavigate } from 'react-router-dom';
import { getImageUrlWithCacheBust } from '../../utils/imageUrl';
import './articles.css';

const SingleArticle = ({ article, onArticleDeleted }) => {
  const navigate = useNavigate();
  const { role } = useContext(AuthContext);

  const { idarticle, title, picture, author, rating } = article;
  const [stars, setStars] = useState(rating);
  const imageUrl = getImageUrlWithCacheBust(picture);

  const updateStarsAfterRatingAndGetARticle = (newRating) => {
    setStars(newRating);
  };

  return (
    <article className="article-card">
      <div className="article-card-image">
        {imageUrl ? (
          <img src={imageUrl} alt={title} className="article-card-image-img" />
        ) : null}
        {role === 'ADMIN' && (
          <div className="article-card-admin">
            <Update idarticle={idarticle} />
            <Delete idarticle={idarticle} onDeleted={() => onArticleDeleted?.(idarticle)} />
          </div>
        )}
      </div>

      <div className="article-card-body">
        <div>
          <h2 className="article-card-title">{title}</h2>
          <p className="article-card-author">עורך: {author}</p>
        </div>

        <div className="article-card-rating">
          <span className="article-rating-value">{stars ?? 0}</span>
          <DisplayRating stars={stars} />
        </div>

        <div className="article-card-actions">
          <Button
            className="article-btn article-btn-primary"
            onClick={() => navigate(`/article/${idarticle}`)}
          >
            לקריאה
          </Button>
          {role === 'UNSIGNED' ? (
            <UnsignedRating />
          ) : (
            <RatingArticle
              updateStarsAfterRating={updateStarsAfterRatingAndGetARticle}
              idarticle={idarticle}
            />
          )}
          <ArticleComments idarticle={idarticle} />
        </div>
      </div>
    </article>
  );
};

export default SingleArticle;
