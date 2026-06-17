import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import Uploud from '../../../uplouding';
import Quill from './react-quill';
import { useParams, useNavigate } from 'react-router-dom';
import { normalizePictureFilename } from '../../../utils/imageUrl';

const UpdateArticle = () => {
  const [idsubject, setIdsubject] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [picture, setPicture] = useState('');
  const [author, setAuthor] = useState('');
  const [imageUploading, setImageUploading] = useState(false);
  const skipPictureFromFetch = useRef(false);
  const pictureRef = useRef('');
  const initialEditorLoaded = useRef(false);
  const [editorKey, setEditorKey] = useState(0);

  useEffect(() => {
    pictureRef.current = picture;
  }, [picture]);

  const handleUploadingChange = (uploading) => {
    setImageUploading(uploading);
    if (uploading) {
      skipPictureFromFetch.current = true;
    }
  };

  const { idarticle } = useParams();
  const navigate = useNavigate();
  const [err, setErr] = useState(null);
  const [successOpen, setSuccessOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: 'Bearer ' + token,
        },
      };

      try {
        const res = await axios.get(`http://localhost:3600/api/article/${idarticle}`, config);
        if (cancelled) {
          return;
        }

        setIdsubject(res.data.idsubject ?? '');
        setTitle(res.data.title ?? '');
        setContent(res.data.content ?? '');
        if (!skipPictureFromFetch.current) {
          setPicture(normalizePictureFilename(res.data.picture));
        }
        setAuthor(res.data.author ?? '');
        if (!initialEditorLoaded.current) {
          setEditorKey((k) => k + 1);
          initialEditorLoaded.current = true;
        }
      } catch (error) {
        if (!cancelled) {
          setErr(error.response?.data?.message || 'לא ניתן לטעון את המאמר');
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

  const handleUpdateArticle = async (e) => {
    e.preventDefault();
    setErr('');
    setSuccessOpen(false);

    if (imageUploading) {
      setErr('המתיני לסיום העלאת התמונה לפני השמירה');
      return;
    }

    const token = localStorage.getItem('token');
    const config = {
      headers: {
        Authorization: 'Bearer ' + token,
      },
    };

    const normalizedPicture = normalizePictureFilename(pictureRef.current);

    try {
      const res = await axios.put(
        'http://localhost:3600/api/article',
        {
          idarticle: Number(idarticle),
          idsubject,
          title,
          content,
          picture: normalizedPicture,
          author,
        },
        config
      );

      if (res.status === 200 || res.data?.message === 'article updated') {
        const refreshed = await axios.get(
          `http://localhost:3600/api/article/${idarticle}`,
          config
        );
        const savedPicture = normalizePictureFilename(refreshed.data?.picture);
        skipPictureFromFetch.current = true;
        setPicture(savedPicture);
        pictureRef.current = savedPicture;
        setSuccessOpen(true);
      } else {
        setErr('עדכון המאמר נכשל. בדקי את הפרטים ונסי שוב.');
      }
    } catch (error) {
      setErr(error.response?.data?.message || 'עדכון המאמר נכשל');
    }
  };

  return (
    <div style={{ paddingTop: '50px' }}>
      <h1>עריכת מאמר</h1>
      {err && <p style={{ color: '#b42318', fontWeight: 600 }}>{err}</p>}

      <TextField onChange={(e) => setIdsubject(e.target.value)} value={idsubject} label="מזהה נושא" variant="outlined" fullWidth sx={{ mb: 2 }} />
      <TextField onChange={(e) => setTitle(e.target.value)} value={title} label="כותרת" variant="outlined" fullWidth sx={{ mb: 2 }} />

      <Uploud
        setContent={setPicture}
        content={picture}
        inputId={`update-article-image-${idarticle}`}
        onUploadingChange={handleUploadingChange}
        onUploaded={() => { skipPictureFromFetch.current = true; }}
      />

      <div style={{ marginTop: 16, marginBottom: 16 }}>
        <Quill key={editorKey} setContent={setContent} value={content} />
      </div>

      <TextField onChange={(e) => setAuthor(e.target.value)} value={author} label="עורך" variant="outlined" fullWidth sx={{ mb: 2 }} />

      <Button
        variant="contained"
        onClick={handleUpdateArticle}
        disabled={imageUploading}
        sx={{ mt: 2 }}
      >
        {imageUploading ? 'ממתין להעלאת תמונה...' : 'שמירת השינויים'}
      </Button>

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
            המאמר עודכן בהצלחה
          </Typography>
        </Box>
        <DialogContent sx={{ pt: 3, pb: 1, px: 3 }}>
          <Typography variant="body1" sx={{ lineHeight: 1.8, textAlign: 'center' }}>
            השינויים נשמרו ומוצגים כעת בעמוד המאמרים.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3, gap: 1 }}>
          <Button onClick={() => setSuccessOpen(false)} sx={{ fontWeight: 700 }}>
            המשך עריכה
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
    </div>
  );
};

export default UpdateArticle;
