import Login from "../components/Login";
import Button from '@mui/material/Button';
import { useContext } from 'react';
import { UserContext } from '../context/UserContext';

const LogingButton = () => {

  const { user, login, logout } = useContext(UserContext); 

  return (
    <>
        {user ? (
          <Button  className="btn_login" variant="outlined" onClick={logout}>
              Logout
          </Button>
        ) : (
          <Login login={login} />
        )}
    </>
  );
} 

export default LogingButton;
