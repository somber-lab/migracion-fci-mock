import { createContext } from "react";
import { useState } from "react";

export const UserContext = createContext(); 

export const UserProvider = ({ children }) => {

  const [user, setUser] = useState();

  const login = (user) => {
    setUser(user);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>  
      {children}
    </UserContext.Provider>
  );

};


