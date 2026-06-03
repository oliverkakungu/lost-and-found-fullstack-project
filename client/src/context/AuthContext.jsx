import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
  });

  api.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['x-auth-token'] = token;
    }
    return config;
  });

  useEffect(() => {
    const loadUser = async () => {
      const storedToken = localStorage.getItem('token');
      if (storedToken) {
        setToken(storedToken);
        try {
            // This endpoint does not exist, so we will decode the token
            const decodedToken = JSON.parse(atob(storedToken.split('.')[1]));
            // A real app might have a /api/auth/me endpoint to verify token and get user
            // For now, we'll just set the user from the token if it's not expired
            if (decodedToken.exp * 1000 > Date.now()) {
                 // To get the full user object, we'd need to fetch it.
                 // For this example, we'll just store what's in the token.
                 // A better approach is to store the user object in localStorage on login.
                 const storedUser = localStorage.getItem('user');
                 if(storedUser) {
                    setUser(JSON.parse(storedUser));
                 }
            } else {
                logout();
            }
        } catch (error) {
          console.error("Failed to load user", error);
          logout();
        }
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  };

  const register = async (name, email, password) => {
    await api.post('/auth/register', { name, email, password });
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, register, loading, api }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthProvider, AuthContext };
