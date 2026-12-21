import { createContext, useState } from "react";

const UserContext = createContext();

export const UserProvider = ({ children, userData }) => {
  const [user, setUser] = useState(userData);

  const login = (userData) => {
    setUser(userData);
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

export default UserContext;