import { useState } from "react";
import axios from "axios";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

const UserRequest = ({ onRequestSubmitted }) => {
  const [subject, setSubject] = useState("");
  const [request, setRequest] = useState("");
  const [err, setErr] = useState(null);
  const [successOpen, setSuccessOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleClick = async () => {
    if (!subject.trim() || !request.trim()) {
      setErr('נא למלא נושא ושאלה לפני השליחה');
      return;
    }

    try {
      setErr(null);
      setSubmitting(true);
      const config = {
        headers: {
          'Authorization': 'Bearer ' + localStorage.getItem("token")
        }
      };

      await axios.post("http://localhost:3600/api/user_request", { subject, request }, config);
      setSubject('');
      setRequest('');
      setSuccessOpen(true);
      onRequestSubmitted?.();
    } catch (error) {
      console.log(error);
      setErr(error.response?.data?.message || 'שגיאה בשליחת השאלה');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="personal-card-header">
        <div>
          <div className="personal-section-label">פנייה חדשה</div>
          <h2>שליחת שאלה</h2>
          <p>פרטי את הנושא והשאלה, ונחזור אלייך בהקדם האפשרי.</p>
        </div>
      </div>

      <div className="personal-form">
        <div className="personal-field">
          <TextField
            fullWidth
            label="נושא השאלה"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="לדוגמה: שאלה בנושא בריאות"
          />
        </div>

        <div className="personal-field">
          <TextField
            fullWidth
            multiline
            minRows={7}
            label="תוכן השאלה"
            value={request}
            onChange={(e) => setRequest(e.target.value)}
            placeholder="כתבי כאן את השאלה בפירוט"
          />
        </div>

        <p className="personal-form-note">
          המידע נשמר בדיסקרטיות מלאה. לאחר השליחה תוכלי לעקוב אחר סטטוס הפנייה בטבלת המעקב.
        </p>

        {err ? <p className="personal-error">{err}</p> : null}

        <div className="personal-form-actions">
          <Button
            className="personal-submit-btn"
            onClick={handleClick}
            disabled={submitting}
          >
            {submitting ? 'שולחת...' : 'שליחת הפנייה'}
          </Button>
        </div>
      </div>

      <Dialog
        open={successOpen}
        onClose={() => setSuccessOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            overflow: 'hidden',
            direction: 'rtl',
          },
        }}
      >
        <Box
          sx={{
            background: 'linear-gradient(135deg, #1b5e20 0%, #43a047 100%)',
            color: 'white',
            textAlign: 'center',
            py: 3,
            px: 2,
          }}
        >
          <CheckCircleOutlineIcon sx={{ fontSize: 56, mb: 1 }} />
          <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
            בקשתך נשלחה בהצלחה
          </Typography>
        </Box>

        <DialogContent sx={{ pt: 3, pb: 1, px: 3 }}>
          <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.8, color: 'text.primary' }}>
            תודה שפנית אלינו. קיבלנו את בקשתך והיא נמצאת בטיפול.
          </Typography>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 1.5,
              bgcolor: '#f1f8e9',
              borderRadius: 2,
              p: 2,
              mb: 2,
            }}
          >
            <EmailOutlinedIcon sx={{ color: '#2e7d32', mt: 0.3 }} />
            <Typography variant="body2" sx={{ lineHeight: 1.7, color: 'text.secondary' }}>
              נודיע לך במייל ברגע שהבקשה תטופל. אנחנו עושות את מיטב המאמצים לחזור אלייך בהקדם האפשרי.
            </Typography>
          </Box>

          <Box sx={{ textAlign: 'center', pt: 1 }}>
            <FavoriteBorderIcon sx={{ color: '#c62828', fontSize: 20, verticalAlign: 'middle', mr: 0.5 }} />
            <Typography variant="body2" sx={{ color: 'text.secondary', display: 'inline' }}>
              יום נעים,
            </Typography>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mt: 0.5, color: '#1b5e20' }}>
              מתנדבות מרכז מידע לבריאות האישה, בני ברק
            </Typography>
          </Box>
        </DialogContent>

        <DialogActions sx={{ justifyContent: 'center', pb: 3, px: 3 }}>
          <Button
            onClick={() => setSuccessOpen(false)}
            variant="contained"
            sx={{
              bgcolor: '#2e7d32',
              px: 4,
              '&:hover': { bgcolor: '#1b5e20' },
            }}
          >
            סגירה
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default UserRequest;
