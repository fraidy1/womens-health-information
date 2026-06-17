import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useLocation } from 'react-router-dom';
import axios from 'axios';
import { Button, TextField, CircularProgress } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import SendIcon from '@mui/icons-material/Send';
import { REQUEST_STATUS, normalizeRequestStatus } from '../../../utils/requestStatus';
import '../admin.css';

const AdminResponse = () => {
  const { idUserRequest } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const requestId = idUserRequest || location.state?.iduser_request;

  const [requestData, setRequestData] = useState(null);
  const [responseText, setResponseText] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState(null);
  const [success, setSuccess] = useState(false);

  const token = localStorage.getItem('token');
  const config = {
    headers: {
      Authorization: 'Bearer ' + token,
    },
  };

  useEffect(() => {
    if (!requestId) {
      setErr('לא נמצא מזהה פנייה');
      setLoading(false);
      return;
    }

    const fetchRequest = async () => {
      try {
        setLoading(true);
        setErr(null);
        const { data } = await axios.get(`http://localhost:3600/api/user_request/${requestId}`, config);
        setRequestData(data);
        setResponseText(data.response || '');
      } catch (error) {
        setErr(error.response?.data?.message || 'שגיאה בטעינת הפנייה');
      } finally {
        setLoading(false);
      }
    };

    fetchRequest();
  }, [requestId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!responseText.trim()) {
      setErr('נא לכתוב תגובה לפני השליחה');
      return;
    }

    try {
      setSubmitting(true);
      setErr(null);

      await axios.put(
        `http://localhost:3600/api/user_request/${requestId}`,
        {
          iduser_request: Number(requestId),
          subject: requestData.subject,
          request: requestData.request,
          response: responseText.trim(),
          iduser: requestData.iduser,
          email: requestData.email,
        },
        config
      );

      setSuccess(true);
      setTimeout(() => {
        navigate('/response?filter=completed');
      }, 1400);
    } catch (error) {
      setErr(error.response?.data?.message || 'שגיאה בשליחת התגובה');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="admin-page admin-response-page">
        <div className="admin-response-loading">
          <CircularProgress size={36} />
          <span>טוען פנייה...</span>
        </div>
      </main>
    );
  }

  if (!requestData) {
    return (
      <main className="admin-page admin-response-page">
        <section className="admin-hero admin-response-hero">
          <div>
            <span className="admin-kicker">שגיאה</span>
            <h1>לא ניתן לטעון את הפנייה</h1>
            <p>{err || 'הפנייה לא נמצאה'}</p>
          </div>
          <Link to="/response" className="admin-back-link">
            <ArrowBackIosNewIcon sx={{ fontSize: 16 }} />
            חזרה לפניות
          </Link>
        </section>
      </main>
    );
  }

  const normalizedStatus = normalizeRequestStatus(requestData.status);
  const isCompleted = normalizedStatus === REQUEST_STATUS.COMPLETED;

  return (
    <main className="admin-page admin-response-page">
      <section className="admin-hero admin-response-hero">
        <div>
          <span className="admin-kicker">מענה לפנייה</span>
          <h1>שליחת תגובה</h1>
          <p>
            {requestData.userName ? `פנייה מ${requestData.userName}` : 'פנייה ממשתמשת'}
            {requestData.date ? ` · ${requestData.date}` : ''}
          </p>
        </div>
        <Link to="/response" className="admin-back-link">
          <ArrowBackIosNewIcon sx={{ fontSize: 16 }} />
          חזרה לפניות
        </Link>
      </section>

      <div className="admin-response-layout">
        <section className="admin-response-card">
          <div className="admin-response-card-header">
            <h2>פרטי הפנייה</h2>
            <span className={`admin-response-status ${isCompleted ? 'done' : 'open'}`}>
              {normalizedStatus}
            </span>
          </div>

          <div className="admin-response-meta">
            <div>
              <span>נושא</span>
              <strong>{requestData.subject}</strong>
            </div>
            {requestData.userName ? (
              <div>
                <span>שם</span>
                <strong>{requestData.userName}</strong>
              </div>
            ) : null}
            {requestData.email ? (
              <div>
                <span>אימייל</span>
                <strong>{requestData.email}</strong>
              </div>
            ) : null}
          </div>

          <div className="admin-response-block">
            <span>תוכן הבקשה</span>
            <p>{requestData.request}</p>
          </div>
        </section>

        <section className="admin-response-card">
          <div className="admin-response-card-header">
            <h2>כתיבת תגובה</h2>
            <p>התגובה תישלח למשתמשת ותסומן כפנייה שטופלה.</p>
          </div>

          <form className="admin-response-form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              multiline
              minRows={10}
              label="תגובת המרכז"
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
              placeholder="כתבי כאן את התגובה המקצועית והרגישה לפונה"
            />

            {err ? <p className="admin-response-error">{err}</p> : null}
            {success ? <p className="admin-response-success">התגובה נשלחה בהצלחה. מעבירה לרשימת הפניות שטופלו...</p> : null}

            <div className="admin-response-actions">
              <Button
                type="button"
                variant="outlined"
                onClick={() => navigate('/response')}
                disabled={submitting}
                sx={{
                  borderRadius: '999px',
                  px: 3,
                  color: '#24725e',
                  borderColor: '#bdebdc',
                  fontWeight: 700,
                  textTransform: 'none',
                }}
              >
                ביטול
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={submitting || success}
                startIcon={submitting ? <CircularProgress size={18} color="inherit" /> : <SendIcon />}
                sx={{
                  direction: 'rtl',
                  borderRadius: '999px',
                  px: 3,
                  fontWeight: 700,
                  textTransform: 'none',
                  background: 'linear-gradient(135deg, #ef4777, #cf2e5d)',
                  boxShadow: '0 10px 24px rgba(207, 46, 93, 0.22)',
                  '& .MuiButton-startIcon': {
                    marginInlineEnd: '8px',
                    marginInlineStart: 0,
                  },
                  '&:hover': {
                    background: 'linear-gradient(135deg, #f25584, #d93666)',
                  },
                }}
              >
                {submitting ? 'שולחת...' : isCompleted ? 'עדכון תגובה' : 'שליחת תגובה'}
              </Button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
};

export default AdminResponse;
