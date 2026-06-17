import { useState, useEffect } from 'react';
import axios from 'axios';
import { TableCell, Table, TableHead, TableRow, TableBody } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import {
  REQUEST_STATUS,
  normalizeRequestStatus,
} from '../../../utils/requestStatus';

const statusClassMap = {
  [REQUEST_STATUS.PENDING]: 'pending',
  [REQUEST_STATUS.IN_PROGRESS]: 'in-progress',
  [REQUEST_STATUS.COMPLETED]: 'completed',
};

const formatRequestDate = (date) => {
  if (!date) {
    return "";
  }

  const cleanDate = String(date).replace(/"/g, "");
  if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(cleanDate)) {
    return cleanDate;
  }

  const dateWithDashTime = cleanDate.match(/^(\d{4}-\d{2}-\d{2}) (\d{2})-(\d{2})$/);
  if (dateWithDashTime) {
    return `${dateWithDashTime[1]} ${dateWithDashTime[2]}:${dateWithDashTime[3]}`;
  }

  const parsedDate = new Date(cleanDate);
  if (Number.isNaN(parsedDate.getTime())) {
    return cleanDate;
  }

  const pad = (value) => String(value).padStart(2, "0");
  return `${parsedDate.getFullYear()}-${pad(parsedDate.getMonth() + 1)}-${pad(parsedDate.getDate())} ${pad(parsedDate.getHours())}:${pad(parsedDate.getMinutes())}`;
};

const buildStats = (requests = []) => {
  const stats = { total: requests.length, pending: 0, inProgress: 0, completed: 0 };

  requests.forEach((item) => {
    const status = normalizeRequestStatus(item.status);
    if (status === REQUEST_STATUS.PENDING) stats.pending += 1;
    if (status === REQUEST_STATUS.IN_PROGRESS) stats.inProgress += 1;
    if (status === REQUEST_STATUS.COMPLETED) stats.completed += 1;
  });

  return stats;
};

const RequestList = ({ refreshKey = 0, onStatsChange }) => {
  const [userRequests, setUserRequests] = useState([]);
  const [sortOrder, setSortOrder] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      const token = localStorage.getItem("token");
      const config = {
        headers: {
          Authorization: 'Bearer ' + token,
        },
      };

      try {
        const { data } = await axios.get(`http://localhost:3600/api/user_request/ByUserID/${sortOrder}`, config);
        const requests = data || [];
        setUserRequests(requests);
        onStatsChange?.(buildStats(requests));
      } catch (error) {
        setUserRequests([]);
        onStatsChange?.(buildStats([]));
      }
    }

    fetchData();
  }, [sortOrder, refreshKey, onStatsChange]);

  return (
    <>
      <div className="personal-card-header">
        <div>
          <div className="personal-section-label">מעקב פניות</div>
          <h2>היסטוריית בקשות</h2>
          <p>כל הפניות ששלחת, הסטטוס העדכני והתשובות שקיבלת.</p>
        </div>
        <button
          type="button"
          className="personal-sort-btn"
          onClick={() => setSortOrder(-sortOrder)}
          aria-label="החלף כיוון מיון"
        >
          מיון לפי תאריך
          {sortOrder === 1 ? (
            <ArrowUpwardIcon sx={{ fontSize: 18 }} />
          ) : (
            <ArrowDownwardIcon sx={{ fontSize: 18 }} />
          )}
        </button>
      </div>

      <div className="personal-table-wrap">
        <Table sx={{ width: '100%' }} size="small">
          <TableHead>
            <TableRow>
              <TableCell align="right">נושא</TableCell>
              <TableCell align="right">סטטוס</TableCell>
              <TableCell align="right">בקשה</TableCell>
              <TableCell align="right">תגובה</TableCell>
              <TableCell align="right">תאריך</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {userRequests.length ? userRequests.map((user_request) => {
              const normalizedStatus = normalizeRequestStatus(user_request.status);

              return (
                <TableRow
                  key={user_request.iduser_request}
                  hover
                  sx={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/showRequest/${user_request.iduser_request}`, {
                    state: { iduser_request: user_request.iduser_request },
                  })}
                >
                  <TableCell align="right" className="personal-table-subject">
                    {user_request.subject}
                  </TableCell>
                  <TableCell align="right">
                    <span className={`personal-status ${statusClassMap[normalizedStatus]}`}>
                      {normalizedStatus}
                    </span>
                  </TableCell>
                  <TableCell align="right" sx={{ maxWidth: 220, textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                    {user_request.request}
                  </TableCell>
                  <TableCell align="right" sx={{ maxWidth: 220, textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                    {user_request.response || '—'}
                  </TableCell>
                  <TableCell align="right" className="personal-table-date">
                    {formatRequestDate(user_request.date)}
                  </TableCell>
                </TableRow>
              );
            }) : (
              <TableRow>
                <TableCell align="center" colSpan={5}>
                  <div className="personal-empty">
                    <strong>אין פניות להצגה</strong>
                    <span>כשתשלחי פנייה חדשה, היא תופיע כאן עם סטטוס עדכני.</span>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </>
  );
};

export default RequestList;
