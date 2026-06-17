import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { TableCell, Table, TableHead, TableRow, TableBody, Chip } from '@mui/material';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import SubjectRoundedIcon from '@mui/icons-material/SubjectRounded';
import AutorenewRoundedIcon from '@mui/icons-material/AutorenewRounded';
import DateRangeRoundedIcon from '@mui/icons-material/DateRangeRounded';
import DraftsRoundedIcon from '@mui/icons-material/DraftsRounded';
import MarkEmailReadRoundedIcon from '@mui/icons-material/MarkEmailReadRounded';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import {
  REQUEST_STATUS,
  REQUEST_FILTER_LABELS,
  matchesRequestFilter,
  normalizeRequestStatus,
} from '../../../utils/requestStatus';
import '../admin.css';

const statusChipStyle = {
  [REQUEST_STATUS.PENDING]: { label: REQUEST_STATUS.PENDING, color: '#cf2e5d', bg: '#ffe6ed' },
  [REQUEST_STATUS.IN_PROGRESS]: { label: REQUEST_STATUS.IN_PROGRESS, color: '#9a6700', bg: '#fff4d6' },
  [REQUEST_STATUS.COMPLETED]: { label: REQUEST_STATUS.COMPLETED, color: '#24725e', bg: '#e7fff5' },
};

const UserRequestList = () => {
  const [requestList, setRequestList] = useState([]);
  const [err, setErr] = useState(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const activeFilter = searchParams.get('filter') || 'pending';

  const pageTitle = REQUEST_FILTER_LABELS[activeFilter] || 'כל הפניות';

  useEffect(() => {
    async function fetchData() {
      setErr('');
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: 'Bearer ' + token,
        },
      };

      try {
        const { data: _requestList } = await axios.get('http://localhost:3600/api/user_request', config);
        setRequestList(_requestList || []);
      } catch (error) {
        setErr(error.response?.data?.message || 'שגיאה בטעינת הפניות');
        setRequestList([]);
      }
    }

    fetchData();
  }, [activeFilter]);

  const filteredRequests = useMemo(
    () => requestList.filter((request) => matchesRequestFilter(request.status, activeFilter)),
    [requestList, activeFilter]
  );

  const updateRequestStatus = async (iduser_request, status) => {
    const token = localStorage.getItem('token');
    await axios.patch(
      `http://localhost:3600/api/user_request/${iduser_request}/status`,
      { status },
      { headers: { Authorization: 'Bearer ' + token } }
    );
  };

  const handleRowClick = async (user_request) => {
    const normalizedStatus = normalizeRequestStatus(user_request.status);

    try {
      if (activeFilter === 'pending' && normalizedStatus === REQUEST_STATUS.PENDING) {
        await updateRequestStatus(user_request.iduser_request, REQUEST_STATUS.IN_PROGRESS);
      }
    } catch (error) {
      console.log(error);
    }

    navigate(`/adminResponse/${user_request.iduser_request}`, {
      state: { iduser_request: user_request.iduser_request },
    });
  };

  return (
    <main className="admin-page admin-response-page">
      <section className="admin-hero admin-response-hero">
        <div>
          <span className="admin-kicker">ניהול פניות</span>
          <h1>{pageTitle}</h1>
          <p>
            {activeFilter === 'pending' && 'פניות חדשות שממתינות לטיפול ראשוני.'}
            {activeFilter === 'inProgress' && 'פניות שנמצאות כעת בתהליך טיפול.'}
            {activeFilter === 'completed' && 'פניות שנענו ונסגרו בהצלחה.'}
          </p>
        </div>
        <Link to="/admin" className="admin-back-link">
          <ArrowBackIosNewIcon sx={{ fontSize: 16 }} />
          חזרה לניהול
        </Link>
      </section>

      <section className="admin-section">
        <div className="admin-filter-tabs">
          {Object.entries(REQUEST_FILTER_LABELS).map(([filterKey, label]) => (
            <button
              key={filterKey}
              type="button"
              className={`admin-filter-tab${activeFilter === filterKey ? ' active' : ''}`}
              onClick={() => navigate(`/response?filter=${filterKey}`)}
            >
              {label}
            </button>
          ))}
        </div>

        {err ? <p className="admin-empty-state">{err}</p> : null}

        <div className="admin-table-card">
          <Table sx={{ width: '100%' }} size="small">
            <TableHead>
              <TableRow>
                <TableCell align="right"><SubjectRoundedIcon sx={{ fontSize: 16, mr: 0.5 }} /><b>נושא</b></TableCell>
                <TableCell align="right"><AutorenewRoundedIcon sx={{ fontSize: 16, mr: 0.5 }} /><b>סטטוס</b></TableCell>
                <TableCell align="right"><DraftsRoundedIcon sx={{ fontSize: 16, mr: 0.5 }} /><b>בקשה</b></TableCell>
                <TableCell align="right"><MarkEmailReadRoundedIcon sx={{ fontSize: 16, mr: 0.5 }} /><b>תגובה</b></TableCell>
                <TableCell align="right"><DateRangeRoundedIcon sx={{ fontSize: 16, mr: 0.5 }} /><b>תאריך</b></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredRequests.length ? filteredRequests.map((user_request) => {
                const normalizedStatus = normalizeRequestStatus(user_request.status);
                const chip = statusChipStyle[normalizedStatus];

                return (
                  <TableRow
                    key={user_request.iduser_request}
                    sx={{ cursor: 'pointer' }}
                    onClick={() => handleRowClick(user_request)}
                  >
                    <TableCell align="right">{user_request.subject}</TableCell>
                    <TableCell align="right">
                      <Chip
                        label={chip.label}
                        size="small"
                        sx={{ color: chip.color, backgroundColor: chip.bg, fontWeight: 700 }}
                      />
                    </TableCell>
                    <TableCell align="right" sx={{ maxWidth: 220, textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                      {user_request.request}
                    </TableCell>
                    <TableCell align="right" sx={{ maxWidth: 220, textOverflow: 'ellipsis', whiteSpace: 'nowrap', overflow: 'hidden' }}>
                      {user_request.response}
                    </TableCell>
                    <TableCell align="right">{user_request.date}</TableCell>
                  </TableRow>
                );
              }) : (
                <TableRow>
                  <TableCell align="center" colSpan={5} className="admin-empty-state">
                    לא נמצאו פניות בקטגוריה זו
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </section>
    </main>
  );
};

export default UserRequestList;
