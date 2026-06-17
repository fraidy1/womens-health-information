import React, { useState } from 'react';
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
import '../admin.css';
import '../admin-form.css';

const AddCourse = () => {
  const navigate = useNavigate();
  const [lecturer, setLecturer] = useState('');
  const [cost, setCost] = useState('');
  const [picture, setPicture] = useState('');
  const [address, setAddress] = useState('');
  const [minage, setMinage] = useState('');
  const [maxage, setMaxage] = useState('');
  const [numLecture, setNumLecture] = useState('');
  const [maxRegisters, setMaxRegisters] = useState('');
  const [idsubject, setIdsubject] = useState('');
  const [topic, setTopic] = useState('');
  const [err, setErr] = useState(null);
  const [successOpen, setSuccessOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const resetForm = () => {
    setLecturer('');
    setCost('');
    setPicture('');
    setAddress('');
    setMinage('');
    setMaxage('');
    setNumLecture('');
    setMaxRegisters('');
    setIdsubject('');
    setTopic('');
  };

  const handleAddCourse = async (e) => {
    e.preventDefault();
    setErr('');

    if (!idsubject) {
      setErr('נא למלא מזהה נושא');
      return;
    }
    if (!topic.trim() || !lecturer.trim()) {
      setErr('נא למלא לפחות נושא קורס ושם מרצה');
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
        'http://localhost:3600/api/course',
        {
          lecturer,
          maxRegisters,
          cost,
          numLecture,
          idsubject,
          picture: normalizePictureFilename(picture),
          address,
          minage,
          maxage,
          topic,
        },
        config
      );

      if (res.status === 201 || res.data?.message === 'New course created') {
        resetForm();
        setSuccessOpen(true);
      } else {
        setErr('לא ניתן להוסיף את הקורס. בדקי את הפרטים ונסי שוב.');
      }
    } catch (error) {
      setErr(error.response?.data?.message || 'שגיאה בהוספת הקורס');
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
            <h1>הוספת קורס</h1>
            <p>הגדירי קורס חדש עם פרטי המרצה, עלות, מיקום וקהל היעד.</p>
          </div>
          <Link to="/admin" className="admin-back-link">
            <ArrowBackIosNewIcon sx={{ fontSize: 16 }} />
            חזרה לניהול
          </Link>
        </div>

        <form className="admin-form-card" onSubmit={handleAddCourse}>
          {err ? <p className="admin-form-error">{err}</p> : null}

          <section className="admin-form-section">
            <h2>פרטי הקורס</h2>
            <p>מידע שיוצג בכרטיס הקורס ובחלון הפרטים.</p>
            <div className="admin-form-grid">
              <div className="admin-form-field full-width">
                <TextField
                  label="נושא הקורס"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  required
                />
              </div>
              <div className="admin-form-field">
                <TextField
                  label="שם המרצה"
                  value={lecturer}
                  onChange={(e) => setLecturer(e.target.value)}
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
              <div className="admin-form-field">
                <TextField
                  label="כתובת"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
              <div className="admin-form-field">
                <TextField
                  label="עלות (₪)"
                  type="number"
                  value={cost}
                  onChange={(e) => setCost(e.target.value)}
                />
              </div>
              <div className="admin-form-field">
                <TextField
                  label="מספר מפגשים"
                  type="number"
                  value={numLecture}
                  onChange={(e) => setNumLecture(e.target.value)}
                />
              </div>
              <div className="admin-form-field">
                <TextField
                  label="גיל מינימלי"
                  type="number"
                  value={minage}
                  onChange={(e) => setMinage(e.target.value)}
                />
              </div>
              <div className="admin-form-field">
                <TextField
                  label="גיל מקסימלי"
                  type="number"
                  value={maxage}
                  onChange={(e) => setMaxage(e.target.value)}
                />
              </div>
              <div className="admin-form-field">
                <TextField
                  label="מקסימום נרשמות"
                  type="number"
                  value={maxRegisters}
                  onChange={(e) => setMaxRegisters(e.target.value)}
                />
              </div>
            </div>
          </section>

          <section className="admin-form-section">
            <h2>תמונת קורס</h2>
            <p>העלי תמונה שתופיע בכרטיס הקורס.</p>
            <div className="admin-form-upload">
              <Uploud
                setContent={setPicture}
                content={picture}
                inputId="course-image-upload"
              />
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
            <Button type="submit" className="admin-form-submit" disabled={submitting}>
              {submitting ? 'שומרת...' : 'פרסום קורס'}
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
            הקורס נוסף בהצלחה
          </Typography>
        </Box>
        <DialogContent sx={{ pt: 3, pb: 1, px: 3 }}>
          <Typography variant="body1" sx={{ lineHeight: 1.8, textAlign: 'center' }}>
            הקורס פורסם ומוצג כעת בעמוד הקורסים.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3, gap: 1 }}>
          <Button onClick={() => setSuccessOpen(false)} sx={{ fontWeight: 700 }}>
            הוספת קורס נוסף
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
    </main>
  );
};

export default AddCourse;
