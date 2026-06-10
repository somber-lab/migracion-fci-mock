import logo from '../assets/logo.png'
import {Navigate} from 'react-router-dom';
import { useEffect, useContext } from 'react';
import { UserContext } from '../context/UserContext';

const Home = () => {

  const { user, login } = useContext(UserContext);
  


  // useEffect (() => {
    
  //   login({
  //     id: 1,
  //     name: "moi",
  //     roles: ["admin", "analize"],
  //   });
  // } ,[]);



  return  (

    user ? <Navigate to='/waves' /> :
    <div className='home-container'>
      <img src={logo}alt="Migración FCI" />
    </div>
  
  )
}

export default Home;
