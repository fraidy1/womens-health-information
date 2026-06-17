import { useContext } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/authContex';
import { PersonalAreaAuthDialog } from './PersonalAreaAccess';

const RequireUser = ({ children }) => {
  const { role } = useContext(AuthContext);
  const navigate = useNavigate();

  if (role === 'USER') {
    return children;
  }

  if (role === 'ADMIN') {
    return <Navigate to="/admin" replace />;
  }

  return (
    <PersonalAreaAuthDialog
      open={true}
      onClose={() => navigate('/')}
    />
  );
};

export default RequireUser;
