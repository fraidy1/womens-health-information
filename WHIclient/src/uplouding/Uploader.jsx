import { useState } from 'react';
import axios from 'axios';
import { Button, CircularProgress, Box, Typography } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { getImageUrl, normalizePictureFilename } from '../utils/imageUrl';

const Uploader = ({
  content,
  setContent,
  inputId = 'file-input',
  onUploadingChange,
  onUploaded,
}) => {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [fileName, setFileName] = useState('');

  const normalizedContent = normalizePictureFilename(content);
  const previewUrl = getImageUrl(normalizedContent);

  const setUploadingState = (value) => {
    setUploading(value);
    onUploadingChange?.(value);
  };

  const onSelectFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }

    setFileName(file.name);
    setUploadError('');
    setUploadingState(true);

    const formData = new FormData();
    formData.append('file', file);

    const token = localStorage.getItem('token');
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      const { data } = await axios.post('http://localhost:3600/api/upload', formData, config);
      const uploadedName = normalizePictureFilename(data?.name);
      if (uploadedName) {
        setContent(uploadedName);
        onUploaded?.(uploadedName);
      } else {
        setUploadError('העלאת התמונה נכשלה');
      }
    } catch (err) {
      console.log(err);
      setUploadError('העלאת התמונה נכשלה. נסי שוב.');
    } finally {
      setUploadingState(false);
      e.target.value = '';
    }
  };

  const openFilePicker = () => {
    document.getElementById(inputId)?.click();
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <input
        type="file"
        id={inputId}
        accept="image/*"
        onChange={onSelectFile}
        style={{ display: 'none' }}
      />

      {previewUrl ? (
        <Box
          component="img"
          key={normalizedContent}
          src={`${previewUrl}?v=${encodeURIComponent(normalizedContent)}`}
          alt="תצוגה מקדימה"
          sx={{
            width: '100%',
            maxHeight: 220,
            objectFit: 'cover',
            borderRadius: 2,
            border: '1px solid #e2e8f0',
          }}
        />
      ) : (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 140,
            borderRadius: 2,
            border: '1px dashed #cbd5e1',
            color: '#64748b',
            background: '#fff',
          }}
        >
          <Typography variant="body2">טרם הועלתה תמונה</Typography>
        </Box>
      )}

      <Button
        type="button"
        variant="outlined"
        onClick={openFilePicker}
        disabled={uploading}
        startIcon={uploading ? <CircularProgress size={18} /> : <CloudUploadIcon />}
        sx={{
          alignSelf: 'flex-start',
          borderRadius: 2,
          fontWeight: 700,
          textTransform: 'none',
        }}
      >
        {uploading ? 'מעלה תמונה...' : previewUrl ? 'החלפת תמונה' : 'בחירת תמונה'}
      </Button>

      {fileName && !uploading ? (
        <Typography variant="caption" sx={{ color: '#64748b' }}>
          קובץ: {fileName}
        </Typography>
      ) : null}

      {normalizedContent && !uploading ? (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#0f766e' }}>
          <CheckCircleOutlineIcon sx={{ fontSize: 18 }} />
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            התמונה הועלתה בהצלחה
          </Typography>
        </Box>
      ) : null}

      {uploadError ? (
        <Typography variant="body2" sx={{ color: '#b42318', fontWeight: 600 }}>
          {uploadError}
        </Typography>
      ) : null}
    </Box>
  );
};

export default Uploader;
