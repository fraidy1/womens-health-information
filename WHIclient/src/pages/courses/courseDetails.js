import React, { useState } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import './courses.css';

const CourseDetails = ({ course }) => {
  const { lecturer, maxRegisters, cost, numLecture, address, minage, maxage, topic } = course;
  const [openDetails, setOpenDetails] = useState(false);

  const handleOpen = () => setOpenDetails(true);
  const handleClose = () => setOpenDetails(false);

  const details = [
    { label: 'נושא הקורס', value: topic },
    { label: 'מרצה', value: lecturer },
    { label: 'כתובת', value: address || 'יוצג בהמשך' },
    { label: 'עלות', value: cost === 0 ? 'ללא עלות' : `₪${cost}` },
    { label: 'מספר מפגשים', value: numLecture },
    { label: 'גילאים', value: `${minage}-${maxage}` },
    { label: 'מקסימום נרשמות', value: maxRegisters },
  ];

  return (
    <>
      <Button className="course-btn course-btn-secondary" onClick={handleOpen}>
        פרטים
      </Button>
      <Dialog
        open={openDetails}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3, direction: 'rtl' } }}
      >
        <DialogTitle sx={{ fontWeight: 700 }}>פרטי הקורס</DialogTitle>
        <DialogContent>
          <div className="course-details-grid">
            {details.map((item) => (
              <div className="course-details-item" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleClose} sx={{ fontWeight: 700 }}>
            סגור
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default CourseDetails;
