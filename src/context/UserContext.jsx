import { createContext, useState, useEffect } from "react";
import { useFetch } from "../hooks/useFetch";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const { data, loading, error } = useFetch("https://dummyjson.com/users");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setUsers(data);
  }, [data]);

  const addUser = (user) => {
    setUsers([user, ...users]);
  };

  return (
    <UserContext.Provider value={{ users, loading, error, addUser }}>
      {children}
    </UserContext.Provider>
  );
};
