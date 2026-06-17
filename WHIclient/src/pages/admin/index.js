import React from 'react';
import { useNavigate } from 'react-router-dom';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import InboxIcon from '@mui/icons-material/Inbox';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import EditNoteIcon from '@mui/icons-material/EditNote';
import SchoolIcon from '@mui/icons-material/School';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import './admin.css';

const Admin = () => {
  const navigate = useNavigate();

  const requestCards = [
    {
      title: 'פניות שלא טופלו',
      text: 'צפייה בכל הפניות החדשות שממתינות למענה ראשוני.',
      icon: <InboxIcon />,
      action: 'לצפייה בפניות',
      path: '/response?filter=pending',
    },
    {
      title: 'פניות בטיפול',
      text: 'מעקב אחר פניות שכבר נמצאות בתהליך טיפול.',
      icon: <PendingActionsIcon />,
      action: 'לפניות בטיפול',
      path: '/response?filter=inProgress',
    },
    {
      title: 'פניות שטופלו',
      text: 'עיון בהיסטוריית הפניות שנענו ונסגרו.',
      icon: <TaskAltIcon />,
      action: 'לפניות שטופלו',
      path: '/response?filter=completed',
    },
  ];

  const contentCards = [
    {
      title: 'הוספת מאמר',
      text: 'יצירה ופרסום מאמר חדש במאגר המידע.',
      icon: <AddCircleOutlineIcon />,
      action: 'הוספת מאמר',
      path: '/addArticle',
      secondary: true,
    },
    {
      title: 'עריכת מאמרים',
      text: 'עדכון, ניהול ומחיקה של מאמרים קיימים.',
      icon: <EditNoteIcon />,
      action: 'למאמרים',
      path: '/articleRating',
      secondary: true,
    },
    {
      title: 'הוספת קורס',
      text: 'הגדרת קורס חדש עם פרטים, תאריכים ועלות.',
      icon: <SchoolIcon />,
      action: 'הוספת קורס',
      path: '/addCourse',
      secondary: true,
    },
    {
      title: 'עריכת קורסים',
      text: 'ניהול קורסים קיימים ועדכון פרטי ההרשמה.',
      icon: <SchoolIcon />,
      action: 'לקורסים',
      path: '/courses',
      secondary: true,
    },
  ];

  return (
    <main className="admin-page">
      <section className="admin-hero">
        <div>
          <span className="admin-kicker">לוח בקרה</span>
          <h1>ניהול מערכת</h1>
          <p>
            מרכז ניהול מרוכז לטיפול בפניות משתמשות, ניהול מאמרים וקורסים,
            ומעקב אחר פעילות המערכת.
          </p>
        </div>
        <div className="admin-hero-badge">
          <ManageAccountsIcon sx={{ fontSize: 42 }} />
        </div>
      </section>

      <section className="admin-section">
        <div className="admin-section-header">
          <h2>ניהול פניות</h2>
          <span>מעקב וטיפול בפניות מהאזור האישי</span>
        </div>
        <div className="admin-grid">
          {requestCards.map((card) => (
            <article className="admin-card" key={card.title}>
              <div className="admin-card-icon requests">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <button
                type="button"
                className="admin-card-btn"
                onClick={() => navigate(card.path)}
              >
                {card.action}
                <ArrowBackIosNewIcon sx={{ fontSize: 16, transform: 'rotate(180deg)' }} />
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="admin-section">
        <div className="admin-section-header">
          <h2>ניהול תוכן</h2>
          <span>מאמרים, קורסים וחומרי לימוד</span>
        </div>
        <div className="admin-grid">
          {contentCards.map((card) => (
            <article className="admin-card" key={card.title}>
              <div className={`admin-card-icon ${card.secondary ? 'content' : 'requests'}`}>
                {card.icon}
              </div>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <button
                type="button"
                className={`admin-card-btn${card.secondary ? ' secondary' : ''}`}
                onClick={() => navigate(card.path)}
              >
                {card.action}
                <ArrowBackIosNewIcon sx={{ fontSize: 16, transform: 'rotate(180deg)' }} />
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Admin;
