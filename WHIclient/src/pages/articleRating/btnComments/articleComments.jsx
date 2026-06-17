import React, { useState } from 'react';
import { Button } from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import ShowComments from './showComments';
import './comments.css';

const ArticleComments = ({ idarticle }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button className="article-btn article-btn-ghost" onClick={() => setOpen(true)}>
        לתגובות
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        className="article-comments-dialog"
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle className="article-comments-dialog-title">תגובות למאמר</DialogTitle>
        <DialogContent className="article-comments-dialog-content">
          <ShowComments idarticle={idarticle} />
        </DialogContent>
        <DialogActions className="article-comments-dialog-actions">
          <Button onClick={() => setOpen(false)}>סגור</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ArticleComments;
