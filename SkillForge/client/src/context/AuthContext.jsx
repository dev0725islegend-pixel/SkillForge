import { createContext, useContext, useEffect, useState } from "react";
import { authApi, userApi } from "../api/client.js";

const TOKEN_STORAGE_KEY = "skillforge_token";
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem(TOKEN_STORAGE_KEY)));

  useEffect(() => {
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    let isMounted = true;

    const hydrate = async () => {
      try {
        const response = await userApi.getProfile(token);

        if (isMounted) {
          setUser(response.user);
        }
      } catch (_error) {
        localStorage.removeItem(TOKEN_STORAGE_KEY);

        if (isMounted) {
          setToken(null);
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    hydrate();

    return () => {
      isMounted = false;
    };
  }, [token]);

  const applySession = (response) => {
    localStorage.setItem(TOKEN_STORAGE_KEY, response.token);
    setToken(response.token);
    setUser(response.user);
  };

  const signup = async (payload) => {
    const response = await authApi.signup(payload);
    applySession(response);
    return response;
  };

  const login = async (payload) => {
    const response = await authApi.login(payload);
    applySession(response);
    return response;
  };

  const googleLogin = async (credential) => {
    const response = await authApi.google(credential);
    applySession(response);
    return response;
  };

  const refreshUser = async () => {
    if (!token) {
      return null;
    }

    const response = await userApi.getProfile(token);
    setUser(response.user);
    return response.user;
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loading,
        signup,
        login,
        googleLogin,
        refreshUser,
        replaceUser: setUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
