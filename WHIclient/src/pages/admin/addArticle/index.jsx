import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import Uploud from '../../../uplouding';
import { normalizePictureFilename } from '../../../utils/imageUrl';
import Quill from './react-quill';
import '../admin.css';
import '../admin-form.css';

const stripHtml = (html = '') => html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim();

const AddArticle = () => {
  const navigate = useNavigate();
  const [idsubject, setIdsubject] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [picture, setPicture] = useState('');
  const [author, setAuthor] = useState('');
  const [imageUploading, setImageUploading] = useState(false);
  const pictureRef = useRef('');
  const [err, setErr] = useState(null);
  const [successOpen, setSuccessOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [editorKey, setEditorKey] = useState(0);

  useEffect(() => {
    pictureRef.current = picture;
  }, [picture]);

  const resetForm = () => {
    setIdsubject('');
    setTitle('');
    setContent('');
    setPicture('');
    setAuthor('');
    setEditorKey((k) => k + 1);
  };

  const handleAddArticle = async (e) => {
    e.preventDefault();
    setErr('');

    if (!idsubject) {
      setErr('נא למלא מזהה נושא');
      return;
    }
    if (!title.trim() || !author.trim() || !stripHtml(content)) {
      setErr('נא למלא כותרת, עורך ותוכן המאמר');
      return;
    }

    if (imageUploading) {
      setErr('המתיני לסיום העלאת התמונה לפני הפרסום');
      return;
    }

    const normalizedPicture = normalizePictureFilename(pictureRef.current);
    if (!normalizedPicture) {
      setErr('נא להעלות תמונה למאמר לפני הפרסום');
      return;
    }

    const token = localStorage.getItem('token');
    const config = {
      headers: {
        Authorization: 'Bearer ' + token,
      },
    };

    try {
      setSubmitting(true);
      const res = await axios.post(
        'http://localhost:3600/api/article',
        { idsubject, title, content, picture: normalizedPicture, author },
        config
      );

      if (res.status === 201 || res.data?.message === 'New article created') {
        resetForm();
        setSuccessOpen(true);
      } else {
        setErr('לא ניתן להוסיף את המאמר. בדקי את הפרטים ונסי שוב.');
      }
    } catch (error) {
      setErr(error.response?.data?.message || 'שגיאה בהוספת המאמר');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="admin-page admin-form-page">
      <div className="admin-form-shell">
        <div className="admin-form-topbar">
          <div>
            <p className="admin-kicker">ניהול תוכן</p>
            <h1>הוספת מאמר</h1>
            <p>מלאי את פרטי המאמר, העלי תמונה וכתבי את התוכן בעורך העשיר.</p>
          </div>
          <Link to="/admin" className="admin-back-link">
            <ArrowBackIosNewIcon sx={{ fontSize: 16 }} />
            חזרה לניהול
          </Link>
        </div>

        <form className="admin-form-card" onSubmit={handleAddArticle}>
          {err ? <p className="admin-form-error">{err}</p> : null}

          <section className="admin-form-section">
            <h2>פרטים כלליים</h2>
            <p>מידע בסיסי שיוצג בכרטיס המאמר ובעמוד הקריאה.</p>
            <div className="admin-form-grid">
              <div className="admin-form-field full-width">
                <TextField
                  label="כותרת המאמר"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="admin-form-field">
                <TextField
                  label="שם העורך"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  required
                />
              </div>
              <div className="admin-form-field">
                <TextField
                  label="מזהה נושא"
                  type="number"
                  value={idsubject}
                  onChange={(e) => setIdsubject(e.target.value)}
                  required
                  helperText="שדה חובה"
                />
              </div>
            </div>
          </section>

          <section className="admin-form-section">
            <h2>תמונת מאמר</h2>
            <p>העלי תמונה שתופיע בכרטיס המאמר.</p>
            <div className="admin-form-upload">
              <Uploud
                setContent={setPicture}
                content={picture}
                inputId="article-image-upload"
                onUploadingChange={setImageUploading}
              />
            </div>
          </section>

          <section className="admin-form-section">
            <h2>תוכן המאמר</h2>
            <p>כתבי את גוף המאמר בעורך.</p>
            <div className="admin-form-editor">
              <Quill key={editorKey} setContent={setContent} />
            </div>
          </section>

          <div className="admin-form-actions">
            <Button
              type="button"
              variant="outlined"
              className="admin-form-cancel"
              onClick={() => navigate('/admin')}
              disabled={submitting}
            >
              ביטול
            </Button>
            <Button
              type="submit"
              className="admin-form-submit"
              disabled={submitting || imageUploading}
            >
              {imageUploading ? 'ממתין להעלאת תמונה...' : submitting ? 'שומרת...' : 'פרסום מאמר'}
            </Button>
          </div>
        </form>
      </div>

      <Dialog
        open={successOpen}
        onClose={() => setSuccessOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3, overflow: 'hidden', direction: 'rtl' } }}
      >
        <Box
          sx={{
            background: 'linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)',
            color: 'white',
            textAlign: 'center',
            py: 3,
            px: 2,
          }}
        >
          <CheckCircleOutlineIcon sx={{ fontSize: 56, mb: 1 }} />
          <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
            המאמר נוסף בהצלחה
          </Typography>
        </Box>
        <DialogContent sx={{ pt: 3, pb: 1, px: 3 }}>
          <Typography variant="body1" sx={{ lineHeight: 1.8, textAlign: 'center' }}>
            המאמר פורסם ומוצג כעת בעמוד המאמרים.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3, gap: 1 }}>
          <Button onClick={() => setSuccessOpen(false)} sx={{ fontWeight: 700 }}>
            הוספת מאמר נוסף
          </Button>
          <Button
            variant="contained"
            onClick={() => navigate('/articleRating')}
            sx={{ bgcolor: '#0f766e', fontWeight: 700, '&:hover': { bgcolor: '#0d655e' } }}
          >
            מעבר למאמרים
          </Button>
        </DialogActions>
      </Dialog>
    </main>
  );
};

export default AddArticle;
