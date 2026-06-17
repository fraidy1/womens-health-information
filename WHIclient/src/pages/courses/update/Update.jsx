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
import { useParams, useNavigate } from 'react-router-dom';
import { normalizePictureFilename } from '../../../utils/imageUrl';

const UpdateCourse = () => {
  const [lecturer, setLecturer] = useState('');
  const [maxRegisters, setMaxRegisters] = useState('');
  const [cost, setCost] = useState('');
  const [numLecture, setNumLecture] = useState('');
  const [idsubject, setIdsubject] = useState('');
  const [picture, setPicture] = useState('');
  const [address, setAddress] = useState('');
  const [minage, setMinage] = useState('');
  const [maxage, setMaxage] = useState('');
  const [topic, setTopic] = useState('');
  const [imageUploading, setImageUploading] = useState(false);
  const skipPictureFromFetch = useRef(false);
  const pictureRef = useRef('');

  const { idcourse } = useParams();
  const navigate = useNavigate();
  const [err, setErr] = useState(null);
  const [successOpen, setSuccessOpen] = useState(false);

  useEffect(() => {
    pictureRef.current = picture;
  }, [picture]);

  const handleUploadingChange = (uploading) => {
    setImageUploading(uploading);
    if (uploading) {
      skipPictureFromFetch.current = true;
    }
  };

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
        const res = await axios.get(`http://localhost:3600/api/course/${idcourse}`, config);
        if (cancelled) {
          return;
        }

        setLecturer(res.data.lecturer ?? '');
        setMaxRegisters(res.data.maxRegisters ?? '');
        setCost(res.data.cost ?? '');
        setNumLecture(res.data.numLecture ?? '');
        setIdsubject(res.data.idsubject ?? '');
        if (!skipPictureFromFetch.current) {
          setPicture(normalizePictureFilename(res.data.picture));
        }
        setAddress(res.data.address ?? '');
        setMinage(res.data.minage ?? '');
        setMaxage(res.data.maxage ?? '');
        setTopic(res.data.topic ?? '');
      } catch (error) {
        if (!cancelled) {
          setErr(error.response?.data?.message || 'לא ניתן לטעון את הקורס');
        }
      }
    }

    if (idcourse) {
      fetchData();
    }

    return () => {
      cancelled = true;
    };
  }, [idcourse]);

  const handleUpdateCourse = async (e) => {
    e.preventDefault();
    setErr('');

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
        'http://localhost:3600/api/course',
        {
          idcourse: Number(idcourse),
          lecturer,
          maxRegisters: Number(maxRegisters),
          cost: Number(cost),
          numLecture: Number(numLecture),
          idsubject: Number(idsubject),
          picture: normalizedPicture,
          address,
          minage: Number(minage),
          maxage: Number(maxage),
          topic,
        },
        config
      );

      if (res.status === 200 || res.data?.message === 'course updated') {
        const refreshed = await axios.get(
          `http://localhost:3600/api/course/${idcourse}`,
          config
        );
        const savedPicture = normalizePictureFilename(refreshed.data?.picture);
        skipPictureFromFetch.current = true;
        setPicture(savedPicture);
        pictureRef.current = savedPicture;
        setSuccessOpen(true);
      } else {
        setErr('עדכון הקורס נכשל. בדקי את הפרטים ונסי שוב.');
      }
    } catch (error) {
      setErr(error.response?.data?.message || 'עדכון הקורס נכשל');
    }
  };

  return (
    <div style={{ paddingTop: '50px' }}>
      <h1>עריכת קורס</h1>
      {err && <p style={{ color: '#b42318', fontWeight: 600 }}>{err}</p>}

      <TextField onChange={(e) => setLecturer(e.target.value)} value={lecturer} label="מרצה" variant="outlined" fullWidth sx={{ mb: 2 }} />
      <TextField onChange={(e) => setCost(e.target.value)} value={cost} label="עלות" variant="outlined" fullWidth sx={{ mb: 2 }} />

      <Uploud
        setContent={setPicture}
        content={picture}
        inputId={`update-course-image-${idcourse}`}
        onUploadingChange={handleUploadingChange}
        onUploaded={() => { skipPictureFromFetch.current = true; }}
      />

      <TextField onChange={(e) => setAddress(e.target.value)} value={address} label="כתובת" variant="outlined" fullWidth sx={{ mb: 2, mt: 2 }} />
      <TextField onChange={(e) => setMinage(e.target.value)} value={minage} label="גיל מינימלי" variant="outlined" fullWidth sx={{ mb: 2 }} />
      <TextField onChange={(e) => setMaxage(e.target.value)} value={maxage} label="גיל מקסימלי" variant="outlined" fullWidth sx={{ mb: 2 }} />
      <TextField onChange={(e) => setNumLecture(e.target.value)} value={numLecture} label="מספר מפגשים" variant="outlined" fullWidth sx={{ mb: 2 }} />
      <TextField onChange={(e) => setMaxRegisters(e.target.value)} value={maxRegisters} label="מקסימום נרשמות" variant="outlined" fullWidth sx={{ mb: 2 }} />
      <TextField onChange={(e) => setIdsubject(e.target.value)} value={idsubject} label="מזהה נושא" variant="outlined" fullWidth sx={{ mb: 2 }} />
      <TextField onChange={(e) => setTopic(e.target.value)} value={topic} label="נושא הקורס" variant="outlined" fullWidth sx={{ mb: 2 }} />

      <Button
        variant="contained"
        onClick={handleUpdateCourse}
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
            הקורס עודכן בהצלחה
          </Typography>
        </Box>
        <DialogContent sx={{ pt: 3, pb: 1, px: 3 }}>
          <Typography variant="body1" sx={{ lineHeight: 1.8, textAlign: 'center' }}>
            השינויים נשמרו ומוצגים כעת בעמוד הקורסים.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3, gap: 1 }}>
          <Button onClick={() => setSuccessOpen(false)} sx={{ fontWeight: 700 }}>
            המשך עריכה
          </Button>
          <Button
            variant="contained"
            onClick={() => navigate('/courses')}
            sx={{ bgcolor: '#0f766e', fontWeight: 700, '&:hover': { bgcolor: '#0d655e' } }}
          >
            מעבר לקורסים
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default UpdateCourse;
