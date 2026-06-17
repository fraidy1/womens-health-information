
import axios from "axios";
import { useParams } from "react-router-dom";
import React, { useState, useEffect } from "react"
import { Box, Typography, Paper } from "@mui/material"
 
const ShowArticle= () => {
    const [content, setContent] = useState('');
    const [title, setTitle] = useState('');
    const [error, setError] = useState('');
        const {idarticle}=useParams();

              // const searchParams = new URLSearchParams(location.search);
              // const idarticle = searchParams.get('idarticle');
              // console.log("idarticle",idarticle);
    useEffect( () => { 
        async function fetchData() {
            try {
              const res=await axios.get(`http://localhost:3600/api/article/${idarticle}`);
              console.log("res",res);
              console.log(res.data.content);
              setContent(res.data.content);
              setTitle(res.data.title)
              setError('');
            } catch (err) {
                console.log(err);
                setError('לא ניתן לטעון את המאמר כרגע');
            }
        }
        fetchData();
    }, [idarticle]);
   
    const renderHTML = (htmlString) => { return {__html: htmlString}}
  
    return(
      <Box sx={{ pt: 8, direction: 'rtl', display: 'flex', justifyContent: 'center' }}>
        <Paper elevation={3} sx={{ width: 'min(900px, 100%)', p: { xs: 3, md: 5 } }}>
          {error ? (
            <Typography align="center" color="error">
              {error}
            </Typography>
          ) : (
            <>
              <Typography variant="h3" component="h1" align="center" sx={{ mb: 4, fontWeight: 700 }}>
                {title}
              </Typography>
              <Box
                sx={{
                  fontSize: '1.1rem',
                  lineHeight: 1.9,
                  color: 'text.primary',
                  '& img': { maxWidth: '100%', height: 'auto' },
                }}
                dangerouslySetInnerHTML={renderHTML(content)}
              />
            </>
          )}
        </Paper>
      </Box>
)
};



export default ShowArticle