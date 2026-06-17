import * as React from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';
import Login from '../../login/index2';

const UnsignedRating = () => {
  const [open, setOpen] = React.useState(false);
  const [login, setLogin] = React.useState(false);

  const handleClickOpen = (event) => {
    event.stopPropagation();
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Button className="article-btn article-btn-secondary" onClick={handleClickOpen}>
        לדרוג
      </Button>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          רוצה להגיב ולדרג את המאמר?
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            על מנת לדרג ולהוסיף תגובות עליך להתחבר למערכת
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>סגור</Button>
          <Button onClick={() => setLogin(true)}>כניסה</Button>
          {login ? <Login isOpen={true} setLogin={setLogin} /> : null}
        </DialogActions>
      </Dialog>
    </>
  );
};

export default UnsignedRating;
