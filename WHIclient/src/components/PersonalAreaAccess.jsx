import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';
import { AuthContext } from '../context/authContex';
import Login from '../pages/login/index2';

export const PersonalAreaAuthDialog = ({ open, onClose }) => {
  const [login, setLogin] = useState(false);
  const { role } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (role === 'USER' && login) {
      setLogin(false);
      onClose();
      navigate('/personalArea');
    }
  }, [role, login, navigate, onClose]);

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        aria-labelledby="personal-area-dialog-title"
        aria-describedby="personal-area-dialog-description"
      >
        <DialogTitle id="personal-area-dialog-title">
          רוצה לשלוח שאלה?
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="personal-area-dialog-description">
            על מנת לגשת לאזור האישי יש להתחבר למערכת
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>סגור</Button>
          <Button onClick={() => setLogin(true)}>כניסה</Button>
          {login ? <Login isOpen={true} setLogin={setLogin} /> : null}
        </DialogActions>
      </Dialog>
    </>
  );
};

const PersonalAreaAccess = ({ children, className }) => {
  const { role } = useContext(AuthContext);
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleClick = (e) => {
    e.preventDefault();
    if (role === 'USER') {
      navigate('/personalArea');
    } else if (role === 'ADMIN') {
      navigate('/admin');
    } else {
      setOpen(true);
    }
  };

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={handleClick}
        style={{ border: 'none', font: 'inherit', cursor: 'pointer' }}
      >
        {children}
      </button>
      <PersonalAreaAuthDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default PersonalAreaAccess;
