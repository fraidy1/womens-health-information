import React, { useState } from 'react';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import DeleteIcon from '@mui/icons-material/Delete';
import axios from 'axios';

const Delete = ({ idarticle, onDeleted }) => {
  const [successOpen, setSuccessOpen] = useState(false);
  const [errorOpen, setErrorOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [deleting, setDeleting] = useState(false);

  const handleDeleteArticle = async () => {
    setDeleting(true);
    const token = localStorage.getItem('token');
    const config = {
      headers: {
        Authorization: 'Bearer ' + token,
      },
    };

    try {
      await axios.delete(`http://localhost:3600/api/article/${idarticle}`, config);
      setSuccessOpen(true);
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'מחיקת המאמר נכשלה');
      setErrorOpen(true);
    } finally {
      setDeleting(false);
    }
  };

  const handleSuccessClose = () => {
    setSuccessOpen(false);
    onDeleted?.(idarticle);
  };

  return (
    <>
      <IconButton onClick={handleDeleteArticle} disabled={deleting} aria-label="מחיקת מאמר">
        <DeleteIcon />
      </IconButton>

      <Dialog
        open={successOpen}
        onClose={handleSuccessClose}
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
            המאמר נמחק בהצלחה
          </Typography>
        </Box>
        <DialogContent sx={{ pt: 3, pb: 1, px: 3 }}>
          <Typography variant="body1" sx={{ lineHeight: 1.8, textAlign: 'center' }}>
            המאמר הוסר מרשימת המאמרים.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
          <Button
            variant="contained"
            onClick={handleSuccessClose}
            sx={{ bgcolor: '#0f766e', fontWeight: 700, '&:hover': { bgcolor: '#0d655e' } }}
          >
            אישור
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={errorOpen}
        onClose={() => setErrorOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3, overflow: 'hidden', direction: 'rtl' } }}
      >
        <Box
          sx={{
            background: 'linear-gradient(135deg, #b42318 0%, #dc2626 100%)',
            color: 'white',
            textAlign: 'center',
            py: 3,
            px: 2,
          }}
        >
          <ErrorOutlineIcon sx={{ fontSize: 56, mb: 1 }} />
          <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
            מחיקת המאמר נכשלה
          </Typography>
        </Box>
        <DialogContent sx={{ pt: 3, pb: 1, px: 3 }}>
          <Typography variant="body1" sx={{ lineHeight: 1.8, textAlign: 'center' }}>
            {errorMessage}
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
          <Button
            variant="contained"
            onClick={() => setErrorOpen(false)}
            sx={{ bgcolor: '#b42318', fontWeight: 700, '&:hover': { bgcolor: '#991b1b' } }}
          >
            סגירה
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Delete;
