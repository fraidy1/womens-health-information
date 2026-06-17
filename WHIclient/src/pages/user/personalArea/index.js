import { useState, useCallback } from 'react';
import UserRequest from '../request';
import RequestList from './RequestList';
import './personalArea.css';

const PersonalArea = () => {
  const userName = localStorage.getItem('user name');
  const [refreshKey, setRefreshKey] = useState(0);
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, completed: 0 });

  const handleRequestSubmitted = useCallback(() => {
    setRefreshKey((current) => current + 1);
  }, []);

  return (
    <main className="personal-page">
      <div className="personal-shell">
        <header className="personal-topbar">
          <p className="personal-eyebrow">מרכז מידע לבריאות האישה</p>
          <h1>האזור האישי</h1>
          <p className="personal-lead">
            {userName ? `שלום ${userName}, ` : ''}
            כאן ניתן לשלוח פנייה חדשה, לעקוב אחר סטטוס הבקשות ולצפות בתשובות — בצורה מסודרת ודיסקרטית.
          </p>
        </header>

        <div className="personal-stats">
          <div className="personal-stat">
            <span>סה״כ פניות</span>
            <strong>{stats.total}</strong>
          </div>
          <div className="personal-stat accent">
            <span>ממתינות לטיפול</span>
            <strong>{stats.pending}</strong>
          </div>
          <div className="personal-stat">
            <span>בטיפול</span>
            <strong>{stats.inProgress}</strong>
          </div>
          <div className="personal-stat">
            <span>טופלו</span>
            <strong>{stats.completed}</strong>
          </div>
        </div>

        <div className="personal-panels">
          <section className="personal-panel">
            <div className="personal-panel-inner">
              <UserRequest onRequestSubmitted={handleRequestSubmitted} />
            </div>
          </section>

          <section className="personal-panel">
            <div className="personal-panel-inner">
              <RequestList
                refreshKey={refreshKey}
                onStatsChange={setStats}
              />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default PersonalArea;
