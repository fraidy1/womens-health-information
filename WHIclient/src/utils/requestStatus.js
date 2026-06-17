export const REQUEST_STATUS = {
  PENDING: 'לא טופלה',
  IN_PROGRESS: 'בטיפול',
  COMPLETED: 'טופלה',
};

export const REQUEST_FILTER_LABELS = {
  pending: 'פניות שלא טופלו',
  inProgress: 'פניות בטיפול',
  completed: 'פניות שטופלו',
};

export const normalizeRequestStatus = (status = '') => {
  const value = String(status).trim();

  if (value === REQUEST_STATUS.COMPLETED || value === 'בקשתך טופלה') {
    return REQUEST_STATUS.COMPLETED;
  }

  if (value === REQUEST_STATUS.IN_PROGRESS) {
    return REQUEST_STATUS.IN_PROGRESS;
  }

  if (
    value === REQUEST_STATUS.PENDING ||
    value.includes('נשלחה')
  ) {
    return REQUEST_STATUS.PENDING;
  }

  return REQUEST_STATUS.PENDING;
};

export const matchesRequestFilter = (status, filter) => {
  if (!filter) {
    return true;
  }

  return normalizeRequestStatus(status) === REQUEST_STATUS[filter === 'pending'
    ? 'PENDING'
    : filter === 'inProgress'
      ? 'IN_PROGRESS'
      : 'COMPLETED'];
};
